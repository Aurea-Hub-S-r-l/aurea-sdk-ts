#!/usr/bin/env sh
# Regenerates src/generated/ from the API's production OpenAPI document.
#
#   sh scripts/generate.sh [openapi.json]     (default: downloads https://api.aureahub.com/v1/docs/json)
#
# Generator: openapi-generator 7.25.0, typescript-fetch, with the options the aurea_api CI job openapi-generate
# uses (scripts/openapi-clients.sh there): --skip-validate-spec and KEEP_ONLY_FIRST_TAG_IN_OPERATION, supportsES6.
# GENERATOR_JAR: the generator's jar (openapi-generator-cli-7.25.0.jar from Maven Central, sha1
# 56a9bb79e3bb565f477eddca2c6daa288a9c6f35); Java 11 or later.
#
# Only the operations docs.aureahub.com documents are generated (spec/operations.json; scripts/filter-spec.mjs).
set -eu

ROOT=$(cd "$(dirname "$0")/.." && pwd)
GENERATOR_JAR=${GENERATOR_JAR:?set GENERATOR_JAR to openapi-generator-cli-7.25.0.jar}
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

if [ $# -ge 1 ]; then
  cp "$1" "$WORK/openapi.json"
else
  curl -sSf -o "$WORK/openapi.json" https://api.aureahub.com/v1/docs/json
fi

node "$ROOT/scripts/filter-spec.mjs" "$WORK/openapi.json" "$ROOT/spec/operations.json" "$ROOT/spec/openapi.public.json"
shasum -a 256 "$WORK/openapi.json" | cut -d' ' -f1 > "$ROOT/spec/source.sha256"

# Stable names: the generator names an inline schema after the first operation that has it and reuses that model for
# every identical one, so a new route earlier in the document renames a model existing callers already use. Each
# mapping keeps a name a released version exported (0.5.0: the freeze/quarantine lift body, two error answers).
INLINE_NAMES=_v1_admin_tenants__id__wallet_embed_keys__keyId__revoke_post_request=V1AdminTenantsIdFreezesFreezeIdLiftPostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_mpc_wallets__walletId__recovery_get_403_response=V1MpcWalletsWalletIdStepUpOptionsPost403Response
INLINE_NAMES=$INLINE_NAMES,_v1_admin_tenants__id__credential_rotation_get_401_response=V1TenantBlockchainConfigsGet401Response
# A request body's model name is also the call's parameter key ({ v1LendingSupplyPostRequest: … }). 0.5.x shared one
# body model between these operations (identical schemas); today's document no longer folds them together, so each is
# pinned to the model 0.5.x used and calls written for 0.5.x keep their key (0.6.0).
INLINE_NAMES=$INLINE_NAMES,_v1_ramp_bank_customer_accounts_wallet_transfers__id__cancel_post_request=V1RampBankCustomerAccountOpeningsOpeningIdUpgradePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_ramp_bank_customer_accounts_wallet_transfers_post_request=V1RampBankCustomerAccountsWalletTransfersQuotePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_lending_prepare_supply_post_request=V1LendingSupplyPostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_lending_prepare_withdraw_post_request=V1LendingWithdrawPostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_mpc_wallets__walletId__approval_key_rebind_cancel_post_request=V1MpcWalletsWalletIdRecoveryCancelPostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_quorum_requests__id__reject_post_request=V1QuorumRequestsIdApprovePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_swap_broadcast_gasless_post_request=V1SwapBroadcastApprovePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_swap_execute_solana_post_request=V1SwapExecutePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_admin_tenants__id__gas_station_funding_wallets_post_request=V1GasStationFundingWalletsPostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_admin_tenants__id__gas_station_policies__policyId__patch_request=V1GasStationPoliciesPolicyIdPatchRequest
INLINE_NAMES=$INLINE_NAMES,_v1_admin_tenants__id__gas_station_policies_post_request=V1GasStationPoliciesPostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_tokenized_assets_quotes_post_request=V1TokenizedAssetsQuotesIndicativePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_tokenized_assets_secondary_quotes__quoteId__approve_post_request=V1TokenizedAssetsQuotesQuoteIdExecutePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_tokenized_assets_secondary_quotes__quoteId__execute_post_request=V1TokenizedAssetsQuotesQuoteIdExecutePostRequest
INLINE_NAMES=$INLINE_NAMES,_v1_wallets_cancel_migration_post_request=V1WalletsRequestExportTokenPostRequest
# The document now names the Solana request bodies (SolanaOrderQuoteRequest…); their models keep the names 0.5.x
# generated, which are the calls' parameter keys. The answers' new names are used, the 0.5.x ones are deprecated
# aliases (src/compat/renamed.ts).
MODEL_NAMES=SolanaOrderQuoteRequest=V1TradingSolanaOrdersQuotePostRequest
MODEL_NAMES=$MODEL_NAMES,SolanaOrderSubmitRequest=V1TradingSolanaOrdersIdSubmitPostRequest
MODEL_NAMES=$MODEL_NAMES,SolanaMpcDkgStartRequest=V1MpcSolanaWalletsDkgStartPostRequest
MODEL_NAMES=$MODEL_NAMES,SolanaMpcSignStartRequest=V1MpcSolanaWalletsWalletIdSignStartPostRequest

java -jar "$GENERATOR_JAR" generate -i "$ROOT/spec/openapi.public.json" --skip-validate-spec \
  --openapi-normalizer KEEP_ONLY_FIRST_TAG_IN_OPERATION=true --inline-schema-name-mappings "$INLINE_NAMES" \
  --model-name-mappings "$MODEL_NAMES" \
  -g typescript-fetch -o "$WORK/typescript" \
  --additional-properties="npmName=@aureahub/sdk,supportsES6=true" > "$WORK/generate.log" 2>&1 || {
    tail -n 50 "$WORK/generate.log"
    exit 1
  }

rm -rf "$ROOT/src/generated"
mkdir -p "$ROOT/src/generated"
cp -R "$WORK/typescript/src/." "$ROOT/src/generated/" 2>/dev/null || cp -R "$WORK/typescript/." "$ROOT/src/generated/"
# Only the sources: the generator's own package files are not this package's.
rm -rf "$ROOT/src/generated/.openapi-generator" "$ROOT/src/generated/.openapi-generator-ignore" \
  "$ROOT/src/generated/package.json" "$ROOT/src/generated/tsconfig.json" "$ROOT/src/generated/tsconfig.esm.json" \
  "$ROOT/src/generated/README.md" "$ROOT/src/generated/.gitignore" "$ROOT/src/generated/.npmignore"
java -jar "$GENERATOR_JAR" version > "$ROOT/spec/GENERATOR_VERSION"
echo "generated $(find "$ROOT/src/generated" -name '*.ts' | wc -l | tr -d ' ') files with openapi-generator $(cat "$ROOT/spec/GENERATOR_VERSION")"

node "$ROOT/scripts/fix-any-of.mjs" "$ROOT/src/generated/models"
node "$ROOT/scripts/write-services.mjs"
