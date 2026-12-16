import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    focused: {
      displayName: 'focused';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kind: {
      displayName: 'kind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileId: {
      displayName: 'profileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    windowId: {
      displayName: 'windowId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Opens a window (normal or incognito).
   */
  export interface Params {
    readonly focused?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kind: ActionParam.PrimitiveType<'string'>;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly windowId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a window (normal or incognito).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a window (normal or incognito).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [focused]
 * @param {ActionParam.PrimitiveType<"string">} kind
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} windowId
 */
export interface openWindow extends ActionDefinition<openWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openWindow';
    description: 'Opens a window (normal or incognito).';
    displayName: 'Open Window';
    modifiedEntities: {
      BrowserWindow: {
        created: true;
        modified: false;
      };
    };
    parameters: openWindow.ParamsDefinition;
    rid: 'ri.action.open-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-window';

    signatures: openWindow.Signatures;
  };
  apiName: 'openWindow';
  type: 'action';
  unsanitizedApiName: 'open-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const openWindow: openWindow = {
  apiName: 'openWindow',
  type: 'action',
  unsanitizedApiName: 'open-window',
  osdkMetadata: $osdkMetadata,
};
