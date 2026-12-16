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

export namespace updateBookmark {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    folderId: {
      displayName: 'folderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastVisitedAt: {
      displayName: 'lastVisitedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Bookmark>;
    };
    position: {
      displayName: 'position';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    title: {
      displayName: 'title';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    url: {
      displayName: 'url';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Renames, re-points or moves a bookmark.
   */
  export interface Params {
    readonly folderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastVisitedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Bookmark>;

    readonly position?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly url?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renames, re-points or moves a bookmark.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateBookmark.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateBookmark.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renames, re-points or moves a bookmark.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [folderId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVisitedAt]
 * @param {ActionParam.ObjectType<Bookmark>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"integer">} [position]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"string">} [url]
 */
export interface updateBookmark extends ActionDefinition<updateBookmark.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBookmark';
    description: 'Renames, re-points or moves a bookmark.';
    displayName: 'Edit Bookmark';
    modifiedEntities: {
      Bookmark: {
        created: false;
        modified: true;
      };
    };
    parameters: updateBookmark.ParamsDefinition;
    rid: 'ri.action.update-bookmark';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-bookmark';

    signatures: updateBookmark.Signatures;
  };
  apiName: 'updateBookmark';
  type: 'action';
  unsanitizedApiName: 'update-bookmark';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateBookmark: updateBookmark = {
  apiName: 'updateBookmark',
  type: 'action',
  unsanitizedApiName: 'update-bookmark',
  osdkMetadata: $osdkMetadata,
};
