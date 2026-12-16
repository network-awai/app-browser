import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { BookmarkFolder } from '../objects/BookmarkFolder.js';

export namespace deleteBookmarkFolder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<BookmarkFolder>;
    };
  };

  /**
   * Deletes an empty user folder.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<BookmarkFolder>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deletes an empty user folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteBookmarkFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteBookmarkFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deletes an empty user folder.
 * @param {ActionParam.ObjectType<BookmarkFolder>} objectToDeleteParameter
 */
export interface deleteBookmarkFolder extends ActionDefinition<deleteBookmarkFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteBookmarkFolder';
    description: 'Deletes an empty user folder.';
    displayName: 'Delete Bookmark Folder';
    modifiedEntities: {};
    parameters: deleteBookmarkFolder.ParamsDefinition;
    rid: 'ri.action.delete-bookmark-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-bookmark-folder';

    signatures: deleteBookmarkFolder.Signatures;
  };
  apiName: 'deleteBookmarkFolder';
  type: 'action';
  unsanitizedApiName: 'delete-bookmark-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteBookmarkFolder: deleteBookmarkFolder = {
  apiName: 'deleteBookmarkFolder',
  type: 'action',
  unsanitizedApiName: 'delete-bookmark-folder',
  osdkMetadata: $osdkMetadata,
};
