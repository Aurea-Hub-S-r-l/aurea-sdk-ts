import { describe, expect, it } from "vitest";
import {
  Aurea,
  SolanaOrderFromJSON,
  V1AuthLoginPost200ResponseUser,
  V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentKindEnum,
  V1TradingSolanaOrdersIdGet200ResponseFromJSON,
  V1TradingSolanaOrdersIdGet200ResponseStateEnum,
  V1TradingSolanaOrdersQuotePostRequest,
} from "../src/index";
import type { V1QuorumRequestsIdRejectPostRequest, V1TradingSolanaOrdersIdGet200Response, V1TradingSolanaOrdersQuotePost200Response } from "../src/index";

/** 0.6.0 regenerates from today's document; code written for 0.5.x keeps compiling and calling the same way. */
describe("0.5.x calls and names", () => {
  const recorder = () => {
    const seen: Array<{ method: string; path: string; body: unknown }> = [];
    const fetch = async (url: string, init?: RequestInit) => {
      seen.push({ method: init?.method ?? "GET", path: new URL(url).pathname, body: typeof init?.body === "string" ? JSON.parse(init.body) : null });
      return new Response(JSON.stringify({}), { status: 200, headers: { "content-type": "application/json" } });
    };
    return { seen, fetch };
  };

  it("keeps the body keys 0.5.x took where operations shared a body model", async () => {
    const { seen, fetch } = recorder();
    const user = new Aurea({ apiKey: "ak_live_EXAMPLE_key", apiSecret: "as_EXAMPLE_secret", fetch, maxRetries: 0 }).withAccessToken("EXAMPLE");
    await user.lending.v1LendingPrepareSupplyPostRaw({ v1LendingSupplyPostRequest: { weiAmount: "1", isTestnet: true } });
    const reject: V1QuorumRequestsIdRejectPostRequest = { id: "q1", v1QuorumRequestsIdApprovePostRequest: { password: "EXAMPLE" } };
    await user.quorum.v1QuorumRequestsIdRejectPostRaw(reject);
    await user.trading.v1TradingSolanaOrdersQuotePostRaw({
      v1TradingSolanaOrdersQuotePostRequest: { side: "buy", asset: "TSLAx", amountIn: "1000000", isTestnet: true } as V1TradingSolanaOrdersQuotePostRequest,
    });
    expect(seen.map((c) => `${c.method} ${c.path}`)).toEqual([
      "POST /v1/lending/prepare-supply",
      "POST /v1/quorum/requests/q1/reject",
      "POST /v1/trading/solana/orders/quote",
    ]);
    expect(seen[0].body).toEqual({ weiAmount: "1", isTestnet: true });
    expect(seen[1].body).toEqual({ password: "EXAMPLE" });
    expect(seen[2].body).toMatchObject({ side: "buy", asset: "TSLAx", amountIn: "1000000" });
  });

  it("keeps the model names 0.5.x exported, as deprecated aliases of today's", () => {
    expect(V1TradingSolanaOrdersIdGet200ResponseFromJSON).toBe(SolanaOrderFromJSON);
    expect(V1TradingSolanaOrdersIdGet200ResponseStateEnum.Delivered).toBe("delivered");
    expect(V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentKindEnum.Eip1559).toBe("eip1559");
    const order = { state: "quoted" } as V1TradingSolanaOrdersQuotePost200Response;
    const same: V1TradingSolanaOrdersIdGet200Response = order; // one model now (SolanaOrder in the generated code)
    expect(same.state).toBe("quoted");
    const user: V1AuthLoginPost200ResponseUser = { id: "u1" } as V1AuthLoginPost200ResponseUser;
    expect(user.id).toBe("u1");
  });
});
