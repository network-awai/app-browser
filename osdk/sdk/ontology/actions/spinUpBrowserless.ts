import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace spinUpBrowserless {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    containerImage: {
      displayName: 'ContainerImage';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    instanceName: {
      displayName: 'InstanceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxSessions: {
      displayName: 'MaxSessions';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    provisionedAt: {
      displayName: 'ProvisionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    torProxyEnabled: {
      displayName: 'TorProxyEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Provision a new browserless server instance with optional Tor SOCKS5 proxy configuration.
   */
  export interface Params {
    readonly containerImage?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instanceName: ActionParam.PrimitiveType<'string'>;

    readonly maxSessions: ActionParam.PrimitiveType<'integer'>;

    readonly provisionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly torProxyEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Provision a new browserless server instance with optional Tor SOCKS5 proxy configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: spinUpBrowserless.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<spinUpBrowserless.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Provision a new browserless server instance with optional Tor SOCKS5 proxy configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [containerImage]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instanceName
 * @param {ActionParam.PrimitiveType<"integer">} maxSessions
 * @param {ActionParam.PrimitiveType<"timestamp">} [provisionedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} torProxyEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface spinUpBrowserless extends ActionDefinition<spinUpBrowserless.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'spinUpBrowserless';
    description: 'Provision a new browserless server instance with optional Tor SOCKS5 proxy configuration.';
    displayName: 'Spin Up Browserless';
    modifiedEntities: {
      BrowserlessInstance: {
        created: true;
        modified: false;
      };
    };
    parameters: spinUpBrowserless.ParamsDefinition;
    rid: 'ri.action.spin-up-browserless';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'spin-up-browserless';

    signatures: spinUpBrowserless.Signatures;
  };
  apiName: 'spinUpBrowserless';
  type: 'action';
  unsanitizedApiName: 'spin-up-browserless';
  osdkMetadata: typeof $osdkMetadata;
}

export const spinUpBrowserless: spinUpBrowserless = {
  apiName: 'spinUpBrowserless',
  type: 'action',
  unsanitizedApiName: 'spin-up-browserless',
  osdkMetadata: $osdkMetadata,
};
