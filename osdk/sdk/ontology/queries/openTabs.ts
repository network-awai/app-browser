import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Tab } from '../objects/Tab.js';

export namespace openTabs {
  export interface Signature {
    /**
     * Tabs that are open (or discarded) in open windows, by window then position.
     */
    (query: openTabs.Parameters): Promise<openTabs.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Profile to list.
     */
    readonly profileId: QueryParam.PrimitiveType<'string'>;

    /**
     *   description: Only this window.
     */
    readonly windowId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = Array<QueryResult.ObjectType<Tab>>;
}

/**
 * Tabs that are open (or discarded) in open windows, by window then position.
 */
export interface openTabs extends QueryDefinition<openTabs.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'openTabs';
    description: 'Tabs that are open (or discarded) in open windows, by window then position.';
    displayName: 'Open Tabs';
    rid: 'ri.function-registry.main.function.network-awai-app-burauza.openTabs';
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
       *   description: Only this window.
       */
      windowId: {
        description: 'Only this window.';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      array: {
        type: 'object';
        object: 'Tab';
        nullable: false;
      };
      nullable: false;
      type: 'array';
    };
    signature: openTabs.Signature;
  };
  apiName: 'openTabs';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Tabs that are open (or discarded) in open windows, by window then position.
 */
export const openTabs: openTabs = {
  apiName: 'openTabs',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
