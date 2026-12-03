/**
 * The card program's API class: the generated one (the neutral `/v1/card-program/…` paths docs.aureahub.com
 * documents) plus, deprecated, the four calls 0.4.x named after the older paths, so code written for 0.4.x keeps
 * working. `aurea.cardProgram` and the exported `CardProgramApi` are this class.
 *
 * - `v1CardProgramEurAccountLinkSafePost` → `v1CardProgramEurAccountLinkWalletPost`
 * - `v1CardProgramSafeConfigGet` → `v1CardProgramSmartAccountGet`
 * - `v1CardProgramSafeDeployPost` → `v1CardProgramSmartAccountDeployPost`
 * - `v1CardProgramAuthNonceGet`: no neutral twin; it still calls the older path, which still answers. Sign in with
 *   the message `v1CardProgramAuthSignInMessageGet` builds instead.
 */
import * as runtime from "./generated/runtime";
import { CardProgramApi as GeneratedCardProgramApi } from "./generated/apis/CardProgramApi";
import type { V1CardProgramEurAccountLinkSafePostRequest } from "./compat/models/V1CardProgramEurAccountLinkSafePostRequest";
import type { V1CardProgramEurAccountLinkSafePost200Response } from "./compat/models/V1CardProgramEurAccountLinkSafePost200Response";
import type { V1CardProgramSafeDeployPostRequest } from "./compat/models/V1CardProgramSafeDeployPostRequest";

type Overrides = RequestInit | runtime.InitOverrideFunction;

/** @deprecated Since 0.5.0: sign in with `v1CardProgramAuthSignInMessageGet`. */
export interface V1CardProgramAuthNonceGetRequest {
  address: string;
}

/** @deprecated Since 0.5.0: use `V1CardProgramEurAccountLinkWalletPostOperationRequest`. */
export interface V1CardProgramEurAccountLinkSafePostOperationRequest {
  v1CardProgramEurAccountLinkSafePostRequest: V1CardProgramEurAccountLinkSafePostRequest;
}

/** @deprecated Since 0.5.0: use `V1CardProgramSmartAccountDeployPostOperationRequest`. */
export interface V1CardProgramSafeDeployPostOperationRequest {
  v1CardProgramSafeDeployPostRequest?: V1CardProgramSafeDeployPostRequest;
}

export class CardProgramApi extends GeneratedCardProgramApi {
  /** @deprecated Since 0.5.0: use `v1CardProgramEurAccountLinkWalletPostRequestOpts`. */
  async v1CardProgramEurAccountLinkSafePostRequestOpts(
    requestParameters: V1CardProgramEurAccountLinkSafePostOperationRequest,
  ): Promise<runtime.RequestOpts> {
    return this.v1CardProgramEurAccountLinkWalletPostRequestOpts({
      v1CardProgramEurAccountLinkWalletPostRequest: requestParameters?.v1CardProgramEurAccountLinkSafePostRequest,
    });
  }

  /** @deprecated Since 0.5.0: use `v1CardProgramEurAccountLinkWalletPostRaw`. */
  async v1CardProgramEurAccountLinkSafePostRaw(
    requestParameters: V1CardProgramEurAccountLinkSafePostOperationRequest,
    initOverrides?: Overrides,
  ): Promise<runtime.ApiResponse<V1CardProgramEurAccountLinkSafePost200Response>> {
    return this.v1CardProgramEurAccountLinkWalletPostRaw(
      { v1CardProgramEurAccountLinkWalletPostRequest: requestParameters?.v1CardProgramEurAccountLinkSafePostRequest },
      initOverrides,
    );
  }

  /**
   * Registers the user's card smart account with the EUR account, with the signed link message.
   * @deprecated Since 0.5.0: use `v1CardProgramEurAccountLinkWalletPost` (the same call, under a neutral name).
   */
  async v1CardProgramEurAccountLinkSafePost(
    requestParameters: V1CardProgramEurAccountLinkSafePostOperationRequest,
    initOverrides?: Overrides,
  ): Promise<V1CardProgramEurAccountLinkSafePost200Response> {
    const response = await this.v1CardProgramEurAccountLinkSafePostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /** @deprecated Since 0.5.0: use `v1CardProgramSmartAccountGetRequestOpts`. */
  async v1CardProgramSafeConfigGetRequestOpts(): Promise<runtime.RequestOpts> {
    return this.v1CardProgramSmartAccountGetRequestOpts();
  }

  /** @deprecated Since 0.5.0: use `v1CardProgramSmartAccountGetRaw`. */
  async v1CardProgramSafeConfigGetRaw(
    initOverrides?: Overrides,
  ): Promise<runtime.ApiResponse<{ [key: string]: any | null }>> {
    return this.v1CardProgramSmartAccountGetRaw(initOverrides);
  }

  /**
   * The smart account the card spends from: its address, whether it is deployed and its settings.
   * @deprecated Since 0.5.0: use `v1CardProgramSmartAccountGet` (the same call, under a neutral name).
   */
  async v1CardProgramSafeConfigGet(initOverrides?: Overrides): Promise<{ [key: string]: any | null }> {
    const response = await this.v1CardProgramSafeConfigGetRaw(initOverrides);
    return await response.value();
  }

  /** @deprecated Since 0.5.0: use `v1CardProgramSmartAccountDeployPostRequestOpts`. */
  async v1CardProgramSafeDeployPostRequestOpts(
    requestParameters: V1CardProgramSafeDeployPostOperationRequest = {},
  ): Promise<runtime.RequestOpts> {
    return this.v1CardProgramSmartAccountDeployPostRequestOpts({
      v1CardProgramSmartAccountDeployPostRequest: requestParameters?.v1CardProgramSafeDeployPostRequest,
    });
  }

  /** @deprecated Since 0.5.0: use `v1CardProgramSmartAccountDeployPostRaw`. */
  async v1CardProgramSafeDeployPostRaw(
    requestParameters: V1CardProgramSafeDeployPostOperationRequest = {},
    initOverrides?: Overrides,
  ): Promise<runtime.ApiResponse<{ [key: string]: any | null }>> {
    return this.v1CardProgramSmartAccountDeployPostRaw(
      { v1CardProgramSmartAccountDeployPostRequest: requestParameters?.v1CardProgramSafeDeployPostRequest },
      initOverrides,
    );
  }

  /**
   * Deploys the user's card smart account.
   * @deprecated Since 0.5.0: use `v1CardProgramSmartAccountDeployPost` (the same call, under a neutral name).
   */
  async v1CardProgramSafeDeployPost(
    requestParameters: V1CardProgramSafeDeployPostOperationRequest = {},
    initOverrides?: Overrides,
  ): Promise<{ [key: string]: any | null }> {
    const response = await this.v1CardProgramSafeDeployPostRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /** @deprecated Since 0.5.0: sign in with the message `v1CardProgramAuthSignInMessageGet` builds. */
  async v1CardProgramAuthNonceGetRequestOpts(
    requestParameters: V1CardProgramAuthNonceGetRequest,
  ): Promise<runtime.RequestOpts> {
    if (requestParameters?.address == null) {
      throw new runtime.RequiredError(
        "address",
        'Required parameter "address" was null or undefined when calling v1CardProgramAuthNonceGet().',
      );
    }
    // The route 0.4.x called; the API still answers it (it has no neutral twin).
    return { path: "/v1/gnosis/auth/nonce", method: "GET", headers: {}, query: { address: requestParameters.address } };
  }

  /** @deprecated Since 0.5.0: sign in with the message `v1CardProgramAuthSignInMessageGet` builds. */
  async v1CardProgramAuthNonceGetRaw(
    requestParameters: V1CardProgramAuthNonceGetRequest,
    initOverrides?: Overrides,
  ): Promise<runtime.ApiResponse<{ [key: string]: any | null }>> {
    const requestOptions = await this.v1CardProgramAuthNonceGetRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new runtime.JSONApiResponse<any>(response);
  }

  /**
   * A nonce for the card program's sign-in message, which the caller then builds itself.
   * @deprecated Since 0.5.0: sign in with the message `v1CardProgramAuthSignInMessageGet` builds for you.
   */
  async v1CardProgramAuthNonceGet(
    requestParameters: V1CardProgramAuthNonceGetRequest,
    initOverrides?: Overrides,
  ): Promise<{ [key: string]: any | null }> {
    const response = await this.v1CardProgramAuthNonceGetRaw(requestParameters, initOverrides);
    return await response.value();
  }
}
