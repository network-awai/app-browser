import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { HistoryEntry } from '../objects/HistoryEntry.js';

export namespace historyByDate {
  export interface Signature {
    /**
     * History entries visited in [from, to), newest first.
     */
    (query: historyByDate.Parameters): Promise<historyByDate.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Start (inclusive).
     */
    readonly from: QueryParam.PrimitiveType<'timestamp'>;

    /**
     *   description: Profile to search.
     */
    readonly profileId: QueryParam.PrimitiveType<'string'>;

    /**
     *   description: End (exclusive).
     */
    readonly to: QueryParam.PrimitiveType<'timestamp'>;
  }

  export type ReturnType = Array<QueryResult.ObjectType<HistoryEntry>>;
}

/**
 * History entries visited in [from, to), newest first.
 */
export interface historyByDate extends QueryDefinition<historyByDate.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'historyByDate';
    description: 'History entries visited in [from, to), newest first.';
    displayName: 'History By Date';
    rid: 'ri.function-registry.main.function.network-awai-app-burauza.historyByDate';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Start (inclusive).
       */
      from: {
        description: 'Start (inclusive).';
        nullable: false;
        type: 'timestamp';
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
       *   description: End (exclusive).
       */
      to: {
        description: 'End (exclusive).';
        nullable: false;
        type: 'timestamp';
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
    signature: historyByDate.Signature;
  };
  apiName: 'historyByDate';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * History entries visited in [from, to), newest first.
 */
export const historyByDate: historyByDate = {
  apiName: 'historyByDate',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
