import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BookmarkFolder } from './BookmarkFolder.js';
import type { Profile } from './Profile.js';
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

export namespace Bookmark {
  export type PropertyKeys =
    | 'bookmarkId'
    | 'createdAt'
    | 'folderId'
    | 'lastVisitedAt'
    | 'position'
    | 'profileId'
    | 'title'
    | 'updatedAt'
    | 'url';

  export interface Links {
    readonly folder: $SingleLinkAccessor<BookmarkFolder>;
    readonly profile: $SingleLinkAccessor<Profile>;
  }

  export interface Props {
    /**
     *   property status: active
     */
    readonly bookmarkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   description: When the record was created (UTC).
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly folderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly lastVisitedAt: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Bookmark, Bookmark.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Bookmark.Props = keyof Bookmark.Props,
  > = $Osdk.Instance<Bookmark, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Bookmark.Props = keyof Bookmark.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Bookmark extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Bookmark';
  primaryKeyApiName: 'bookmarkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Bookmark.ObjectSet;
    props: Bookmark.Props;
    linksType: Bookmark.Links;
    strictProps: Bookmark.StrictProps;
    requiredProps: 'bookmarkId';
    apiName: 'Bookmark';
    description: 'A saved page in a bookmark folder.';
    displayName: 'Bookmark';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      folder: $ObjectMetadata.Link<BookmarkFolder, false>;
      profile: $ObjectMetadata.Link<Profile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bookmarkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       */
      bookmarkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: When the record was created (UTC).
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      folderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      lastVisitedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.Bookmark';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: undefined;
  };
}

export const Bookmark = {
  type: 'object',
  apiName: 'Bookmark',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bookmarkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Bookmark',
  },
} satisfies Bookmark & { internalDoNotUseMetadata: { rid: string } } as Bookmark;
