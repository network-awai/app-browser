import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Profile } from './Profile.js';
import type { BrowserWindow } from './BrowserWindow.js';
import type { HistoryEntry } from './HistoryEntry.js';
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

export namespace Tab {
  export type PropertyKeys =
    | 'active'
    | 'closedAt'
    | 'createdAt'
    | 'lastActiveAt'
    | 'muted'
    | 'openedAt'
    | 'pinned'
    | 'position'
    | 'profileId'
    | 'state'
    | 'tabId'
    | 'title'
    | 'updatedAt'
    | 'url'
    | 'windowId';

  export interface Links {
    readonly historyEntries: HistoryEntry.ObjectSet;
    readonly profile: $SingleLinkAccessor<Profile>;
    readonly window: $SingleLinkAccessor<BrowserWindow>;
  }

  export interface Props {
    /**
     *   property status: active
     */
    readonly active: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     */
    readonly closedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   description: When the record was created (UTC).
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly lastActiveAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly muted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     */
    readonly openedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly pinned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     */
    readonly position: $PropType['integer'] | undefined;
    /**
     *   property status: active
     */
    readonly profileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly tabId: $PropType['string'];
    /**
     *   property status: active
     */
    readonly title: $PropType['string'] | undefined;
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
    readonly windowId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Tab, Tab.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Tab.Props = keyof Tab.Props,
  > = $Osdk.Instance<Tab, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Tab.Props = keyof Tab.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Tab extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Tab';
  primaryKeyApiName: 'tabId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Tab.ObjectSet;
    props: Tab.Props;
    linksType: Tab.Links;
    strictProps: Tab.StrictProps;
    requiredProps: 'tabId';
    apiName: 'Tab';
    description: 'A tab showing one page in a window.';
    displayName: 'Tab';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      historyEntries: $ObjectMetadata.Link<HistoryEntry, true>;
      profile: $ObjectMetadata.Link<Profile, false>;
      window: $ObjectMetadata.Link<BrowserWindow, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tabId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      closedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: When the record was created (UTC).
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      lastActiveAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      muted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      openedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      pinned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      position: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      profileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      tabId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
      windowId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Tab';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const Tab = {
  type: 'object',
  apiName: 'Tab',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tabId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Tab',
  },
} satisfies Tab & { internalDoNotUseMetadata: { rid: string } } as Tab;
