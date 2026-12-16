import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { SitePermission } from '../objects/SitePermission.js';

export namespace revokeSitePermission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<SitePermission>;
    };
  };

  /**
   * Removes a site permission so the site asks again.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<SitePermission>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a site permission so the site asks again.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeSitePermission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeSitePermission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a site permission so the site asks again.
 * @param {ActionParam.ObjectType<SitePermission>} objectToDeleteParameter
 */
export interface revokeSitePermission extends ActionDefinition<revokeSitePermission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeSitePermission';
    description: 'Removes a site permission so the site asks again.';
    displayName: 'Reset Site Permission';
    modifiedEntities: {};
    parameters: revokeSitePermission.ParamsDefinition;
    rid: 'ri.action.revoke-site-permission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-site-permission';

    signatures: revokeSitePermission.Signatures;
  };
  apiName: 'revokeSitePermission';
  type: 'action';
  unsanitizedApiName: 'revoke-site-permission';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeSitePermission: revokeSitePermission = {
  apiName: 'revokeSitePermission',
  type: 'action',
  unsanitizedApiName: 'revoke-site-permission',
  osdkMetadata: $osdkMetadata,
};
