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

export namespace cancelDownload {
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
    state: {
      displayName: 'state';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Cancels a download that is still in progress or paused.
   */
  export interface Params {
    readonly endedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Download>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cancels a download that is still in progress or paused.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: cancelDownload.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<cancelDownload.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cancels a download that is still in progress or paused.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [endedAt]
 * @param {ActionParam.ObjectType<Download>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface cancelDownload extends ActionDefinition<cancelDownload.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'cancelDownload';
    description: 'Cancels a download that is still in progress or paused.';
    displayName: 'Cancel Download';
    modifiedEntities: {
      Download: {
        created: false;
        modified: true;
      };
    };
    parameters: cancelDownload.ParamsDefinition;
    rid: 'ri.action.cancel-download';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cancel-download';

    signatures: cancelDownload.Signatures;
  };
  apiName: 'cancelDownload';
  type: 'action';
  unsanitizedApiName: 'cancel-download';
  osdkMetadata: typeof $osdkMetadata;
}

export const cancelDownload: cancelDownload = {
  apiName: 'cancelDownload',
  type: 'action',
  unsanitizedApiName: 'cancel-download',
  osdkMetadata: $osdkMetadata,
};
