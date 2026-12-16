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

export namespace closeWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closedAt: {
      displayName: 'closedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<BrowserWindow>;
    };
  };

  /**
   * Closes a window and its tabs (they stay in recently closed).
   */
  export interface Params {
    readonly closedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<BrowserWindow>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes a window and its tabs (they stay in recently closed).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes a window and its tabs (they stay in recently closed).
 * @param {ActionParam.PrimitiveType<"timestamp">} closedAt
 * @param {ActionParam.ObjectType<BrowserWindow>} objectToModifyParameter
 */
export interface closeWindow extends ActionDefinition<closeWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeWindow';
    description: 'Closes a window and its tabs (they stay in recently closed).';
    displayName: 'Close Window';
    modifiedEntities: {
      BrowserWindow: {
        created: false;
        modified: true;
      };
    };
    parameters: closeWindow.ParamsDefinition;
    rid: 'ri.action.close-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-window';

    signatures: closeWindow.Signatures;
  };
  apiName: 'closeWindow';
  type: 'action';
  unsanitizedApiName: 'close-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeWindow: closeWindow = {
  apiName: 'closeWindow',
  type: 'action',
  unsanitizedApiName: 'close-window',
  osdkMetadata: $osdkMetadata,
};
