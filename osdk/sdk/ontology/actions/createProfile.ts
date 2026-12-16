import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    displayName: {
      displayName: 'displayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDefault: {
      displayName: 'isDefault';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ownerPersonId: {
      displayName: 'ownerPersonId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileId: {
      displayName: 'profileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    syncEnabled: {
      displayName: 'syncEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Adds a browser profile.
   */
  export interface Params {
    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly isDefault?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ownerPersonId?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly syncEnabled?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a browser profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a browser profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} [isDefault]
 * @param {ActionParam.PrimitiveType<"string">} [ownerPersonId]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"boolean">} [syncEnabled]
 */
export interface createProfile extends ActionDefinition<createProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createProfile';
    description: 'Adds a browser profile.';
    displayName: 'Add Profile';
    modifiedEntities: {
      Profile: {
        created: true;
        modified: false;
      };
    };
    parameters: createProfile.ParamsDefinition;
    rid: 'ri.action.create-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-profile';

    signatures: createProfile.Signatures;
  };
  apiName: 'createProfile';
  type: 'action';
  unsanitizedApiName: 'create-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const createProfile: createProfile = {
  apiName: 'createProfile',
  type: 'action',
  unsanitizedApiName: 'create-profile',
  osdkMetadata: $osdkMetadata,
};
