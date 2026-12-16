import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Profile } from './Profile.js';
import type { File } from './File.js';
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

export namespace Download {
  export type PropertyKeys =
    | 'createdAt'
    | 'dangerVerdict'
    | 'downloadId'
    | 'endedAt'
    | 'fileName'
    | 'mimeType'
    | 'profileId'
    | 'receivedBytes'
    | 'savedFileId'
    | 'siteHost'
    | 'sourceUrl'
    | 'startedAt'
    | 'state'
    | 'totalBytes'
    | 'updatedAt';

  export interface Links {
    readonly profile: $SingleLinkAccessor<Profile>;
    readonly savedFile: $SingleLinkAccessor<File>;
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
    readonly dangerVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly downloadId: $PropType['string'];
    /**
     *   property status: active
     */
    readonly endedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly fileName: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly mimeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly profileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly receivedBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   description: hozon File primary key once saved.
     */
    readonly savedFileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly siteHost: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly sourceUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly totalBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   description: When the record last changed (UTC).
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Download, Download.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Download.Props = keyof Download.Props,
  > = $Osdk.Instance<Download, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Download.Props = keyof Download.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Download extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Download';
  primaryKeyApiName: 'downloadId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Download.ObjectSet;
    props: Download.Props;
    linksType: Download.Links;
    strictProps: Download.StrictProps;
    requiredProps: 'downloadId';
    apiName: 'Download';
    description: 'A file downloaded from a site; a completed download can be saved to hozon as a File.';
    displayName: 'Download';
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
      savedFile: $ObjectMetadata.Link<File, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'downloadId';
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
      dangerVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      downloadId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       */
      endedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      fileName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      mimeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      profileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      receivedBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: hozon File primary key once saved.
       */
      savedFileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      siteHost: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      totalBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: When the record last changed (UTC).
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Download';
    status: 'ACTIVE';
    titleProperty: 'fileName';
    type: 'object';
    visibility: undefined;
  };
}

export const Download = {
  type: 'object',
  apiName: 'Download',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'downloadId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Download',
  },
} satisfies Download & { internalDoNotUseMetadata: { rid: string } } as Download;
