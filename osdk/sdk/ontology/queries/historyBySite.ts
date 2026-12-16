import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { HistoryEntry } from '../objects/HistoryEntry.js';

export namespace historyBySite {
  export interface Signature {
    /**
     * History entries for one site host (subdomains included), newest first.
     */
    (query: historyBySite.Parameters): Promise<historyBySite.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Maximum entries (1-500).
     */
    readonly limit: QueryParam.PrimitiveType<'integer'>;

    /**
     *   description: Profile to search.
     */
    readonly profileId: QueryParam.PrimitiveType<'string'>;

    /**
     *   description: Host such as example.org.
     */
    readonly siteHost: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = Array<QueryResult.ObjectType<HistoryEntry>>;
}

/**
 * History entries for one site host (subdomains included), newest first.
 */
export interface historyBySite extends QueryDefinition<historyBySite.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'historyBySite';
    description: 'History entries for one site host (subdomains included), newest first.';
    displayName: 'History By Site';
    rid: 'ri.function-registry.main.function.network-awai-app-burauza.historyBySite';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Maximum entries (1-500).
       */
      limit: {
        description: 'Maximum entries (1-500).';
        nullable: false;
        type: 'integer';
      };
      /**
       *   description: Profile to search.
       */
      profileId: {
        description: 'Profile to search.';
        nullable: false;
        type: 'string';
      };
      /**
       *   description: Host such as example.org.
       */
      siteHost: {
        description: 'Host such as example.org.';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      array: {
        type: 'object';
        object: 'HistoryEntry';
        nullable: false;
      };
      nullable: false;
      type: 'array';
    };
    signature: historyBySite.Signature;
  };
  apiName: 'historyBySite';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * History entries for one site host (subdomains included), newest first.
 */
export const historyBySite: historyBySite = {
  apiName: 'historyBySite',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
