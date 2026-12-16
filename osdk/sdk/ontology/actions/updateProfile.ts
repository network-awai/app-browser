import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Profile } from '../objects/Profile.js';

export namespace updateProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    displayName: {
      displayName: 'displayName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Profile>;
    };
    syncEnabled: {
      displayName: 'syncEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Renames a profile or turns sync on or off.
   */
  export interface Params {
    readonly displayName?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Profile>;

    readonly syncEnabled?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renames a profile or turns sync on or off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renames a profile or turns sync on or off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [displayName]
 * @param {ActionParam.ObjectType<Profile>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"boolean">} [syncEnabled]
 */
export interface updateProfile extends ActionDefinition<updateProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateProfile';
    description: 'Renames a profile or turns sync on or off.';
    displayName: 'Edit Profile';
    modifiedEntities: {
      Profile: {
        created: false;
        modified: true;
      };
    };
    parameters: updateProfile.ParamsDefinition;
    rid: 'ri.action.update-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-profile';

    signatures: updateProfile.Signatures;
  };
  apiName: 'updateProfile';
  type: 'action';
  unsanitizedApiName: 'update-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateProfile: updateProfile = {
  apiName: 'updateProfile',
  type: 'action',
  unsanitizedApiName: 'update-profile',
  osdkMetadata: $osdkMetadata,
};
