/**
 * Kept from 0.4.x (generated then from the card program's older paths, which the docs no longer document).
 * Deprecated since 0.5.0: use `V1CardProgramEurAccountLinkWalletPost200Response`, generated from the neutral `/v1/card-program/…` paths.
 */
import { mapValues } from '../../generated/runtime';
/**
 * 
 * @export
 * @interface V1CardProgramEurAccountLinkSafePost200Response
 * @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPost200Response` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export interface V1CardProgramEurAccountLinkSafePost200Response {
    /**
     * 
     */
    success: boolean;
}

/**
 * Check if a given object implements the V1CardProgramEurAccountLinkSafePost200Response interface.
 * @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPost200Response` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export function instanceOfV1CardProgramEurAccountLinkSafePost200Response(value: object): value is V1CardProgramEurAccountLinkSafePost200Response {
    if (!('success' in value) || value['success'] === undefined) return false;
    return true;
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPost200Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePost200ResponseFromJSON(json: any): V1CardProgramEurAccountLinkSafePost200Response {
    return V1CardProgramEurAccountLinkSafePost200ResponseFromJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPost200Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePost200ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): V1CardProgramEurAccountLinkSafePost200Response {
    if (json == null) {
        return json;
    }
    return {
        
        'success': json['success'],
    };
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPost200Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePost200ResponseToJSON(json: any): V1CardProgramEurAccountLinkSafePost200Response {
    return V1CardProgramEurAccountLinkSafePost200ResponseToJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPost200Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramEurAccountLinkSafePost200ResponseToJSONTyped(value?: V1CardProgramEurAccountLinkSafePost200Response | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'success': value['success'],
    };
}

