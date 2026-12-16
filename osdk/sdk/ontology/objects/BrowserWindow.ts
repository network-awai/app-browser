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

export namespace BrowserWindow {
  export type PropertyKeys =
    'closedAt' | 'createdAt' | 'focused' | 'kind' | 'openedAt' | 'profileId' | 'state' | 'updatedAt' | 'windowId';

  export interface Links {
    readonly profile: $SingleLinkAccessor<Profile>;
    readonly tabs: Tab.ObjectSet;
  }

  export interface Props {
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
    readonly focused: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     */
    readonly kind: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly openedAt: $PropType['timestamp'] | undefined;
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
     *
     *   description: When the record last changed (UTC).
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly windowId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BrowserWindow, BrowserWindow.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrowserWindow.Props = keyof BrowserWindow.Props,
  > = $Osdk.Instance<BrowserWindow, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BrowserWindow.Props = keyof BrowserWindow.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BrowserWindow extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BrowserWindow';
  primaryKeyApiName: 'windowId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BrowserWindow.ObjectSet;
    props: BrowserWindow.Props;
    linksType: BrowserWindow.Links;
    strictProps: BrowserWindow.StrictProps;
    requiredProps: 'windowId';
    apiName: 'BrowserWindow';
    description: 'A browser window holding tabs.';
    displayName: 'Window';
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
      tabs: $ObjectMetadata.Link<Tab, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'windowId';
    primaryKeyType: 'string';
    properties: {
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
      focused: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      kind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      openedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *
       *   description: When the record last changed (UTC).
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      windowId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.BrowserWindow';
    status: 'ACTIVE';
    titleProperty: 'windowId';
    type: 'object';
    visibility: undefined;
  };
}

export const BrowserWindow = {
  type: 'object',
  apiName: 'BrowserWindow',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'windowId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BrowserWindow',
  },
} satisfies BrowserWindow & { internalDoNotUseMetadata: { rid: string } } as BrowserWindow;
