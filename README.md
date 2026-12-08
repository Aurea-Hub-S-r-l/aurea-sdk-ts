# @aureahub/sdk

TypeScript SDK for the [Aurea API](https://docs.aureahub.com): a typed method for every route the docs document,
generated from the API's OpenAPI document, with a small client around it that

- signs your server's calls with your tenant API key and secret (HMAC-SHA256, exactly as the docs describe),
- sends a user's access token on the user's calls,
- creates idempotency keys for the routes that move funds,
- throws typed errors carrying the HTTP status and the stable error code,
- walks paginated lists,
- retries only where the docs say a retry is safe.

ESM and CommonJS, with type declarations. No runtime dependencies: it uses the runtime's `fetch` and Web Crypto
(Node.js 20 or later, Deno, Bun, edge runtimes).

Documentation: [docs.aureahub.com](https://docs.aureahub.com) · the SDK page: [docs.aureahub.com/#sdk](https://docs.aureahub.com/#sdk) ·
questions: [help@aureahub.com](mailto:help@aureahub.com) (we reply within one business day).

## Install

```bash
npm install @aureahub/sdk
```

## Quickstart

From your API key to a first transaction on a test network — the same six steps as the docs'
[Quickstart](https://docs.aureahub.com/#quickstart). Run it on your server: the API secret never leaves it.

```ts
import { Aurea, idempotencyKey } from '@aureahub/sdk';

// 1. Your server signs the tenant's calls (register, sign-in, …) with your API key and secret.
const aurea = new Aurea({
  apiKey: process.env.AUREA_TENANT_API_KEY,
  apiSecret: process.env.AUREA_TENANT_API_SECRET,
});

// 2. Register a test user: the answer signs the user in.
const { accessToken } = await aurea.auth.v1AuthRegisterPost({
  v1AuthRegisterPostRequest: { username: 'quickstart_alice', email: 'alice@example.com', password: 'SecurePass123' },
});
const user = aurea.withAccessToken(accessToken!); // every other call uses the user's access token

// 3. A wallet on one of the test networks your tenant can use
const { chains } = await user.tokens.v1TokensMetaChainsGet({ isTestnet: 'true' });
const wallet = await user.wallets.v1WalletsPost({
  v1WalletsPostRequest: { chain: chains![0].id!, isTestnet: true, name: 'Quickstart' },
});

// 4. Fund wallet.address from a faucet of that test network, then read the balance
const balance = await user.wallets.v1WalletsIdBalanceGet({ id: wallet.id! });

// 5. Send 0.001 of an 18-decimal coin. Keep the key: a retry sends the same key, never a second transfer.
const key = idempotencyKey();
const tx = await user.transactions.v1TransactionsPost({
  idempotencyKey: key,
  v1TransactionsPostRequest: {
    walletId: wallet.id!,
    toAddress: '0x52908400098527886E0F7030069857D2E4169EE7',
    amount: '1000000000000000', // an integer string in the smallest unit
  },
});

// 6. Follow it to the end (in production, a webhook tells your server instead)
const status = await user.transactions.v1TransactionsIdStatusGet({ id: tx.id! });
```

Amounts you send are integer strings in a token's smallest unit; balances are decimal strings for display
([Amount Units](https://docs.aureahub.com/#amounts)). Test networks and the sandbox use the production base URL.

### The API classes

Every generated API class is a property of the client, created on first use: `aurea.auth`, `aurea.wallets`,
`aurea.transactions`, `aurea.swap`, `aurea.accounts`, `aurea.webhooks`, `aurea.agentPayments`… Method names follow
the route: `GET /v1/wallets/{id}/balance` is `wallets.v1WalletsIdBalanceGet({ id })`. Each method has a `…Raw`
twin answering the `Response` as well (headers such as `idempotency-replayed`).

Opening a customer's bank ramp account (USD, and EUR where your tenant offers it) is one API,
`aurea.bankRampAccountOpenings` (docs.aureahub.com › Guides: Bank Ramp › Open an Account):

```ts
const opening = await user.bankRampAccountOpenings.v1RampBankCustomerAccountOpeningsPost({
  v1RampBankCustomerAccountOpeningsPostRequest: { customerKind: 'business', isTestnet: true },
  idempotencyKey: idempotencyKey(), // optional: a repeat with the same key answers the first opening
});
// Show opening.nextStep as a button; follow the state with the ramp.accounts.updated event.
```

### Solana MPC wallets and stock orders

A user's Solana MPC wallet (an Ed25519 key split 2-of-3 between the device, the user's backup and the platform) and
their stock orders on Solana have typed clients, `aurea.solanaMpc` and `aurea.solanaOrders`, with the intent helper
for a signature (docs.aureahub.com › Solana MPC Wallets). The device runs the signing ceremony with the native SDK:

```ts
import { buildSolanaIntent, solanaApprovalChallenge } from '@aureahub/sdk';

const status = await user.solanaMpc.status({ isTestnet: true }); // nextStep: create_wallet | back_up | ready
const { intent, msgHashHex } = buildSolanaIntent({ message, cluster: 'devnet' }); // the serialized message's bytes
const challenge = await solanaApprovalChallenge(walletId, message); // what the user's passkey signs
const { sessionId } = await user.solanaMpc.startSign(walletId, { intent, msgHashHex, approval, wireVersion: 2, rosterStatement: true });

const [stock] = await user.solanaOrders.assets(); // symbol, mint, decimals, multiplier (mainnet)
const order = await user.solanaOrders.quote({ side: 'sell', asset: stock.mint, amountInDisplay: '0.5' }); // or amountIn (raw units)
const { sign } = await user.solanaOrders.prepare(order.id); // a sale: sign.intent and sign.msgHashHex for startSign
await user.solanaOrders.submit(order.id, { signature }); // then follow order.nextStep with get()
// A refunded sale (nextStep retry_sale) answers `retry`: quote(order.retry) sells the refunded USDC back to EURe.
```

A refusal is an `AureaApiError` with one of `SOLANA_ERROR_STATUS`' codes (`isSolanaError()`); a 403
`SOLANA_POLICY_REFUSED` names its reasons (`solanaPolicyReasons()`).

### Earn: the savings vault

`aurea.earn` is the generated class plus typed calls for the savings vault (docs.aureahub.com › Earn: Savings Vault):
`earnQuote`, `earnDeposit`, `earnWithdraw`, `earnBroadcast`, `earnOperation`, `earnOperationContinue`,
`earnRedemptionCancel`, `earnPositionHistory`, `earnEligibilityGet` / `earnEligibilityPut` and, on a test network,
`earnSandboxSimulate`. A deposit from a euro or dollar stablecoin is signed in rounds inside one tap of the user;
`depositAndWait()` signs every round through your signer, sends it, and follows the operation:

```ts
const quote = await user.earn.earnQuote({ productId: 'stablecoin-savings-usdc', side: 'deposit', amount, sourceAsset: 'EURe' });
// show quote.networkCost (the one line of network costs) and quote.invested.minimum, then:
const operation = await user.earn.depositAndWait(
  { productId: 'stablecoin-savings-usdc', amount, isTestnet: false, sourceAsset: 'EURe' },
  { signDigest: (digest) => signingKey.sign(digest) }, // 32 bytes, no prefix; or the MPC signing ceremony
);
if (operation.state === 'action_required') {
  // operation.actionRequired.reason: resign_needed | partial_fund — when the user is ready:
  const next = await user.earn.earnOperationContinue(operation.operationId, {}, { idempotencyKey: idempotencyKey() });
  await user.earn.signAndWait(next, signer);
}
```

It answers the operation once it ends or waits for its user, and throws `EarnOperationFailedError` (failed or
expired) or `EarnOperationTimeoutError` (still under way `timeoutMs` after its last round: call `signAndWait()`
again later). Every step is signed over `digestToSign`; a signer may also implement `signTypedData()` for the
typed-data steps. `v` is sent as the y parity.

A savings vault operation carries `outcome`: one value to show (`overall`: `awaiting_signature`, `in_progress`,
`action_required`, `completed` or `failed`), `final` once nothing will change, `fundsAt` (where the money is now).
The helpers stop on `outcome.final` (on the state for operations without `outcome`).

**A withdrawal is one action of the user.** A standard withdrawal stays `broadcast` while the vault pays. Once paid,
a home currency other than the vault's dollar comes back by itself: the operation waits with
`actionRequired: { reason: 'return_leg_ready', automatic: true }` (`outcome.overall` still `in_progress`), and
`signAndWait()` calls Continue itself and signs the way back without asking when the round is `signing.confirmed`.
A round that is not confirmed (the amounts changed) is answered to you: show the new amounts, then sign it.

```ts
const withdrawal = await user.earn.earnWithdraw({ productId: 'stablecoin-savings-usdc', amount: 'max', isTestnet: false });
const result = await user.earn.signAndWait(withdrawal, signer); // the user's one confirmation, then nothing to tap
if (result.outcome?.final) {
  showDone(result.outcome.fundsAt); // completed, back in the home currency
} else if (result.signing && result.signing.confirmed === false) {
  if (await askWithNewAmounts(result)) await user.earn.signAndWait(result, signer);
}
```

While a round is open, Continue answers 409 `EARN_OPERATION_NOT_AWAITING_ACTION`; `signAndWait()` then reads the
operation and signs the round it carries. `autoContinue: false` answers the waiting operation instead.

Every deposit and withdrawal has a smallest amount the network costs allow, for the user's wallet. Show it before the
user types: `GET /v1/earn/products` answers `limits.minDepositEur` / `limits.minWithdrawEur` (euro) and, per
stablecoin, `sourceAssets[].minDepositAmount` / `minWithdrawAmount` (its smallest unit). Below it, a quote, deposit or
withdrawal answers 400 `EARN_AMOUNT_OUT_OF_LIMITS`; `earnBelowMinimumOf()` reads the minimum that goes through:

```ts
try {
  await user.earn.earnQuote({ productId: 'stablecoin-savings-usdc', side: 'deposit', amount, sourceAsset: 'EURe' });
} catch (error) {
  const below = earnBelowMinimumOf(error); // null for any other error
  if (!below) throw error;
  offerMinimum(below.minimum.amount, below.minimumEur); // in the asset the user named; minimumEur may be null
}
```

A route newer than this SDK, or one you prefer to call by its path:

```ts
const answer = await user.request('GET', '/v1/wallets/', { query: { limit: 50 } });
await user.request('POST', '/v1/transactions/', { body: { walletId, toAddress, amount }, idempotencyKey: key });
```

## Request signing

The routes that check your tenant's signature are signed for you, on every attempt (a signature is accepted once):
registration and sign-in, `GET /v1/tenant/public`, and the others the docs list under
[Authentication › Credentials by Route](https://docs.aureahub.com/#authentication). A signed request carries:

| Header | Value |
| --- | --- |
| `x-tenant-api-key` | Your tenant API key |
| `x-timestamp` | Unix time in seconds; within 300 seconds of the server's clock |
| `x-signature` | `hex(HMAC-SHA256(API secret, METHOD + "\n" + PATH with query + "\n" + TIMESTAMP + "\n" + hex(SHA-256(body))))` |

To sign a request you send yourself:

```ts
import { signRequest } from '@aureahub/sdk';

const body = JSON.stringify({ username: 'alice', password: 'SecurePass123' });
const headers = await signRequest({ method: 'POST', path: '/v1/auth/login', body, apiKey, apiSecret });
await fetch('https://api.aureahub.com/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...headers },
  body, // the same string that was signed
});
```

The client refuses the API secret in a browser page. Keep it on your server; the user's apps call with the user's
access token.

## Server credentials

A tenant can sign its server's calls with a **server credential** instead of the API key and secret: a P-256 key pair
you generate, whose public key you register in the console (Developers › Server credentials). Each request then
carries a **server token**, an ES256 JWS valid for that request only. A tenant on the institutional security profile
must sign this way: its API answers `401 SERVER_TOKEN_REQUIRED` to HMAC. The guide:
[Server credentials](https://docs.aureahub.com/#server-credentials).

```ts
import { readFileSync } from 'node:fs';
import { Aurea } from '@aureahub/sdk';

const aurea = new Aurea({
  serverToken: {
    kid: process.env.AUREA_SERVER_CREDENTIAL_ID,           // the credential id the console shows
    privateKey: readFileSync('/run/secrets/aurea-server-key.pem', 'utf8'), // PKCS#8 PEM, a JWK, a KeyObject or a CryptoKey
  },
});
const { accessToken } = await aurea.auth.v1AuthLoginPost({ v1AuthLoginPostRequest: { username, password } });
const user = aurea.withAccessToken(accessToken!);          // Earn, Lending, tokenized assets: signed as well
```

The client signs a new token for every request and every retry, and puts it where the API reads it:
`Authorization: Bearer <token>` on the routes your tenant's signature alone opens, `X-Aurea-Server-Token` on the routes
where `Authorization` is the signed-in user's (Earn, Lending, tokenized assets). It never sends the HMAC headers with
it: `apiSecret` and `serverToken` together are refused (the API would answer `400 SERVER_AUTH_SCHEMES_CONFLICT`).

To sign a request you send yourself:

```ts
import { createServerTokenSigner } from '@aureahub/sdk';

const signer = createServerTokenSigner({ kid, privateKey });
const body = JSON.stringify({ username: 'alice', password: 'SecurePass123' });
const token = await signer.sign({ method: 'POST', path: '/v1/auth/login', body }); // the exact path, query and body sent
await fetch('https://api.aureahub.com/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  body,
});
```

| Part | Value |
| --- | --- |
| header | `{"alg":"ES256","typ":"aurea-server+jwt","kid":"<credential id>"}` (these three members only) |
| `uri` | `"<METHOD> <path and query exactly as sent>"`, e.g. `"GET /v1/tenant/public?lang=en"` |
| `bodyHash` | unpadded base64url of SHA-256 of the exact body bytes (of the empty string when there is none) |
| `nonce` | 16–128 characters of `A-Z a-z 0-9 _ -`, never used twice (the signer uses 32 random bytes) |
| `iat`, `exp` | Unix seconds; `exp` at most 30 seconds after `iat` |
| signature | ECDSA P-256 / SHA-256 over `base64url(header).base64url(payload)`, as r‖s (64 bytes) |

`isServerAuthError(err)` tells a refused token (`err.code` one of `SERVER_TOKEN_*`, `SERVER_CREDENTIAL_*`,
`SERVER_AUTH_SCHEMES_CONFLICT`, `TEST_ONLY_CREDENTIAL`), and `SERVER_AUTH_NEXT_STEPS[err.code]` says what to do.

## Errors

A non-2xx answer throws an `AureaApiError` — one subclass per kind — with what the docs tell you to branch on:

```ts
import { AureaApiError, AureaRateLimitError } from '@aureahub/sdk';

try {
  await user.transactions.v1TransactionsPost({ idempotencyKey: key, v1TransactionsPostRequest: request });
} catch (err) {
  if (err instanceof AureaApiError) {
    err.status;     // branch on this first
    err.code;       // the stable code (details.code, else code), or null: 'IDEMPOTENCY_IN_PROGRESS', 'WALLET_FROZEN'…
    err.details;    // validation problems and ids, when returned
    err.requestId;  // X-Request-ID: quote it to help@aureahub.com
    if (err instanceof AureaRateLimitError) err.retryAfterSeconds;
  }
  throw err;
}
```

| Status | Class |
| --- | --- |
| 400, 422 | `AureaValidationError` |
| 401 | `AureaAuthenticationError` (on the sign-in routes the code is read from `WWW-Authenticate`) |
| 403 | `AureaPermissionError` |
| 404 | `AureaNotFoundError` |
| 409 | `AureaConflictError` |
| 410 | `AureaGoneError` |
| 413 | `AureaPayloadTooLargeError` |
| 423 | `AureaLockedError` |
| 429 | `AureaRateLimitError` |
| 5xx | `AureaServerError` |

`AureaConnectionError`: no answer came (network failure or timeout). `AureaConfigurationError`: the client cannot
make the call as configured (for example a signed route without the API secret). All of them extend `AureaError`.

Typed codes: `isServerAuthError()`, `isServerCredentialError()` and `isWalletProtectionError()` narrow `err.code` to
the server token and credential codes, and to `CUSTODY_TIER_NOT_READY` (409), `MPC_CUSTODY_TIER_NOT_READY` (503: the
tenant's key protection level is not available yet; nothing was created, try again later) and
`MPC_WALLET_BACKUP_REQUIRED` (409: the user keeps the wallet's backup first; `details.walletId`, `details.nextStep`).
Show `message` to a developer; never parse it. The codes: [Errors & Codes](https://docs.aureahub.com/#errors).

## Idempotency

The money routes take an `Idempotency-Key` ([Idempotency](https://docs.aureahub.com/#idempotency)). Create one key
per operation with `idempotencyKey()`, store it with the pending operation, and send the same key with the same
request on every retry: the first answer comes back, never a second operation. `wasReplayed(response)` tells you
when an answer is the stored one.

## Step-up headers

The bank ramp's money out is confirmed with the customer's passkey step-up when Aurea asks for it, in the
`x-aurea-step-up` header ([Passkeys & Step-Up](https://docs.aureahub.com/#guide-passkeys)): `bank_ramp.payout` for
`bankRampUsdAccounts.v1RampBankCustomerAccountsPayoutsPost()`, `v1RampBankCustomerAccountsWalletTransfersPost()`
(`to_wallet`, or with `payout`), the local rails' off-ramps and withdrawals, a desk order confirmed with a beneficiary
and the bank ramp payouts; `bank_ramp.destination_change` for a pay-in that moves an existing virtual account to
another address. Each of these methods takes it as the optional `xAureaStepUp` parameter:

```ts
await user.bankRampUsdAccounts.v1RampBankCustomerAccountsPayoutsPost({
  idempotencyKey: key,
  xAureaStepUp: stepUpToken,
  v1RampBankCustomerAccountsPayoutsPostRequest: { beneficiaryId, amount: '500.00', isTestnet: true },
});
```

The local rails' off-ramps and withdrawals (`bankRampLocal.v1RampBankCustomerOfframpsPost()`,
`v1RampBankCustomerWithdrawalsPost()`) and the desk order's confirmation
(`bankRampDesk.v1RampBankCustomerDeskOrdersIdConfirmPost()`) have no `idempotencyKey` parameter: send their key with
`withIdempotencyKey(key)` in the method's last argument, which keeps `xAureaStepUp`:

```ts
await user.bankRampLocal.v1RampBankCustomerWithdrawalsPost(
  { xAureaStepUp: stepUpToken, v1RampBankCustomerWithdrawalsPostRequest: withdrawal },
  withIdempotencyKey(key),
);
```

The 0.2.0 way — the header in the method's last argument, in the function form — still works; given both, the
function form's value is sent. A plain object there (`{ headers: { … } }`) replaces every header the SDK set,
`x-aurea-step-up` and `Idempotency-Key` included: always use the function form.

A token is used once. Every one of these routes checks it inside the Idempotency-Key's call, so a retry of an answered
request is replayed without one — except `bankRampPayout.v1RampBankPayoutPayoutsPost()`, which checks it before the
key: there a retry needs a **new** token, or it is refused with 403 `STEP_UP_INVALID`. So the client does not retry
that call when it carries a token (except after a `429`, answered before the route runs): after no answer it throws
`AureaConnectionError`, after a 502–504 the typed error. Ask the user for a new step-up and send it again with the new
token and the **same** Idempotency-Key: if the first request ran, its answer comes back.

## Retries

The client retries, at most `maxRetries` times (default 2), only where a retry cannot run anything twice:

- `429`: after `retry-after` seconds;
- `409` `IDEMPOTENCY_IN_PROGRESS`: a moment later, with the same key;
- `502`, `503`, `504` and a request that got no answer: for `GET`, or for a request that carries an `Idempotency-Key`.

A `POST` without a key is never sent again: check whether it went through first. `409`
`IDEMPOTENCY_OUTCOME_UNKNOWN`, `423`, `500` and the other `4xx` are never retried. Set `maxRetries: 0` to turn
retries off, `timeoutMs` (default 60,000) for each attempt's timeout.

## Pagination

List routes use one of three styles ([Pagination](https://docs.aureahub.com/#pagination)); each helper yields the
items one by one:

```ts
import { paginateOffset, paginatePages, paginateSkip } from '@aureahub/sdk';

for await (const wallet of paginateOffset((p) => user.wallets.v1WalletsGet(p), { limit: 100 })) { /* limit + offset */ }
for await (const tx of paginatePages((p) => user.transactions.v1TransactionsGet(p), { limit: 100 })) { /* page + limit */ }
for await (const n of paginateSkip((p) => user.notifications.v1NotificationsInboxGet(p))) { /* limit + skip */ }
```

## Options

```ts
new Aurea({
  apiKey, apiSecret,          // your server's tenant credentials (signed routes, HMAC)
  serverToken,                // or a server credential: { kid, privateKey } or createServerTokenSigner(...)
  accessToken,                // a user's token, or () => a fresh one (called before each call)
  baseUrl,                    // default https://api.aureahub.com
  maxRetries: 2, timeoutMs: 60_000, maxRetryDelayMs: 60_000,
  fetch,                      // your own fetch
  headers,                    // sent with every call
});
```

## Versions

The SDK is generated from the production OpenAPI document
([https://api.aureahub.com/v1/docs/json](https://api.aureahub.com/v1/docs/json)) for the routes
docs.aureahub.com documents, with the API's neutral names: the bank ramp's `bankRampStatus`, `bankRampDepositId`…,
the EUR account's `eurAccountIban`…, the `<field>Neutral` values (`typeNeutral`…), and the routes `/v1/lending/*`
(`aurea.lending`) and `/v1/cards/*` (`aurea.cards`). The bank ramp's USD account per customer is one class, `aurea.bankRampUsdAccounts`:
the account and its opening, profile and terms, beneficiaries, invoices and payouts, custody and wallet transfers. The neutral fields are in the answers once neutral codes are on
for your tenant ([Errors & Codes › Neutral Codes](https://docs.aureahub.com/#errors)): ask for them when your tenant
is set up, or write to [help@aureahub.com](mailto:help@aureahub.com). This is a 0.x release: method and type names
may still change between minor versions.

## Development

Install with `npm install --legacy-peer-deps`: a fresh `npm install` without it stops with npm's internal error
"Cannot read properties of null (reading 'edgesOut')" (npm 10.9). Then `npm run typecheck`, `npm test`,
`npm run build` and `npm run check:words`.

## Support

[help@aureahub.com](mailto:help@aureahub.com), with the request's `X-Request-ID`, the time, the route and the answer
you received — never a secret, a token or a password.

## Licence

MIT
