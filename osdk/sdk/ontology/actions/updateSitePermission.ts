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

export namespace updateSitePermission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    expiresAt: {
      displayName: 'expiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<SitePermission>;
    };
    setting: {
      displayName: 'setting';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Changes a site permission setting or its expiry.
   */
  export interface Params {
    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<SitePermission>;

    readonly setting?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes a site permission setting or its expiry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSitePermission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSitePermission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes a site permission setting or its expiry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.ObjectType<SitePermission>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [setting]
 */
export interface updateSitePermission extends ActionDefinition<updateSitePermission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSitePermission';
    description: 'Changes a site permission setting or its expiry.';
    displayName: 'Change Site Permission';
    modifiedEntities: {
      SitePermission: {
        created: false;
        modified: true;
      };
    };
    parameters: updateSitePermission.ParamsDefinition;
    rid: 'ri.action.update-site-permission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-site-permission';

    signatures: updateSitePermission.Signatures;
  };
  apiName: 'updateSitePermission';
  type: 'action';
  unsanitizedApiName: 'update-site-permission';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSitePermission: updateSitePermission = {
  apiName: 'updateSitePermission',
  type: 'action',
  unsanitizedApiName: 'update-site-permission',
  osdkMetadata: $osdkMetadata,
};
