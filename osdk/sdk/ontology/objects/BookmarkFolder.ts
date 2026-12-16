import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Profile } from './Profile.js';
import type { Bookmark } from './Bookmark.js';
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

export namespace BookmarkFolder {
  export type PropertyKeys =
    'createdAt' | 'folderId' | 'kind' | 'name' | 'parentFolderId' | 'position' | 'profileId' | 'updatedAt';

  export interface Links {
    readonly bookmarks: Bookmark.ObjectSet;
    readonly parentFolder: $SingleLinkAccessor<BookmarkFolder>;
    readonly profile: $SingleLinkAccessor<Profile>;
    readonly subfolders: BookmarkFolder.ObjectSet;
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
    readonly folderId: $PropType['string'];
    /**
     *   property status: active
     */
    readonly kind: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly parentFolderId: $PropType['string'] | undefined;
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
     *
     *   description: When the record last changed (UTC).
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BookmarkFolder, BookmarkFolder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookmarkFolder.Props = keyof BookmarkFolder.Props,
  > = $Osdk.Instance<BookmarkFolder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookmarkFolder.Props = keyof BookmarkFolder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BookmarkFolder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BookmarkFolder';
  primaryKeyApiName: 'folderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BookmarkFolder.ObjectSet;
    props: BookmarkFolder.Props;
    linksType: BookmarkFolder.Links;
    strictProps: BookmarkFolder.StrictProps;
    requiredProps: 'folderId';
    apiName: 'BookmarkFolder';
    description: 'A folder of bookmarks; folders can nest.';
    displayName: 'Bookmark Folder';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      bookmarks: $ObjectMetadata.Link<Bookmark, true>;
      parentFolder: $ObjectMetadata.Link<BookmarkFolder, false>;
      profile: $ObjectMetadata.Link<Profile, false>;
      subfolders: $ObjectMetadata.Link<BookmarkFolder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'folderId';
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
      folderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       */
      kind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      parentFolderId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *
       *   description: When the record last changed (UTC).
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.BookmarkFolder';
    status: 'ACTIVE';
    titleProperty: 'name';
    type: 'object';
    visibility: undefined;
  };
}

export const BookmarkFolder = {
  type: 'object',
  apiName: 'BookmarkFolder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'folderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BookmarkFolder',
  },
} satisfies BookmarkFolder & { internalDoNotUseMetadata: { rid: string } } as BookmarkFolder;
