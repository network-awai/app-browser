import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantSitePermission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    expiresAt: {
      displayName: 'expiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    grantedAt: {
      displayName: 'grantedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    origin: {
      displayName: 'origin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permission: {
      displayName: 'permission';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permissionId: {
      displayName: 'permissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileId: {
      displayName: 'profileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    setting: {
      displayName: 'setting';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Allows, blocks or asks for a capability on a site. Allowing location, camera, microphone or clipboard needs per-site consent.
   */
  export interface Params {
    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly grantedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly origin: ActionParam.PrimitiveType<'string'>;

    readonly permission: ActionParam.PrimitiveType<'string'>;

    readonly permissionId: ActionParam.PrimitiveType<'string'>;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly setting: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allows, blocks or asks for a capability on a site. Allowing location, camera, microphone or clipboard needs per-site consent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantSitePermission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantSitePermission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allows, blocks or asks for a capability on a site. Allowing location, camera, microphone or clipboard needs per-site consent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantedAt]
 * @param {ActionParam.PrimitiveType<"string">} origin
 * @param {ActionParam.PrimitiveType<"string">} permission
 * @param {ActionParam.PrimitiveType<"string">} permissionId
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} setting
 */
export interface grantSitePermission extends ActionDefinition<grantSitePermission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantSitePermission';
    description: 'Allows, blocks or asks for a capability on a site. Allowing location, camera, microphone or clipboard needs per-site consent.';
    displayName: 'Set Site Permission';
    modifiedEntities: {
      SitePermission: {
        created: true;
        modified: false;
      };
    };
    parameters: grantSitePermission.ParamsDefinition;
    rid: 'ri.action.grant-site-permission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-site-permission';

    signatures: grantSitePermission.Signatures;
  };
  apiName: 'grantSitePermission';
  type: 'action';
  unsanitizedApiName: 'grant-site-permission';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantSitePermission: grantSitePermission = {
  apiName: 'grantSitePermission',
  type: 'action',
  unsanitizedApiName: 'grant-site-permission',
  osdkMetadata: $osdkMetadata,
};
