import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace SitePermission {
  export type PropertyKeys =
    | 'createdAt'
    | 'expiresAt'
    | 'grantedAt'
    | 'origin'
    | 'permission'
    | 'permissionId'
    | 'profileId'
    | 'setting'
    | 'updatedAt';

  export interface Links {
    readonly profile: $SingleLinkAccessor<Profile>;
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
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly grantedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     */
    readonly origin: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly permission: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly permissionId: $PropType['string'];
    /**
     *   property status: active
     */
    readonly profileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     */
    readonly setting: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   description: When the record last changed (UTC).
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SitePermission, SitePermission.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SitePermission.Props = keyof SitePermission.Props,
  > = $Osdk.Instance<SitePermission, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SitePermission.Props = keyof SitePermission.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SitePermission extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SitePermission';
  primaryKeyApiName: 'permissionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SitePermission.ObjectSet;
    props: SitePermission.Props;
    linksType: SitePermission.Links;
    strictProps: SitePermission.StrictProps;
    requiredProps: 'permissionId';
    apiName: 'SitePermission';
    description: 'Whether a site may use a capability (location, camera, notifications ...).';
    displayName: 'Site Permission';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'permissionId';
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
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      grantedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      origin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      permission: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      permissionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       */
      profileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       */
      setting: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   description: When the record last changed (UTC).
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.SitePermission';
    status: 'ACTIVE';
    titleProperty: 'origin';
    type: 'object';
    visibility: undefined;
  };
}

export const SitePermission = {
  type: 'object',
  apiName: 'SitePermission',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'permissionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SitePermission',
  },
} satisfies SitePermission & { internalDoNotUseMetadata: { rid: string } } as SitePermission;
