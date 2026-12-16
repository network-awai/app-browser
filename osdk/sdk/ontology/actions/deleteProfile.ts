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

export namespace deleteProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Profile>;
    };
  };

  /**
   * Removes a profile and everything in it.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Profile>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a profile and everything in it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a profile and everything in it.
 * @param {ActionParam.ObjectType<Profile>} objectToDeleteParameter
 */
export interface deleteProfile extends ActionDefinition<deleteProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteProfile';
    description: 'Removes a profile and everything in it.';
    displayName: 'Remove Profile';
    modifiedEntities: {};
    parameters: deleteProfile.ParamsDefinition;
    rid: 'ri.action.delete-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-profile';

    signatures: deleteProfile.Signatures;
  };
  apiName: 'deleteProfile';
  type: 'action';
  unsanitizedApiName: 'delete-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteProfile: deleteProfile = {
  apiName: 'deleteProfile',
  type: 'action',
  unsanitizedApiName: 'delete-profile',
  osdkMetadata: $osdkMetadata,
};
