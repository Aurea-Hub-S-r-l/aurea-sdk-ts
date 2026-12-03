/**
 * Kept from 0.4.x (generated then from the card program's older paths, which the docs no longer document).
 * Deprecated since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostRequest`, generated from the neutral `/v1/card-program/…` paths.
 */
import { mapValues } from '../../generated/runtime';
/**
 * 
 * @export
 * @interface V1CardProgramEurAccountLinkSafePostRequest
 * @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostRequest` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export interface V1CardProgramEurAccountLinkSafePostRequest {
    /**
     * 
     */
    signature: string;
}

/**
 * Check if a given object implements the V1CardProgramEurAccountLinkSafePostRequest interface.
 * @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostRequest` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export function instanceOfV1CardProgramEurAccountLinkSafePostRequest(value: object): value is V1CardProgramEurAccountLinkSafePostRequest {
    if (!('signature' in value) || value['signature'] === undefined) return false;
    return true;
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePostRequestFromJSON(json: any): V1CardProgramEurAccountLinkSafePostRequest {
    return V1CardProgramEurAccountLinkSafePostRequestFromJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): V1CardProgramEurAccountLinkSafePostRequest {
    if (json == null) {
        return json;
    }
    return {
        
        'signature': json['signature'],
    };
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePostRequestToJSON(json: any): V1CardProgramEurAccountLinkSafePostRequest {
    return V1CardProgramEurAccountLinkSafePostRequestToJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostRequest` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePostRequestToJSONTyped(value?: V1CardProgramEurAccountLinkSafePostRequest | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'signature': value['signature'],
    };
}

