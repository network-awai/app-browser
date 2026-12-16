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

export namespace updateBookmarkFolder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    name: {
      displayName: 'name';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<BookmarkFolder>;
    };
    parentFolderId: {
      displayName: 'parentFolderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    position: {
      displayName: 'position';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Renames or moves a user folder; a folder cannot move into itself.
   */
  export interface Params {
    readonly name?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<BookmarkFolder>;

    readonly parentFolderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly position?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renames or moves a user folder; a folder cannot move into itself.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateBookmarkFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateBookmarkFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renames or moves a user folder; a folder cannot move into itself.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [name]
 * @param {ActionParam.ObjectType<BookmarkFolder>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [parentFolderId]
 * @param {ActionParam.PrimitiveType<"integer">} [position]
 */
export interface updateBookmarkFolder extends ActionDefinition<updateBookmarkFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBookmarkFolder';
    description: 'Renames or moves a user folder; a folder cannot move into itself.';
    displayName: 'Rename or Move Bookmark Folder';
    modifiedEntities: {
      BookmarkFolder: {
        created: false;
        modified: true;
      };
    };
    parameters: updateBookmarkFolder.ParamsDefinition;
    rid: 'ri.action.update-bookmark-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-bookmark-folder';

    signatures: updateBookmarkFolder.Signatures;
  };
  apiName: 'updateBookmarkFolder';
  type: 'action';
  unsanitizedApiName: 'update-bookmark-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateBookmarkFolder: updateBookmarkFolder = {
  apiName: 'updateBookmarkFolder',
  type: 'action',
  unsanitizedApiName: 'update-bookmark-folder',
  osdkMetadata: $osdkMetadata,
};
