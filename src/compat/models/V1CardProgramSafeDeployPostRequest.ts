/**
 * Kept from 0.4.x (generated then from the card program's older paths, which the docs no longer document).
 * Deprecated since 0.5.0: use `V1CardProgramSmartAccountDeployPostRequest`, generated from the neutral `/v1/card-program/…` paths.
 */
import { mapValues } from '../../generated/runtime';
/**
 * 
 * @export
 * @interface V1CardProgramSafeDeployPostRequest
 * @deprecated Since 0.5.0: use `V1CardProgramSmartAccountDeployPostRequest` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export interface V1CardProgramSafeDeployPostRequest {
    /**
     * 
     */
    chainId?: number;
}

/**
 * Check if a given object implements the V1CardProgramSafeDeployPostRequest interface.
 * @deprecated Since 0.5.0: use `V1CardProgramSmartAccountDeployPostRequest` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export function instanceOfV1CardProgramSafeDeployPostRequest(value: object): value is V1CardProgramSafeDeployPostRequest {
    return true;
}

/** @deprecated Since 0.5.0: use `V1CardProgramSmartAccountDeployPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramSafeDeployPostRequestFromJSON(json: any): V1CardProgramSafeDeployPostRequest {
    return V1CardProgramSafeDeployPostRequestFromJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramSmartAccountDeployPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramSafeDeployPostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): V1CardProgramSafeDeployPostRequest {
    if (json == null) {
        return json;
    }
    return {
        
        'chainId': json['chainId'] == null ? undefined : json['chainId'],
    };
}

/** @deprecated Since 0.5.0: use `V1CardProgramSmartAccountDeployPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramSafeDeployPostRequestToJSON(json: any): V1CardProgramSafeDeployPostRequest {
    return V1CardProgramSafeDeployPostRequestToJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramSmartAccountDeployPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramSafeDeployPostRequestToJSONTyped(value?: V1CardProgramSafeDeployPostRequest | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'chainId': value['chainId'],
    };
}

