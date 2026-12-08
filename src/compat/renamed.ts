/**
 * Names 0.5.x exported for generated models that today's production document gives other names (the Solana answers
 * the document now names, answers it folds into another operation's identical one). Each is the same JSON under the
 * new name; deprecated, kept so code written for 0.5.x compiles. Written once by a script (0.6.0), not generated.
 */
import {
  SolanaMpcApproval,
  SolanaMpcApprovalAlgEnum,
  SolanaMpcApprovalFromJSON,
  SolanaMpcApprovalFromJSONTyped,
  SolanaMpcApprovalKey,
  SolanaMpcApprovalKeyAlgEnum,
  SolanaMpcApprovalKeyFromJSON,
  SolanaMpcApprovalKeyFromJSONTyped,
  SolanaMpcApprovalKeyToJSON,
  SolanaMpcApprovalKeyToJSONTyped,
  SolanaMpcApprovalToJSON,
  SolanaMpcApprovalToJSONTyped,
  SolanaMpcDkgRegister,
  SolanaMpcDkgRegisterChainEnum,
  SolanaMpcDkgRegisterClusterEnum,
  SolanaMpcDkgRegisterCurveEnum,
  SolanaMpcDkgRegisterFromJSON,
  SolanaMpcDkgRegisterFromJSONTyped,
  SolanaMpcDkgRegisterSchemeEnum,
  SolanaMpcDkgRegisterToJSON,
  SolanaMpcDkgRegisterToJSONTyped,
  SolanaMpcDkgStart,
  SolanaMpcDkgStartCurveEnum,
  SolanaMpcDkgStartFromJSON,
  SolanaMpcDkgStartFromJSONTyped,
  SolanaMpcDkgStartSchemeEnum,
  SolanaMpcDkgStartToJSON,
  SolanaMpcDkgStartToJSONTyped,
  SolanaMpcDkgStartWireVersionEnum,
  SolanaMpcIntent,
  SolanaMpcIntentClusterEnum,
  SolanaMpcIntentFromJSON,
  SolanaMpcIntentFromJSONTyped,
  SolanaMpcIntentKindEnum,
  SolanaMpcIntentOrder,
  SolanaMpcIntentOrderFromJSON,
  SolanaMpcIntentOrderFromJSONTyped,
  SolanaMpcIntentOrderSideEnum,
  SolanaMpcIntentOrderToJSON,
  SolanaMpcIntentOrderToJSONTyped,
  SolanaMpcIntentToJSON,
  SolanaMpcIntentToJSONTyped,
  SolanaMpcIntentVEnum,
  SolanaMpcRecoveryWindow,
  SolanaMpcRecoveryWindowFromJSON,
  SolanaMpcRecoveryWindowFromJSONTyped,
  SolanaMpcRecoveryWindowToJSON,
  SolanaMpcRecoveryWindowToJSONTyped,
  SolanaMpcSignStart,
  SolanaMpcSignStartCommitteeEnum,
  SolanaMpcSignStartFromJSON,
  SolanaMpcSignStartFromJSONTyped,
  SolanaMpcSignStartToJSON,
  SolanaMpcSignStartToJSONTyped,
  SolanaMpcStatus,
  SolanaMpcStatusFromJSON,
  SolanaMpcStatusFromJSONTyped,
  SolanaMpcStatusNextStepEnum,
  SolanaMpcStatusToJSON,
  SolanaMpcStatusToJSONTyped,
  SolanaMpcStatusTradingEnum,
  SolanaMpcStatusWallet,
  SolanaMpcStatusWalletChainEnum,
  SolanaMpcStatusWalletCurveEnum,
  SolanaMpcStatusWalletFromJSON,
  SolanaMpcStatusWalletFromJSONTyped,
  SolanaMpcStatusWalletSchemeEnum,
  SolanaMpcStatusWalletToJSON,
  SolanaMpcStatusWalletToJSONTyped,
  SolanaMpcUpgrade,
  SolanaMpcUpgradeFromJSON,
  SolanaMpcUpgradeFromJSONTyped,
  SolanaMpcUpgradeStateEnum,
  SolanaMpcUpgradeToJSON,
  SolanaMpcUpgradeToJSONTyped,
  SolanaOrder,
  SolanaOrderAsset,
  SolanaOrderAssetCategoryEnum,
  SolanaOrderAssetFromJSON,
  SolanaOrderAssetFromJSONTyped,
  SolanaOrderAssetToJSON,
  SolanaOrderAssetToJSONTyped,
  SolanaOrderAssets,
  SolanaOrderAssetsFromJSON,
  SolanaOrderAssetsFromJSONTyped,
  SolanaOrderAssetsToJSON,
  SolanaOrderAssetsToJSONTyped,
  SolanaOrderFee,
  SolanaOrderFeeFromJSON,
  SolanaOrderFeeFromJSONTyped,
  SolanaOrderFeeToJSON,
  SolanaOrderFeeToJSONTyped,
  SolanaOrderFromJSON,
  SolanaOrderFromJSONTyped,
  SolanaOrderLeg,
  SolanaOrderLegChainEnum,
  SolanaOrderLegFromJSON,
  SolanaOrderLegFromJSONTyped,
  SolanaOrderLegKindEnum,
  SolanaOrderLegStatusEnum,
  SolanaOrderLegToJSON,
  SolanaOrderLegToJSONTyped,
  SolanaOrderList,
  SolanaOrderListFromJSON,
  SolanaOrderListFromJSONTyped,
  SolanaOrderListToJSON,
  SolanaOrderListToJSONTyped,
  SolanaOrderNextStepEnum,
  SolanaOrderPrepare,
  SolanaOrderPrepareFromJSON,
  SolanaOrderPrepareFromJSONTyped,
  SolanaOrderPrepareToJSON,
  SolanaOrderPrepareToJSONTyped,
  SolanaOrderRefund,
  SolanaOrderRefundChainEnum,
  SolanaOrderRefundFromJSON,
  SolanaOrderRefundFromJSONTyped,
  SolanaOrderRefundProviderEnum,
  SolanaOrderRefundToJSON,
  SolanaOrderRefundToJSONTyped,
  SolanaOrderRetry,
  SolanaOrderRetryFromJSON,
  SolanaOrderRetryFromJSONTyped,
  SolanaOrderRetrySideEnum,
  SolanaOrderRetryToJSON,
  SolanaOrderRetryToJSONTyped,
  SolanaOrderSideEnum,
  SolanaOrderSign,
  SolanaOrderSignChainEnum,
  SolanaOrderSignFromJSON,
  SolanaOrderSignFromJSONTyped,
  SolanaOrderSignToJSON,
  SolanaOrderSignToJSONTyped,
  SolanaOrderSignTransaction,
  SolanaOrderSignTransactionFromJSON,
  SolanaOrderSignTransactionFromJSONTyped,
  SolanaOrderSignTransactionKindEnum,
  SolanaOrderSignTransactionToJSON,
  SolanaOrderSignTransactionToJSONTyped,
  SolanaOrderStateEnum,
  SolanaOrderToJSON,
  SolanaOrderToJSONTyped,
  SolanaOrderUnits,
  SolanaOrderUnitsAmountInEnum,
  SolanaOrderUnitsAsset,
  SolanaOrderUnitsAssetFromJSON,
  SolanaOrderUnitsAssetFromJSONTyped,
  SolanaOrderUnitsAssetToJSON,
  SolanaOrderUnitsAssetToJSONTyped,
  SolanaOrderUnitsEure,
  SolanaOrderUnitsEureFromJSON,
  SolanaOrderUnitsEureFromJSONTyped,
  SolanaOrderUnitsEureToJSON,
  SolanaOrderUnitsEureToJSONTyped,
  SolanaOrderUnitsFromJSON,
  SolanaOrderUnitsFromJSONTyped,
  SolanaOrderUnitsOutEnum,
  SolanaOrderUnitsToJSON,
  SolanaOrderUnitsToJSONTyped,
  V1AdminTenantsIdCredentialRotationGet200Response,
  V1AdminTenantsIdCredentialRotationGet200ResponseFromJSON,
  V1AdminTenantsIdCredentialRotationGet200ResponseFromJSONTyped,
  V1AdminTenantsIdCredentialRotationGet200ResponseOverlap,
  V1AdminTenantsIdCredentialRotationGet200ResponseOverlapFromJSON,
  V1AdminTenantsIdCredentialRotationGet200ResponseOverlapFromJSONTyped,
  V1AdminTenantsIdCredentialRotationGet200ResponseOverlapModeEnum,
  V1AdminTenantsIdCredentialRotationGet200ResponseOverlapToJSON,
  V1AdminTenantsIdCredentialRotationGet200ResponseOverlapToJSONTyped,
  V1AdminTenantsIdCredentialRotationGet200ResponseToJSON,
  V1AdminTenantsIdCredentialRotationGet200ResponseToJSONTyped,
  V1AdminTenantsIdRotateKeyPost202Response,
  V1AdminTenantsIdRotateKeyPost202ResponseFromJSON,
  V1AdminTenantsIdRotateKeyPost202ResponseFromJSONTyped,
  V1AdminTenantsIdRotateKeyPost202ResponseStateEnum,
  V1AdminTenantsIdRotateKeyPost202ResponseToJSON,
  V1AdminTenantsIdRotateKeyPost202ResponseToJSONTyped,
  V1AdminTenantsIdRotateKeyPost403Response,
  V1AdminTenantsIdRotateKeyPost403ResponseFromJSON,
  V1AdminTenantsIdRotateKeyPost403ResponseFromJSONTyped,
  V1AdminTenantsIdRotateKeyPost403ResponseToJSON,
  V1AdminTenantsIdRotateKeyPost403ResponseToJSONTyped,
  V1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response,
  V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSON,
  V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSONTyped,
  V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSON,
  V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSONTyped,
  V1AuthLoginPost200Response,
  V1AuthLoginPost200ResponseFromJSON,
  V1AuthLoginPost200ResponseFromJSONTyped,
  V1AuthLoginPost200ResponseToJSON,
  V1AuthLoginPost200ResponseToJSONTyped,
  V1AuthLoginPost401Response,
  V1AuthLoginPost401ResponseFromJSON,
  V1AuthLoginPost401ResponseFromJSONTyped,
  V1AuthLoginPost401ResponseToJSON,
  V1AuthLoginPost401ResponseToJSONTyped,
  V1AuthPasskeysGet200ResponseDataInner,
  V1AuthPasskeysGet200ResponseDataInnerDeviceTypeEnum,
  V1AuthPasskeysGet200ResponseDataInnerFromJSON,
  V1AuthPasskeysGet200ResponseDataInnerFromJSONTyped,
  V1AuthPasskeysGet200ResponseDataInnerStatusEnum,
  V1AuthPasskeysGet200ResponseDataInnerToJSON,
  V1AuthPasskeysGet200ResponseDataInnerToJSONTyped,
  V1AuthRegisterPost201ResponseUser,
  V1AuthRegisterPost201ResponseUserFromJSON,
  V1AuthRegisterPost201ResponseUserFromJSONTyped,
  V1AuthRegisterPost201ResponseUserRoleEnum,
  V1AuthRegisterPost201ResponseUserToJSON,
  V1AuthRegisterPost201ResponseUserToJSONTyped,
  V1AuthRegisterPost201ResponseWallet,
  V1AuthRegisterPost201ResponseWalletFromJSON,
  V1AuthRegisterPost201ResponseWalletFromJSONTyped,
  V1AuthRegisterPost201ResponseWalletToJSON,
  V1AuthRegisterPost201ResponseWalletToJSONTyped,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTx,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInner,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerFromJSON,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerFromJSONTyped,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerToJSON,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerToJSONTyped,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxFromJSON,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxFromJSONTyped,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxToJSON,
  V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxToJSONTyped,
  V1UsersIdPut404Response,
  V1UsersIdPut404ResponseFromJSON,
  V1UsersIdPut404ResponseFromJSONTyped,
  V1UsersIdPut404ResponseToJSON,
  V1UsersIdPut404ResponseToJSONTyped,
  V1UsersMePatch401Response,
  V1UsersMePatch401ResponseFromJSON,
  V1UsersMePatch401ResponseFromJSONTyped,
  V1UsersMePatch401ResponseToJSON,
  V1UsersMePatch401ResponseToJSONTyped,
  V1UsersSearchGet200ResponseDataInnerWalletsInner,
  V1UsersSearchGet200ResponseDataInnerWalletsInnerFromJSON,
  V1UsersSearchGet200ResponseDataInnerWalletsInnerFromJSONTyped,
  V1UsersSearchGet200ResponseDataInnerWalletsInnerToJSON,
  V1UsersSearchGet200ResponseDataInnerWalletsInnerToJSONTyped,
  instanceOfSolanaMpcApproval,
  instanceOfSolanaMpcApprovalKey,
  instanceOfSolanaMpcDkgRegister,
  instanceOfSolanaMpcDkgStart,
  instanceOfSolanaMpcIntent,
  instanceOfSolanaMpcIntentOrder,
  instanceOfSolanaMpcRecoveryWindow,
  instanceOfSolanaMpcSignStart,
  instanceOfSolanaMpcStatus,
  instanceOfSolanaMpcStatusWallet,
  instanceOfSolanaMpcUpgrade,
  instanceOfSolanaOrder,
  instanceOfSolanaOrderAsset,
  instanceOfSolanaOrderAssets,
  instanceOfSolanaOrderFee,
  instanceOfSolanaOrderLeg,
  instanceOfSolanaOrderList,
  instanceOfSolanaOrderPrepare,
  instanceOfSolanaOrderRefund,
  instanceOfSolanaOrderRetry,
  instanceOfSolanaOrderSign,
  instanceOfSolanaOrderSignTransaction,
  instanceOfSolanaOrderUnits,
  instanceOfSolanaOrderUnitsAsset,
  instanceOfSolanaOrderUnitsEure,
  instanceOfV1AdminTenantsIdCredentialRotationGet200Response,
  instanceOfV1AdminTenantsIdCredentialRotationGet200ResponseOverlap,
  instanceOfV1AdminTenantsIdRotateKeyPost202Response,
  instanceOfV1AdminTenantsIdRotateKeyPost403Response,
  instanceOfV1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response,
  instanceOfV1AuthLoginPost200Response,
  instanceOfV1AuthLoginPost401Response,
  instanceOfV1AuthPasskeysGet200ResponseDataInner,
  instanceOfV1AuthRegisterPost201ResponseUser,
  instanceOfV1AuthRegisterPost201ResponseWallet,
  instanceOfV1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTx,
  instanceOfV1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInner,
  instanceOfV1UsersIdPut404Response,
  instanceOfV1UsersMePatch401Response,
  instanceOfV1UsersSearchGet200ResponseDataInnerWalletsInner,
} from "../generated/models/index";

/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200Response` (the same JSON). */
export type V1AdminTenantsIdCredentialRotationPreviousDelete200Response = V1AdminTenantsIdCredentialRotationGet200Response;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseFromJSON`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseFromJSON = V1AdminTenantsIdCredentialRotationGet200ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseFromJSONTyped`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseFromJSONTyped = V1AdminTenantsIdCredentialRotationGet200ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseToJSON`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseToJSON = V1AdminTenantsIdCredentialRotationGet200ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseToJSONTyped`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseToJSONTyped = V1AdminTenantsIdCredentialRotationGet200ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsIdCredentialRotationGet200Response`. */
export const instanceOfV1AdminTenantsIdCredentialRotationPreviousDelete200Response = instanceOfV1AdminTenantsIdCredentialRotationGet200Response;

/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseOverlap` (the same JSON). */
export type V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlap = V1AdminTenantsIdCredentialRotationGet200ResponseOverlap;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseOverlapFromJSON`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlapFromJSON = V1AdminTenantsIdCredentialRotationGet200ResponseOverlapFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseOverlapFromJSONTyped`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlapFromJSONTyped = V1AdminTenantsIdCredentialRotationGet200ResponseOverlapFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseOverlapToJSON`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlapToJSON = V1AdminTenantsIdCredentialRotationGet200ResponseOverlapToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseOverlapToJSONTyped`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlapToJSONTyped = V1AdminTenantsIdCredentialRotationGet200ResponseOverlapToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsIdCredentialRotationGet200ResponseOverlap`. */
export const instanceOfV1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlap = instanceOfV1AdminTenantsIdCredentialRotationGet200ResponseOverlap;

/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403Response` (the same JSON). */
export type V1AdminTenantsIdCredentialRotationPreviousDelete401Response = V1AdminTenantsIdRotateKeyPost403Response;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseFromJSON`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete401ResponseFromJSON = V1AdminTenantsIdRotateKeyPost403ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseFromJSONTyped`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete401ResponseFromJSONTyped = V1AdminTenantsIdRotateKeyPost403ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseToJSON`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete401ResponseToJSON = V1AdminTenantsIdRotateKeyPost403ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseToJSONTyped`. */
export const V1AdminTenantsIdCredentialRotationPreviousDelete401ResponseToJSONTyped = V1AdminTenantsIdRotateKeyPost403ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsIdRotateKeyPost403Response`. */
export const instanceOfV1AdminTenantsIdCredentialRotationPreviousDelete401Response = instanceOfV1AdminTenantsIdRotateKeyPost403Response;

/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost202Response` (the same JSON). */
export type V1AdminTenantsIdRotateSecretPost202Response = V1AdminTenantsIdRotateKeyPost202Response;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost202ResponseFromJSON`. */
export const V1AdminTenantsIdRotateSecretPost202ResponseFromJSON = V1AdminTenantsIdRotateKeyPost202ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost202ResponseFromJSONTyped`. */
export const V1AdminTenantsIdRotateSecretPost202ResponseFromJSONTyped = V1AdminTenantsIdRotateKeyPost202ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost202ResponseToJSON`. */
export const V1AdminTenantsIdRotateSecretPost202ResponseToJSON = V1AdminTenantsIdRotateKeyPost202ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost202ResponseToJSONTyped`. */
export const V1AdminTenantsIdRotateSecretPost202ResponseToJSONTyped = V1AdminTenantsIdRotateKeyPost202ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsIdRotateKeyPost202Response`. */
export const instanceOfV1AdminTenantsIdRotateSecretPost202Response = instanceOfV1AdminTenantsIdRotateKeyPost202Response;

/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403Response` (the same JSON). */
export type V1AdminTenantsIdRotateSecretPost403Response = V1AdminTenantsIdRotateKeyPost403Response;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseFromJSON`. */
export const V1AdminTenantsIdRotateSecretPost403ResponseFromJSON = V1AdminTenantsIdRotateKeyPost403ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseFromJSONTyped`. */
export const V1AdminTenantsIdRotateSecretPost403ResponseFromJSONTyped = V1AdminTenantsIdRotateKeyPost403ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseToJSON`. */
export const V1AdminTenantsIdRotateSecretPost403ResponseToJSON = V1AdminTenantsIdRotateKeyPost403ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseToJSONTyped`. */
export const V1AdminTenantsIdRotateSecretPost403ResponseToJSONTyped = V1AdminTenantsIdRotateKeyPost403ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsIdRotateKeyPost403Response`. */
export const instanceOfV1AdminTenantsIdRotateSecretPost403Response = instanceOfV1AdminTenantsIdRotateKeyPost403Response;

/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403Response` (the same JSON). */
export type V1AdminTenantsIdRotateSecretPost404Response = V1AdminTenantsIdRotateKeyPost403Response;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseFromJSON`. */
export const V1AdminTenantsIdRotateSecretPost404ResponseFromJSON = V1AdminTenantsIdRotateKeyPost403ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseFromJSONTyped`. */
export const V1AdminTenantsIdRotateSecretPost404ResponseFromJSONTyped = V1AdminTenantsIdRotateKeyPost403ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseToJSON`. */
export const V1AdminTenantsIdRotateSecretPost404ResponseToJSON = V1AdminTenantsIdRotateKeyPost403ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost403ResponseToJSONTyped`. */
export const V1AdminTenantsIdRotateSecretPost404ResponseToJSONTyped = V1AdminTenantsIdRotateKeyPost403ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsIdRotateKeyPost403Response`. */
export const instanceOfV1AdminTenantsIdRotateSecretPost404Response = instanceOfV1AdminTenantsIdRotateKeyPost403Response;

/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response` (the same JSON). */
export type V1AdminTenantsTenantIdUsersUserIdEmailChangePost403Response = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSON`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost403ResponseFromJSON = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSONTyped`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost403ResponseFromJSONTyped = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSON`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost403ResponseToJSON = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSONTyped`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost403ResponseToJSONTyped = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response`. */
export const instanceOfV1AdminTenantsTenantIdUsersUserIdEmailChangePost403Response = instanceOfV1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response;

/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response` (the same JSON). */
export type V1AdminTenantsTenantIdUsersUserIdEmailChangePost404Response = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSON`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost404ResponseFromJSON = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSONTyped`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost404ResponseFromJSONTyped = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSON`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost404ResponseToJSON = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSONTyped`. */
export const V1AdminTenantsTenantIdUsersUserIdEmailChangePost404ResponseToJSONTyped = V1AdminTenantsTenantIdUsersUserIdEmailChangePost409ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response`. */
export const instanceOfV1AdminTenantsTenantIdUsersUserIdEmailChangePost404Response = instanceOfV1AdminTenantsTenantIdUsersUserIdEmailChangePost409Response;

/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseUser` (the same JSON). */
export type V1AuthLoginPost200ResponseUser = V1AuthRegisterPost201ResponseUser;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseUserFromJSON`. */
export const V1AuthLoginPost200ResponseUserFromJSON = V1AuthRegisterPost201ResponseUserFromJSON;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseUserFromJSONTyped`. */
export const V1AuthLoginPost200ResponseUserFromJSONTyped = V1AuthRegisterPost201ResponseUserFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseUserToJSON`. */
export const V1AuthLoginPost200ResponseUserToJSON = V1AuthRegisterPost201ResponseUserToJSON;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseUserToJSONTyped`. */
export const V1AuthLoginPost200ResponseUserToJSONTyped = V1AuthRegisterPost201ResponseUserToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AuthRegisterPost201ResponseUser`. */
export const instanceOfV1AuthLoginPost200ResponseUser = instanceOfV1AuthRegisterPost201ResponseUser;

/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseWallet` (the same JSON). */
export type V1AuthLoginPost200ResponseWallet = V1AuthRegisterPost201ResponseWallet;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseWalletFromJSON`. */
export const V1AuthLoginPost200ResponseWalletFromJSON = V1AuthRegisterPost201ResponseWalletFromJSON;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseWalletFromJSONTyped`. */
export const V1AuthLoginPost200ResponseWalletFromJSONTyped = V1AuthRegisterPost201ResponseWalletFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseWalletToJSON`. */
export const V1AuthLoginPost200ResponseWalletToJSON = V1AuthRegisterPost201ResponseWalletToJSON;
/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseWalletToJSONTyped`. */
export const V1AuthLoginPost200ResponseWalletToJSONTyped = V1AuthRegisterPost201ResponseWalletToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AuthRegisterPost201ResponseWallet`. */
export const instanceOfV1AuthLoginPost200ResponseWallet = instanceOfV1AuthRegisterPost201ResponseWallet;

/** @deprecated Since 0.6.0: `V1AuthLoginPost401Response` (the same JSON). */
export type V1AuthLoginPost400Response = V1AuthLoginPost401Response;
/** @deprecated Since 0.6.0: `V1AuthLoginPost401ResponseFromJSON`. */
export const V1AuthLoginPost400ResponseFromJSON = V1AuthLoginPost401ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AuthLoginPost401ResponseFromJSONTyped`. */
export const V1AuthLoginPost400ResponseFromJSONTyped = V1AuthLoginPost401ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AuthLoginPost401ResponseToJSON`. */
export const V1AuthLoginPost400ResponseToJSON = V1AuthLoginPost401ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AuthLoginPost401ResponseToJSONTyped`. */
export const V1AuthLoginPost400ResponseToJSONTyped = V1AuthLoginPost401ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AuthLoginPost401Response`. */
export const instanceOfV1AuthLoginPost400Response = instanceOfV1AuthLoginPost401Response;

/** @deprecated Since 0.6.0: `V1AuthLoginPost200Response` (the same JSON). */
export type V1AuthMfaVerifyPost200Response = V1AuthLoginPost200Response;
/** @deprecated Since 0.6.0: `V1AuthLoginPost200ResponseFromJSON`. */
export const V1AuthMfaVerifyPost200ResponseFromJSON = V1AuthLoginPost200ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1AuthLoginPost200ResponseFromJSONTyped`. */
export const V1AuthMfaVerifyPost200ResponseFromJSONTyped = V1AuthLoginPost200ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AuthLoginPost200ResponseToJSON`. */
export const V1AuthMfaVerifyPost200ResponseToJSON = V1AuthLoginPost200ResponseToJSON;
/** @deprecated Since 0.6.0: `V1AuthLoginPost200ResponseToJSONTyped`. */
export const V1AuthMfaVerifyPost200ResponseToJSONTyped = V1AuthLoginPost200ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AuthLoginPost200Response`. */
export const instanceOfV1AuthMfaVerifyPost200Response = instanceOfV1AuthLoginPost200Response;

/** @deprecated Since 0.6.0: `V1AuthPasskeysGet200ResponseDataInner` (the same JSON). */
export type V1AuthPasskeysPost201Response = V1AuthPasskeysGet200ResponseDataInner;
/** @deprecated Since 0.6.0: `V1AuthPasskeysGet200ResponseDataInnerFromJSON`. */
export const V1AuthPasskeysPost201ResponseFromJSON = V1AuthPasskeysGet200ResponseDataInnerFromJSON;
/** @deprecated Since 0.6.0: `V1AuthPasskeysGet200ResponseDataInnerFromJSONTyped`. */
export const V1AuthPasskeysPost201ResponseFromJSONTyped = V1AuthPasskeysGet200ResponseDataInnerFromJSONTyped;
/** @deprecated Since 0.6.0: `V1AuthPasskeysGet200ResponseDataInnerToJSON`. */
export const V1AuthPasskeysPost201ResponseToJSON = V1AuthPasskeysGet200ResponseDataInnerToJSON;
/** @deprecated Since 0.6.0: `V1AuthPasskeysGet200ResponseDataInnerToJSONTyped`. */
export const V1AuthPasskeysPost201ResponseToJSONTyped = V1AuthPasskeysGet200ResponseDataInnerToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1AuthPasskeysGet200ResponseDataInner`. */
export const instanceOfV1AuthPasskeysPost201Response = instanceOfV1AuthPasskeysGet200ResponseDataInner;

/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTx` (the same JSON). */
export type V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTx = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTx;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxFromJSON`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxFromJSON = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxFromJSON;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxFromJSONTyped`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxFromJSONTyped = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxFromJSONTyped;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxToJSON`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxToJSON = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxToJSON;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxToJSONTyped`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxToJSONTyped = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTx`. */
export const instanceOfV1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTx = instanceOfV1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTx;

/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInner` (the same JSON). */
export type V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxAccessListInner = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInner;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerFromJSON`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxAccessListInnerFromJSON = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerFromJSON;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerFromJSONTyped`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxAccessListInnerFromJSONTyped = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerFromJSONTyped;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerToJSON`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxAccessListInnerToJSON = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerToJSON;
/** @deprecated Since 0.6.0: `V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerToJSONTyped`. */
export const V1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxAccessListInnerToJSONTyped = V1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInnerToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInner`. */
export const instanceOfV1EarnDepositsPost201ResponseSigningStepsInnerSignIntentTxAccessListInner = instanceOfV1EarnWithdrawalsPost201ResponseSigningStepsInnerSignIntentAnyOfTxAccessListInner;

/** @deprecated Since 0.6.0: `SolanaMpcStatus` (the same JSON). */
export type V1MpcSolanaStatusGet200Response = SolanaMpcStatus;
/** @deprecated Since 0.6.0: `SolanaMpcStatusFromJSON`. */
export const V1MpcSolanaStatusGet200ResponseFromJSON = SolanaMpcStatusFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcStatusFromJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseFromJSONTyped = SolanaMpcStatusFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcStatusToJSON`. */
export const V1MpcSolanaStatusGet200ResponseToJSON = SolanaMpcStatusToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcStatusToJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseToJSONTyped = SolanaMpcStatusToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcStatus`. */
export const instanceOfV1MpcSolanaStatusGet200Response = instanceOfSolanaMpcStatus;

/** @deprecated Since 0.6.0: `SolanaMpcRecoveryWindow` (the same JSON). */
export type V1MpcSolanaStatusGet200ResponseRecovery = SolanaMpcRecoveryWindow;
/** @deprecated Since 0.6.0: `SolanaMpcRecoveryWindowFromJSON`. */
export const V1MpcSolanaStatusGet200ResponseRecoveryFromJSON = SolanaMpcRecoveryWindowFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcRecoveryWindowFromJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseRecoveryFromJSONTyped = SolanaMpcRecoveryWindowFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcRecoveryWindowToJSON`. */
export const V1MpcSolanaStatusGet200ResponseRecoveryToJSON = SolanaMpcRecoveryWindowToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcRecoveryWindowToJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseRecoveryToJSONTyped = SolanaMpcRecoveryWindowToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcRecoveryWindow`. */
export const instanceOfV1MpcSolanaStatusGet200ResponseRecovery = instanceOfSolanaMpcRecoveryWindow;

/** @deprecated Since 0.6.0: `SolanaMpcUpgrade` (the same JSON). */
export type V1MpcSolanaStatusGet200ResponseUpgrade = SolanaMpcUpgrade;
/** @deprecated Since 0.6.0: `SolanaMpcUpgradeFromJSON`. */
export const V1MpcSolanaStatusGet200ResponseUpgradeFromJSON = SolanaMpcUpgradeFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcUpgradeFromJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseUpgradeFromJSONTyped = SolanaMpcUpgradeFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcUpgradeToJSON`. */
export const V1MpcSolanaStatusGet200ResponseUpgradeToJSON = SolanaMpcUpgradeToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcUpgradeToJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseUpgradeToJSONTyped = SolanaMpcUpgradeToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcUpgrade`. */
export const instanceOfV1MpcSolanaStatusGet200ResponseUpgrade = instanceOfSolanaMpcUpgrade;

/** @deprecated Since 0.6.0: `SolanaMpcStatusWallet` (the same JSON). */
export type V1MpcSolanaStatusGet200ResponseWallet = SolanaMpcStatusWallet;
/** @deprecated Since 0.6.0: `SolanaMpcStatusWalletFromJSON`. */
export const V1MpcSolanaStatusGet200ResponseWalletFromJSON = SolanaMpcStatusWalletFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcStatusWalletFromJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseWalletFromJSONTyped = SolanaMpcStatusWalletFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcStatusWalletToJSON`. */
export const V1MpcSolanaStatusGet200ResponseWalletToJSON = SolanaMpcStatusWalletToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcStatusWalletToJSONTyped`. */
export const V1MpcSolanaStatusGet200ResponseWalletToJSONTyped = SolanaMpcStatusWalletToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcStatusWallet`. */
export const instanceOfV1MpcSolanaStatusGet200ResponseWallet = instanceOfSolanaMpcStatusWallet;

/** @deprecated Since 0.6.0: `SolanaMpcDkgStart` (the same JSON). */
export type V1MpcSolanaWalletsDkgStartPost200Response = SolanaMpcDkgStart;
/** @deprecated Since 0.6.0: `SolanaMpcDkgStartFromJSON`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseFromJSON = SolanaMpcDkgStartFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcDkgStartFromJSONTyped`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseFromJSONTyped = SolanaMpcDkgStartFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcDkgStartToJSON`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseToJSON = SolanaMpcDkgStartToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcDkgStartToJSONTyped`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseToJSONTyped = SolanaMpcDkgStartToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcDkgStart`. */
export const instanceOfV1MpcSolanaWalletsDkgStartPost200Response = instanceOfSolanaMpcDkgStart;

/** @deprecated Since 0.6.0: `SolanaMpcDkgRegister` (the same JSON). */
export type V1MpcSolanaWalletsDkgStartPost200ResponseRegister = SolanaMpcDkgRegister;
/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterFromJSON`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterFromJSON = SolanaMpcDkgRegisterFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterFromJSONTyped`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterFromJSONTyped = SolanaMpcDkgRegisterFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterToJSON`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterToJSON = SolanaMpcDkgRegisterToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterToJSONTyped`. */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterToJSONTyped = SolanaMpcDkgRegisterToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcDkgRegister`. */
export const instanceOfV1MpcSolanaWalletsDkgStartPost200ResponseRegister = instanceOfSolanaMpcDkgRegister;

/** @deprecated Since 0.6.0: `SolanaMpcApprovalKey` (the same JSON). */
export type V1MpcSolanaWalletsDkgStartPostRequestApprovalKey = SolanaMpcApprovalKey;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalKeyFromJSON`. */
export const V1MpcSolanaWalletsDkgStartPostRequestApprovalKeyFromJSON = SolanaMpcApprovalKeyFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalKeyFromJSONTyped`. */
export const V1MpcSolanaWalletsDkgStartPostRequestApprovalKeyFromJSONTyped = SolanaMpcApprovalKeyFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalKeyToJSON`. */
export const V1MpcSolanaWalletsDkgStartPostRequestApprovalKeyToJSON = SolanaMpcApprovalKeyToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalKeyToJSONTyped`. */
export const V1MpcSolanaWalletsDkgStartPostRequestApprovalKeyToJSONTyped = SolanaMpcApprovalKeyToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcApprovalKey`. */
export const instanceOfV1MpcSolanaWalletsDkgStartPostRequestApprovalKey = instanceOfSolanaMpcApprovalKey;

/** @deprecated Since 0.6.0: `SolanaMpcSignStart` (the same JSON). */
export type V1MpcSolanaWalletsWalletIdSignStartPost200Response = SolanaMpcSignStart;
/** @deprecated Since 0.6.0: `SolanaMpcSignStartFromJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPost200ResponseFromJSON = SolanaMpcSignStartFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcSignStartFromJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPost200ResponseFromJSONTyped = SolanaMpcSignStartFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcSignStartToJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPost200ResponseToJSON = SolanaMpcSignStartToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcSignStartToJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPost200ResponseToJSONTyped = SolanaMpcSignStartToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcSignStart`. */
export const instanceOfV1MpcSolanaWalletsWalletIdSignStartPost200Response = instanceOfSolanaMpcSignStart;

/** @deprecated Since 0.6.0: `SolanaMpcApproval` (the same JSON). */
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestApproval = SolanaMpcApproval;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalFromJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestApprovalFromJSON = SolanaMpcApprovalFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalFromJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestApprovalFromJSONTyped = SolanaMpcApprovalFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalToJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestApprovalToJSON = SolanaMpcApprovalToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcApprovalToJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestApprovalToJSONTyped = SolanaMpcApprovalToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcApproval`. */
export const instanceOfV1MpcSolanaWalletsWalletIdSignStartPostRequestApproval = instanceOfSolanaMpcApproval;

/** @deprecated Since 0.6.0: `SolanaMpcIntent` (the same JSON). */
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestIntent = SolanaMpcIntent;
/** @deprecated Since 0.6.0: `SolanaMpcIntentFromJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentFromJSON = SolanaMpcIntentFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentFromJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentFromJSONTyped = SolanaMpcIntentFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcIntentToJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentToJSON = SolanaMpcIntentToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentToJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentToJSONTyped = SolanaMpcIntentToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcIntent`. */
export const instanceOfV1MpcSolanaWalletsWalletIdSignStartPostRequestIntent = instanceOfSolanaMpcIntent;

/** @deprecated Since 0.6.0: `SolanaMpcIntentOrder` (the same JSON). */
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrder = SolanaMpcIntentOrder;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderFromJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrderFromJSON = SolanaMpcIntentOrderFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderFromJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrderFromJSONTyped = SolanaMpcIntentOrderFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderToJSON`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrderToJSON = SolanaMpcIntentOrderToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderToJSONTyped`. */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrderToJSONTyped = SolanaMpcIntentOrderToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcIntentOrder`. */
export const instanceOfV1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrder = instanceOfSolanaMpcIntentOrder;

/** @deprecated Since 0.6.0: `SolanaOrderAssets` (the same JSON). */
export type V1TradingSolanaAssetsGet200Response = SolanaOrderAssets;
/** @deprecated Since 0.6.0: `SolanaOrderAssetsFromJSON`. */
export const V1TradingSolanaAssetsGet200ResponseFromJSON = SolanaOrderAssetsFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderAssetsFromJSONTyped`. */
export const V1TradingSolanaAssetsGet200ResponseFromJSONTyped = SolanaOrderAssetsFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderAssetsToJSON`. */
export const V1TradingSolanaAssetsGet200ResponseToJSON = SolanaOrderAssetsToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderAssetsToJSONTyped`. */
export const V1TradingSolanaAssetsGet200ResponseToJSONTyped = SolanaOrderAssetsToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderAssets`. */
export const instanceOfV1TradingSolanaAssetsGet200Response = instanceOfSolanaOrderAssets;

/** @deprecated Since 0.6.0: `SolanaOrderAsset` (the same JSON). */
export type V1TradingSolanaAssetsGet200ResponseAssetsInner = SolanaOrderAsset;
/** @deprecated Since 0.6.0: `SolanaOrderAssetFromJSON`. */
export const V1TradingSolanaAssetsGet200ResponseAssetsInnerFromJSON = SolanaOrderAssetFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderAssetFromJSONTyped`. */
export const V1TradingSolanaAssetsGet200ResponseAssetsInnerFromJSONTyped = SolanaOrderAssetFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderAssetToJSON`. */
export const V1TradingSolanaAssetsGet200ResponseAssetsInnerToJSON = SolanaOrderAssetToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderAssetToJSONTyped`. */
export const V1TradingSolanaAssetsGet200ResponseAssetsInnerToJSONTyped = SolanaOrderAssetToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderAsset`. */
export const instanceOfV1TradingSolanaAssetsGet200ResponseAssetsInner = instanceOfSolanaOrderAsset;

/** @deprecated Since 0.6.0: `SolanaOrderList` (the same JSON). */
export type V1TradingSolanaOrdersGet200Response = SolanaOrderList;
/** @deprecated Since 0.6.0: `SolanaOrderListFromJSON`. */
export const V1TradingSolanaOrdersGet200ResponseFromJSON = SolanaOrderListFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderListFromJSONTyped`. */
export const V1TradingSolanaOrdersGet200ResponseFromJSONTyped = SolanaOrderListFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderListToJSON`. */
export const V1TradingSolanaOrdersGet200ResponseToJSON = SolanaOrderListToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderListToJSONTyped`. */
export const V1TradingSolanaOrdersGet200ResponseToJSONTyped = SolanaOrderListToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderList`. */
export const instanceOfV1TradingSolanaOrdersGet200Response = instanceOfSolanaOrderList;

/** @deprecated Since 0.6.0: `SolanaOrder` (the same JSON). */
export type V1TradingSolanaOrdersIdCancelPost200Response = SolanaOrder;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSON`. */
export const V1TradingSolanaOrdersIdCancelPost200ResponseFromJSON = SolanaOrderFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSONTyped`. */
export const V1TradingSolanaOrdersIdCancelPost200ResponseFromJSONTyped = SolanaOrderFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderToJSON`. */
export const V1TradingSolanaOrdersIdCancelPost200ResponseToJSON = SolanaOrderToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderToJSONTyped`. */
export const V1TradingSolanaOrdersIdCancelPost200ResponseToJSONTyped = SolanaOrderToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrder`. */
export const instanceOfV1TradingSolanaOrdersIdCancelPost200Response = instanceOfSolanaOrder;

/** @deprecated Since 0.6.0: `SolanaOrder` (the same JSON). */
export type V1TradingSolanaOrdersIdGet200Response = SolanaOrder;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSON`. */
export const V1TradingSolanaOrdersIdGet200ResponseFromJSON = SolanaOrderFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSONTyped`. */
export const V1TradingSolanaOrdersIdGet200ResponseFromJSONTyped = SolanaOrderFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderToJSON`. */
export const V1TradingSolanaOrdersIdGet200ResponseToJSON = SolanaOrderToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderToJSONTyped`. */
export const V1TradingSolanaOrdersIdGet200ResponseToJSONTyped = SolanaOrderToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrder`. */
export const instanceOfV1TradingSolanaOrdersIdGet200Response = instanceOfSolanaOrder;

/** @deprecated Since 0.6.0: `SolanaOrderPrepare` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200Response = SolanaOrderPrepare;
/** @deprecated Since 0.6.0: `SolanaOrderPrepareFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseFromJSON = SolanaOrderPrepareFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderPrepareFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseFromJSONTyped = SolanaOrderPrepareFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderPrepareToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseToJSON = SolanaOrderPrepareToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderPrepareToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseToJSONTyped = SolanaOrderPrepareToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderPrepare`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200Response = instanceOfSolanaOrderPrepare;

/** @deprecated Since 0.6.0: `SolanaOrder` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrder = SolanaOrder;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderFromJSON = SolanaOrderFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderFromJSONTyped = SolanaOrderFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderToJSON = SolanaOrderToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderToJSONTyped = SolanaOrderToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrder`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseOrder = instanceOfSolanaOrder;

/** @deprecated Since 0.6.0: `SolanaOrderUnits` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnits = SolanaOrderUnits;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsFromJSON = SolanaOrderUnitsFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsFromJSONTyped = SolanaOrderUnitsFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsToJSON = SolanaOrderUnitsToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsToJSONTyped = SolanaOrderUnitsToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderUnits`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseOrderUnits = instanceOfSolanaOrderUnits;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsAsset` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAsset = SolanaOrderUnitsAsset;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAssetFromJSON = SolanaOrderUnitsAssetFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAssetFromJSONTyped = SolanaOrderUnitsAssetFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAssetToJSON = SolanaOrderUnitsAssetToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAssetToJSONTyped = SolanaOrderUnitsAssetToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderUnitsAsset`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAsset = instanceOfSolanaOrderUnitsAsset;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsEure` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsEure = SolanaOrderUnitsEure;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsEureFromJSON = SolanaOrderUnitsEureFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsEureFromJSONTyped = SolanaOrderUnitsEureFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsEureToJSON = SolanaOrderUnitsEureToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsEureToJSONTyped = SolanaOrderUnitsEureToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderUnitsEure`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsEure = instanceOfSolanaOrderUnitsEure;

/** @deprecated Since 0.6.0: `SolanaOrderSign` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseSign = SolanaOrderSign;
/** @deprecated Since 0.6.0: `SolanaOrderSignFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignFromJSON = SolanaOrderSignFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderSignFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignFromJSONTyped = SolanaOrderSignFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderSignToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignToJSON = SolanaOrderSignToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderSignToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignToJSONTyped = SolanaOrderSignToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderSign`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseSign = instanceOfSolanaOrderSign;

/** @deprecated Since 0.6.0: `SolanaMpcIntent` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignIntent = SolanaMpcIntent;
/** @deprecated Since 0.6.0: `SolanaMpcIntentFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentFromJSON = SolanaMpcIntentFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentFromJSONTyped = SolanaMpcIntentFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcIntentToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentToJSON = SolanaMpcIntentToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentToJSONTyped = SolanaMpcIntentToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcIntent`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseSignIntent = instanceOfSolanaMpcIntent;

/** @deprecated Since 0.6.0: `SolanaMpcIntentOrder` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrder = SolanaMpcIntentOrder;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrderFromJSON = SolanaMpcIntentOrderFromJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrderFromJSONTyped = SolanaMpcIntentOrderFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrderToJSON = SolanaMpcIntentOrderToJSON;
/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrderToJSONTyped = SolanaMpcIntentOrderToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaMpcIntentOrder`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrder = instanceOfSolanaMpcIntentOrder;

/** @deprecated Since 0.6.0: `SolanaOrderSignTransaction` (the same JSON). */
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInner = SolanaOrderSignTransaction;
/** @deprecated Since 0.6.0: `SolanaOrderSignTransactionFromJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInnerFromJSON = SolanaOrderSignTransactionFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderSignTransactionFromJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInnerFromJSONTyped = SolanaOrderSignTransactionFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderSignTransactionToJSON`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInnerToJSON = SolanaOrderSignTransactionToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderSignTransactionToJSONTyped`. */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInnerToJSONTyped = SolanaOrderSignTransactionToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderSignTransaction`. */
export const instanceOfV1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInner = instanceOfSolanaOrderSignTransaction;

/** @deprecated Since 0.6.0: `SolanaOrder` (the same JSON). */
export type V1TradingSolanaOrdersIdSubmitPost200Response = SolanaOrder;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSON`. */
export const V1TradingSolanaOrdersIdSubmitPost200ResponseFromJSON = SolanaOrderFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSONTyped`. */
export const V1TradingSolanaOrdersIdSubmitPost200ResponseFromJSONTyped = SolanaOrderFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderToJSON`. */
export const V1TradingSolanaOrdersIdSubmitPost200ResponseToJSON = SolanaOrderToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderToJSONTyped`. */
export const V1TradingSolanaOrdersIdSubmitPost200ResponseToJSONTyped = SolanaOrderToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrder`. */
export const instanceOfV1TradingSolanaOrdersIdSubmitPost200Response = instanceOfSolanaOrder;

/** @deprecated Since 0.6.0: `SolanaOrder` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200Response = SolanaOrder;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseFromJSON = SolanaOrderFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseFromJSONTyped = SolanaOrderFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseToJSON = SolanaOrderToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseToJSONTyped = SolanaOrderToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrder`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200Response = instanceOfSolanaOrder;

/** @deprecated Since 0.6.0: `SolanaOrderFee` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200ResponseFee = SolanaOrderFee;
/** @deprecated Since 0.6.0: `SolanaOrderFeeFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseFeeFromJSON = SolanaOrderFeeFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderFeeFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseFeeFromJSONTyped = SolanaOrderFeeFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderFeeToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseFeeToJSON = SolanaOrderFeeToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderFeeToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseFeeToJSONTyped = SolanaOrderFeeToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderFee`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200ResponseFee = instanceOfSolanaOrderFee;

/** @deprecated Since 0.6.0: `SolanaOrderLeg` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200ResponseLegsInner = SolanaOrderLeg;
/** @deprecated Since 0.6.0: `SolanaOrderLegFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseLegsInnerFromJSON = SolanaOrderLegFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderLegFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseLegsInnerFromJSONTyped = SolanaOrderLegFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderLegToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseLegsInnerToJSON = SolanaOrderLegToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderLegToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseLegsInnerToJSONTyped = SolanaOrderLegToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderLeg`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200ResponseLegsInner = instanceOfSolanaOrderLeg;

/** @deprecated Since 0.6.0: `SolanaOrderRefund` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200ResponseRefund = SolanaOrderRefund;
/** @deprecated Since 0.6.0: `SolanaOrderRefundFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRefundFromJSON = SolanaOrderRefundFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderRefundFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRefundFromJSONTyped = SolanaOrderRefundFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderRefundToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRefundToJSON = SolanaOrderRefundToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderRefundToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRefundToJSONTyped = SolanaOrderRefundToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderRefund`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200ResponseRefund = instanceOfSolanaOrderRefund;

/** @deprecated Since 0.6.0: `SolanaOrderRetry` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200ResponseRetry = SolanaOrderRetry;
/** @deprecated Since 0.6.0: `SolanaOrderRetryFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRetryFromJSON = SolanaOrderRetryFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderRetryFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRetryFromJSONTyped = SolanaOrderRetryFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderRetryToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRetryToJSON = SolanaOrderRetryToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderRetryToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseRetryToJSONTyped = SolanaOrderRetryToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderRetry`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200ResponseRetry = instanceOfSolanaOrderRetry;

/** @deprecated Since 0.6.0: `SolanaOrderUnits` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200ResponseUnits = SolanaOrderUnits;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsFromJSON = SolanaOrderUnitsFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsFromJSONTyped = SolanaOrderUnitsFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsToJSON = SolanaOrderUnitsToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsToJSONTyped = SolanaOrderUnitsToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderUnits`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200ResponseUnits = instanceOfSolanaOrderUnits;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsAsset` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200ResponseUnitsAsset = SolanaOrderUnitsAsset;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsAssetFromJSON = SolanaOrderUnitsAssetFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsAssetFromJSONTyped = SolanaOrderUnitsAssetFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsAssetToJSON = SolanaOrderUnitsAssetToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsAssetToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsAssetToJSONTyped = SolanaOrderUnitsAssetToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderUnitsAsset`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200ResponseUnitsAsset = instanceOfSolanaOrderUnitsAsset;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsEure` (the same JSON). */
export type V1TradingSolanaOrdersQuotePost200ResponseUnitsEure = SolanaOrderUnitsEure;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureFromJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsEureFromJSON = SolanaOrderUnitsEureFromJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureFromJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsEureFromJSONTyped = SolanaOrderUnitsEureFromJSONTyped;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureToJSON`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsEureToJSON = SolanaOrderUnitsEureToJSON;
/** @deprecated Since 0.6.0: `SolanaOrderUnitsEureToJSONTyped`. */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsEureToJSONTyped = SolanaOrderUnitsEureToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfSolanaOrderUnitsEure`. */
export const instanceOfV1TradingSolanaOrdersQuotePost200ResponseUnitsEure = instanceOfSolanaOrderUnitsEure;

/** @deprecated Since 0.6.0: `V1UsersSearchGet200ResponseDataInnerWalletsInner` (the same JSON). */
export type V1UsersAdvancedSearchGet200ResponseDataInnerWalletsInner = V1UsersSearchGet200ResponseDataInnerWalletsInner;
/** @deprecated Since 0.6.0: `V1UsersSearchGet200ResponseDataInnerWalletsInnerFromJSON`. */
export const V1UsersAdvancedSearchGet200ResponseDataInnerWalletsInnerFromJSON = V1UsersSearchGet200ResponseDataInnerWalletsInnerFromJSON;
/** @deprecated Since 0.6.0: `V1UsersSearchGet200ResponseDataInnerWalletsInnerFromJSONTyped`. */
export const V1UsersAdvancedSearchGet200ResponseDataInnerWalletsInnerFromJSONTyped = V1UsersSearchGet200ResponseDataInnerWalletsInnerFromJSONTyped;
/** @deprecated Since 0.6.0: `V1UsersSearchGet200ResponseDataInnerWalletsInnerToJSON`. */
export const V1UsersAdvancedSearchGet200ResponseDataInnerWalletsInnerToJSON = V1UsersSearchGet200ResponseDataInnerWalletsInnerToJSON;
/** @deprecated Since 0.6.0: `V1UsersSearchGet200ResponseDataInnerWalletsInnerToJSONTyped`. */
export const V1UsersAdvancedSearchGet200ResponseDataInnerWalletsInnerToJSONTyped = V1UsersSearchGet200ResponseDataInnerWalletsInnerToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1UsersSearchGet200ResponseDataInnerWalletsInner`. */
export const instanceOfV1UsersAdvancedSearchGet200ResponseDataInnerWalletsInner = instanceOfV1UsersSearchGet200ResponseDataInnerWalletsInner;

/** @deprecated Since 0.6.0: `V1UsersIdPut404Response` (the same JSON). */
export type V1UsersIdDelete404Response = V1UsersIdPut404Response;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseFromJSON`. */
export const V1UsersIdDelete404ResponseFromJSON = V1UsersIdPut404ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseFromJSONTyped`. */
export const V1UsersIdDelete404ResponseFromJSONTyped = V1UsersIdPut404ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseToJSON`. */
export const V1UsersIdDelete404ResponseToJSON = V1UsersIdPut404ResponseToJSON;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseToJSONTyped`. */
export const V1UsersIdDelete404ResponseToJSONTyped = V1UsersIdPut404ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1UsersIdPut404Response`. */
export const instanceOfV1UsersIdDelete404Response = instanceOfV1UsersIdPut404Response;

/** @deprecated Since 0.6.0: `V1UsersIdPut404Response` (the same JSON). */
export type V1UsersIdPut401Response = V1UsersIdPut404Response;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseFromJSON`. */
export const V1UsersIdPut401ResponseFromJSON = V1UsersIdPut404ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseFromJSONTyped`. */
export const V1UsersIdPut401ResponseFromJSONTyped = V1UsersIdPut404ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseToJSON`. */
export const V1UsersIdPut401ResponseToJSON = V1UsersIdPut404ResponseToJSON;
/** @deprecated Since 0.6.0: `V1UsersIdPut404ResponseToJSONTyped`. */
export const V1UsersIdPut401ResponseToJSONTyped = V1UsersIdPut404ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1UsersIdPut404Response`. */
export const instanceOfV1UsersIdPut401Response = instanceOfV1UsersIdPut404Response;

/** @deprecated Since 0.6.0: `V1UsersMePatch401Response` (the same JSON). */
export type V1UsersMePatch400Response = V1UsersMePatch401Response;
/** @deprecated Since 0.6.0: `V1UsersMePatch401ResponseFromJSON`. */
export const V1UsersMePatch400ResponseFromJSON = V1UsersMePatch401ResponseFromJSON;
/** @deprecated Since 0.6.0: `V1UsersMePatch401ResponseFromJSONTyped`. */
export const V1UsersMePatch400ResponseFromJSONTyped = V1UsersMePatch401ResponseFromJSONTyped;
/** @deprecated Since 0.6.0: `V1UsersMePatch401ResponseToJSON`. */
export const V1UsersMePatch400ResponseToJSON = V1UsersMePatch401ResponseToJSON;
/** @deprecated Since 0.6.0: `V1UsersMePatch401ResponseToJSONTyped`. */
export const V1UsersMePatch400ResponseToJSONTyped = V1UsersMePatch401ResponseToJSONTyped;
/** @deprecated Since 0.6.0: `instanceOfV1UsersMePatch401Response`. */
export const instanceOfV1UsersMePatch400Response = instanceOfV1UsersMePatch401Response;

/** @deprecated Since 0.6.0: `V1AdminTenantsIdCredentialRotationGet200ResponseOverlapModeEnum` (the same values, perhaps more). */
export const V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlapModeEnum = V1AdminTenantsIdCredentialRotationGet200ResponseOverlapModeEnum;
export type V1AdminTenantsIdCredentialRotationPreviousDelete200ResponseOverlapModeEnum = V1AdminTenantsIdCredentialRotationGet200ResponseOverlapModeEnum;

/** @deprecated Since 0.6.0: `V1AdminTenantsIdRotateKeyPost202ResponseStateEnum` (the same values, perhaps more). */
export const V1AdminTenantsIdRotateSecretPost202ResponseStateEnum = V1AdminTenantsIdRotateKeyPost202ResponseStateEnum;
export type V1AdminTenantsIdRotateSecretPost202ResponseStateEnum = V1AdminTenantsIdRotateKeyPost202ResponseStateEnum;

/** @deprecated Since 0.6.0: `V1AuthRegisterPost201ResponseUserRoleEnum` (the same values, perhaps more). */
export const V1AuthLoginPost200ResponseUserRoleEnum = V1AuthRegisterPost201ResponseUserRoleEnum;
export type V1AuthLoginPost200ResponseUserRoleEnum = V1AuthRegisterPost201ResponseUserRoleEnum;

/** @deprecated Since 0.6.0: `V1AuthPasskeysGet200ResponseDataInnerDeviceTypeEnum` (the same values, perhaps more). */
export const V1AuthPasskeysPost201ResponseDeviceTypeEnum = V1AuthPasskeysGet200ResponseDataInnerDeviceTypeEnum;
export type V1AuthPasskeysPost201ResponseDeviceTypeEnum = V1AuthPasskeysGet200ResponseDataInnerDeviceTypeEnum;

/** @deprecated Since 0.6.0: `V1AuthPasskeysGet200ResponseDataInnerStatusEnum` (the same values, perhaps more). */
export const V1AuthPasskeysPost201ResponseStatusEnum = V1AuthPasskeysGet200ResponseDataInnerStatusEnum;
export type V1AuthPasskeysPost201ResponseStatusEnum = V1AuthPasskeysGet200ResponseDataInnerStatusEnum;

/** @deprecated Since 0.6.0: `SolanaMpcStatusNextStepEnum` (the same values, perhaps more). */
export const V1MpcSolanaStatusGet200ResponseNextStepEnum = SolanaMpcStatusNextStepEnum;
export type V1MpcSolanaStatusGet200ResponseNextStepEnum = SolanaMpcStatusNextStepEnum;

/** @deprecated Since 0.6.0: `SolanaMpcStatusTradingEnum` (the same values, perhaps more). */
export const V1MpcSolanaStatusGet200ResponseTradingEnum = SolanaMpcStatusTradingEnum;
export type V1MpcSolanaStatusGet200ResponseTradingEnum = SolanaMpcStatusTradingEnum;

/** @deprecated Since 0.6.0: `SolanaMpcUpgradeStateEnum` (the same values, perhaps more). */
export const V1MpcSolanaStatusGet200ResponseUpgradeStateEnum = SolanaMpcUpgradeStateEnum;
export type V1MpcSolanaStatusGet200ResponseUpgradeStateEnum = SolanaMpcUpgradeStateEnum;

/** @deprecated Since 0.6.0: `SolanaMpcStatusWalletChainEnum` (the same values, perhaps more). */
export const V1MpcSolanaStatusGet200ResponseWalletChainEnum = SolanaMpcStatusWalletChainEnum;
export type V1MpcSolanaStatusGet200ResponseWalletChainEnum = SolanaMpcStatusWalletChainEnum;

/** @deprecated Since 0.6.0: `SolanaMpcStatusWalletCurveEnum` (the same values, perhaps more). */
export const V1MpcSolanaStatusGet200ResponseWalletCurveEnum = SolanaMpcStatusWalletCurveEnum;
export type V1MpcSolanaStatusGet200ResponseWalletCurveEnum = SolanaMpcStatusWalletCurveEnum;

/** @deprecated Since 0.6.0: `SolanaMpcStatusWalletSchemeEnum` (the same values, perhaps more). */
export const V1MpcSolanaStatusGet200ResponseWalletSchemeEnum = SolanaMpcStatusWalletSchemeEnum;
export type V1MpcSolanaStatusGet200ResponseWalletSchemeEnum = SolanaMpcStatusWalletSchemeEnum;

/** @deprecated Since 0.6.0: `SolanaMpcDkgStartCurveEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPost200ResponseCurveEnum = SolanaMpcDkgStartCurveEnum;
export type V1MpcSolanaWalletsDkgStartPost200ResponseCurveEnum = SolanaMpcDkgStartCurveEnum;

/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterChainEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterChainEnum = SolanaMpcDkgRegisterChainEnum;
export type V1MpcSolanaWalletsDkgStartPost200ResponseRegisterChainEnum = SolanaMpcDkgRegisterChainEnum;

/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterClusterEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterClusterEnum = SolanaMpcDkgRegisterClusterEnum;
export type V1MpcSolanaWalletsDkgStartPost200ResponseRegisterClusterEnum = SolanaMpcDkgRegisterClusterEnum;

/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterCurveEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterCurveEnum = SolanaMpcDkgRegisterCurveEnum;
export type V1MpcSolanaWalletsDkgStartPost200ResponseRegisterCurveEnum = SolanaMpcDkgRegisterCurveEnum;

/** @deprecated Since 0.6.0: `SolanaMpcDkgRegisterSchemeEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPost200ResponseRegisterSchemeEnum = SolanaMpcDkgRegisterSchemeEnum;
export type V1MpcSolanaWalletsDkgStartPost200ResponseRegisterSchemeEnum = SolanaMpcDkgRegisterSchemeEnum;

/** @deprecated Since 0.6.0: `SolanaMpcDkgStartSchemeEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPost200ResponseSchemeEnum = SolanaMpcDkgStartSchemeEnum;
export type V1MpcSolanaWalletsDkgStartPost200ResponseSchemeEnum = SolanaMpcDkgStartSchemeEnum;

/** @deprecated Since 0.6.0: `SolanaMpcDkgStartWireVersionEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPost200ResponseWireVersionEnum = SolanaMpcDkgStartWireVersionEnum;
export type V1MpcSolanaWalletsDkgStartPost200ResponseWireVersionEnum = SolanaMpcDkgStartWireVersionEnum;

/** @deprecated Since 0.6.0: `SolanaMpcApprovalKeyAlgEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsDkgStartPostRequestApprovalKeyAlgEnum = SolanaMpcApprovalKeyAlgEnum;
export type V1MpcSolanaWalletsDkgStartPostRequestApprovalKeyAlgEnum = SolanaMpcApprovalKeyAlgEnum;

/** @deprecated Since 0.6.0: `SolanaMpcSignStartCommitteeEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsWalletIdSignStartPost200ResponseCommitteeEnum = SolanaMpcSignStartCommitteeEnum;
export type V1MpcSolanaWalletsWalletIdSignStartPost200ResponseCommitteeEnum = SolanaMpcSignStartCommitteeEnum;

/** @deprecated Since 0.6.0: `SolanaMpcApprovalAlgEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestApprovalAlgEnum = SolanaMpcApprovalAlgEnum;
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestApprovalAlgEnum = SolanaMpcApprovalAlgEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentClusterEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentClusterEnum = SolanaMpcIntentClusterEnum;
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentClusterEnum = SolanaMpcIntentClusterEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentKindEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentKindEnum = SolanaMpcIntentKindEnum;
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentKindEnum = SolanaMpcIntentKindEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderSideEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrderSideEnum = SolanaMpcIntentOrderSideEnum;
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentOrderSideEnum = SolanaMpcIntentOrderSideEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentVEnum` (the same values, perhaps more). */
export const V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentVEnum = SolanaMpcIntentVEnum;
export type V1MpcSolanaWalletsWalletIdSignStartPostRequestIntentVEnum = SolanaMpcIntentVEnum;

/** @deprecated Since 0.6.0: `SolanaOrderAssetCategoryEnum` (the same values, perhaps more). */
export const V1TradingSolanaAssetsGet200ResponseAssetsInnerCategoryEnum = SolanaOrderAssetCategoryEnum;
export type V1TradingSolanaAssetsGet200ResponseAssetsInnerCategoryEnum = SolanaOrderAssetCategoryEnum;

/** @deprecated Since 0.6.0: `SolanaOrderNextStepEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdCancelPost200ResponseNextStepEnum = SolanaOrderNextStepEnum;
export type V1TradingSolanaOrdersIdCancelPost200ResponseNextStepEnum = SolanaOrderNextStepEnum;

/** @deprecated Since 0.6.0: `SolanaOrderSideEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdCancelPost200ResponseSideEnum = SolanaOrderSideEnum;
export type V1TradingSolanaOrdersIdCancelPost200ResponseSideEnum = SolanaOrderSideEnum;

/** @deprecated Since 0.6.0: `SolanaOrderStateEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdCancelPost200ResponseStateEnum = SolanaOrderStateEnum;
export type V1TradingSolanaOrdersIdCancelPost200ResponseStateEnum = SolanaOrderStateEnum;

/** @deprecated Since 0.6.0: `SolanaOrderNextStepEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdGet200ResponseNextStepEnum = SolanaOrderNextStepEnum;
export type V1TradingSolanaOrdersIdGet200ResponseNextStepEnum = SolanaOrderNextStepEnum;

/** @deprecated Since 0.6.0: `SolanaOrderSideEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdGet200ResponseSideEnum = SolanaOrderSideEnum;
export type V1TradingSolanaOrdersIdGet200ResponseSideEnum = SolanaOrderSideEnum;

/** @deprecated Since 0.6.0: `SolanaOrderStateEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdGet200ResponseStateEnum = SolanaOrderStateEnum;
export type V1TradingSolanaOrdersIdGet200ResponseStateEnum = SolanaOrderStateEnum;

/** @deprecated Since 0.6.0: `SolanaOrderNextStepEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderNextStepEnum = SolanaOrderNextStepEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderNextStepEnum = SolanaOrderNextStepEnum;

/** @deprecated Since 0.6.0: `SolanaOrderSideEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderSideEnum = SolanaOrderSideEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderSideEnum = SolanaOrderSideEnum;

/** @deprecated Since 0.6.0: `SolanaOrderStateEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderStateEnum = SolanaOrderStateEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderStateEnum = SolanaOrderStateEnum;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsAmountInEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAmountInEnum = SolanaOrderUnitsAmountInEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsAmountInEnum = SolanaOrderUnitsAmountInEnum;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsOutEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsOutEnum = SolanaOrderUnitsOutEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseOrderUnitsOutEnum = SolanaOrderUnitsOutEnum;

/** @deprecated Since 0.6.0: `SolanaOrderSignChainEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignChainEnum = SolanaOrderSignChainEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignChainEnum = SolanaOrderSignChainEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentClusterEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentClusterEnum = SolanaMpcIntentClusterEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentClusterEnum = SolanaMpcIntentClusterEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentKindEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentKindEnum = SolanaMpcIntentKindEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentKindEnum = SolanaMpcIntentKindEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentOrderSideEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrderSideEnum = SolanaMpcIntentOrderSideEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentOrderSideEnum = SolanaMpcIntentOrderSideEnum;

/** @deprecated Since 0.6.0: `SolanaMpcIntentVEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentVEnum = SolanaMpcIntentVEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignIntentVEnum = SolanaMpcIntentVEnum;

/** @deprecated Since 0.6.0: `SolanaOrderSignTransactionKindEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInnerKindEnum = SolanaOrderSignTransactionKindEnum;
export type V1TradingSolanaOrdersIdPreparePost200ResponseSignTransactionsInnerKindEnum = SolanaOrderSignTransactionKindEnum;

/** @deprecated Since 0.6.0: `SolanaOrderNextStepEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdSubmitPost200ResponseNextStepEnum = SolanaOrderNextStepEnum;
export type V1TradingSolanaOrdersIdSubmitPost200ResponseNextStepEnum = SolanaOrderNextStepEnum;

/** @deprecated Since 0.6.0: `SolanaOrderSideEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdSubmitPost200ResponseSideEnum = SolanaOrderSideEnum;
export type V1TradingSolanaOrdersIdSubmitPost200ResponseSideEnum = SolanaOrderSideEnum;

/** @deprecated Since 0.6.0: `SolanaOrderStateEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersIdSubmitPost200ResponseStateEnum = SolanaOrderStateEnum;
export type V1TradingSolanaOrdersIdSubmitPost200ResponseStateEnum = SolanaOrderStateEnum;

/** @deprecated Since 0.6.0: `SolanaOrderLegChainEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseLegsInnerChainEnum = SolanaOrderLegChainEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseLegsInnerChainEnum = SolanaOrderLegChainEnum;

/** @deprecated Since 0.6.0: `SolanaOrderLegKindEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseLegsInnerKindEnum = SolanaOrderLegKindEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseLegsInnerKindEnum = SolanaOrderLegKindEnum;

/** @deprecated Since 0.6.0: `SolanaOrderLegStatusEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseLegsInnerStatusEnum = SolanaOrderLegStatusEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseLegsInnerStatusEnum = SolanaOrderLegStatusEnum;

/** @deprecated Since 0.6.0: `SolanaOrderNextStepEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseNextStepEnum = SolanaOrderNextStepEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseNextStepEnum = SolanaOrderNextStepEnum;

/** @deprecated Since 0.6.0: `SolanaOrderRefundChainEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseRefundChainEnum = SolanaOrderRefundChainEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseRefundChainEnum = SolanaOrderRefundChainEnum;

/** @deprecated Since 0.6.0: `SolanaOrderRefundProviderEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseRefundProviderEnum = SolanaOrderRefundProviderEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseRefundProviderEnum = SolanaOrderRefundProviderEnum;

/** @deprecated Since 0.6.0: `SolanaOrderRetrySideEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseRetrySideEnum = SolanaOrderRetrySideEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseRetrySideEnum = SolanaOrderRetrySideEnum;

/** @deprecated Since 0.6.0: `SolanaOrderSideEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseSideEnum = SolanaOrderSideEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseSideEnum = SolanaOrderSideEnum;

/** @deprecated Since 0.6.0: `SolanaOrderStateEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseStateEnum = SolanaOrderStateEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseStateEnum = SolanaOrderStateEnum;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsAmountInEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsAmountInEnum = SolanaOrderUnitsAmountInEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseUnitsAmountInEnum = SolanaOrderUnitsAmountInEnum;

/** @deprecated Since 0.6.0: `SolanaOrderUnitsOutEnum` (the same values, perhaps more). */
export const V1TradingSolanaOrdersQuotePost200ResponseUnitsOutEnum = SolanaOrderUnitsOutEnum;
export type V1TradingSolanaOrdersQuotePost200ResponseUnitsOutEnum = SolanaOrderUnitsOutEnum;
