import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Download } from '../objects/Download.js';

export namespace downloads {
  export interface Signature {
    /**
     * Downloads newest first, optionally only one state.
     */
    (query: downloads.Parameters): Promise<downloads.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Profile to list.
     */
    readonly profileId: QueryParam.PrimitiveType<'string'>;

    /**
     *   description: Only downloads in this state.
     */
    readonly state: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = Array<QueryResult.ObjectType<Download>>;
}

/**
 * Downloads newest first, optionally only one state.
 */
export interface downloads extends QueryDefinition<downloads.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'downloads';
    description: 'Downloads newest first, optionally only one state.';
    displayName: 'Downloads';
    rid: 'ri.function-registry.main.function.network-awai-app-burauza.downloads';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Profile to list.
       */
      profileId: {
        description: 'Profile to list.';
        nullable: false;
        type: 'string';
      };
      /**
       *   description: Only downloads in this state.
       */
      state: {
        description: 'Only downloads in this state.';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      array: {
        type: 'object';
        object: 'Download';
        nullable: false;
      };
      nullable: false;
      type: 'array';
    };
    signature: downloads.Signature;
  };
  apiName: 'downloads';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Downloads newest first, optionally only one state.
 */
export const downloads: downloads = {
  apiName: 'downloads',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
