/**
 * Earn, typed: the savings vault's routes and the one-tap deposit (docs.aureahub.com › Earn: Savings Vault).
 *
 * `aurea.earn` is the generated EarnApi (every /v1/earn route, as the OpenAPI document types it) plus these friendlier
 * calls and the helpers that sign an operation's rounds:
 *
 *   const user = aurea.withAccessToken(accessToken);
 *   const quote = await user.earn.earnQuote({ productId, side: "deposit", amount, sourceAsset: "EURe" });
 *   const operation = await user.earn.depositAndWait(
 *     { productId, amount, isTestnet: false, sourceAsset: "EURe" },
 *     { signDigest: (digest) => wallet.signingKey.sign(digest) },   // the user's own key, or the MPC ceremony
 *   );
 *   if (operation.state === "action_required") … // continue it when the user is ready: earnOperationContinue()
 *
 *   // A withdrawal is one action of the user: signAndWait() continues the way back to the home currency by itself.
 *   const out = await user.earn.signAndWait(await user.earn.earnWithdraw({ productId, amount, isTestnet: false }), signer);
 *   if (out.outcome?.final) … // completed; else out.outcome?.overall says what the user is asked
 *
 * A savings vault operation is signed in rounds, all inside one tap of the user: sign every step of the round, send the
 * signatures to /broadcast, and while `signing.moreRounds` is true the answer carries the next round. Every step is
 * signed over `digestToSign` (32 bytes, no prefix; it equals `txHashToSign`), typed data too, with v as the y parity.
 */
import { AureaApiError, AureaError } from "./errors";
import type { RequestOptions } from "./client";
import { EarnApi } from "./generated/apis/EarnApi";
import type { Configuration } from "./generated/runtime";
import { idempotencyKey, isValidIdempotencyKey } from "./idempotency";

// ── Types ──────────────────────────────────────────────────────────────────────────────────────────────────────────

/** A stablecoin a savings vault deposit may come from, spelled exactly. */
export type EarnSourceAsset = "EURe" | "EURC" | "USDC" | "USDT";

/** The fiat an asset tracks. */
export type EarnCurrency = "EUR" | "USD";

/** An amount: the asset, its chain, its decimals, the amount in its smallest unit and the fiat it tracks. */
export interface EarnMoney {
  asset: string;
  chainId: number | null;
  decimals: number;
  /** In the asset's smallest unit (a leading "-" for a loss in a history). */
  amount: string;
  currency: EarnCurrency;
  /** The product's own asset it stands for, in that asset's smallest unit (positions only). */
  underlyingAmount?: string;
}

export type EarnOperationState =
  | "submitted"
  | "broadcast"
  | "bridging"
  | "completed"
  | "failed"
  | "expired"
  | "action_required"
  | "waiting_network";

export type EarnActionReason = "return_leg_ready" | "resign_needed" | "partial_fund";

export type EarnLegKind =
  | "fund"
  | "deposit"
  | "redeem_request"
  | "payout"
  | "return"
  | "instant_exit"
  | "cancel"
  | "swap_order";

export type EarnLegState =
  | "planned"
  | "signed"
  | "submitted"
  | "pending"
  | "done"
  | "partial"
  | "refunded"
  | "failed"
  | "expired"
  | "waiting_network";

export interface EarnLeg {
  seq: number;
  kind: EarnLegKind;
  chainId: number;
  from: EarnMoney;
  /** Expected. */
  to: EarnMoney;
  minimum: EarnMoney;
  estSeconds: number;
  state?: EarnLegState;
  /** A test network's leg: its outcome is simulated. */
  simulated?: boolean;
  failureCode?: string | null;
  txHashes?: string[];
  updatedAt?: string | null;
}

export interface EarnFee {
  kind: "service" | "platform";
  amount: EarnMoney;
}

export interface EarnFx {
  /** Dollars per euro. */
  rate: string;
  source: "oracle" | "market";
  observedAt: string;
}

/** Typed data exactly as hashed into `digestToSign`. */
export interface EarnTypedData {
  domain: Record<string, unknown>;
  types: Record<string, Array<{ name: string; type: string }>>;
  primaryType: string;
  message: Record<string, unknown>;
}

export type EarnStepPurpose = "approve" | "deposit" | "withdraw" | "permit" | "swap_order" | "fund" | "return" | "cancel";

/** One step to sign. For a typed-data step the transaction fields are placeholders. */
export interface EarnSigningStep {
  stepIndex: number;
  purpose: EarnStepPurpose;
  amount: string | null;
  counterparty: string;
  txHashToSign: string;
  to: string;
  data: string;
  value: string;
  chainId: number;
  nonce: number;
  gasLimit: string;
  maxFeePerGas: string;
  maxPriorityFeePerGas: string;
  signKind?: "transaction" | "typed_data";
  /** The 32-byte digest to sign (equal to txHashToSign). */
  digestToSign?: string;
  typedData?: EarnTypedData;
  /** What an MPC signing ceremony takes: { kind: "eip1559", … } or { v: 1, kind: "eip712", typedData }. */
  signIntent?: Record<string, unknown>;
  round?: number;
  legSeq?: number;
  /** The counterparty to name on the confirmation: "saving_vault" is the savings vault. */
  display?: { counterparty: "saving_vault" };
}

export interface EarnSigning {
  walletAddress: string;
  expiresAt: string | null;
  steps: EarnSigningStep[];
  /** A journey: the signing round these steps are (from 1). */
  round?: number;
  /** A journey: another round follows; the broadcast's answer carries it. */
  moreRounds?: boolean;
  /**
   * A round Continue built: true when it completes what the user already confirmed with the operation (a withdrawal's
   * way back receiving at least the minimum shown then): sign it without asking. False: show the new amounts and ask.
   */
  confirmed?: boolean;
}

/** Where an operation stands, as one value: the savings vault's operations carry it (`outcome`). */
export type EarnOutcomeOverall = "awaiting_signature" | "in_progress" | "action_required" | "completed" | "failed";

/** A savings vault operation's outcome: reconcile screens on it and stop following the operation once `final`. */
export interface EarnOutcome {
  overall: EarnOutcomeOverall;
  /** True for completed and failed: nothing will change. */
  final: boolean;
  /** The client finishes it without asking the user (a paid withdrawal's way back, its confirmed round). */
  automatic: boolean;
  /** action_required only: resign_needed or partial_fund. */
  actionReason: EarnActionReason | null;
  /** failed only: the operation's failureCode, or signing_expired when its signatures never came. */
  failureReason: string | null;
  /** Where the money is now; asset "position" means in the vault. */
  fundsAt: { asset: string | null; chainId: number | null } | null;
}

export interface EarnRedemption {
  redemptionId?: string;
  state: "requested" | "queued" | "paid" | "failed" | "cancelled" | "returning" | "completed";
  shares: string;
  assetsExpected: string | null;
  assetsPaid: string | null;
  requestId: string | null;
  paidTxHash: string | null;
  queuedAt: string | null;
  paidAt: string | null;
  updatedAt: string;
}

/** An Earn operation, as the deposit, withdrawal, broadcast, continue, cancel and read routes answer it. */
export interface EarnOperation {
  operationId: string;
  productId: string;
  kind: "deposit" | "withdrawal" | "withdrawal_cancel";
  route: "direct" | "bridge" | "secondary_market";
  signer: "server" | "client";
  state: EarnOperationState;
  isTestnet: boolean;
  walletId: string | null;
  walletAddress: string;
  chain: string;
  chainId: number;
  assetAddress: string;
  amount: string | null;
  withdrawAll: boolean;
  quote: Record<string, unknown>;
  txHashes: string[];
  failureCode: string | null;
  signing: EarnSigning | null;
  createdAt: string;
  updatedAt: string;
  broadcastAt: string | null;
  completedAt: string | null;
  failedAt: string | null;
  bridge?: Record<string, unknown>;
  redemption?: EarnRedemption;
  homeCurrency?: EarnCurrency | null;
  sourceAsset?: string | null;
  legs?: EarnLeg[];
  networkCost?: EarnMoney;
  fees?: EarnFee[];
  fx?: EarnFx | null;
  /**
   * What the operation waits for. `automatic: true` (return_leg_ready: a paid withdrawal's way back): the user already
   * confirmed it with the withdrawal, so the client continues it by itself (signAndWait() does).
   */
  actionRequired?: { reason: EarnActionReason; since: string; automatic?: boolean } | null;
  /** The savings vault's operations: where it stands, as one value (other Earn products' operations have none). */
  outcome?: EarnOutcome;
}

/** GET /v1/earn/quote's query. With sourceAsset, the quote answers the savings vault's journey. */
export interface EarnQuoteQuery {
  productId: string;
  side: "deposit" | "withdrawal";
  /** In the smallest unit; a withdrawal may say "max". */
  amount: string;
  isTestnet?: boolean;
  walletId?: string;
  route?: "direct" | "bridge" | "secondary_market";
  chainId?: number;
  sourceAsset?: EarnSourceAsset;
  sourceChainId?: number;
  speed?: "standard" | "instant";
  /** Server credentials only: the country your server saw the user connect from (ISO 3166-1 alpha-2). */
  endUserAccessCountry?: string;
}

export interface EarnSpeed {
  speed: "standard" | "instant";
  available: boolean;
  cost: EarnMoney;
  costBasisPoints: number;
  estSeconds?: number;
  maxDays?: number;
}

export interface EarnQuote {
  productId: string;
  side: "deposit" | "withdrawal";
  route: "direct" | "bridge" | "secondary_market";
  signer: "server" | "client";
  walletId: string;
  walletAddress: string;
  chain: string;
  chainId: number;
  assetAddress: string;
  amount: string | null;
  expectedAmount: string;
  fee: string;
  available: string;
  approvalAmount: string | null;
  reading: Record<string, unknown>;
  shares?: string;
  nativeFee?: string;
  homeCurrency?: EarnCurrency;
  legs?: EarnLeg[];
  fees?: EarnFee[];
  fx?: EarnFx | null;
  /** Network costs included: the one line of every conversion and network cost. */
  networkCost?: EarnMoney;
  networkCostMax?: EarnMoney;
  invested?: { expected: EarnMoney; minimum: EarnMoney };
  receive?: { expected: EarnMoney; minimum: EarnMoney };
  estSeconds?: number;
  speeds?: EarnSpeed[];
}

/** POST /v1/earn/deposits' body. */
export interface EarnDepositRequest {
  productId: string;
  /** In the asset's smallest unit (with sourceAsset: in that stablecoin's). */
  amount: string;
  isTestnet: boolean;
  walletId?: string | null;
  route?: "direct" | "bridge" | "secondary_market" | null;
  chainId?: number | null;
  sourceAsset?: EarnSourceAsset | null;
  sourceChainId?: number | null;
  endUserAccessCountry?: string | null;
}

/** POST /v1/earn/withdrawals' body. */
export interface EarnWithdrawalRequest {
  productId: string;
  /** In the smallest unit, or "max" (with speed or destinationAsset: in the home asset's). */
  amount: string;
  isTestnet: boolean;
  walletId?: string | null;
  route?: "direct" | "bridge" | "secondary_market" | null;
  chainId?: number | null;
  speed?: "standard" | "instant" | null;
  destinationAsset?: EarnSourceAsset | null;
  destinationChainId?: number | null;
}

export interface EarnHistoryPoint {
  /** YYYY-MM-DD (UTC). */
  day: string;
  balance: EarnMoney;
  principal: EarnMoney;
  earnings: EarnMoney;
  fxEffect: EarnMoney | null;
  apy: number | null;
  apyBasisPoints: number | null;
}

export interface EarnPositionHistory {
  productId: string;
  environment: "mainnet" | "testnet";
  from: string;
  to: string;
  homeCurrency: EarnCurrency | null;
  points: EarnHistoryPoint[];
}

export interface EarnPositionHistoryQuery {
  /** The first day, YYYY-MM-DD (UTC). Default: 89 days before `to`. At most 400 days per call. */
  from?: string;
  /** The last day, included. Default: today. */
  to?: string;
  isTestnet?: boolean;
  walletId?: string;
}

/** A user's eligibility facts (ISO 3166 codes only). */
export interface EarnEligibilityFacts {
  residenceCountry: string;
  residenceRegion?: string | null;
  /** 1 to 4. */
  nationalities: string[];
  /** 1 to 4. */
  taxResidences: string[];
  isUsPerson: boolean;
  entityIncorporationCountry?: string | null;
}

export type EarnRestrictionReason = "residence" | "nationality" | "tax_residence" | "incorporation" | "access_location";

export interface EarnEligibility {
  userId: string;
  productId: string;
  environment: "mainnet" | "testnet";
  facts: Required<EarnEligibilityFacts> | null;
  source: "self_declared" | "tenant_attested" | "kyc_verified" | null;
  attestedAt: string | null;
  verdict: {
    status: "eligible" | "restricted" | "missing" | "expired";
    reason?: EarnRestrictionReason;
    country?: string;
    fields?: string[];
  };
}

export type EarnSandboxOutcome = "paid" | "refunded" | "partial" | "stuck";

export interface EarnSandboxSimulation {
  operationId: string;
  outcome: EarnSandboxOutcome;
  /** False when nothing of the operation was left to move. */
  changed: boolean;
  operation: { state: string; failureCode: string | null; actionRequired: { reason: string } | null };
  legs: Array<{ seq: number; kind: string; state: string; simulated: boolean }>;
  redemption: { redemptionId: string; state: string } | null;
}

/** A signature as /broadcast takes it: v is the y parity, "0x0" or "0x1". */
export interface EarnSignature {
  v: string;
  r: string;
  s: string;
}

/**
 * What a signer may answer: a 65-byte signature as hex (r ‖ s ‖ v), or an object with r, s and v (0, 1, 27 or 28;
 * number, bigint or string) or yParity — an ethers Signature, a viem signature or the MPC ceremony's answer.
 */
export type EarnSignatureLike =
  | string
  | { r: string; s: string; v?: number | bigint | string; yParity?: number | bigint | string };

/** The caller's signer: the user's own key, or the MPC signing ceremony. */
export interface EarnSigner {
  /** Signs the 32-byte digest as is (no message prefix). Every step can be signed this way, typed data too. */
  signDigest(digest: string, step: EarnSigningStep): EarnSignatureLike | Promise<EarnSignatureLike>;
  /**
   * Optional: signs a typed-data step from its typed data (a wallet that only signs typed data). `types` comes
   * without `EIP712Domain`, as most libraries take it; the result must be the signature of `digestToSign`.
   */
  signTypedData?(typedData: EarnTypedData, step: EarnSigningStep): EarnSignatureLike | Promise<EarnSignatureLike>;
}

export interface EarnWaitOptions {
  /** Between two reads of the operation. Default 3,000 ms. */
  pollIntervalMs?: number;
  /** How long to follow the operation after its last round. Default 15 minutes. */
  timeoutMs?: number;
  /** The base of the Idempotency-Keys (one per call: `<key>`, `<key>-r1`, `<key>-r2`…). Default: a new UUID. */
  idempotencyKey?: string;
  /** Called with every new answer (each round, each read, each Continue). */
  onUpdate?(operation: EarnOperation): void;
  /**
   * Continue by itself an operation waiting with `actionRequired.automatic: true` (a paid withdrawal's way back to
   * its home currency), and sign the round Continue builds when it is `signing.confirmed`; an unconfirmed round is
   * answered to the caller, to show the new amounts and ask. Default true; false answers the waiting operation.
   */
  autoContinue?: boolean;
  signal?: AbortSignal;
  /** For tests: how to wait. */
  sleep?(ms: number, signal?: AbortSignal): Promise<void>;
}

// ── Minimums ───────────────────────────────────────────────────────────────────────────────────────────────────────

/** What a savings vault product's minimums assume: the user's default wallet as read now, or a wallet holding none of
 * the network's own token on its first deposit (the worst case). */
export type EarnMinimumsBasis = "wallet" | "no_native";

/** A savings vault product's minimums, from GET /v1/earn/products (`limits`). Null: not known now (read again after
 * 5 minutes). Other products have none of these fields. */
export interface EarnProductMinimums {
  /** The smallest deposit from a euro stablecoin, a decimal in euro rounded up to cents ("4.90"). */
  minDepositEur?: string | null;
  /** The smallest withdrawal back to a euro stablecoin, a decimal in euro rounded up to cents. */
  minWithdrawEur?: string | null;
  minimumsBasis?: EarnMinimumsBasis | null;
}

/** A savings vault `sourceAssets` entry's minimums, in that stablecoin's smallest unit. */
export interface EarnSourceAssetMinimums {
  minDepositAmount?: string | null;
  minWithdrawAmount?: string | null;
}

/** The details of a 400 `EARN_AMOUNT_OUT_OF_LIMITS` with `reason: "below_network_minimum"`: the amount is below
 * the smallest one the network costs allow for the wallet. Exactly `minimum` goes through. */
export interface EarnBelowMinimum {
  code: "EARN_AMOUNT_OUT_OF_LIMITS";
  reason: "below_network_minimum";
  side: "deposit" | "withdrawal";
  /** `network_cost` for a deposit, `withdrawal_minimum` for a withdrawal. */
  limit: "network_cost" | "withdrawal_minimum";
  /** In the asset the user named: a deposit's source, a withdrawal's home asset. */
  minimum: EarnMoney;
  /** Its value in euro (a decimal rounded up to cents); null for a dollar asset when no rate was read. */
  minimumEur: string | null;
}

/**
 * The below-minimum refusal of an Earn quote, deposit or withdrawal, or null for any other error.
 *
 *   try { await aurea.earn.earnDeposit(body); }
 *   catch (e) { const below = earnBelowMinimumOf(e); if (below) offer(below.minimum, below.minimumEur); else throw e; }
 */
export function earnBelowMinimumOf(error: unknown): EarnBelowMinimum | null {
  if (!(error instanceof AureaApiError) || error.status !== 400 || error.code !== "EARN_AMOUNT_OUT_OF_LIMITS") return null;
  const details = error.details as Partial<EarnBelowMinimum> | null | undefined;
  if (!details || typeof details !== "object" || details.reason !== "below_network_minimum") return null;
  if (!details.minimum || typeof details.minimum !== "object") return null;
  return {
    code: "EARN_AMOUNT_OUT_OF_LIMITS",
    reason: "below_network_minimum",
    side: details.side === "withdrawal" ? "withdrawal" : "deposit",
    limit: details.limit === "withdrawal_minimum" ? "withdrawal_minimum" : "network_cost",
    minimum: details.minimum,
    minimumEur: typeof details.minimumEur === "string" ? details.minimumEur : null,
  };
}

// ── Errors ─────────────────────────────────────────────────────────────────────────────────────────────────────────

/** The operation ended failed or expired while it was followed. */
export class EarnOperationFailedError extends AureaError {
  override name = "EarnOperationFailedError";
  constructor(readonly operation: EarnOperation) {
    super(
      `The Earn operation ${operation.operationId} is ${operation.state}${operation.failureCode ? ` (${operation.failureCode})` : ""}.`,
    );
  }
}

/** The operation was still under way when the time to follow it ran out: read it again later. */
export class EarnOperationTimeoutError extends AureaError {
  override name = "EarnOperationTimeoutError";
  constructor(readonly operation: EarnOperation) {
    super(`The Earn operation ${operation.operationId} is still ${operation.state}: read it again later.`);
  }
}

// ── Signatures ─────────────────────────────────────────────────────────────────────────────────────────────────────

const HEX32 = /^0x[0-9a-fA-F]{64}$/;

function parity(value: number | bigint | string): 0 | 1 {
  const text = String(value).trim().toLowerCase();
  // 0x-prefixed hex, decimal, or bare hex such as "1b" / "1c".
  const n = /^0x[0-9a-f]{1,2}$/.test(text)
    ? parseInt(text, 16)
    : /^[0-9]{1,2}$/.test(text)
      ? Number(text)
      : /^[0-9a-f]{1,2}$/.test(text)
        ? parseInt(text, 16)
        : NaN;
  if (n === 0 || n === 27) return 0;
  if (n === 1 || n === 28) return 1;
  throw new TypeError(`A signature's v is 0, 1, 27 or 28 (got ${String(value)})`);
}

/** A signer's answer as /broadcast takes it: { v: "0x0" | "0x1", r, s }. */
export function toEarnSignature(signature: EarnSignatureLike): EarnSignature {
  let r: string;
  let s: string;
  let y: 0 | 1;
  if (typeof signature === "string") {
    const hex = signature.startsWith("0x") ? signature.slice(2) : signature;
    if (!/^[0-9a-fA-F]{130}$/.test(hex)) throw new TypeError("A signature is 65 bytes: 0x + 130 hex characters");
    r = `0x${hex.slice(0, 64)}`;
    s = `0x${hex.slice(64, 128)}`;
    y = parity(parseInt(hex.slice(128), 16));
  } else {
    ({ r, s } = signature);
    const v = signature.yParity ?? signature.v;
    if (v === undefined) throw new TypeError("A signature needs v or yParity");
    y = parity(v);
  }
  if (!HEX32.test(r) || !HEX32.test(s)) throw new TypeError("A signature's r and s are 0x + 64 hex characters");
  return { v: y === 1 ? "0x1" : "0x0", r: r.toLowerCase(), s: s.toLowerCase() };
}

/** Signs every step of the operation's current round, in step order. */
export async function signEarnRound(operation: EarnOperation, signer: EarnSigner): Promise<EarnSignature[]> {
  const steps = operation.signing?.steps ?? [];
  if (!steps.length) throw new TypeError(`The Earn operation ${operation.operationId} has no steps to sign`);
  const signatures: EarnSignature[] = [];
  for (const step of steps) {
    const digest = step.digestToSign ?? step.txHashToSign;
    if (!HEX32.test(digest)) throw new TypeError(`Step ${step.stepIndex} has no 32-byte digest to sign`);
    if (step.digestToSign && step.digestToSign.toLowerCase() !== step.txHashToSign.toLowerCase()) {
      throw new TypeError(`Step ${step.stepIndex}: digestToSign and txHashToSign differ; refusing to sign`);
    }
    const answer =
      step.signKind === "typed_data" && step.typedData && signer.signTypedData
        ? await signer.signTypedData(withoutDomainType(step.typedData), step)
        : await signer.signDigest(digest, step);
    signatures.push(toEarnSignature(answer));
  }
  return signatures;
}

function withoutDomainType(typedData: EarnTypedData): EarnTypedData {
  const { EIP712Domain: _domain, ...types } = typedData.types;
  return { ...typedData, types };
}

// ── Client ─────────────────────────────────────────────────────────────────────────────────────────────────────────

/** What the Earn client needs of Aurea: its request(). */
export interface EarnRequester {
  request<T = unknown>(method: string, path: string, options?: RequestOptions): Promise<T>;
}

type CallOptions = Pick<RequestOptions, "signal" | "headers">;
type WriteOptions = CallOptions & { idempotencyKey?: string };

const id = (value: string) => encodeURIComponent(value);
const network = (isTestnet: boolean | undefined) => (isTestnet === undefined ? undefined : String(isTestnet));

const defaultSleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason ?? new Error("aborted"));
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason ?? new Error("aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });

/**
 * aurea.earn: the generated EarnApi, plus typed calls for the savings vault and the helpers that sign an operation's
 * rounds. Every call carries the signed-in user's access token and the tenant's signature (or server token).
 */
export class EarnClient extends EarnApi {
  readonly #api: EarnRequester;

  constructor(configuration: Configuration, api: EarnRequester) {
    super(configuration);
    this.#api = api;
  }

  /** What a deposit or a withdrawal would do (GET /v1/earn/quote). */
  earnQuote(query: EarnQuoteQuery, options: CallOptions = {}): Promise<EarnQuote> {
    const { isTestnet, ...rest } = query;
    return this.#api.request("GET", "/v1/earn/quote", { ...options, query: { ...rest, isTestnet: network(isTestnet) } });
  }

  /** Deposits (POST /v1/earn/deposits). With sourceAsset, a journey signed in rounds: see depositAndWait(). */
  earnDeposit(body: EarnDepositRequest, options: WriteOptions = {}): Promise<EarnOperation> {
    return this.#api.request("POST", "/v1/earn/deposits", { ...options, body });
  }

  /** Withdraws (POST /v1/earn/withdrawals). */
  earnWithdraw(body: EarnWithdrawalRequest, options: WriteOptions = {}): Promise<EarnOperation> {
    return this.#api.request("POST", "/v1/earn/withdrawals", { ...options, body });
  }

  /** The signatures of the round under way (POST /v1/earn/operations/{operationId}/broadcast). */
  earnBroadcast(operationId: string, signatures: EarnSignature[], options: WriteOptions = {}): Promise<EarnOperation> {
    return this.#api.request("POST", `/v1/earn/operations/${id(operationId)}/broadcast`, { ...options, body: { signatures } });
  }

  /** One operation, brought up to date (GET /v1/earn/operations/{operationId}). */
  earnOperation(operationId: string, options: CallOptions = {}): Promise<EarnOperation> {
    return this.#api.request("GET", `/v1/earn/operations/${id(operationId)}`, options);
  }

  /**
   * The next steps of an operation answered action_required (POST /v1/earn/operations/{operationId}/continue):
   * the operation with signing round 1. `choice` only for partial_fund: "invest" (default) or "return".
   * 409 EARN_OPERATION_NOT_AWAITING_ACTION otherwise.
   */
  earnOperationContinue(
    operationId: string,
    body: { choice?: "invest" | "return" } = {},
    options: WriteOptions = {},
  ): Promise<EarnOperation> {
    return this.#api.request("POST", `/v1/earn/operations/${id(operationId)}/continue`, { ...options, body });
  }

  /**
   * The cancel of a queued withdrawal (POST /v1/earn/redemptions/{redemptionId}/cancel): a withdrawal_cancel
   * operation to sign. 409 EARN_REDEMPTION_NOT_CANCELLABLE once it is no longer queued.
   */
  earnRedemptionCancel(redemptionId: string, options: WriteOptions = {}): Promise<EarnOperation> {
    return this.#api.request("POST", `/v1/earn/redemptions/${id(redemptionId)}/cancel`, { ...options, body: {} });
  }

  /** A position's daily history (GET /v1/earn/positions/{productId}/history), oldest first, at most 400 days. */
  earnPositionHistory(productId: string, query: EarnPositionHistoryQuery = {}, options: CallOptions = {}): Promise<EarnPositionHistory> {
    const { isTestnet, ...rest } = query;
    return this.#api.request("GET", `/v1/earn/positions/${id(productId)}/history`, {
      ...options,
      query: { ...rest, isTestnet: network(isTestnet) },
    });
  }

  /** A user's eligibility facts and the verdict for a product (GET /v1/earn/users/{userId}/eligibility). */
  earnEligibilityGet(
    userId: string,
    query: { productId: string; isTestnet?: boolean },
    options: CallOptions = {},
  ): Promise<EarnEligibility> {
    return this.#api.request("GET", `/v1/earn/users/${id(userId)}/eligibility`, {
      ...options,
      query: { productId: query.productId, isTestnet: network(query.isTestnet) },
    });
  }

  /**
   * Declares (user session: its own id) or attests (server credential) a user's facts
   * (PUT /v1/earn/users/{userId}/eligibility); answers the verdict for `productId` (default stablecoin-savings-usdc).
   */
  earnEligibilityPut(
    userId: string,
    facts: EarnEligibilityFacts,
    query: { productId?: string; isTestnet?: boolean } = {},
    options: WriteOptions = {},
  ): Promise<EarnEligibility> {
    return this.#api.request("PUT", `/v1/earn/users/${id(userId)}/eligibility`, {
      ...options,
      body: facts,
      query: { productId: query.productId, isTestnet: network(query.isTestnet) },
    });
  }

  /** Test networks only: forces what happens next to an operation (POST /v1/sandbox/earn/operations/{id}/simulate). */
  earnSandboxSimulate(operationId: string, outcome: EarnSandboxOutcome, options: CallOptions = {}): Promise<EarnSandboxSimulation> {
    return this.#api.request("POST", `/v1/sandbox/earn/operations/${id(operationId)}/simulate`, { ...options, body: { outcome } });
  }

  /**
   * Deposits and follows the deposit to its end: every round signed through `signer` and sent to /broadcast, then
   * the operation read until it ends (see signAndWait()). A custodial wallet's deposit (signer "server") is only
   * followed.
   */
  async depositAndWait(body: EarnDepositRequest, signer: EarnSigner, options: EarnWaitOptions = {}): Promise<EarnOperation> {
    const key = baseKey(options.idempotencyKey);
    const operation = await this.earnDeposit(body, { idempotencyKey: key, signal: options.signal });
    return this.signAndWait(operation, signer, { ...options, idempotencyKey: key });
  }

  /**
   * Signs an operation's rounds and follows it, as depositAndWait() does: for an operation a withdrawal, a cancel or
   * earnOperationContinue() answered. A withdrawal is one action of the user: once the vault has paid, the way back
   * to the home currency (`actionRequired.automatic`) is continued here and its round signed when it is
   * `signing.confirmed` (option `autoContinue`).
   *
   * It answers the operation once it is completed (`outcome.final`, or the state when there is no `outcome`), once
   * it waits for its user (action_required without `automatic`), or with a round Continue built that is not
   * confirmed (show the new amounts, then sign it with signAndWait()). Failed or expired: EarnOperationFailedError.
   * Still under way `timeoutMs` after the last round: EarnOperationTimeoutError (call signAndWait() again later).
   */
  async signAndWait(operation: EarnOperation, signer: EarnSigner, options: EarnWaitOptions = {}): Promise<EarnOperation> {
    const key = baseKey(options.idempotencyKey);
    const sleep = options.sleep ?? defaultSleep;
    const interval = options.pollIntervalMs ?? 3_000;
    const timeout = options.timeoutMs ?? 15 * 60_000;
    const autoContinue = options.autoContinue ?? true;
    options.onUpdate?.(operation);
    let continues = 0; // the Continue calls made here; each starts its rounds again at 1
    let signed = 0; // the last round sent since then
    let automatic = false; // the rounds since then were built by a Continue made here: signed only when confirmed
    let deadline: number | null = null;
    const update = (next: EarnOperation) => {
      operation = next;
      options.onUpdate?.(next);
    };
    for (;;) {
      if (operation.state === "submitted" && operation.signing?.steps?.length && (operation.signing.round ?? 1) > signed) {
        // A round the user did not confirm goes back to the caller: show the new amounts and ask.
        if (automatic && operation.signing.confirmed !== true) return operation;
        const round = operation.signing.round ?? 1;
        const signatures = await signEarnRound(operation, signer);
        const prefix = continues ? `${key}-c${continues}` : key;
        update(
          await this.earnBroadcast(operation.operationId, signatures, {
            idempotencyKey: `${prefix}-r${round}`.slice(0, 255),
            signal: options.signal,
          }),
        );
        signed = round;
        deadline = null; // followed for timeoutMs after its last round
        continue;
      }
      const outcome = operation.outcome;
      if (outcome) {
        if (outcome.final) {
          if (outcome.overall === "failed") throw new EarnOperationFailedError(operation);
          return operation;
        }
      } else {
        if (operation.state === "completed") return operation;
        if (operation.state === "failed" || operation.state === "expired") throw new EarnOperationFailedError(operation);
      }
      if (operation.state === "action_required") {
        if (!(autoContinue && operation.actionRequired?.automatic)) return operation;
        continues += 1;
        signed = 0;
        automatic = true;
        update(await this.#continueOrRead(operation.operationId, `${key}-c${continues}`.slice(0, 255), options.signal));
        if (operation.state === "action_required") {
          // Not ready yet (read while it changed): wait before the next Continue.
          deadline ??= Date.now() + timeout;
          if (Date.now() >= deadline) throw new EarnOperationTimeoutError(operation);
          await sleep(interval, options.signal);
        }
        continue;
      }
      if (outcome?.overall === "action_required") return operation;
      deadline ??= Date.now() + timeout;
      if (Date.now() >= deadline) throw new EarnOperationTimeoutError(operation);
      await sleep(interval, options.signal);
      update(await this.earnOperation(operation.operationId, { signal: options.signal }));
    }
  }

  /**
   * Continue, as the client does by itself for a paid withdrawal's way back. While a round is still open the API
   * answers 409 EARN_OPERATION_NOT_AWAITING_ACTION: the operation is then read, with the round it carries.
   */
  async #continueOrRead(operationId: string, key: string, signal?: AbortSignal): Promise<EarnOperation> {
    try {
      return await this.earnOperationContinue(operationId, {}, { idempotencyKey: key, signal });
    } catch (error) {
      if (error instanceof AureaApiError && error.status === 409 && error.code === "EARN_OPERATION_NOT_AWAITING_ACTION") {
        return this.earnOperation(operationId, { signal });
      }
      throw error;
    }
  }
}

function baseKey(key: string | undefined): string {
  const value = key ?? idempotencyKey();
  // Room for the per-round suffix ("-r12").
  if (!isValidIdempotencyKey(value) || value.length > 240) {
    throw new TypeError("An Idempotency-Key base is up to 240 letters, digits, - or _");
  }
  return value;
}
