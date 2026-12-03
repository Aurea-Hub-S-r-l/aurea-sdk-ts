/**
 * Kept from 0.4.x (generated then from the card program's older paths, which the docs no longer document).
 * Deprecated since 0.5.0: use `V1CardProgramAuthSignInMessageGet400Response`, generated from the neutral `/v1/card-program/…` paths.
 */
import { mapValues } from '../../generated/runtime';
/**
 * 
 * @export
 * @interface V1CardProgramAuthNonceGet400Response
 * @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet400Response` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export interface V1CardProgramAuthNonceGet400Response {
    /**
     * 
     */
    error?: string | null;
    /**
     * 
     */
    message?: string | null;
}

/**
 * Check if a given object implements the V1CardProgramAuthNonceGet400Response interface.
 * @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet400Response` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export function instanceOfV1CardProgramAuthNonceGet400Response(value: object): value is V1CardProgramAuthNonceGet400Response {
    return true;
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet400Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet400ResponseFromJSON(json: any): V1CardProgramAuthNonceGet400Response {
    return V1CardProgramAuthNonceGet400ResponseFromJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet400Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet400ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): V1CardProgramAuthNonceGet400Response {
    if (json == null) {
        return json;
    }
    return {
        
        'error': json['error'] === undefined ? undefined : json['error'] === null ? null : json['error'],
        'message': json['message'] === undefined ? undefined : json['message'] === null ? null : json['message'],
    };
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet400Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet400ResponseToJSON(json: any): V1CardProgramAuthNonceGet400Response {
    return V1CardProgramAuthNonceGet400ResponseToJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet400Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet400ResponseToJSONTyped(value?: V1CardProgramAuthNonceGet400Response | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'error': value['error'],
        'message': value['message'],
    };
}

