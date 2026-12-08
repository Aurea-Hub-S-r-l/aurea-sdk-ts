/**
 * @aureahub/sdk — TypeScript SDK for the Aurea API (https://docs.aureahub.com).
 * Questions: help@aureahub.com.
 */
export { Aurea, DEFAULT_BASE_URL } from "./client";
export type { AureaOptions, AccessToken, RequestOptions } from "./client";
export {
  signRequest,
  bodyHash,
  signingString,
  hmacSha256Hex,
  isSignedRoute,
  pathWithQuery,
  takesNoAccessToken,
} from "./signing";
export type { SignInput, SignedHeaders } from "./signing";
export {
  createServerTokenSigner,
  serverTokenBodyHash,
  serverTokenUri,
  serverTokenSigningInput,
  randomServerTokenNonce,
  takesServerTokenHeader,
  SERVER_TOKEN_TYPE,
  SERVER_TOKEN_HEADER,
  SERVER_TOKEN_MAX_LIFETIME_SECONDS,
  SERVER_TOKEN_NONCE_PATTERN,
} from "./server-token";
export type { ServerTokenSigner, ServerTokenSignerOptions, ServerTokenRequest, ServerTokenClaims } from "./server-token";
export {
  SERVER_AUTH_ERROR_STATUS,
  SERVER_AUTH_NEXT_STEPS,
  SERVER_CREDENTIAL_ERROR_STATUS,
  WALLET_PROTECTION_ERROR_STATUS,
  BANK_RAMP_PROFILE_ERROR_STATUS,
  isServerAuthError,
  isServerCredentialError,
  isWalletProtectionError,
  isBankRampProfileInvalid,
  profileInvalidFields,
} from "./error-codes";
export type {
  ServerAuthErrorCode,
  ServerCredentialErrorCode,
  WalletProtectionErrorCode,
  BankRampProfileErrorCode,
  BankRampProfileInvalidDetails,
} from "./error-codes";
export {
  SolanaMpcClient,
  SolanaOrdersClient,
  buildSolanaIntent,
  solanaIntentMessage,
  solanaMessageDigest,
  solanaApprovalChallenge,
  hexToBytes,
  isSolanaError,
  solanaPolicyReasons,
  SOLANA_ERROR_STATUS,
  SOLANA_MAX_MESSAGE_BYTES,
  APPROVAL_CHALLENGE_DOMAIN,
} from "./solana";
export type {
  SolanaCluster,
  SolanaAddress,
  DecimalString,
  SolanaIntent,
  SolanaIntentOrder,
  SolanaApproval,
  SolanaApprovalKey,
  SolanaMpcStatus,
  SolanaMpcWallet,
  SolanaUpgradeState,
  SolanaDkgStartRequest,
  SolanaDkgStartResponse,
  SolanaCommittee,
  SolanaSignStartRequest,
  SolanaSignStartResponse,
  SolanaOrder,
  SolanaOrderState,
  SolanaOrderNextStep,
  SolanaOrderLeg,
  SolanaOrderFee,
  SolanaOrderRefund,
  SolanaOrderUnits,
  SolanaOrderRetry,
  SolanaAsset,
  SolanaOrderQuoteRequest,
  SolanaOrderPrepared,
  SolanaOrderEvmSign,
  SolanaOrderSolanaSign,
  SolanaOrderSubmitRequest,
  SolanaErrorCode,
  SolanaRequester,
  BuildSolanaIntentInput,
} from "./solana";
export {
  EarnClient,
  EarnOperationFailedError,
  EarnOperationTimeoutError,
  earnBelowMinimumOf,
  signEarnRound,
  toEarnSignature,
} from "./earn";
export type {
  EarnSourceAsset,
  EarnCurrency,
  EarnMoney,
  EarnOperationState,
  EarnActionReason,
  EarnLegKind,
  EarnLegState,
  EarnLeg,
  EarnFee,
  EarnFx,
  EarnTypedData,
  EarnStepPurpose,
  EarnSigningStep,
  EarnSigning,
  EarnOutcome,
  EarnOutcomeOverall,
  EarnRedemption,
  EarnOperation,
  EarnQuoteQuery,
  EarnSpeed,
  EarnQuote,
  EarnDepositRequest,
  EarnWithdrawalRequest,
  EarnHistoryPoint,
  EarnPositionHistory,
  EarnPositionHistoryQuery,
  EarnEligibilityFacts,
  EarnRestrictionReason,
  EarnEligibility,
  EarnSandboxOutcome,
  EarnSandboxSimulation,
  EarnSignature,
  EarnSignatureLike,
  EarnSigner,
  EarnWaitOptions,
  EarnRequester,
  EarnMinimumsBasis,
  EarnProductMinimums,
  EarnSourceAssetMinimums,
  EarnBelowMinimum,
} from "./earn";
export { idempotencyKey, isValidIdempotencyKey, wasReplayed, withIdempotencyKey } from "./idempotency";
export { paginateOffset, paginatePages, paginateSkip, collect } from "./pagination";
export type { PaginateOptions, ItemOf } from "./pagination";
export {
  AureaError,
  AureaApiError,
  AureaValidationError,
  AureaAuthenticationError,
  AureaPermissionError,
  AureaNotFoundError,
  AureaConflictError,
  AureaGoneError,
  AureaPayloadTooLargeError,
  AureaLockedError,
  AureaRateLimitError,
  AureaServerError,
  AureaConnectionError,
  AureaConfigurationError,
  createApiError,
  apiErrorFromResponse,
  errorCode,
  parseRetryAfter,
  SUPPORT_EMAIL,
} from "./errors";
export type { ApiErrorInit } from "./errors";
export { createTransport, backoffMs } from "./transport";
export type { TransportOptions, FetchLike } from "./transport";
// The generated API classes and models (from the production OpenAPI document).
export * from "./generated/apis/index";
export * from "./generated/models/index";
// The card program's class with the calls 0.4.x named after the older paths (deprecated); it replaces the generated one.
export { CardProgramApi } from "./card-program";
export type {
  V1CardProgramAuthNonceGetRequest,
  V1CardProgramEurAccountLinkSafePostOperationRequest,
  V1CardProgramSafeDeployPostOperationRequest,
} from "./card-program";
export * from "./compat/models/V1CardProgramEurAccountLinkSafePostRequest";
export * from "./compat/models/V1CardProgramEurAccountLinkSafePost200Response";
export * from "./compat/models/V1CardProgramSafeDeployPostRequest";
export * from "./compat/models/V1CardProgramAuthNonceGet400Response";
export * from "./compat/models/V1CardProgramAuthNonceGet403Response";
// The generated names 0.5.x exported that today's document renames (same JSON, deprecated).
export * from "./compat/renamed";
export { Configuration, BASE_PATH, RequiredError } from "./generated/runtime";
export type { ConfigurationParameters, Middleware, InitOverrideFunction, ApiResponse } from "./generated/runtime";
export const VERSION = "0.6.0";
