# Changelog

## 0.6.0 — 8 December 2026 — Earn: the savings vault

Generated from the production OpenAPI document of 8 December 2026 alone (sha256 `1379ca55…d72f`, `spec/source.sha256`),
with the operations docs.aureahub.com documents on 8 December 2026: 648 routes (0.5.1's 642 plus the six Earn routes
below). Nothing 0.5.1 exported is removed and no call changes shape: where today's document gives a model another
name, the 0.5.1 name stays as a deprecated alias (below).

### Added
- `aurea.earn` is now `EarnClient`: the generated `EarnApi` (every method kept) plus typed calls —
  `earnQuote()`, `earnDeposit()`, `earnWithdraw()`, `earnBroadcast()`, `earnOperation()`, and for the new routes
  `earnOperationContinue()` (`POST /v1/earn/operations/{operationId}/continue`, `choice` for a partial conversion),
  `earnRedemptionCancel()` (`POST /v1/earn/redemptions/{redemptionId}/cancel`), `earnPositionHistory()`
  (`GET /v1/earn/positions/{productId}/history`), `earnEligibilityGet()` / `earnEligibilityPut()`
  (`GET`/`PUT /v1/earn/users/{userId}/eligibility`) and `earnSandboxSimulate()`
  (`POST /v1/sandbox/earn/operations/{operationId}/simulate`, test networks only).
- `earn.depositAndWait(body, signer, options)`: deposits, signs every round through the caller's signer
  (`signDigest()` over `digestToSign`, or `signTypedData()` for a typed-data step), sends each round to `/broadcast`
  with its own Idempotency-Key (`<key>-r<round>`), then reads the operation until it ends or waits for its user.
  `earn.signAndWait(operation, signer, options)` does the same for an operation a withdrawal, a cancel or
  `earnOperationContinue()` answered. It refuses a step whose `digestToSign` differs from `txHashToSign`.
- A withdrawal is one action of the user, as production does it: `signAndWait()` follows a standard withdrawal while
  it is `broadcast` (until the vault pays), then continues the way back to a non-dollar home by itself
  (`actionRequired.automatic: true`, `return_leg_ready`: Continue with its own Idempotency-Key `<key>-c<n>`, rounds
  `<key>-c<n>-r<round>`) and signs the round without asking when it is `signing.confirmed`. A round that is not
  confirmed is answered to the caller (show the new amounts, then `signAndWait()` it). A Continue answered 409
  `EARN_OPERATION_NOT_AWAITING_ACTION` while a round is open reads the operation and signs the round it carries.
  Option `autoContinue: false` answers the waiting operation instead.
- `outcome` on `EarnOperation` (type `EarnOutcome`: `overall` `awaiting_signature` | `in_progress` | `action_required` |
  `completed` | `failed`, `final`, `automatic`, `actionReason`, `failureReason`, `fundsAt`), `signing.confirmed` and
  `actionRequired.automatic`. The wait helpers stop on `outcome.final` when the operation has `outcome` (other Earn
  products' operations: on the state, as before) and answer the operation with its `outcome`. `timeoutMs` counts from
  the last round sent.
- `toEarnSignature()` (a 65-byte hex signature, or `{ r, s, v | yParity }` with v 0, 1, 27 or 28, as the y parity
  `/broadcast` takes) and `signEarnRound()`; errors `EarnOperationFailedError` and `EarnOperationTimeoutError`.
- Types: `EarnOperation` (legs, `actionRequired`, `homeCurrency`, `networkCost`, `fees`, `fx`, the redemption's
  `redemptionId`), `EarnQuote` (`legs`, `networkCost`, `networkCostMax`, `invested`, `receive`, `speeds`), `EarnMoney`,
  `EarnSigningStep` (`signKind`, `digestToSign`, `typedData`, `signIntent`, `round`, `legSeq`, `display`),
  `EarnEligibility`, `EarnPositionHistory`, `EarnSandboxSimulation`, `EarnSigner` and the rest.

- The generated `EarnApi` methods of the new routes: `v1EarnOperationsOperationIdContinuePost`,
  `v1EarnRedemptionsRedemptionIdCancelPost`, `v1EarnPositionsProductIdHistoryGet`, `v1EarnUsersUserIdEligibilityGet`,
  `v1EarnUsersUserIdEligibilityPut`, `v1SandboxEarnOperationsOperationIdSimulatePost`, and the savings vault's fields on
  the existing Earn models (products, quote, deposits, withdrawals, broadcast, operations, positions).
- The generated Earn operation models carry `outcome` (`V1EarnDepositsPost201ResponseOutcome`,
  `V1EarnWithdrawalsPost201ResponseOutcome`; `final` is `_final` in TypeScript, `final` in the JSON),
  `signing.confirmed` and `actionRequired.automatic`.
- From today's production document, on routes the SDK already had: `networkCosts` on a Solana order's quote and order;
  the typed 400 answer of `v1MpcWalletsWalletIdSignStartPost`; the named Solana models (`SolanaOrder`,
  `SolanaOrderAsset`, `SolanaMpcStatus`, `SolanaMpcDkgStart`, `SolanaMpcSignStart`…); the network fee on transfers
  and their quote, a gasless swap's fee, a typed 400 on `v1TransactionsPost`.

- Earn minimums (savings vault): `limits.minDepositEur`, `limits.minWithdrawEur` and `limits.minimumsBasis`
  (`wallet` | `no_native`) on `GET /v1/earn/products`, and `minDepositAmount` / `minWithdrawAmount` on each
  `sourceAssets` entry (generated models, typed as `EarnProductMinimums` / `EarnSourceAssetMinimums`). Null: not known
  now; read again after 5 minutes.
- `earnBelowMinimumOf(error)`: the details of a 400 `EARN_AMOUNT_OUT_OF_LIMITS` with `reason: "below_network_minimum"`
  (`side`, `limit` `network_cost` | `withdrawal_minimum`, `minimum` in the asset named, `minimumEur`) answered by a
  quote, a deposit or a withdrawal below the wallet's minimum, or null for any other error (type `EarnBelowMinimum`).
  Exactly `minimum` goes through.

### Changed
- `PUT /v1/earn/*` and `POST /v1/sandbox/earn/operations/{operationId}/simulate` are signed like the other Earn
  routes (the user's access token and the tenant's signature, or the server token in `X-Aurea-Server-Token`).
- An Earn step's `signIntent` is now `eip1559` or `eip712`: `V1EarnDepositsPost201ResponseSigningStepsInnerSignIntent`
  is the union, its `kind` enum has both values (`Eip1559` kept). A tokenized-assets step's `signIntent` is typed by
  the `eip1559` variant's model (`V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOf`, the same JSON).
- scripts/generate.sh pins the request bodies 0.5.1 shared between operations (lending prepare, quorum reject, swap
  broadcast-gasless and execute-solana, gas station, tokenized-assets quotes, wallet transfers, approval-key re-bind
  cancel, migration cancel) and the Solana request bodies to the models 0.5.1 generated, so every call keeps the
  parameter key it took (`{ v1LendingSupplyPostRequest: … }`, `{ v1TradingSolanaOrdersQuotePostRequest: … }`).

### Fixed
- A model the generator merges from `anyOf` variants now has every variant's values in its enums
  (scripts/fix-any-of.mjs, run by scripts/generate.sh): the MPC sign/start intent's `kind` (`eip1559`, `eip712`,
  `eip191`, `backup_proof`), its approval's `alg` (`webauthn-es256`, `p256-raw`) and the gasless swap's `signingMode`
  (`client`, `server`) were typed with the last variant's value only.

### Deprecated
- The generated names 0.5.1 exported that today's document renames, kept as aliases of the new ones (the same JSON;
  `src/compat/renamed.ts`): the Solana answers (`V1TradingSolanaOrdersQuotePost200Response`,
  `V1TradingSolanaOrdersIdGet200Response`… → `SolanaOrder`; `V1MpcSolanaStatusGet200Response` → `SolanaMpcStatus`…)
  with their enums and nested models, and answers the document now folds into another operation's identical one
  (MFA verify → `V1AuthLoginPost200Response`, passkey, login, users, tenant secret and credential rotation, email
  change errors). Each alias keeps its FromJSON / ToJSON / instanceOf functions. Use the new names in new code.

## 0.5.1 — 8 December 2026 — forgot-password's audience

The forgot-password call's schema as the production API declares it (live since 7 December 2026), written as the
generator writes it; the rest of the document is 0.5.0's. Nothing is removed and no call changes shape.

### Added
- `audience` on `v1AuthForgotPasswordPost` (`V1AuthForgotPasswordPostRequest.audience`, optional): `"app"` sends the
  link to the user's account in your app, `"console"` to an administrator's account of the same address. One email may
  have both accounts in a tenant; they stay separate. Left out, the call answers as before: the address's only account,
  or the user's when both exist. The email is matched letter case aside, and the rate limit counts each audience apart.
  `V1AuthForgotPasswordPostRequestAudienceEnum` (`App`, `Console`).

## 0.5.0 — 8 December 2026 — Solana MPC wallets and stock orders

Generated from the production OpenAPI document of 3 December 2026 (sha256 `77a50129…09e0`), which now types the Solana
routes' bodies and answers, with the operations docs.aureahub.com documents on 3 December 2026. 642 routes (was 585):
the ten routes of Solana MPC wallets and stock orders and the routes the docs added since 0.4.1 are new (below). The
card program's calls move to the neutral paths the docs document, its 0.4.x names kept as deprecated (below); nothing
is removed. The Solana routes answer 404 `SOLANA_MPC_OFF` / `SOLANA_TRADING_OFF` until they are turned on for your tenant (on request:
help@aureahub.com).

### Added
- `aurea.solanaMpc` (typed): `status()` (`GET /v1/mpc/solana/status`), `startDkg()` (`POST
  /v1/mpc/solana/wallets/dkg/start`: a 2-of-3 Ed25519 key, device, backup and platform), `startSign()` (`POST
  /v1/mpc/solana/wallets/{walletId}/sign/start`, intent kind `solana`). Types `SolanaMpcStatus` (with the open
  recovery window, `recovery`), `SolanaMpcWallet` (`curve: "ed25519"`, `scheme: "frost"`),
  `SolanaDkgStartRequest`/`Response`, `SolanaSignStartRequest`/`Response`, `SolanaIntent`, `SolanaApproval`,
  `SolanaApprovalKey`, `SolanaCommittee`.
- The intent helper: `buildSolanaIntent({ message, cluster, lookupTables?, order? })` answers the intent and
  `msgHashHex`, checked as the API checks them; `solanaMessageDigest()` (SHA-256 of the message, the `digest`
  `startSign` answers) and `solanaApprovalChallenge(walletId, message)` (what the user's approval key signs), tested
  against the signing service's golden vectors.
- `aurea.solanaOrders` (typed): `assets()` (`GET /v1/trading/solana/assets`: the stocks an order may trade, with mint,
  decimals and multiplier; empty on a test network), `quote()`, `prepare()`, `submit()`, `cancel()`, `get()`, `list()`
  on `/v1/trading/solana/orders`. Types `SolanaAsset`, `SolanaOrder` (state, `nextStep`, legs, fee, refund, `units`,
  and on a refunded sale `retry`: the `quote()` body that sells the refunded USDC back to EURe), `SolanaOrderRefund`
  (`provider` is always `"route"`), `SolanaOrderUnits`, `SolanaOrderRetry`, `SolanaOrderPrepared` (a sale's Solana
  message or a purchase's EVM transactions), `SolanaOrderQuoteRequest` (exactly one of `amountIn` and, on a sale,
  `amountInDisplay` in the units the wallet shows), `SolanaOrderSubmitRequest`.
- Error codes: `SOLANA_ERROR_STATUS` (with `SOLANA_MPC_COMMITTEE`, `SOLANA_MPC_WIRE_V2_REQUIRED`,
  `SOLANA_MPC_TENANT_COSIGNER`, `SOLANA_MPC_USE_SOLANA_ROUTE` — coded once stable error codes are on for your tenant —
  and `XDAI_TOPUP_REFUSED`), `SolanaErrorCode`, `isSolanaError()`, `solanaPolicyReasons()`.
- The generated `aurea.trading` class and five `aurea.mpc` methods for the same routes, now with typed models
  (`V1MpcSolana*`, `V1TradingSolana*`).
- From the same document, on routes the SDK already had: `signIntent` (the transaction to sign, as an intent) on the
  answers that prepare one (swaps, Earn, Lending, tokenized assets, transactions, bank ramp wallet links,
  personal-message signing, agent mandates); `networkFee` on Lending's supply preparation and the swap approval;
  `fromAmountUSD`, `toAmountUSD`, `priceImpact` on a swap quote; `chain` on a wallet's maximum spendable amount;
  the webhook event type `remittance.payout.action_required`; `rejectionReason` on address book entries and an optional `reason` when rejecting one; `curve` and `mpcScheme` on a
  tenant's wallets; `locale` on a device's push token; `kind` and `data` on inbox notifications; the quorum action
  `solana.order.resolve` (a new value: an exhaustive `switch` on the action needs a case for it); the descriptions of
  the generated calls and models, as the API documents them today.
- The routes docs.aureahub.com documents since 0.4.1, as generated calls:
  - `aurea.mpc`: confirmations (`v1MpcWalletsWalletIdConfirmationsPost`, `…ConfirmationsIdGet`, `…IdAnswerPost`,
    `…IdCancelPost`, `…IdEmailCodePost`, `v1MpcSessionsSessionIdConfirmationGet`) and their factors
    (`v1MpcWalletsWalletIdConfirmFactorsGet`, `…TypePost`, `…TypeBeginPost`, `…TypeVerifyPost`, `…TypeDelete`); the
    approval key's change (`v1MpcWalletsWalletIdApprovalKeyRebindGet`/`Post`, `…ActivatePost`, `…CancelPost`,
    `…EmailCodePost`); the recovery window (`v1MpcWalletsWalletIdRecoveryGet`, `…RecoveryCancelPost`), the recovery
    backup (`v1MpcWalletsWalletIdRecoveryBackupGet`/`Put`) and the successor wallet (`v1MpcWalletsWalletIdSuccessorPost`).
  - `aurea.operations`: speed up, drop and replace a broadcast transaction (`v1OperationsIdPrepareSpeedUpPost`,
    `…SpeedUpPost`, `…PrepareDropPost`, `…DropPost`, `…BroadcastReplacementPost`) and its delivery
    (`v1OperationsIdDeliveryGet`).
  - `aurea.transactions.v1TransactionsSimulatePost`: what a wallet is about to sign, with its expected effects and risk
    flags. `aurea.swap`: gasless swaps with executor V3 (`v1SwapGaslessV3PreparePost`, `…BroadcastPost`).
  - `aurea.notifications`: preferences (`v1NotificationsPreferencesGet`/`Put`). `aurea.wallets`: the move off a
    custodial wallet (`v1WalletsCustodialMigrationGet`, `…WalletIdRetirePost`). `aurea.users.v1UsersIdReleaseUsernamePost`.
  - `aurea.quorum`: the approver's passkey step-up (`v1QuorumStepUpPost`, `v1QuorumRequestsIdStepUpOptionsPost`).
  - `aurea.agentPayments.v1AgentPaymentsAgentsIdConnectedAccountPost`.
  - Tenant administration: credential rotation (`v1AdminTenantsIdCredentialRotationGet`, `…PreviousDelete`), a user's
    email change and password reset (`v1AdminTenantsTenantIdUsersUserIdEmailChange*`, `…PasswordResetPost`), and the
    wallet embed keys (`v1AdminTenantsIdWalletEmbedKeys*`).

### Changed
- The generated Solana methods take typed bodies: `v1MpcSolanaWalletsDkgStartPost({ v1MpcSolanaWalletsDkgStartPostRequest })`
  and the sign/start and order request types are now `…PostOperationRequest` (the body's model keeps the `…PostRequest`
  name). The typed clients above are unchanged.
- Rejecting an address book entry takes a body: its request type is now
  `V1AddressBookEntriesEntryIdRejectPostOperationRequest` (`{ entryId, v1AddressBookEntriesEntryIdRejectPostRequest? }`);
  `V1AddressBookEntriesEntryIdRejectPostRequest` is the body's model. A call that passed `{ entryId }` is unchanged.

### Deprecated
- The card program (`aurea.cardProgram`, `CardProgramApi`) calls the neutral paths `/v1/card-program/…` the docs
  document. The four calls 0.4.x named after the older paths still work, deprecated, with their types and models:
  `v1CardProgramEurAccountLinkSafePost` (use `v1CardProgramEurAccountLinkWalletPost`), `v1CardProgramSafeConfigGet`
  (use `v1CardProgramSmartAccountGet`), `v1CardProgramSafeDeployPost` (use `v1CardProgramSmartAccountDeployPost`) call
  the neutral routes; `v1CardProgramAuthNonceGet` still calls the older path, which the API still answers — sign in
  with the message `v1CardProgramAuthSignInMessageGet` builds instead. Each has its `…Raw` and `…RequestOpts` twin.

## 0.4.1 — 21 November 2026 — the profile's fields

Generated from the production OpenAPI document of 21 November 2026 (sha256 `8adc3a1b…dd76`). 585 routes, as in 0.4.0.
Nothing is removed and no call changes shape: every change below adds a field, a value or loosens a type.

### Added
- `nextStep.fields` on an account opening (`bankRampAccountOpenings`: open, list, get, questionnaire, next step,
  upgrade), on the customer's USD account (`bankRampUsdAccounts`: the account and its information) and in the
  verification's `account.nextStep` (`bankRampLocal`: `v1RampBankCustomerVerificationGet`/`Post`): the names of the profile's fields to give or correct, for example `["confirmations.address"]` when
  only `subdivisionCode` was sent for an identity document that prints no address. Names only, never values. Show a
  form for them, then save the whole profile again (`v1RampBankCustomerProfilePut`).
- Typed refusal of a profile: `isBankRampProfileInvalid(error)` narrows an `AureaApiError` to 400
  `BANK_RAMP_PROFILE_INVALID` with `details.fields` (`string[]`) and `details.nextStep` (`"update_profile"` when the
  profile's values are refused); `profileInvalidFields(error)` returns the names (an empty list for any other error);
  `BANK_RAMP_PROFILE_ERROR_STATUS`, types `BankRampProfileErrorCode` and `BankRampProfileInvalidDetails`.
- Rotating the API key or secret answers until when the old one still works, where a rotation keeps it for a while:
  `previousKeyValidUntil`, `previousSecretValidUntil`.
- The quorum's decisions take the approver's passkey step-up (`stepUpToken`) as well as the password; the requests
  say `awaitingAurea` and `byAurea`, and can carry the action `custody.tier_activation.request` (a new value: an
  exhaustive `switch` on the action needs a case for it).
- An optional `idempotencyKey` (sent as `Idempotency-Key`) on registering a bank ramp customer
  (`v1RampBankCustomerPost`) and on making their wallet (`v1RampBankCustomerWalletsPost`): a repeat with the same key
  answers the first answer.
- The descriptions of the generated calls and models, as the API documents them today.

## 0.4.0 — 20 November 2026 — server credentials

### Added
- Server credentials: `createServerTokenSigner({ kid, privateKey })` signs a server token per request (ES256, header
  `{alg, typ: "aurea-server+jwt", kid}`, claims `uri`, `bodyHash`, `nonce`, `iat`, `exp` ≤ `iat` + 30, r‖s signature);
  `new Aurea({ serverToken })` signs every tenant-signed route with it instead of HMAC — in `Authorization: Bearer` on
  the routes the tenant's signature alone opens, in `X-Aurea-Server-Token` on Earn, Lending and tokenized assets — with
  a new token on every retry. `apiSecret` and `serverToken` together are refused (the API answers 400
  `SERVER_AUTH_SCHEMES_CONFLICT` to both schemes). The key: a PKCS#8 PEM, a JWK, a node:crypto `KeyObject` or a Web
  Crypto `CryptoKey`; refused in a browser page like the API secret. Helpers: `serverTokenBodyHash`, `serverTokenUri`,
  `serverTokenSigningInput`, `takesServerTokenHeader`. Test vectors in `tests/vectors/server-token.json`, checked with
  the API's own verifier.
- Typed codes: `SERVER_AUTH_ERROR_STATUS` + `SERVER_AUTH_NEXT_STEPS` (`SERVER_TOKEN_*`, `SERVER_CREDENTIAL_*`,
  `SERVER_AUTH_SCHEMES_CONFLICT`, `TEST_ONLY_CREDENTIAL`), `SERVER_CREDENTIAL_ERROR_STATUS`, and
  `WALLET_PROTECTION_ERROR_STATUS` (`CUSTODY_TIER_NOT_READY` 409, `MPC_CUSTODY_TIER_NOT_READY` 503,
  `MPC_WALLET_BACKUP_REQUIRED` 409), with `isServerAuthError()`, `isServerCredentialError()`, `isWalletProtectionError()`.

### Fixed
- The Lending routes (`/v1/lending/*`, `aurea.lending`) are now signed: the API checks the tenant's signature there next
  to the user's session, as on Earn, and the OpenAPI document does not say so. A client without `apiKey`/`apiSecret`
  (or `serverToken`) now gets `AureaConfigurationError` before sending, instead of the API's 401.

## 0.3.1 — 17 November 2026 — returned payouts, Open an Account

Generated from the production OpenAPI document of 17 November 2026, after the Accounts API was published and its
Idempotency-Key declared (sha256 `b6156cde…92c1`). 585 routes (577 in 0.3.0, plus the 8 below).

### Added
- `bankRampAccountOpenings`: the Accounts API (docs.aureahub.com › Guides: Bank Ramp › Open an Account), on request:
  open (or read) the customer's account opening, list openings, get one, the questionnaire and its answers, the
  industries, the next step, and an update of the account — `v1RampBankCustomerAccountOpenings*`. Until the Accounts
  API is on for your tenant in an environment, these routes answer 404 (`AureaNotFoundError`).
  `v1RampBankCustomerAccountOpeningsPost()` takes an optional `idempotencyKey` (sent as `Idempotency-Key`): a repeat
  with the same key answers the first opening.
- `AureaApiError.retryAfterSeconds` also reads the answer's `details.retryAfterSeconds` when there is no
  `Retry-After` header (409 `ACCOUNT_OPENING_BUSY`, 503 `ACCOUNT_OPENING_TRY_LATER`, from a browser that cannot read the
  header).

### Changed
- Type names: the body of `bankRampUsdAccounts.v1RampBankCustomerAccountsWalletTransfersIdCancelPost()` (`{ isTestnet? }`)
  is now the shared type `V1RampBankCustomerAccountOpeningsOpeningIdUpgradePostRequest` (the generator names one type
  per shape), passed as `v1RampBankCustomerAccountOpeningsOpeningIdUpgradePostRequest`; the method's parameter type is
  now named `V1RampBankCustomerAccountsWalletTransfersIdCancelPostRequest` (was `…CancelPostOperationRequest`). The call
  and what it sends are unchanged; only code that names these types changes.
- The event types of the webhook endpoints (admin routes: `webhooks.v1AdminTenantsIdWebhookEndpoints*`) add
  `remittance.payout.returned`: a Remittance payout that had completed was returned by the bank and its money came back
  to the customer's account. Its body is the other `remittance.payout.*` events' body with `status` `returned` and
  `failureReason` `ACCOUNT_PAYOUT_RETURNED`; `returned` is final; `finishedAt` is then the time of the return. New value
  in the event-type enums (requests and answers): handle a value you do not know (a `switch` with an exhaustive `never`
  check no longer compiles).
- The Remittance payout's `status` (now also `returned`) is not a type of this SDK: the event bodies are published in
  the OpenAPI document as `WebhookEvent.remittance.payout.<type>.v1`, and no route the SDK calls answers them. Read
  `status` as a string and ignore a value you do not know.
- The quorum requests' `action` filter (`quorum.v1QuorumRequestsGet()`) adds
  `mpc_confirmation.email_code.allow_for_tenant`. New value in the enum: handle a value you do not know.
- Nothing else changes in the existing routes: same methods, same errors.

## 0.3.0 — 16 November 2026 — step-up headers

Generated from the production OpenAPI document of 16 November 2026 (sha256 `14ef3bd6…ce3c5`). 577 routes (as 0.2.0).

### Added
- `xAureaStepUp`, the passkey step-up token, as an optional parameter of the methods whose route requires it when
  Aurea asks for a step-up: the USD account's payouts and wallet transfers, the local rails' off-ramps and
  withdrawals, the desk order's confirmation, the bank ramp payouts (`bank_ramp.payout`) and the pay-in's
  destination change (`bank_ramp.destination_change`). The header set by hand (0.2.0's function form) still works.
  `bankRampPayout.v1RampBankPayoutPayoutsPost()` checks the token before the Idempotency-Key: a retry needs a new one
  (README › Step-up headers).

### Breaking changes (from 0.2.0)
- `bankRampUsdAccounts.v1RampBankCustomerBeneficiariesPost()`: `idempotencyKey` is `string` (was `string | null`). A
  TypeScript caller passing `null` there no longer compiles: leave the key out instead. Nothing changes at run time.

### Changed
- The event types of the webhook endpoints and of the environments' webhooks (admin routes) add
  `mpc.confirmation.required`, `mpc.confirmation.confirmed` and `ramp.accounts.updated` (a customer's account opening
  changed: its state, its accounts' states, the next step asked or an account update offered). New values in answer
  enums: handle a value you do not know (a `switch` with an exhaustive `never` check no longer compiles).
- The client no longer retries `bankRampPayout.v1RampBankPayoutPayoutsPost()` when it carries a step-up token (except
  after a `429`): the API spends the token before the Idempotency-Key, so a retry was refused 403 `STEP_UP_INVALID`
  even when the first request ran. After no answer it throws `AureaConnectionError`: ask a new step-up and send it
  again with the same Idempotency-Key (README › Step-up headers).
- The USD account routes' Idempotency-Key is documented as the API checks it (1–255 letters, digits, `-` or `_`).
- Doc comments: the bank ramp's own field names replaced by what the value is; the profile, lists and terms refusals
  name their `details.nextStep`.
- No new error class: the API's new codes (the Remittance codes such as `REMITTANCE_USE_USD_ACCOUNT`) are not answered
  by the routes this SDK calls; any code still reads as a string through `AureaError.code`.

## 0.2.0 — 15 November 2026 — USD accounts

Generated from the production OpenAPI document of 15 November 2026 (sha256 `a11cd2ef…050af`), the day the API serves
the USD account routes (turned on per tenant, on request). 577 routes (was 530).

### Added
- `aurea.bankRampUsdAccounts`, one class for the customer's USD account (28 routes): `GET /v1/ramp/bank/customer/accounts`
  (the rail that serves the customer's USD, the account's status, capabilities, requirements, next step, USD bank
  details per rail, balances), opening it and answering its requirements (`POST …/accounts`, `…/accounts/information`,
  `…/verification/documents`), the financial profile and its lists (`/v1/ramp/bank/customer/profile`, `…/lists`), the
  terms (`/v1/ramp/bank/customer/terms`), stablecoin deposit addresses, pay-ins, USD beneficiaries, invoices, the
  payout quote and payouts, the custody mode (`GET|PUT …/accounts/custody`) and the transfers to and from the
  customer's wallet (`…/accounts/wallet-transfers`, their quote, `…/{id}/sent`, `…/{id}/cancel`).
- `aurea.identity` and the MPC device preparation, wallet setup and step-up routes the docs added since 0.1.0;
  `GET /v1/ramp/bank/payin/waiting` and its cancel route; `POST /v1/mpc/wallets/{walletId}/preparation` and
  `GET /v1/admin/tenants/{id}/mpc/creation-metrics`.

### Breaking changes (from 0.1.0)
- `mpc.v1MpcWalletsDkgStartPost()` now takes `{ v1MpcWalletsDkgStartPostRequest }` (the request body); it took no
  parameters.
- `mpc.v1MpcWalletsWalletIdSignStartPost()` now requires a body: `{ walletId, v1MpcWalletsWalletIdSignStartPostRequest }`.
- `V1MpcWalletsWalletIdAuxStartPostRequest` and `V1MpcWalletsWalletIdSignStartPostRequest` are now the **body** types;
  the methods' parameters (with `walletId`) are `V1MpcWalletsWalletIdAuxStartPostOperationRequest` and
  `V1MpcWalletsWalletIdSignStartPostOperationRequest`.
- `bankRampLocal.v1RampBankCustomerVerificationPost()` answers `V1RampBankCustomerVerificationPost200Response`
  (was `V1RampBankCustomerVerificationGet200Response`).
- `CardOnrampCustomersApi`: the `xTimestamp` and `xSignature` parameters are `string` (no longer `string | null`).
- Removed `V1MpcWalletsWalletIdBackupProofStartPost200ResponseCommitteeEnum`: the backup proof's `committee` is now
  `Array<string | null>`.
- Removed four error-answer types the API's document no longer names on their own
  (`V1AgentPaymentsStatusGet423Response`, `V1MpcWalletsWalletIdBackupProofStartPost400Response`,
  `V1MpcWalletsWalletIdBackupProofStartPost403Response`, `V1TransactionsAggregatedIdGet400Response`): read errors
  through the typed `AureaError` as before.

## 0.1.0 — first release

- Typed methods for the 530 routes docs.aureahub.com documents, generated with openapi-generator 7.25.0
  (typescript-fetch) from the production OpenAPI document (API 1.0.0), with the API's neutral names (bank ramp and
  EUR account fields, `<field>Neutral` values, `/v1/lending/*`, `/v1/cards/*`).
- `Aurea` client: HMAC request signing on the routes that check the tenant signature, the user's access token on
  the user's routes, retries only where the docs say they are safe, typed errors with `status` and `code`.
- Helpers: `signRequest`, `idempotencyKey`, `wasReplayed`, `paginateOffset`, `paginatePages`, `paginateSkip`.
