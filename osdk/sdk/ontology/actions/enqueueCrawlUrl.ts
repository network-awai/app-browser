import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enqueueCrawlUrl {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isDraining: {
      displayName: 'IsDraining';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEnqueueAt: {
      displayName: 'LastEnqueueAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxDepth: {
      displayName: 'MaxDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    queueDepth: {
      displayName: 'QueueDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seedUrl: {
      displayName: 'SeedUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Add a URL to the frontier queue for subsequent crawl dispatch.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDraining: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEnqueueAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxDepth: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly queueDepth: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seedUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a URL to the frontier queue for subsequent crawl dispatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enqueueCrawlUrl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enqueueCrawlUrl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a URL to the frontier queue for subsequent crawl dispatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDraining
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEnqueueAt]
 * @param {ActionParam.PrimitiveType<"integer">} maxDepth
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} queueDepth
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [seedUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enqueueCrawlUrl extends ActionDefinition<enqueueCrawlUrl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enqueueCrawlUrl';
    description: 'Add a URL to the frontier queue for subsequent crawl dispatch.';
    displayName: 'Enqueue Crawl URL';
    modifiedEntities: {
      FrontierQueue: {
        created: true;
        modified: false;
      };
    };
    parameters: enqueueCrawlUrl.ParamsDefinition;
    rid: 'ri.action.enqueue-crawl-url';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enqueue-crawl-url';

    signatures: enqueueCrawlUrl.Signatures;
  };
  apiName: 'enqueueCrawlUrl';
  type: 'action';
  unsanitizedApiName: 'enqueue-crawl-url';
  osdkMetadata: typeof $osdkMetadata;
}

export const enqueueCrawlUrl: enqueueCrawlUrl = {
  apiName: 'enqueueCrawlUrl',
  type: 'action',
  unsanitizedApiName: 'enqueue-crawl-url',
  osdkMetadata: $osdkMetadata,
};
