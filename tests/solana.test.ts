import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  Aurea,
  AureaApiError,
  SOLANA_ERROR_STATUS,
  buildSolanaIntent,
  createApiError,
  hexToBytes,
  isSolanaError,
  solanaApprovalChallenge,
  solanaIntentMessage,
  solanaMessageDigest,
  solanaPolicyReasons,
} from "../src/index";
import type { SolanaIntent } from "../src/index";

/** The cosigner's golden vectors (CONTRACT.md §8): the approval digest and challenge, and two intents. */
const vectors = JSON.parse(readFileSync(new URL("./vectors/solana.json", import.meta.url), "utf8")) as {
  approval: { walletId: string; message: string; digest: string; challenge: string };
  messages: Array<{ name: string; message: string; intent: SolanaIntent }>;
};

describe("Solana intent helper", () => {
  it("computes the golden digest and approval challenge", async () => {
    const { walletId, message, digest, challenge } = vectors.approval;
    expect(await solanaMessageDigest(message)).toBe(digest);
    expect(await solanaMessageDigest(hexToBytes(message))).toBe(digest);
    expect(await solanaApprovalChallenge(walletId, message)).toBe(challenge);
    expect(await solanaApprovalChallenge(walletId, hexToBytes(`0x${message}`))).toBe(challenge);
  });

  it("builds the golden intents byte for byte", () => {
    for (const v of vectors.messages) {
      const { intent, msgHashHex } = buildSolanaIntent({
        message: v.message,
        cluster: v.intent.cluster,
        lookupTables: v.intent.lookupTables,
        order: v.intent.order,
      });
      expect(intent, v.name).toEqual(v.intent);
      expect(msgHashHex).toBe(v.message);
      expect(Array.from(solanaIntentMessage(intent), (b) => b.toString(16).padStart(2, "0")).join("")).toBe(v.message);
    }
  });

  it("refuses what the API refuses", () => {
    const message = vectors.messages[0].message;
    expect(() => buildSolanaIntent({ message: "", cluster: "devnet" })).toThrow(RangeError);
    expect(() => buildSolanaIntent({ message: new Uint8Array(1233), cluster: "devnet" })).toThrow(RangeError);
    expect(() => buildSolanaIntent({ message, cluster: "localnet" as never })).toThrow(TypeError);
    const order = { ...vectors.messages[0].intent.order! };
    expect(() => buildSolanaIntent({ message, cluster: "devnet", order: { ...order, amountIn: "18446744073709551616" } })).toThrow(/2\^64/);
    expect(() => buildSolanaIntent({ message, cluster: "devnet", order: { ...order, amountIn: "01" } })).toThrow(TypeError);
    expect(() => buildSolanaIntent({ message, cluster: "devnet", order: { ...order, asset: "0xabc" } })).toThrow(/base58/);
    const tables = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`${"1".repeat(31)}${"ABCDEFGHJ"[i]}`, []]));
    expect(() => buildSolanaIntent({ message, cluster: "devnet", lookupTables: tables })).toThrow(/8 lookup tables/);
    expect(() => hexToBytes("abc")).toThrow(TypeError);
  });
});

describe("Solana clients", () => {
  const recorder = (answer: unknown, status = 200) => {
    const seen: Array<{ method: string; path: string; search: string; auth: string | null; body: unknown }> = [];
    const fetch = async (url: string, init?: RequestInit) => {
      const u = new URL(url);
      seen.push({
        method: init?.method ?? "GET",
        path: u.pathname,
        search: u.search,
        auth: new Headers(init?.headers).get("authorization"),
        body: typeof init?.body === "string" ? JSON.parse(init.body) : null,
      });
      return new Response(JSON.stringify(answer), { status, headers: { "content-type": "application/json" } });
    };
    return { seen, fetch };
  };

  it("reads the status and starts a key generation and a signature", async () => {
    const { seen, fetch } = recorder({ enabled: true, nextStep: "create_wallet", wallet: null });
    const user = new Aurea({ accessToken: "EXAMPLE", fetch, maxRetries: 0 });
    const status = await user.solanaMpc.status({ isTestnet: true });
    expect(status.nextStep).toBe("create_wallet");
    await user.solanaMpc.startDkg({ wireVersion: 2, rosterStatement: true, cluster: "devnet" });
    const { intent, msgHashHex } = buildSolanaIntent({ message: vectors.approval.message, cluster: "devnet" });
    await user.solanaMpc.startSign("11111111-2222-4333-8444-555555555555", { intent, msgHashHex, wireVersion: 2, rosterStatement: true });
    expect(seen.map((s) => `${s.method} ${s.path}${s.search}`)).toEqual([
      "GET /v1/mpc/solana/status?isTestnet=true",
      "POST /v1/mpc/solana/wallets/dkg/start",
      "POST /v1/mpc/solana/wallets/11111111-2222-4333-8444-555555555555/sign/start",
    ]);
    expect(seen.every((s) => s.auth === "Bearer EXAMPLE")).toBe(true);
    expect(seen[1].body).toEqual({ wireVersion: 2, rosterStatement: true, cluster: "devnet" });
    expect(seen[2].body).toMatchObject({ msgHashHex, intent: { v: 1, kind: "solana", cluster: "devnet" } });
  });

  it("calls every order route", async () => {
    const order = { id: "o1", state: "quoted", nextStep: "confirm" };
    const { seen, fetch } = recorder({ ...order, orders: [order], order, sign: { chain: "solana" } });
    const user = new Aurea({ accessToken: "EXAMPLE", fetch, maxRetries: 0 });
    const quoted = await user.solanaOrders.quote({ side: "sell", asset: vectors.messages[0].intent.order!.asset, amountIn: "1000000", isTestnet: true });
    expect(quoted.nextStep).toBe("confirm");
    const prepared = await user.solanaOrders.prepare("o1");
    expect(prepared.sign.chain).toBe("solana");
    await user.solanaOrders.submit("o1", { signature: "ab".repeat(64) });
    await user.solanaOrders.cancel("o1");
    await user.solanaOrders.get("o1");
    expect(await user.solanaOrders.list()).toHaveLength(1);
    expect(seen.map((s) => `${s.method} ${s.path}`)).toEqual([
      "POST /v1/trading/solana/orders/quote",
      "POST /v1/trading/solana/orders/o1/prepare",
      "POST /v1/trading/solana/orders/o1/submit",
      "POST /v1/trading/solana/orders/o1/cancel",
      "GET /v1/trading/solana/orders/o1",
      "GET /v1/trading/solana/orders",
    ]);
    expect(seen[2].body).toEqual({ signature: "ab".repeat(64) });
  });

  it("lists the assets and quotes a sale in display units or a refunded sale's retry", async () => {
    const asset = { symbol: "AAPLx", name: "Apple", category: "stock", mint: vectors.messages[0].intent.order!.asset, decimals: 8, multiplier: "1.0004", read: true };
    const retry = { side: "sell" as const, asset: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", amountIn: "1250000" };
    const { seen, fetch } = recorder({ assets: [asset], id: "o2", state: "refunded", nextStep: "retry_sale", retry, refund: { chain: "solana", address: "x", provider: "route" } });
    const user = new Aurea({ accessToken: "EXAMPLE", fetch, maxRetries: 0 });
    expect(await user.solanaOrders.assets({ isTestnet: false })).toEqual([asset]);
    const refunded = await user.solanaOrders.get("o2");
    expect(refunded.refund?.provider).toBe("route");
    await user.solanaOrders.quote(refunded.retry!);
    await user.solanaOrders.quote({ side: "sell", asset: asset.mint, amountInDisplay: "0.5" });
    expect(seen.map((s) => `${s.method} ${s.path}${s.search}`)).toEqual([
      "GET /v1/trading/solana/assets?isTestnet=false",
      "GET /v1/trading/solana/orders/o2",
      "POST /v1/trading/solana/orders/quote",
      "POST /v1/trading/solana/orders/quote",
    ]);
    expect(seen[2].body).toEqual(retry);
    expect(seen[3].body).toEqual({ side: "sell", asset: asset.mint, amountInDisplay: "0.5" });
  });

  it("types the refusals", async () => {
    const { fetch } = recorder(
      { error: "ForbiddenError", message: "This transaction cannot be signed.", details: { code: "SOLANA_POLICY_REFUSED", reason: "solana_fee_payer", reasons: ["solana_fee_payer", "solana_token_cap"] } },
      403,
    );
    const user = new Aurea({ accessToken: "EXAMPLE", fetch, maxRetries: 0 });
    const error = await user.solanaMpc.status().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(AureaApiError);
    expect(isSolanaError(error)).toBe(true);
    expect(solanaPolicyReasons(error)).toEqual(["solana_fee_payer", "solana_token_cap"]);
    expect(SOLANA_ERROR_STATUS.SOLANA_POLICY_REFUSED).toBe(403);
    expect(SOLANA_ERROR_STATUS.SOLANA_MPC_COMMITTEE).toBe(422);
    expect(SOLANA_ERROR_STATUS.XDAI_TOPUP_REFUSED).toBe(409);
    expect(isSolanaError(createApiError(409, { message: "x", details: { code: "XDAI_TOPUP_REFUSED" } }))).toBe(true);
    const other = createApiError(404, { message: "not found", details: { code: "WALLET_NOT_FOUND" } });
    expect(isSolanaError(other)).toBe(false);
    expect(solanaPolicyReasons(other)).toEqual([]);
  });
});
