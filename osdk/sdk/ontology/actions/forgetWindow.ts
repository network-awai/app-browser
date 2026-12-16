import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { BrowserWindow } from '../objects/BrowserWindow.js';

export namespace forgetWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<BrowserWindow>;
    };
  };

  /**
   * Removes a closed window from recently closed.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<BrowserWindow>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a closed window from recently closed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: forgetWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<forgetWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a closed window from recently closed.
 * @param {ActionParam.ObjectType<BrowserWindow>} objectToDeleteParameter
 */
export interface forgetWindow extends ActionDefinition<forgetWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'forgetWindow';
    description: 'Removes a closed window from recently closed.';
    displayName: 'Forget Closed Window';
    modifiedEntities: {};
    parameters: forgetWindow.ParamsDefinition;
    rid: 'ri.action.forget-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'forget-window';

    signatures: forgetWindow.Signatures;
  };
  apiName: 'forgetWindow';
  type: 'action';
  unsanitizedApiName: 'forget-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const forgetWindow: forgetWindow = {
  apiName: 'forgetWindow',
  type: 'action',
  unsanitizedApiName: 'forget-window',
  osdkMetadata: $osdkMetadata,
};
