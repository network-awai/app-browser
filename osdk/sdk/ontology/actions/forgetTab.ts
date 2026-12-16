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

export namespace forgetTab {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Tab>;
    };
  };

  /**
   * Removes a closed tab from recently closed.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Tab>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Removes a closed tab from recently closed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: forgetTab.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<forgetTab.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Removes a closed tab from recently closed.
 * @param {ActionParam.ObjectType<Tab>} objectToDeleteParameter
 */
export interface forgetTab extends ActionDefinition<forgetTab.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'forgetTab';
    description: 'Removes a closed tab from recently closed.';
    displayName: 'Forget Closed Tab';
    modifiedEntities: {};
    parameters: forgetTab.ParamsDefinition;
    rid: 'ri.action.forget-tab';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'forget-tab';

    signatures: forgetTab.Signatures;
  };
  apiName: 'forgetTab';
  type: 'action';
  unsanitizedApiName: 'forget-tab';
  osdkMetadata: typeof $osdkMetadata;
}

export const forgetTab: forgetTab = {
  apiName: 'forgetTab',
  type: 'action',
  unsanitizedApiName: 'forget-tab',
  osdkMetadata: $osdkMetadata,
};
