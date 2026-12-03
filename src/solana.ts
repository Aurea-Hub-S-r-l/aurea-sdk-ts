/**
 * Solana MPC wallets and stock orders, typed (docs.aureahub.com › Solana MPC Wallets).
 *
 * A Solana MPC wallet is an Ed25519 key split 2-of-3 between the user's device, the user's backup and the platform
 * (FROST, RFC 9591): the device and the platform sign together, the key is never whole. The OpenAPI document types
 * these routes (aurea.mpc / aurea.trading are generated from it); this module adds friendlier names, the intent
 * helper and the typed refusals:
 *
 *   const user = aurea.withAccessToken(accessToken);
 *   const status = await user.solanaMpc.status({ isTestnet: true });          // nextStep: create_wallet | back_up | ready
 *   const dkg = await user.solanaMpc.startDkg({ wireVersion: 2, rosterStatement: true, cluster: "devnet" });
 *   const { intent, msgHashHex } = buildSolanaIntent({ message, cluster: "devnet" });   // message = the serialized message
 *   const { sessionId, digest } = await user.solanaMpc.startSign(walletId, { intent, msgHashHex, wireVersion: 2, rosterStatement: true });
 *
 *   const order = await user.solanaOrders.quote({ side: "sell", asset: mint, amountIn: "1000000" });
 *   const { sign } = await user.solanaOrders.prepare(order.id);              // what the wallet signs
 *   await user.solanaOrders.submit(order.id, { signature });                  // the order then moves on by itself
 *
 * The device runs the signing ceremony with the native SDK; this module only starts it and reads the answers.
 * Uses the Web Crypto API (globalThis.crypto.subtle) for the digests: Node.js 20 or later, Deno, Bun, browsers.
 */
import { AureaApiError } from "./errors";
import type { RequestOptions } from "./client";

// ── Types ──────────────────────────────────────────────────────────────────────────────────────────────────────────

/** The Solana network: mainnet-beta is live; devnet and testnet are test networks (isTestnet). */
export type SolanaCluster = "mainnet-beta" | "devnet" | "testnet";

/** A base58 public key (32 bytes): an address, a mint or a program. */
export type SolanaAddress = string;

/** A non-negative integer as a decimal string, in base units (below 2^64 inside an intent). */
export type DecimalString = string;

/** The order an intent belongs to (optional: shown to the user, logged, and checked by the signing policy). */
export interface SolanaIntentOrder {
  orderId: string;
  side: "buy" | "sell";
  /** The stock's mint. */
  asset: SolanaAddress;
  amountIn: DecimalString;
  minOut: DecimalString;
  /** The owner of the deposit address the sale's proceeds go to. */
  depositAddress?: SolanaAddress;
  /** The mint the order is paid or priced in (a stablecoin). */
  quoteMint?: SolanaAddress;
  /** The amount of quoteMint, its base units. */
  quoteAmount?: DecimalString;
}

/** What the wallet is asked to sign: intent kind "solana" (the exact serialized Solana message, legacy or v0). */
export interface SolanaIntent {
  v: 1;
  kind: "solana";
  cluster: SolanaCluster;
  /** base64 (standard, padded) of the serialized message: the bytes every signer signs, without signature slots. */
  message: string;
  /** For a v0 message with address lookup tables: each table's addresses in index order (at most 8 tables). */
  lookupTables?: Record<SolanaAddress, SolanaAddress[]>;
  order?: SolanaIntentOrder;
}

/** The user's approval of a signature: a passkey assertion, or the device key's raw P-256 signature (r‖s). */
export type SolanaApproval =
  | { alg: "webauthn-es256"; credentialId: string; authenticatorData: string; clientDataJSON: string; signature: string }
  | { alg: "p256-raw"; signature: string };

/** The passkey bound to a new wallet at its creation (SubjectPublicKeyInfo DER, base64). */
export interface SolanaApprovalKey {
  alg: "webauthn-es256";
  rpId: string;
  credentialId: string;
  spki: string;
}

/** GET /v1/mpc/solana/status */
export interface SolanaMpcStatus {
  /** Whether the user may create a Solana MPC wallet on this network. */
  enabled: boolean;
  /** What the user may do with stock orders. */
  trading: "off" | "sell_only" | "on";
  /** Whether the platform pays the Solana network fees. */
  sponsoredFees: boolean;
  wallet: SolanaMpcWallet | null;
  /** The user's EVM MPC wallet, whose approval key the Solana wallet shares. */
  evmWalletId: string | null;
  upgrade: { state: SolanaUpgradeState; attempts: number; updatedAt: string } | null;
  /** The recovery window of a BACKUP+AUREA signature, when one is open: from when the platform serves it. */
  recovery?: { opensAt: string; open: boolean } | null;
  nextStep: "create_wallet" | "back_up" | "ready" | "unavailable";
}

export type SolanaUpgradeState = "started" | "registered" | "ready" | "failed" | "abandoned";

export interface SolanaMpcWallet {
  walletId: string;
  address: SolanaAddress;
  chain: "solana";
  curve: "ed25519";
  scheme: "frost";
  backupStored: boolean;
  approvalBinding: boolean;
}

/** POST /v1/mpc/solana/wallets/dkg/start */
export interface SolanaDkgStartRequest {
  chain?: "solana";
  curve?: "ed25519";
  scheme?: "frost";
  /** The network (or isTestnet); default mainnet-beta. */
  cluster?: SolanaCluster;
  isTestnet?: boolean;
  wireVersion: 2;
  rosterStatement: true;
  approvalBinding?: boolean;
  approvalKey?: SolanaApprovalKey;
  /** The user's EVM MPC wallet whose approval key to bind; omitted, the API names it. */
  siblingWalletId?: string;
}

export interface SolanaDkgStartResponse {
  sessionId: string;
  walletId: string;
  curve: "ed25519";
  scheme: "frost";
  wireVersion: 2;
  approvalBinding: boolean;
  siblingWalletId?: string;
  /** The body of POST /v1/mpc/wallets once the ceremony is done (with the address it produced). */
  register: { chain: "solana"; curve: "ed25519"; scheme: "frost"; isTestnet: boolean; cluster: SolanaCluster };
}

/** The two parties that sign: the device (normal) or the backup (recovery), always with the platform. */
export type SolanaCommittee = ["DEVICE", "AUREA"] | ["BACKUP", "AUREA"];

/** POST /v1/mpc/solana/wallets/{walletId}/sign/start */
export interface SolanaSignStartRequest {
  committee?: SolanaCommittee;
  /** The whole serialized message, hex (not a hash: the name is the MPC routes'). Must equal the intent's message. */
  msgHashHex: string;
  intent: SolanaIntent;
  approval?: SolanaApproval;
  wireVersion: 2;
  rosterStatement: true;
  /** A recovery signature (committee BACKUP+AUREA) may ask for a step-up: its token, or the password. */
  stepUpToken?: string;
  password?: string;
  confirmationId?: string;
}

export interface SolanaSignStartResponse {
  sessionId: string;
  committee: SolanaCommittee;
  /** SHA-256 of the message, hex: what the approval covers (see solanaApprovalChallenge). */
  digest: string;
}

// ── Orders ─────────────────────────────────────────────────────────────────────────────────────────────────────────

export type SolanaOrderState =
  | "quoted"
  | "signed"
  | "source_confirmed"
  | "in_transit"
  | "delivered"
  | "refunded"
  | "failed_needs_action"
  | "expired"
  | "cancelled";

/** What to show next: confirm (prepare + sign), wait, done, retry, get a new quote, or contact support. */
export type SolanaOrderNextStep = "confirm" | "wait" | "done" | "retry_sale" | "retry_buy" | "contact_support" | "new_quote";

export interface SolanaOrderLeg {
  chain: "gnosis" | "solana";
  kind: "approve" | "swap" | "sell" | "deposit" | "delivery" | "refund" | "topup";
  txHash: string;
  status: "sent" | "confirmed" | "failed";
}

export interface SolanaOrderFee {
  token: string;
  amount: DecimalString;
  amountText?: string;
  /** The fee is taken from the order's proceeds (the user needs no SOL). */
  included?: boolean;
  lamports?: DecimalString;
  rentLamports?: DecimalString;
  [key: string]: unknown;
}

/** Where the money went back. `provider` is always "route" (the order's route), never a provider's name. */
export interface SolanaOrderRefund {
  chain: "gnosis" | "solana";
  address: string;
  token?: string;
  amount?: DecimalString;
  txHash?: string;
  provider?: "route";
  [key: string]: unknown;
}

/** What an order's amounts are in: a buy pays EURe wei and gets the stock's raw units, a sell the reverse. */
export interface SolanaOrderUnits {
  /** The stock: display units = raw × multiplier ÷ 10^decimals (null when unknown). */
  asset: { decimals: number; multiplier: string } | null;
  eure: { decimals: number };
  amountIn: "eure" | "asset";
  out: "eure" | "asset";
}

/** A refunded sell only: the body of quote() that sells the refunded USDC back to EURe. */
export interface SolanaOrderRetry {
  side: "sell";
  /** The USDC mint. */
  asset: SolanaAddress;
  amountIn: DecimalString;
  isTestnet?: boolean;
}

/** An order as every order route answers it. */
export interface SolanaOrder {
  id: string;
  side: "buy" | "sell";
  /** The stock's mint. */
  asset: SolanaAddress;
  state: SolanaOrderState;
  reason: string | null;
  /** Base units of what the user pays (EURe wei on a buy, stock units on a sell). */
  amountIn: DecimalString;
  expectedOut: DecimalString;
  minOut: DecimalString;
  /** The order's value in euro cents. */
  valueCents: number;
  fee: SolanaOrderFee | null;
  legs: SolanaOrderLeg[];
  refund: SolanaOrderRefund | null;
  quoteExpiresAt: string;
  estimatedSeconds: number;
  createdAt: string;
  updatedAt: string;
  deliveredAt: string | null;
  nextStep: SolanaOrderNextStep;
  units?: SolanaOrderUnits;
  /** A refunded sell (nextStep retry_sale): pass it to quote() to sell the refunded USDC back to EURe. */
  retry?: SolanaOrderRetry;
}

interface SolanaOrderQuoteBase {
  side: "buy" | "sell";
  /** The stock's mint (assets()); on a sell, the USDC mint sells USDC back to EURe (a refunded sell's `retry`). */
  asset: SolanaAddress;
  isTestnet?: boolean;
  /** 8 to 128 characters: a repeat with the same key answers the same order. */
  idempotencyKey?: string;
}

/**
 * POST /v1/trading/solana/orders/quote: exactly one of amountIn (smallest units: EURe wei on a buy, stock or USDC
 * units on a sell) and amountInDisplay (a sell only, in the units the wallet shows: raw × multiplier ÷ 10^decimals).
 */
export type SolanaOrderQuoteRequest =
  | (SolanaOrderQuoteBase & { amountIn: DecimalString; amountInDisplay?: never })
  | (SolanaOrderQuoteBase & { side: "sell"; amountInDisplay: string; amountIn?: never });

/** GET /v1/trading/solana/assets: a stock an order may trade (mainnet only: empty on a test network). */
export interface SolanaAsset {
  symbol: string;
  /** The underlying: the company, the index, the metal. */
  name: string;
  category: "stock" | "index_fund" | "commodity";
  mint: SolanaAddress;
  decimals: number;
  /** The scaled amount multiplier in force (a holder owns raw × multiplier); null when the chain could not be read. */
  multiplier: string | null;
  /** Whether decimals and multiplier come from the chain. */
  read: boolean;
}

/** A buy: the EVM transactions the user's EVM MPC wallet signs, in order (POST /v1/mpc/wallets/{walletId}/sign/start). */
export interface SolanaOrderEvmSign {
  chain: "gnosis";
  walletId: string;
  transactions: Array<{
    kind: string;
    intent: { v: 1; kind: "eip1559"; chainId: string; tx: Record<string, unknown> };
    msgHashHex: string;
  }>;
  gasToppedUp: boolean;
}

/** A sell: the one Solana message the Solana MPC wallet signs (the body of startSign). */
export interface SolanaOrderSolanaSign {
  chain: "solana";
  walletId: string;
  intent: SolanaIntent;
  msgHashHex: string;
  /** Sign and submit within this time, else prepare again. */
  expiresInSeconds: number;
}

export interface SolanaOrderPrepared {
  order: SolanaOrder;
  sign: SolanaOrderEvmSign | SolanaOrderSolanaSign;
}

/** POST /v1/trading/solana/orders/{id}/submit: exactly one of the two. */
export type SolanaOrderSubmitRequest =
  | { signature: string; signedTransactions?: never }
  | { signedTransactions: string[]; signature?: never };

// ── Error codes ────────────────────────────────────────────────────────────────────────────────────────────────────

/** The codes of the Solana MPC and order routes, with their HTTP status. */
export const SOLANA_ERROR_STATUS = {
  /** Solana MPC wallets are not turned on for this tenant (or this network). */
  SOLANA_MPC_OFF: 404,
  SOLANA_MPC_WALLET_EXISTS: 409,
  SOLANA_MPC_NEEDS_EVM_WALLET: 400,
  SOLANA_MPC_NOT_FROST: 409,
  SOLANA_CLUSTER_MISMATCH: 400,
  /** committee is neither ["DEVICE","AUREA"] nor ["BACKUP","AUREA"]. */
  SOLANA_MPC_COMMITTEE: 422,
  /** wireVersion must be 2 (422 on the Solana routes; 409 on a Solana wallet's backup proof). */
  SOLANA_MPC_WIRE_V2_REQUIRED: 422,
  /** A Solana MPC wallet signs with the platform's co-signer, not a tenant's own. */
  SOLANA_MPC_TENANT_COSIGNER: 409,
  /** POST /v1/mpc/wallets/{walletId}/sign/start was called for a Solana MPC wallet: use startSign(). Coded only
   *  once stable error codes are on for the tenant (Errors & Codes); before, the same 409 without details.code. */
  SOLANA_MPC_USE_SOLANA_ROUTE: 409,
  /** The signing policy refused the message: details.reason and details.reasons. */
  SOLANA_POLICY_REFUSED: 403,
  SOLANA_FEE_PAYER_UNAVAILABLE: 503,
  SOLANA_SPONSOR_BUDGET_EXHAUSTED: 429,
  SOLANA_ROUTE_UNSPONSORABLE: 503,
  /** Stock orders are not turned on for this tenant (or only sales are). */
  SOLANA_TRADING_OFF: 404,
  SOLANA_ORDER_NOT_FOUND: 404,
  SOLANA_ORDER_THROTTLED: 429,
  SOLANA_ORDER_SETUP_INCOMPLETE: 409,
  SOLANA_ORDER_BELOW_MINIMUM: 422,
  SOLANA_ORDER_ABOVE_LIMIT: 422,
  SOLANA_ORDER_NO_ROUTE: 503,
  SOLANA_ORDER_NO_EXIT: 409,
  SOLANA_ORDER_PRICE_MOVED: 409,
  SOLANA_ORDER_STATE: 409,
  SOLANA_ORDER_EXPIRED: 409,
  SOLANA_ORDER_TX_MISMATCH: 422,
  SOLANA_ORDER_SIGNATURE_INVALID: 422,
  /** A buy: the EVM wallet's gas could not be topped up; try again later. */
  XDAI_TOPUP_REFUSED: 409,
} as const;
export type SolanaErrorCode = keyof typeof SOLANA_ERROR_STATUS;

/** Whether an error is one of the Solana routes' coded refusals. */
export function isSolanaError(error: unknown): error is AureaApiError & { code: SolanaErrorCode } {
  return error instanceof AureaApiError && typeof error.code === "string" && error.code in SOLANA_ERROR_STATUS;
}

/** The signing policy's reasons of a 403 SOLANA_POLICY_REFUSED (an empty list for any other error). */
export function solanaPolicyReasons(error: unknown): string[] {
  if (!(error instanceof AureaApiError) || error.code !== "SOLANA_POLICY_REFUSED") return [];
  const details = error.details as { reasons?: unknown; reason?: unknown } | undefined;
  if (Array.isArray(details?.reasons)) return details.reasons.filter((r): r is string => typeof r === "string");
  return typeof details?.reason === "string" ? [details.reason] : [];
}

// ── The intent helper ──────────────────────────────────────────────────────────────────────────────────────────────

const BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const DECIMAL = /^(0|[1-9][0-9]*)$/;
const U64_MAX = (1n << 64n) - 1n;
/** The largest Solana transaction (packet size). */
export const SOLANA_MAX_MESSAGE_BYTES = 1232;
export const APPROVAL_CHALLENGE_DOMAIN = "aurea-mpc-approval/v1";

const toHex = (bytes: Uint8Array): string => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

/** Bytes of a hex string (with or without 0x). */
export function hexToBytes(hex: string): Uint8Array {
  const h = hex.replace(/^0x/i, "");
  if (h.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(h)) throw new TypeError("not a hex string");
  const out = new Uint8Array(h.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

function fromBase64(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

function subtle(): SubtleCrypto {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  if (!c?.subtle) throw new Error("Web Crypto (globalThis.crypto.subtle) is not available: use Node.js 20 or later");
  return c.subtle;
}

async function sha256(bytes: Uint8Array): Promise<Uint8Array> {
  return new Uint8Array(await subtle().digest("SHA-256", bytes as BufferSource));
}

export interface BuildSolanaIntentInput {
  /** The serialized message (legacy or v0), bytes or hex: what every signer signs, not the transaction. */
  message: Uint8Array | string;
  cluster: SolanaCluster;
  lookupTables?: Record<SolanaAddress, SolanaAddress[]>;
  order?: SolanaIntentOrder;
}

/**
 * The intent and msgHashHex of startSign for a serialized Solana message, checked as the API checks them (base58
 * keys, decimal amounts below 2^64, at most 8 lookup tables of 256 addresses, at most 1,232 bytes).
 */
export function buildSolanaIntent(input: BuildSolanaIntentInput): { intent: SolanaIntent; msgHashHex: string } {
  const message = typeof input.message === "string" ? hexToBytes(input.message) : input.message;
  if (message.length === 0 || message.length > SOLANA_MAX_MESSAGE_BYTES) {
    throw new RangeError(`the message is 1 to ${SOLANA_MAX_MESSAGE_BYTES} bytes`);
  }
  if (!["mainnet-beta", "devnet", "testnet"].includes(input.cluster)) throw new TypeError("cluster: mainnet-beta, devnet or testnet");
  const key = (value: unknown, name: string) => {
    if (typeof value !== "string" || !BASE58.test(value)) throw new TypeError(`${name}: a base58 public key`);
  };
  const amount = (value: unknown, name: string) => {
    if (typeof value !== "string" || value.length > 40 || !DECIMAL.test(value) || BigInt(value) > U64_MAX) {
      throw new TypeError(`${name}: a decimal string below 2^64`);
    }
  };
  if (input.lookupTables) {
    const tables = Object.entries(input.lookupTables);
    if (tables.length > 8) throw new RangeError("at most 8 lookup tables");
    for (const [table, addresses] of tables) {
      key(table, "lookupTables key");
      if (!Array.isArray(addresses) || addresses.length > 256) throw new RangeError("a lookup table holds at most 256 addresses");
      addresses.forEach((a, i) => key(a, `lookupTables[${table}][${i}]`));
    }
  }
  const o = input.order;
  if (o) {
    if (typeof o.orderId !== "string" || o.orderId.length < 1 || o.orderId.length > 128) throw new TypeError("order.orderId: 1 to 128 characters");
    if (o.side !== "buy" && o.side !== "sell") throw new TypeError("order.side: buy or sell");
    key(o.asset, "order.asset");
    amount(o.amountIn, "order.amountIn");
    amount(o.minOut, "order.minOut");
    if (o.depositAddress !== undefined) key(o.depositAddress, "order.depositAddress");
    if (o.quoteMint !== undefined) key(o.quoteMint, "order.quoteMint");
    if (o.quoteAmount !== undefined) amount(o.quoteAmount, "order.quoteAmount");
  }
  const intent: SolanaIntent = {
    v: 1,
    kind: "solana",
    cluster: input.cluster,
    message: toBase64(message),
    ...(input.lookupTables && { lookupTables: input.lookupTables }),
    ...(o && { order: o }),
  };
  return { intent, msgHashHex: toHex(message) };
}

/** The message bytes of an intent. */
export function solanaIntentMessage(intent: Pick<SolanaIntent, "message">): Uint8Array {
  return fromBase64(intent.message);
}

/** SHA-256 of the message, hex: the `digest` startSign answers. */
export async function solanaMessageDigest(message: Uint8Array | string): Promise<string> {
  return toHex(await sha256(typeof message === "string" ? hexToBytes(message) : message));
}

/**
 * What the user's approval key signs for a Solana signature, hex:
 * SHA-256("aurea-mpc-approval/v1" 0x00 ‖ lp16(walletId) ‖ SHA-256(message)), lp16 = 2-byte big-endian length ‖ bytes.
 * walletId is the Solana wallet's id. A passkey takes it as its WebAuthn challenge; a device key signs it with
 * ECDSA P-256 as the SHA-256 digest (raw r‖s).
 */
export async function solanaApprovalChallenge(walletId: string, message: Uint8Array | string): Promise<string> {
  const digest = await sha256(typeof message === "string" ? hexToBytes(message) : message);
  const enc = new TextEncoder();
  const domain = enc.encode(APPROVAL_CHALLENGE_DOMAIN);
  const id = enc.encode(walletId);
  if (id.length > 0xffff) throw new RangeError("walletId is too long");
  const input = new Uint8Array(domain.length + 1 + 2 + id.length + 32);
  input.set(domain, 0);
  input[domain.length] = 0;
  input[domain.length + 1] = id.length >> 8;
  input[domain.length + 2] = id.length & 0xff;
  input.set(id, domain.length + 3);
  input.set(digest, domain.length + 3 + id.length);
  return toHex(await sha256(input));
}

// ── Clients ────────────────────────────────────────────────────────────────────────────────────────────────────────

/** What the clients need of Aurea: its request(). */
export interface SolanaRequester {
  request<T = unknown>(method: string, path: string, options?: RequestOptions): Promise<T>;
}

type CallOptions = Pick<RequestOptions, "signal" | "headers">;

/** The user's Solana MPC wallet (aurea.solanaMpc). Every call carries the signed-in user's access token. */
export class SolanaMpcClient {
  constructor(private readonly api: SolanaRequester) {}

  /** The user's Solana wallet, its backup, the upgrade and the next step. 404 SOLANA_MPC_OFF when not available. */
  status(query: { isTestnet?: boolean } = {}, options: CallOptions = {}): Promise<SolanaMpcStatus> {
    return this.api.request("GET", "/v1/mpc/solana/status", {
      ...options,
      query: query.isTestnet === undefined ? undefined : { isTestnet: String(query.isTestnet) },
    });
  }

  /** Starts the 2-of-3 key generation; the device then runs the ceremony and registers the wallet with `register`. */
  startDkg(body: SolanaDkgStartRequest, options: CallOptions = {}): Promise<SolanaDkgStartResponse> {
    return this.api.request("POST", "/v1/mpc/solana/wallets/dkg/start", { ...options, body });
  }

  /** Starts a signature of one Solana message (build the intent with buildSolanaIntent). */
  startSign(walletId: string, body: SolanaSignStartRequest, options: CallOptions = {}): Promise<SolanaSignStartResponse> {
    return this.api.request("POST", `/v1/mpc/solana/wallets/${encodeURIComponent(walletId)}/sign/start`, { ...options, body });
  }
}

/** The user's stock orders on Solana (aurea.solanaOrders). Every call carries the signed-in user's access token. */
export class SolanaOrdersClient {
  constructor(private readonly api: SolanaRequester) {}

  /** A quote (state quoted, valid until quoteExpiresAt). */
  quote(body: SolanaOrderQuoteRequest, options: CallOptions = {}): Promise<SolanaOrder> {
    return this.api.request("POST", "/v1/trading/solana/orders/quote", { ...options, body });
  }

  /** What the wallet signs: a sell's Solana message, or a buy's EVM transactions. Call again when it expired. */
  prepare(orderId: string, options: CallOptions = {}): Promise<SolanaOrderPrepared> {
    return this.api.request("POST", `/v1/trading/solana/orders/${encodeURIComponent(orderId)}/prepare`, options);
  }

  /** Sends the signature (sell: the 64-byte signature, hex or base64) or the signed EVM transactions (buy). */
  submit(orderId: string, body: SolanaOrderSubmitRequest, options: CallOptions = {}): Promise<SolanaOrder> {
    return this.api.request("POST", `/v1/trading/solana/orders/${encodeURIComponent(orderId)}/submit`, { ...options, body });
  }

  /** Cancels a quoted order (an order already signed cannot be cancelled). */
  cancel(orderId: string, options: CallOptions = {}): Promise<SolanaOrder> {
    return this.api.request("POST", `/v1/trading/solana/orders/${encodeURIComponent(orderId)}/cancel`, options);
  }

  get(orderId: string, options: CallOptions = {}): Promise<SolanaOrder> {
    return this.api.request("GET", `/v1/trading/solana/orders/${encodeURIComponent(orderId)}`, options);
  }

  /** The stocks an order may trade, with their mint, decimals and multiplier (mainnet only: empty on a test network). */
  async assets(query: { isTestnet?: boolean } = {}, options: CallOptions = {}): Promise<SolanaAsset[]> {
    const answer = await this.api.request<{ assets: SolanaAsset[] }>("GET", "/v1/trading/solana/assets", {
      ...options,
      query: query.isTestnet === undefined ? undefined : { isTestnet: String(query.isTestnet) },
    });
    return answer?.assets ?? [];
  }

  /** The user's latest 50 orders, newest first. */
  async list(options: CallOptions = {}): Promise<SolanaOrder[]> {
    const answer = await this.api.request<{ orders: SolanaOrder[] }>("GET", "/v1/trading/solana/orders", options);
    return answer?.orders ?? [];
  }
}
