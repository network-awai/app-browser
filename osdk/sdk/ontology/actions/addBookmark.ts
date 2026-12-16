import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addBookmark {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookmarkId: {
      displayName: 'bookmarkId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    folderId: {
      displayName: 'folderId';
      multiplicity: false;
      nullable: false;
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
    title: {
      displayName: 'title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    url: {
      displayName: 'url';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Bookmarks a page into a folder.
   */
  export interface Params {
    readonly bookmarkId: ActionParam.PrimitiveType<'string'>;

    readonly folderId: ActionParam.PrimitiveType<'string'>;

    readonly position?: ActionParam.PrimitiveType<'integer'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly url: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bookmarks a page into a folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addBookmark.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addBookmark.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bookmarks a page into a folder.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookmarkId
 * @param {ActionParam.PrimitiveType<"string">} folderId
 * @param {ActionParam.PrimitiveType<"integer">} [position]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"string">} url
 */
export interface addBookmark extends ActionDefinition<addBookmark.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addBookmark';
    description: 'Bookmarks a page into a folder.';
    displayName: 'Bookmark Page';
    modifiedEntities: {
      Bookmark: {
        created: true;
        modified: false;
      };
    };
    parameters: addBookmark.ParamsDefinition;
    rid: 'ri.action.add-bookmark';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-bookmark';

    signatures: addBookmark.Signatures;
  };
  apiName: 'addBookmark';
  type: 'action';
  unsanitizedApiName: 'add-bookmark';
  osdkMetadata: typeof $osdkMetadata;
}

export const addBookmark: addBookmark = {
  apiName: 'addBookmark',
  type: 'action',
  unsanitizedApiName: 'add-bookmark',
  osdkMetadata: $osdkMetadata,
};
