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

export namespace updateWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    focused: {
      displayName: 'focused';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<BrowserWindow>;
    };
    state: {
      displayName: 'state';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Changes a window's state or focus.
   */
  export interface Params {
    readonly focused?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<BrowserWindow>;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes a window's state or focus.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes a window's state or focus.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [focused]
 * @param {ActionParam.ObjectType<BrowserWindow>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [state]
 */
export interface updateWindow extends ActionDefinition<updateWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateWindow';
    description: "Changes a window's state or focus.";
    displayName: 'Focus, Minimize or Maximize Window';
    modifiedEntities: {
      BrowserWindow: {
        created: false;
        modified: true;
      };
    };
    parameters: updateWindow.ParamsDefinition;
    rid: 'ri.action.update-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-window';

    signatures: updateWindow.Signatures;
  };
  apiName: 'updateWindow';
  type: 'action';
  unsanitizedApiName: 'update-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateWindow: updateWindow = {
  apiName: 'updateWindow',
  type: 'action',
  unsanitizedApiName: 'update-window',
  osdkMetadata: $osdkMetadata,
};
