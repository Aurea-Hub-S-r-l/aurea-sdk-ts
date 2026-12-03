/**
 * Kept from 0.4.x (generated then from the card program's older paths, which the docs no longer document).
 * Deprecated since 0.5.0: use `V1CardProgramAuthSignInMessageGet403Response`, generated from the neutral `/v1/card-program/…` paths.
 */
import { mapValues } from '../../generated/runtime';
/**
 * 
 * @export
 * @interface V1CardProgramAuthNonceGet403Response
 * @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet403Response` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export interface V1CardProgramAuthNonceGet403Response {
    /**
     * 
     */
    error?: string;
    /**
     * 
     */
    message?: string;
}

/**
 * Check if a given object implements the V1CardProgramAuthNonceGet403Response interface.
 * @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet403Response` (the same shape). Kept so code written for 0.4.x still compiles.
 */
export function instanceOfV1CardProgramAuthNonceGet403Response(value: object): value is V1CardProgramAuthNonceGet403Response {
    return true;
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet403Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet403ResponseFromJSON(json: any): V1CardProgramAuthNonceGet403Response {
    return V1CardProgramAuthNonceGet403ResponseFromJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet403Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet403ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): V1CardProgramAuthNonceGet403Response {
    if (json == null) {
        return json;
    }
    return {
        
        'error': json['error'] == null ? undefined : json['error'],
        'message': json['message'] == null ? undefined : json['message'],
    };
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet403Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet403ResponseToJSON(json: any): V1CardProgramAuthNonceGet403Response {
    return V1CardProgramAuthNonceGet403ResponseToJSONTyped(json, false);
}

/** @deprecated Since 0.5.0: use `V1CardProgramAuthSignInMessageGet403Response` (the same shape). Kept so code written for 0.4.x still compiles. */
export function V1CardProgramAuthNonceGet403ResponseToJSONTyped(value?: V1CardProgramAuthNonceGet403Response | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'error': value['error'],
        'message': value['message'],
    };
}

