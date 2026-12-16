import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Bookmark } from '../objects/Bookmark.js';

export namespace bookmarksInFolder {
  export interface Signature {
    /**
     * Bookmarks in a folder by position; recursive includes subfolders.
     */
    (query: bookmarksInFolder.Parameters): Promise<bookmarksInFolder.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Folder to list.
     */
    readonly folderId: QueryParam.PrimitiveType<'string'>;

    /**
     *   description: Include subfolders.
     */
    readonly recursive: QueryParam.PrimitiveType<'boolean'>;
  }

  export type ReturnType = Array<QueryResult.ObjectType<Bookmark>>;
}

/**
 * Bookmarks in a folder by position; recursive includes subfolders.
 */
export interface bookmarksInFolder
  extends QueryDefinition<bookmarksInFolder.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'bookmarksInFolder';
    description: 'Bookmarks in a folder by position; recursive includes subfolders.';
    displayName: 'Bookmarks In Folder';
    rid: 'ri.function-registry.main.function.network-awai-app-burauza.bookmarksInFolder';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Folder to list.
       */
      folderId: {
        description: 'Folder to list.';
        nullable: false;
        type: 'string';
      };
      /**
       *   description: Include subfolders.
       */
      recursive: {
        description: 'Include subfolders.';
        nullable: false;
        type: 'boolean';
      };
    };
    output: {
      array: {
        type: 'object';
        object: 'Bookmark';
        nullable: false;
      };
      nullable: false;
      type: 'array';
    };
    signature: bookmarksInFolder.Signature;
  };
  apiName: 'bookmarksInFolder';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Bookmarks in a folder by position; recursive includes subfolders.
 */
export const bookmarksInFolder: bookmarksInFolder = {
  apiName: 'bookmarksInFolder',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
