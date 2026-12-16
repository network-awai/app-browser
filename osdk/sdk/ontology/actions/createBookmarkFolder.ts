import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createBookmarkFolder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    folderId: {
      displayName: 'folderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kind: {
      displayName: 'kind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    name: {
      displayName: 'name';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    profileId: {
      displayName: 'profileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a bookmark folder, optionally inside another.
   */
  export interface Params {
    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly kind: ActionParam.PrimitiveType<'string'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly parentFolderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly position?: ActionParam.PrimitiveType<'integer'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a bookmark folder, optionally inside another.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createBookmarkFolder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createBookmarkFolder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a bookmark folder, optionally inside another.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.PrimitiveType<"string">} kind
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} [parentFolderId]
 * @param {ActionParam.PrimitiveType<"integer">} [position]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 */
export interface createBookmarkFolder extends ActionDefinition<createBookmarkFolder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createBookmarkFolder';
    description: 'Creates a bookmark folder, optionally inside another.';
    displayName: 'New Bookmark Folder';
    modifiedEntities: {
      BookmarkFolder: {
        created: true;
        modified: false;
      };
    };
    parameters: createBookmarkFolder.ParamsDefinition;
    rid: 'ri.action.create-bookmark-folder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-bookmark-folder';

    signatures: createBookmarkFolder.Signatures;
  };
  apiName: 'createBookmarkFolder';
  type: 'action';
  unsanitizedApiName: 'create-bookmark-folder';
  osdkMetadata: typeof $osdkMetadata;
}

export const createBookmarkFolder: createBookmarkFolder = {
  apiName: 'createBookmarkFolder',
  type: 'action',
  unsanitizedApiName: 'create-bookmark-folder',
  osdkMetadata: $osdkMetadata,
};
