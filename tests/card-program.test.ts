import { describe, expect, it } from "vitest";
import {
  Aurea,
  CardProgramApi,
  Configuration,
  V1CardProgramEurAccountLinkSafePostRequestToJSON,
  V1CardProgramEurAccountLinkWalletPostRequestToJSON,
  type V1CardProgramEurAccountLinkSafePostRequest,
} from "../src/index";

/** The card program: the neutral calls, and the deprecated 0.4.x names that still work. */
describe("card program", () => {
  const recorder = () => {
    const seen: Array<{ method: string; path: string; search: string; headers: Headers; body: unknown }> = [];
    const fetch = async (url: string, init?: RequestInit) => {
      const u = new URL(url);
      const body = typeof init?.body === "string" ? JSON.parse(init.body) : null;
      seen.push({ method: init?.method ?? "GET", path: u.pathname, search: u.search, headers: new Headers(init?.headers), body });
      const answer = u.pathname.endsWith("/link-wallet") ? { success: true } : { address: "0xEXAMPLE", deployed: true };
      return new Response(JSON.stringify(answer), { status: 200, headers: { "content-type": "application/json" } });
    };
    return { seen, fetch };
  };

  it("aurea.cardProgram is the class with the deprecated calls", () => {
    const user = new Aurea({ accessToken: "EXAMPLE", fetch: recorder().fetch });
    expect(user.cardProgram).toBeInstanceOf(CardProgramApi);
    expect(typeof user.cardProgram.v1CardProgramSafeConfigGet).toBe("function");
  });

  it("links the EUR account under the old and the neutral name, on the neutral path", async () => {
    const { seen, fetch } = recorder();
    const user = new Aurea({ accessToken: "EXAMPLE", fetch });
    const body: V1CardProgramEurAccountLinkSafePostRequest = { signature: "0xSIGNATURE" };
    const old = await user.cardProgram.v1CardProgramEurAccountLinkSafePost({ v1CardProgramEurAccountLinkSafePostRequest: body });
    const neutral = await user.cardProgram.v1CardProgramEurAccountLinkWalletPost({ v1CardProgramEurAccountLinkWalletPostRequest: body });
    expect(old).toEqual({ success: true });
    expect(neutral).toEqual(old);
    expect(seen.map(({ method, path, body }) => ({ method, path, body }))).toEqual([
      { method: "POST", path: "/v1/card-program/eur-account/link-wallet", body: { signature: "0xSIGNATURE" } },
      { method: "POST", path: "/v1/card-program/eur-account/link-wallet", body: { signature: "0xSIGNATURE" } },
    ]);
    expect(V1CardProgramEurAccountLinkSafePostRequestToJSON(body)).toEqual(V1CardProgramEurAccountLinkWalletPostRequestToJSON(body));
  });

  it("reads and deploys the smart account under the old names", async () => {
    const { seen, fetch } = recorder();
    const user = new Aurea({ accessToken: "EXAMPLE", fetch });
    expect(await user.cardProgram.v1CardProgramSafeConfigGet()).toEqual({ address: "0xEXAMPLE", deployed: true });
    await user.cardProgram.v1CardProgramSafeDeployPost({ v1CardProgramSafeDeployPostRequest: { chainId: 100 } });
    await user.cardProgram.v1CardProgramSafeDeployPost();
    expect(seen.map(({ method, path }) => ({ method, path }))).toEqual([
      { method: "GET", path: "/v1/card-program/smart-account" },
      { method: "POST", path: "/v1/card-program/smart-account/deploy" },
      { method: "POST", path: "/v1/card-program/smart-account/deploy" },
    ]);
    expect(seen[1].body).toEqual({ chainId: 100 });
  });

  it("still asks the older path for a nonce", async () => {
    const { seen, fetch } = recorder();
    const user = new Aurea({ accessToken: "EXAMPLE", fetch });
    await user.cardProgram.v1CardProgramAuthNonceGet({ address: "0x0000000000000000000000000000000000000001" });
    expect(seen[0]).toMatchObject({
      method: "GET",
      path: "/v1/gnosis/auth/nonce",
      search: "?address=0x0000000000000000000000000000000000000001",
    });
    await expect(user.cardProgram.v1CardProgramAuthNonceGet({} as never)).rejects.toThrow(/address/);
  });

  it("works as a standalone class too", async () => {
    const { seen, fetch } = recorder();
    const api = new CardProgramApi(new Configuration({ basePath: "https://api.example.test", fetchApi: fetch as never }));
    await api.v1CardProgramSafeConfigGet();
    expect(seen[0]).toMatchObject({ method: "GET", path: "/v1/card-program/smart-account" });
  });
});
