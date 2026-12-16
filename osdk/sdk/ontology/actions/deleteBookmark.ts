import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Bookmark } from '../objects/Bookmark.js';

export namespace deleteBookmark {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Bookmark>;
    };
  };

  /**
   * Deletes a bookmark.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Bookmark>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deletes a bookmark.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteBookmark.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteBookmark.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deletes a bookmark.
 * @param {ActionParam.ObjectType<Bookmark>} objectToDeleteParameter
 */
export interface deleteBookmark extends ActionDefinition<deleteBookmark.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteBookmark';
    description: 'Deletes a bookmark.';
    displayName: 'Delete Bookmark';
    modifiedEntities: {};
    parameters: deleteBookmark.ParamsDefinition;
    rid: 'ri.action.delete-bookmark';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-bookmark';

    signatures: deleteBookmark.Signatures;
  };
  apiName: 'deleteBookmark';
  type: 'action';
  unsanitizedApiName: 'delete-bookmark';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteBookmark: deleteBookmark = {
  apiName: 'deleteBookmark',
  type: 'action',
  unsanitizedApiName: 'delete-bookmark',
  osdkMetadata: $osdkMetadata,
};
