import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Download } from '../objects/Download.js';

export namespace updateDownload {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    endedAt: {
      displayName: 'endedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Download>;
    };
    receivedBytes: {
      displayName: 'receivedBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    savedFileId: {
      displayName: 'savedFileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    state: {
      displayName: 'state';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Records progress, pauses, resumes, completes or saves a download to hozon.
   */
  export interface Params {
    readonly endedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Download>;

    readonly receivedBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly savedFileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records progress, pauses, resumes, completes or saves a download to hozon.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateDownload.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateDownload.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records progress, pauses, resumes, completes or saves a download to hozon.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [endedAt]
 * @param {ActionParam.ObjectType<Download>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"integer">} [receivedBytes]
 * @param {ActionParam.PrimitiveType<"string">} [savedFileId]
 * @param {ActionParam.PrimitiveType<"string">} [state]
 */
export interface updateDownload extends ActionDefinition<updateDownload.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateDownload';
    description: 'Records progress, pauses, resumes, completes or saves a download to hozon.';
    displayName: 'Pause, Resume or Finish Download';
    modifiedEntities: {
      Download: {
        created: false;
        modified: true;
      };
    };
    parameters: updateDownload.ParamsDefinition;
    rid: 'ri.action.update-download';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-download';

    signatures: updateDownload.Signatures;
  };
  apiName: 'updateDownload';
  type: 'action';
  unsanitizedApiName: 'update-download';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateDownload: updateDownload = {
  apiName: 'updateDownload',
  type: 'action',
  unsanitizedApiName: 'update-download',
  osdkMetadata: $osdkMetadata,
};
