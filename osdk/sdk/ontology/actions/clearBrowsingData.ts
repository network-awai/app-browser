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

export namespace clearBrowsingData {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    historyClearedBefore: {
      displayName: 'historyClearedBefore';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Profile>;
    };
  };

  /**
   * Deletes history entries and finished downloads from before historyClearedBefore.
   */
  export interface Params {
    readonly historyClearedBefore: ActionParam.PrimitiveType<'timestamp'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Profile>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deletes history entries and finished downloads from before historyClearedBefore.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: clearBrowsingData.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<clearBrowsingData.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deletes history entries and finished downloads from before historyClearedBefore.
 * @param {ActionParam.PrimitiveType<"timestamp">} historyClearedBefore
 * @param {ActionParam.ObjectType<Profile>} objectToModifyParameter
 */
export interface clearBrowsingData extends ActionDefinition<clearBrowsingData.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'clearBrowsingData';
    description: 'Deletes history entries and finished downloads from before historyClearedBefore.';
    displayName: 'Clear Browsing Data';
    modifiedEntities: {
      Profile: {
        created: false;
        modified: true;
      };
    };
    parameters: clearBrowsingData.ParamsDefinition;
    rid: 'ri.action.clear-browsing-data';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'clear-browsing-data';

    signatures: clearBrowsingData.Signatures;
  };
  apiName: 'clearBrowsingData';
  type: 'action';
  unsanitizedApiName: 'clear-browsing-data';
  osdkMetadata: typeof $osdkMetadata;
}

export const clearBrowsingData: clearBrowsingData = {
  apiName: 'clearBrowsingData',
  type: 'action',
  unsanitizedApiName: 'clear-browsing-data',
  osdkMetadata: $osdkMetadata,
};
