import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateLlmPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isProduction: {
      displayName: 'IsProduction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toolCount: {
      displayName: 'ToolCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Activate or promote an LLM browser pipeline to production status for autonomous browsing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProduction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly toolCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate or promote an LLM browser pipeline to production status for autonomous browsing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateLlmPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateLlmPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate or promote an LLM browser pipeline to production status for autonomous browsing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProduction]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"integer">} toolCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateLlmPipeline extends ActionDefinition<activateLlmPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateLlmPipeline';
    description: 'Activate or promote an LLM browser pipeline to production status for autonomous browsing.';
    displayName: 'Activate LLM Pipeline';
    modifiedEntities: {
      LlmBrowserPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: activateLlmPipeline.ParamsDefinition;
    rid: 'ri.action.activate-llm-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-llm-pipeline';

    signatures: activateLlmPipeline.Signatures;
  };
  apiName: 'activateLlmPipeline';
  type: 'action';
  unsanitizedApiName: 'activate-llm-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateLlmPipeline: activateLlmPipeline = {
  apiName: 'activateLlmPipeline',
  type: 'action',
  unsanitizedApiName: 'activate-llm-pipeline',
  osdkMetadata: $osdkMetadata,
};
