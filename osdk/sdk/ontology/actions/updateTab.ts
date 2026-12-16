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

export namespace updateTab {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    muted: {
      displayName: 'muted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Tab>;
    };
    pinned: {
      displayName: 'pinned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    position: {
      displayName: 'position';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    state: {
      displayName: 'state';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'title';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    url: {
      displayName: 'url';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    windowId: {
      displayName: 'windowId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Navigates a tab or changes pin, mute, position, activity or its window.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly muted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Tab>;

    readonly pinned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly position?: ActionParam.PrimitiveType<'integer'> | null;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly url?: ActionParam.PrimitiveType<'string'> | null;

    readonly windowId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Navigates a tab or changes pin, mute, position, activity or its window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateTab.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateTab.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Navigates a tab or changes pin, mute, position, activity or its window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"boolean">} [muted]
 * @param {ActionParam.ObjectType<Tab>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"boolean">} [pinned]
 * @param {ActionParam.PrimitiveType<"integer">} [position]
 * @param {ActionParam.PrimitiveType<"string">} [state]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"string">} [url]
 * @param {ActionParam.PrimitiveType<"string">} [windowId]
 */
export interface updateTab extends ActionDefinition<updateTab.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTab';
    description: 'Navigates a tab or changes pin, mute, position, activity or its window.';
    displayName: 'Navigate, Pin, Mute or Move Tab';
    modifiedEntities: {
      Tab: {
        created: false;
        modified: true;
      };
    };
    parameters: updateTab.ParamsDefinition;
    rid: 'ri.action.update-tab';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-tab';

    signatures: updateTab.Signatures;
  };
  apiName: 'updateTab';
  type: 'action';
  unsanitizedApiName: 'update-tab';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateTab: updateTab = {
  apiName: 'updateTab',
  type: 'action',
  unsanitizedApiName: 'update-tab',
  osdkMetadata: $osdkMetadata,
};
