import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Profile } from './Profile.js';
import type { Tab } from './Tab.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HistoryEntry {
  export type PropertyKeys =
    | 'createdAt'
    | 'entryId'
    | 'profileId'
    | 'siteHost'
    | 'tabId'
    | 'title'
    | 'transition'
    | 'updatedAt'
    | 'url'
    | 'visitCount'
    | 'visitedAt';

  export interface Links {
    readonly profile: $SingleLinkAccessor<Profile>;
    readonly tab: $SingleLinkAccessor<Tab>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   description: When the record was created (UTC).
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly entryId: $PropType['string'];
    /**
     *   property status: active
     */
    readonly profileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly siteHost: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly tabId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly transition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   description: When the record last changed (UTC).
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly url: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly visitCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     */
    readonly visitedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HistoryEntry, HistoryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HistoryEntry.Props = keyof HistoryEntry.Props,
  > = $Osdk.Instance<HistoryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HistoryEntry.Props = keyof HistoryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HistoryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HistoryEntry';
  primaryKeyApiName: 'entryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HistoryEntry.ObjectSet;
    props: HistoryEntry.Props;
    linksType: HistoryEntry.Links;
    strictProps: HistoryEntry.StrictProps;
    requiredProps: 'entryId';
    apiName: 'HistoryEntry';
    description: 'A visit to a page, grouped by site and date in history views.';
    displayName: 'History Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      profile: $ObjectMetadata.Link<Profile, false>;
      tab: $ObjectMetadata.Link<Tab, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   description: When the record was created (UTC).
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      entryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       */
      profileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      siteHost: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      tabId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      transition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: When the record last changed (UTC).
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      url: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      visitCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      visitedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.HistoryEntry';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const HistoryEntry = {
  type: 'object',
  apiName: 'HistoryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HistoryEntry',
  },
} satisfies HistoryEntry & { internalDoNotUseMetadata: { rid: string } } as HistoryEntry;
