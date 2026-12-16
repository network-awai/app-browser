import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Tab } from '../objects/Tab.js';

export namespace closeTab {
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
      type: ActionMetadata.DataType.Object<Tab>;
    };
  };

  /**
   * Closes a tab (it stays in recently closed).
   */
  export interface Params {
    readonly closedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Tab>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes a tab (it stays in recently closed).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeTab.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeTab.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes a tab (it stays in recently closed).
 * @param {ActionParam.PrimitiveType<"timestamp">} closedAt
 * @param {ActionParam.ObjectType<Tab>} objectToModifyParameter
 */
export interface closeTab extends ActionDefinition<closeTab.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeTab';
    description: 'Closes a tab (it stays in recently closed).';
    displayName: 'Close Tab';
    modifiedEntities: {
      Tab: {
        created: false;
        modified: true;
      };
    };
    parameters: closeTab.ParamsDefinition;
    rid: 'ri.action.close-tab';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-tab';

    signatures: closeTab.Signatures;
  };
  apiName: 'closeTab';
  type: 'action';
  unsanitizedApiName: 'close-tab';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeTab: closeTab = {
  apiName: 'closeTab',
  type: 'action',
  unsanitizedApiName: 'close-tab',
  osdkMetadata: $osdkMetadata,
};
