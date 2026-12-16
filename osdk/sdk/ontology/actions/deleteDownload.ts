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

export namespace deleteDownload {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Download>;
    };
  };

  /**
   * Removes a finished download from the list (the saved file stays in hozon).
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Download>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a finished download from the list (the saved file stays in hozon).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteDownload.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteDownload.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a finished download from the list (the saved file stays in hozon).
 * @param {ActionParam.ObjectType<Download>} objectToDeleteParameter
 */
export interface deleteDownload extends ActionDefinition<deleteDownload.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteDownload';
    description: 'Removes a finished download from the list (the saved file stays in hozon).';
    displayName: 'Remove From Downloads';
    modifiedEntities: {};
    parameters: deleteDownload.ParamsDefinition;
    rid: 'ri.action.delete-download';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-download';

    signatures: deleteDownload.Signatures;
  };
  apiName: 'deleteDownload';
  type: 'action';
  unsanitizedApiName: 'delete-download';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteDownload: deleteDownload = {
  apiName: 'deleteDownload',
  type: 'action',
  unsanitizedApiName: 'delete-download',
  osdkMetadata: $osdkMetadata,
};
