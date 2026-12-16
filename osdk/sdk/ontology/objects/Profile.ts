import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BrowserWindow } from './BrowserWindow.js';
import type { Tab } from './Tab.js';
import type { BookmarkFolder } from './BookmarkFolder.js';
import type { Bookmark } from './Bookmark.js';
import type { HistoryEntry } from './HistoryEntry.js';
import type { Download } from './Download.js';
import type { SitePermission } from './SitePermission.js';
import type { Person } from './Person.js';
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

export namespace Profile {
  export type PropertyKeys =
    | 'createdAt'
    | 'displayName'
    | 'historyClearedBefore'
    | 'isDefault'
    | 'ownerPersonId'
    | 'profileId'
    | 'syncEnabled'
    | 'updatedAt';

  export interface Links {
    readonly bookmarkFolders: BookmarkFolder.ObjectSet;
    readonly bookmarks: Bookmark.ObjectSet;
    readonly downloads: Download.ObjectSet;
    readonly historyEntries: HistoryEntry.ObjectSet;
    readonly ownerPerson: $SingleLinkAccessor<Person>;
    readonly sitePermissions: SitePermission.ObjectSet;
    readonly tabs: Tab.ObjectSet;
    readonly windows: BrowserWindow.ObjectSet;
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
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   description: Browsing data before this time was cleared.
     */
    readonly historyClearedBefore: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly isDefault: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   description: renrakusaki Person primary key of the profile owner.
     */
    readonly ownerPersonId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly profileId: $PropType['string'];
    /**
     *   property status: active
     */
    readonly syncEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   description: When the record last changed (UTC).
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Profile, Profile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Profile.Props = keyof Profile.Props,
  > = $Osdk.Instance<Profile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Profile.Props = keyof Profile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Profile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Profile';
  primaryKeyApiName: 'profileId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Profile.ObjectSet;
    props: Profile.Props;
    linksType: Profile.Links;
    strictProps: Profile.StrictProps;
    requiredProps: 'profileId';
    apiName: 'Profile';
    description: 'A browser profile: its own windows, bookmarks, history, downloads and site settings.';
    displayName: 'Profile';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      bookmarkFolders: $ObjectMetadata.Link<BookmarkFolder, true>;
      bookmarks: $ObjectMetadata.Link<Bookmark, true>;
      downloads: $ObjectMetadata.Link<Download, true>;
      historyEntries: $ObjectMetadata.Link<HistoryEntry, true>;
      ownerPerson: $ObjectMetadata.Link<Person, false>;
      sitePermissions: $ObjectMetadata.Link<SitePermission, true>;
      tabs: $ObjectMetadata.Link<Tab, true>;
      windows: $ObjectMetadata.Link<BrowserWindow, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'profileId';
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
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: Browsing data before this time was cleared.
       */
      historyClearedBefore: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      isDefault: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: renrakusaki Person primary key of the profile owner.
       */
      ownerPersonId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      profileId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       */
      syncEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: When the record last changed (UTC).
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Profile';
    status: 'ACTIVE';
    titleProperty: 'displayName';
    type: 'object';
    visibility: undefined;
  };
}

export const Profile = {
  type: 'object',
  apiName: 'Profile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'profileId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Profile',
  },
} satisfies Profile & { internalDoNotUseMetadata: { rid: string } } as Profile;
