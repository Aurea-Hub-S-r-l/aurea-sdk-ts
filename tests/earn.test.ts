import { describe, expect, it, vi } from "vitest";
import {
  Aurea,
  AureaConflictError,
  EarnApi,
  EarnOperationFailedError,
  EarnOperationTimeoutError,
  earnBelowMinimumOf,
  isSignedRoute,
  takesNoAccessToken,
  takesServerTokenHeader,
  toEarnSignature,
} from "../src/index";
import type { EarnOperation, EarnSigner, EarnSigningStep } from "../src/index";

const apiKey = "ak_live_EXAMPLE_key";
const apiSecret = "as_EXAMPLE_secret";

type Call = { method: string; path: string; headers: Record<string, string>; body: unknown };

/** A fake API: each answer is taken in turn; every call is recorded. */
function fakeApi(answers: Array<[number, unknown]>) {
  const calls: Call[] = [];
  const fetch = vi.fn(async (url: string, init: RequestInit = {}) => {
    const headers: Record<string, string> = {};
    new Headers(init.headers).forEach((v, k) => (headers[k] = v));
    const { pathname, search } = new URL(url);
    calls.push({
      method: String(init.method),
      path: pathname + search,
      headers,
      body: typeof init.body === "string" ? JSON.parse(init.body) : undefined,
    });
    const [status, body] = answers.shift() ?? [500, { message: "no answer left" }];
    return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
  });
  const user = new Aurea({ apiKey, apiSecret, fetch, maxRetries: 0 }).withAccessToken("EXAMPLE_token");
  return { user, calls };
}

const digest = (n: number) => `0x${n.toString(16).padStart(64, "0")}`;
const R = `0x${"ab".repeat(32)}`;
const S = `0x${"cd".repeat(32)}`;

function step(index: number, extra: Partial<EarnSigningStep> = {}): EarnSigningStep {
  const hash = digest(index + 1);
  return {
    stepIndex: index,
    purpose: "fund",
    amount: "100000000000000000000",
    counterparty: "0x0000000000000000000000000000000000000001",
    txHashToSign: hash,
    digestToSign: hash,
    signKind: "transaction",
    to: "0x0000000000000000000000000000000000000002",
    data: "0x",
    value: "0",
    chainId: 100,
    nonce: index,
    gasLimit: "100000",
    maxFeePerGas: "1",
    maxPriorityFeePerGas: "1",
    display: { counterparty: "saving_vault" },
    ...extra,
  };
}

function operation(state: EarnOperation["state"], extra: Partial<EarnOperation> = {}): EarnOperation {
  return {
    operationId: "3f9a0000-0000-4000-8000-000000000001",
    productId: "stablecoin-savings-usdc",
    kind: "deposit",
    route: "direct",
    signer: "client",
    state,
    isTestnet: true,
    walletId: "7c1e0000-0000-4000-8000-000000000001",
    walletAddress: "0x2f4B000000000000000000000000000000000001",
    chain: "sepolia",
    chainId: 11155111,
    assetAddress: "0x0000000000000000000000000000000000000003",
    amount: "100000000000000000000",
    withdrawAll: false,
    quote: {},
    txHashes: [],
    failureCode: null,
    signing: null,
    createdAt: "2026-12-04T10:00:00.000Z",
    updatedAt: "2026-12-04T10:00:00.000Z",
    broadcastAt: null,
    completedAt: null,
    failedAt: null,
    homeCurrency: "EUR",
    sourceAsset: "EURe",
    ...extra,
  };
}

const signing = (round: number, moreRounds: boolean, steps: EarnSigningStep[]) => ({
  walletAddress: "0x2f4B000000000000000000000000000000000001",
  expiresAt: "2026-12-04T10:16:00.000Z",
  round,
  moreRounds,
  steps,
});

/** A signer that answers a fixed signature (y parity 1) and records the digests it signed. */
function recordingSigner(answer: unknown = { r: R, s: S, yParity: 1 }) {
  const signed: string[] = [];
  const signer: EarnSigner = {
    signDigest: (d) => {
      signed.push(d);
      return answer as never;
    },
  };
  return { signer, signed };
}

const deposit = { productId: "stablecoin-savings-usdc", amount: "100000000000000000000", isTestnet: true, sourceAsset: "EURe" as const };
const noWait = { sleep: async () => {}, idempotencyKey: "dep-1" };

describe("aurea.earn", () => {
  it("is the generated EarnApi with the savings vault's calls", () => {
    const { user } = fakeApi([]);
    expect(user.earn).toBeInstanceOf(EarnApi);
    expect(user.earn).toBe(user.earn);
    for (const name of ["earnOperationContinue", "earnRedemptionCancel", "earnPositionHistory", "earnEligibilityGet", "earnEligibilityPut", "earnSandboxSimulate", "depositAndWait", "signAndWait"]) {
      expect(typeof (user.earn as unknown as Record<string, unknown>)[name]).toBe("function");
    }
  });

  it("signs the new routes like the other Earn routes: the user's token and the tenant's signature", () => {
    expect(isSignedRoute("PUT", "/v1/earn/users/u1/eligibility")).toBe(true);
    expect(isSignedRoute("POST", "/v1/sandbox/earn/operations/o1/simulate")).toBe(true);
    expect(takesNoAccessToken("POST", "/v1/sandbox/earn/operations/o1/simulate")).toBe(false);
    expect(takesNoAccessToken("PUT", "/v1/earn/users/u1/eligibility")).toBe(false);
    expect(takesServerTokenHeader("/v1/sandbox/earn/operations/o1/simulate")).toBe(true);
  });

  it("calls continue, cancel, history, eligibility and the sandbox on their paths", async () => {
    const { user, calls } = fakeApi([
      [200, operation("submitted")],
      [201, operation("submitted", { kind: "withdrawal_cancel" })],
      [200, { productId: "stablecoin-savings-usdc", environment: "testnet", from: "2026-12-01", to: "2026-12-02", homeCurrency: "EUR", points: [] }],
      [200, { userId: "u1", productId: "stablecoin-savings-usdc", environment: "mainnet", facts: null, source: null, attestedAt: null, verdict: { status: "missing", fields: ["residenceCountry"] } }],
      [200, { userId: "u1", productId: "stablecoin-savings-usdc", environment: "mainnet", facts: null, source: "self_declared", attestedAt: null, verdict: { status: "eligible" } }],
      [200, { operationId: "o1", outcome: "paid", changed: true, operation: { state: "action_required", failureCode: null, actionRequired: { reason: "return_leg_ready" } }, legs: [], redemption: null }],
    ]);
    await user.earn.earnOperationContinue("o1", { choice: "return" }, { idempotencyKey: "c-1" });
    await user.earn.earnRedemptionCancel("r1", { idempotencyKey: "x-1" });
    const history = await user.earn.earnPositionHistory("stablecoin-savings-usdc", { from: "2026-12-01", to: "2026-12-02", isTestnet: true });
    const verdict = await user.earn.earnEligibilityGet("u1", { productId: "stablecoin-savings-usdc" });
    const facts = { residenceCountry: "IT", nationalities: ["IT"], taxResidences: ["IT"], isUsPerson: false };
    await user.earn.earnEligibilityPut("u1", facts);
    const simulated = await user.earn.earnSandboxSimulate("o1", "paid");

    expect(calls.map((c) => `${c.method} ${c.path}`)).toEqual([
      "POST /v1/earn/operations/o1/continue",
      "POST /v1/earn/redemptions/r1/cancel",
      "GET /v1/earn/positions/stablecoin-savings-usdc/history?from=2026-12-01&to=2026-12-02&isTestnet=true",
      "GET /v1/earn/users/u1/eligibility?productId=stablecoin-savings-usdc",
      "PUT /v1/earn/users/u1/eligibility",
      "POST /v1/sandbox/earn/operations/o1/simulate",
    ]);
    expect(calls[0].body).toEqual({ choice: "return" });
    expect(calls[0].headers["idempotency-key"]).toBe("c-1");
    expect(calls[1].body).toEqual({});
    expect(calls[4].body).toEqual(facts);
    expect(calls[5].body).toEqual({ outcome: "paid" });
    for (const call of calls) {
      expect(call.headers.authorization).toBe("Bearer EXAMPLE_token");
      expect(call.headers["x-tenant-api-key"]).toBe(apiKey);
      expect(call.headers["x-signature"]).toMatch(/^[0-9a-f]{64}$/);
    }
    expect(history.points).toEqual([]);
    expect(verdict.verdict.status).toBe("missing");
    expect(simulated.operation.state).toBe("action_required");
  });
});

describe("earn.depositAndWait()", () => {
  it("signs one round, sends it, then reads the operation until it is completed", async () => {
    const { user, calls } = fakeApi([
      [201, operation("submitted", { signing: signing(1, false, [step(0), step(1)]) })],
      [200, operation("broadcast", { txHashes: ["0x1"] })],
      [200, operation("waiting_network")],
      [200, operation("completed")],
    ]);
    const { signer, signed } = recordingSigner();
    const updates: string[] = [];
    const done = await user.earn.depositAndWait(deposit, signer, { ...noWait, onUpdate: (op) => updates.push(op.state) });

    expect(done.state).toBe("completed");
    expect(signed).toEqual([digest(1), digest(2)]);
    expect(updates).toEqual(["submitted", "broadcast", "waiting_network", "completed"]);
    expect(calls.map((c) => `${c.method} ${c.path} ${c.headers["idempotency-key"] ?? "-"}`)).toEqual([
      "POST /v1/earn/deposits dep-1",
      "POST /v1/earn/operations/3f9a0000-0000-4000-8000-000000000001/broadcast dep-1-r1",
      "GET /v1/earn/operations/3f9a0000-0000-4000-8000-000000000001 -",
      "GET /v1/earn/operations/3f9a0000-0000-4000-8000-000000000001 -",
    ]);
    expect(calls[0].body).toEqual(deposit);
    expect(calls[1].body).toEqual({ signatures: [{ v: "0x1", r: R, s: S }, { v: "0x1", r: R, s: S }] });
  });

  it("signs the second round the broadcast answers, without a new tap", async () => {
    const typed = step(0, {
      purpose: "permit",
      signKind: "typed_data",
      typedData: {
        domain: { name: "USD Coin", version: "2", chainId: 1 },
        types: { EIP712Domain: [{ name: "name", type: "string" }], Permit: [{ name: "owner", type: "address" }] },
        primaryType: "Permit",
        message: { owner: "0x2f4B000000000000000000000000000000000001" },
      },
      round: 2,
      legSeq: 3,
    });
    const { user, calls } = fakeApi([
      [201, operation("submitted", { signing: signing(1, true, [step(0, { round: 1 })]) })],
      [200, operation("submitted", { signing: signing(2, false, [typed, step(1, { round: 2 })]) })],
      [200, operation("completed")],
    ]);
    const seenTypes: string[][] = [];
    const signer: EarnSigner = {
      signDigest: () => `${R}${S.slice(2)}1b`, // 65-byte hex, v 27
      signTypedData: (data) => {
        seenTypes.push(Object.keys(data.types));
        return { r: R, s: S, v: 28 };
      },
    };
    const done = await user.earn.depositAndWait(deposit, signer, noWait);

    expect(done.state).toBe("completed");
    expect(calls.map((c) => `${c.method} ${c.path.split("/").pop()} ${c.headers["idempotency-key"] ?? "-"}`)).toEqual([
      "POST deposits dep-1",
      "POST broadcast dep-1-r1",
      "POST broadcast dep-1-r2",
    ]);
    expect(calls[1].body).toEqual({ signatures: [{ v: "0x0", r: R, s: S }] });
    expect(calls[2].body).toEqual({ signatures: [{ v: "0x1", r: R, s: S }, { v: "0x0", r: R, s: S }] });
    expect(seenTypes).toEqual([["Permit"]]);
  });

  it("answers an operation that waits for its user, and continues it with signAndWait()", async () => {
    const { user, calls } = fakeApi([
      [201, operation("submitted", { signing: signing(1, false, [step(0)]) })],
      [200, operation("broadcast")],
      [200, operation("action_required", { actionRequired: { reason: "partial_fund", since: "2026-12-04T10:05:00.000Z" } })],
      [200, operation("submitted", { signing: signing(1, false, [step(4)]) })],
      [200, operation("completed")],
    ]);
    const { signer, signed } = recordingSigner();
    const waiting = await user.earn.depositAndWait(deposit, signer, noWait);
    expect(waiting.state).toBe("action_required");
    expect(waiting.actionRequired?.reason).toBe("partial_fund");

    const next = await user.earn.earnOperationContinue(waiting.operationId, { choice: "invest" }, { idempotencyKey: "cont-1" });
    const done = await user.earn.signAndWait(next, signer, { ...noWait, idempotencyKey: "cont-1" });
    expect(done.state).toBe("completed");
    expect(signed).toEqual([digest(1), digest(5)]);
    expect(calls.at(-1)?.headers["idempotency-key"]).toBe("cont-1-r1");
  });

  it("follows a custodial deposit without signing anything", async () => {
    const { user, calls } = fakeApi([[201, operation("completed", { signer: "server" })]]);
    const { signer, signed } = recordingSigner();
    const done = await user.earn.depositAndWait(deposit, signer, noWait);
    expect(done.state).toBe("completed");
    expect(signed).toEqual([]);
    expect(calls).toHaveLength(1);
  });

  it("throws EarnOperationFailedError for a failed or expired operation", async () => {
    const { user } = fakeApi([
      [201, operation("submitted", { signing: signing(1, false, [step(0)]) })],
      [200, operation("broadcast")],
      [200, operation("failed", { failureCode: "fund_refunded" })],
    ]);
    const error = await user.earn.depositAndWait(deposit, recordingSigner().signer, noWait).catch((e) => e);
    expect(error).toBeInstanceOf(EarnOperationFailedError);
    expect(error.operation.failureCode).toBe("fund_refunded");
    expect(error.message).toContain("fund_refunded");
  });

  it("throws the API's refusal as a typed error, with its code", async () => {
    const { user, calls } = fakeApi([
      [201, operation("submitted", { signing: signing(1, false, [step(0)]) })],
      [409, { statusCode: 409, error: "ConflictError", message: "This operation needs a confirmation from you before it can go on.", details: { code: "EARN_OPERATION_ACTION_REQUIRED" } }],
    ]);
    const error = await user.earn.depositAndWait(deposit, recordingSigner().signer, noWait).catch((e) => e);
    expect(error).toBeInstanceOf(AureaConflictError);
    expect(error.code).toBe("EARN_OPERATION_ACTION_REQUIRED");
    expect(calls).toHaveLength(2);
  });

  it("throws EarnOperationTimeoutError when the operation is still under way at the deadline", async () => {
    const { user } = fakeApi([
      [201, operation("submitted", { signing: signing(1, false, [step(0)]) })],
      [200, operation("broadcast")], // the broadcast's answer
      [200, operation("broadcast")], // read at 1,000 ms
      [200, operation("broadcast")], // read at 2,000 ms: past the deadline
    ]);
    let now = 0;
    const spy = vi.spyOn(Date, "now").mockImplementation(() => now);
    try {
      const sleep = async (ms: number) => {
        now += ms;
      };
      const error = await user.earn
        .depositAndWait(deposit, recordingSigner().signer, { idempotencyKey: "dep-1", sleep, pollIntervalMs: 1000, timeoutMs: 1500 })
        .catch((e) => e);
      expect(error).toBeInstanceOf(EarnOperationTimeoutError);
      expect(error.operation.state).toBe("broadcast");
    } finally {
      spy.mockRestore();
    }
  });

  it("refuses a step whose digest is not the transaction hash, and sends nothing", async () => {
    const { user, calls } = fakeApi([[201, operation("submitted", { signing: signing(1, false, [step(0, { digestToSign: digest(9) })]) })]]);
    await expect(user.earn.depositAndWait(deposit, recordingSigner().signer, noWait)).rejects.toThrow(/differ/);
    expect(calls).toHaveLength(1);
  });

  it("refuses a bad Idempotency-Key base before calling", async () => {
    const { user, calls } = fakeApi([]);
    await expect(user.earn.depositAndWait(deposit, recordingSigner().signer, { idempotencyKey: "not a key" })).rejects.toThrow(TypeError);
    expect(calls).toHaveLength(0);
  });
});

describe("toEarnSignature()", () => {
  it("writes v as the y parity", () => {
    expect(toEarnSignature({ r: R, s: S, v: 27 }).v).toBe("0x0");
    expect(toEarnSignature({ r: R, s: S, v: 28n }).v).toBe("0x1");
    expect(toEarnSignature({ r: R, s: S, v: "0x1c" }).v).toBe("0x1");
    expect(toEarnSignature({ r: R, s: S, v: "1b" }).v).toBe("0x0");
    expect(toEarnSignature({ r: R, s: S, yParity: 1, v: 28 }).v).toBe("0x1");
    expect(toEarnSignature(`${R}${S.slice(2)}00`)).toEqual({ v: "0x0", r: R, s: S });
    expect(toEarnSignature(`${R.toUpperCase().replace("0X", "0x")}${S.slice(2)}01`).r).toBe(R);
  });

  it("refuses what the API would refuse", () => {
    expect(() => toEarnSignature({ r: R, s: S, v: 29 })).toThrow(/v is 0, 1, 27 or 28/);
    expect(() => toEarnSignature({ r: R, s: S, v: "0x27" })).toThrow(TypeError);
    expect(() => toEarnSignature({ r: R, s: S })).toThrow(/v or yParity/);
    expect(() => toEarnSignature({ r: "0x12", s: S, v: 0 })).toThrow(/64 hex/);
    expect(() => toEarnSignature("0x1234")).toThrow(/65 bytes/);
  });
});

describe("earn minimums", () => {
  it("reads the below-minimum refusal of a quote, with the minimum that goes through", async () => {
    const minimum = { asset: "EURe", chainId: 100, decimals: 18, amount: "11600000000000000000", currency: "EUR" };
    const { user } = fakeApi([
      [400, {
        statusCode: 400,
        error: "BadRequestError",
        message: "This amount is below the smallest withdrawal the network costs allow. Withdraw at least the minimum.",
        details: { code: "EARN_AMOUNT_OUT_OF_LIMITS", reason: "below_network_minimum", side: "withdrawal", limit: "withdrawal_minimum", minimum, minimumEur: "11.60" },
      }],
      [400, { statusCode: 400, error: "BadRequestError", message: "Above the limit.", details: { code: "EARN_AMOUNT_OUT_OF_LIMITS", limit: "max" } }],
    ]);
    const quote = { productId: "stablecoin-savings-usdc", side: "withdrawal" as const, amount: "1000000000000000000", sourceAsset: "EURe" as const };
    const refused = await user.earn.earnQuote(quote).catch((e: unknown) => e);
    expect(earnBelowMinimumOf(refused)).toEqual({
      code: "EARN_AMOUNT_OUT_OF_LIMITS", reason: "below_network_minimum", side: "withdrawal", limit: "withdrawal_minimum", minimum, minimumEur: "11.60",
    });
    const other = await user.earn.earnQuote(quote).catch((e: unknown) => e);
    expect(earnBelowMinimumOf(other)).toBeNull();
    expect(earnBelowMinimumOf(new Error("x"))).toBeNull();
  });

  it("types the savings vault's minimums on the products", () => {
    const limits: import("../src/index").EarnProductMinimums = { minDepositEur: "4.90", minWithdrawEur: null, minimumsBasis: "no_native" };
    const source: import("../src/index").EarnSourceAssetMinimums = { minDepositAmount: "4900000000000000000", minWithdrawAmount: null };
    expect(limits.minimumsBasis).toBe("no_native");
    expect(source.minDepositAmount).toBe("4900000000000000000");
  });
});

describe("earn.signAndWait(): a withdrawal is one action of the user", () => {
  const OP = "3f9a0000-0000-4000-8000-000000000001";
  const outcome = (overall: NonNullable<EarnOperation["outcome"]>["overall"], extra: Partial<NonNullable<EarnOperation["outcome"]>> = {}) => ({
    overall,
    final: overall === "completed" || overall === "failed",
    automatic: false,
    actionReason: null,
    failureReason: null,
    fundsAt: { asset: "position", chainId: 1 },
    ...extra,
  });
  const withdrawal = (state: EarnOperation["state"], extra: Partial<EarnOperation> = {}) =>
    operation(state, { kind: "withdrawal", route: "secondary_market", ...extra });
  const broadcasting = withdrawal("broadcast", { outcome: outcome("in_progress") });
  const paid = withdrawal("action_required", {
    actionRequired: { reason: "return_leg_ready", since: "2026-12-06T08:00:00.000Z", automatic: true },
    outcome: outcome("in_progress", { automatic: true, fundsAt: { asset: "USDC", chainId: 1 } }),
  });
  const wayBack = (confirmed: boolean) =>
    withdrawal("submitted", {
      actionRequired: null,
      signing: { ...signing(1, false, [step(7, { purpose: "return", round: 1, legSeq: 3 })]), confirmed },
      outcome: outcome("awaiting_signature", { automatic: confirmed, fundsAt: { asset: "USDC", chainId: 1 } }),
    });
  const done = withdrawal("completed", { outcome: outcome("completed", { fundsAt: { asset: "EURe", chainId: 100 } }) });
  const route = (c: Call) => `${c.method} ${c.path.replace(`/v1/earn/operations/${OP}`, "op")} ${c.headers["idempotency-key"] ?? "-"}`;
  const wait = { sleep: async () => {}, idempotencyKey: "wd-1" };

  it("continues the paid withdrawal by itself, signs the confirmed round and follows it to completed", async () => {
    const { user, calls } = fakeApi([
      [200, paid],
      [200, wayBack(true)],
      [200, withdrawal("broadcast", { outcome: outcome("in_progress", { fundsAt: { asset: "USDC", chainId: 1 } }) })],
      [200, done],
    ]);
    const { signer, signed } = recordingSigner();
    const seen: string[] = [];
    const result = await user.earn.signAndWait(broadcasting, signer, { ...wait, onUpdate: (op) => seen.push(op.outcome?.overall ?? op.state) });

    expect(result.state).toBe("completed");
    expect(result.outcome).toEqual(done.outcome);
    expect(signed).toEqual([digest(8)]);
    expect(calls.map(route)).toEqual([
      "GET op -",
      "POST op/continue wd-1-c1",
      "POST op/broadcast wd-1-c1-r1",
      "GET op -",
    ]);
    expect(calls[1].body).toEqual({});
    expect(seen).toEqual(["in_progress", "in_progress", "awaiting_signature", "in_progress", "completed"]);
  });

  it("answers a round the user did not confirm, then signs it when the caller hands it back", async () => {
    const { user, calls } = fakeApi([[200, wayBack(false)], [200, done]]);
    const { signer, signed } = recordingSigner();
    const round = await user.earn.signAndWait(paid, signer, wait);

    expect(round.state).toBe("submitted");
    expect(round.signing?.confirmed).toBe(false);
    expect(round.outcome?.overall).toBe("awaiting_signature");
    expect(signed).toEqual([]);
    expect(calls.map(route)).toEqual(["POST op/continue wd-1-c1"]);

    // The user saw the new amounts and agreed: the caller signs that round.
    const result = await user.earn.signAndWait(round, signer, { ...wait, idempotencyKey: "wd-2" });
    expect(result.outcome?.final).toBe(true);
    expect(signed).toEqual([digest(8)]);
    expect(calls.map(route).slice(1)).toEqual(["POST op/broadcast wd-2-r1"]);
  });

  it("reads the operation and signs the round it carries when Continue answers 409 while a round is open", async () => {
    const { user, calls } = fakeApi([
      [409, { statusCode: 409, error: "ConflictError", message: "This operation does not need anything from you now.", details: { code: "EARN_OPERATION_NOT_AWAITING_ACTION", state: "submitted" } }],
      [200, wayBack(true)],
      [200, done],
    ]);
    const { signer, signed } = recordingSigner();
    const result = await user.earn.signAndWait(paid, signer, wait);

    expect(result.state).toBe("completed");
    expect(signed).toEqual([digest(8)]);
    expect(calls.map(route)).toEqual(["POST op/continue wd-1-c1", "GET op -", "POST op/broadcast wd-1-c1-r1"]);
  });

  it("does not continue with autoContinue: false, nor an operation that waits for its user", async () => {
    const { user, calls } = fakeApi([]);
    const { signer } = recordingSigner();
    expect(await user.earn.signAndWait(paid, signer, { ...wait, autoContinue: false })).toBe(paid);
    const resign = withdrawal("action_required", {
      actionRequired: { reason: "resign_needed", since: "2026-12-06T08:00:00.000Z", automatic: false },
      outcome: outcome("action_required", { actionReason: "resign_needed" }),
    });
    expect(await user.earn.signAndWait(resign, signer, wait)).toBe(resign);
    expect(calls).toEqual([]);
  });

  it("keeps following a standard withdrawal while it is broadcast, and stops on outcome.final", async () => {
    const failed = withdrawal("failed", { failureCode: "EARN_REDEMPTION_FAILED", outcome: outcome("failed", { failureReason: "EARN_REDEMPTION_FAILED" }) });
    const { user, calls } = fakeApi([[200, broadcasting], [200, broadcasting], [200, failed]]);
    const { signer } = recordingSigner();
    await expect(user.earn.signAndWait(broadcasting, signer, wait)).rejects.toBeInstanceOf(EarnOperationFailedError);
    expect(calls.map(route)).toEqual(["GET op -", "GET op -", "GET op -"]);
  });

  it("lets a non-409 Continue refusal through", async () => {
    const { user } = fakeApi([[409, { statusCode: 409, error: "ConflictError", message: "x", details: { code: "EARN_OPERATION_ACTION_REQUIRED" } }]]);
    const { signer } = recordingSigner();
    await expect(user.earn.signAndWait(paid, signer, wait)).rejects.toBeInstanceOf(AureaConflictError);
  });
});
