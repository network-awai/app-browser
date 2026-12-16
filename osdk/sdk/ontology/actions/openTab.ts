import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openTab {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    profileId: {
      displayName: 'profileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tabId: {
      displayName: 'tabId';
      multiplicity: false;
      nullable: false;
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
   * Opens a tab in an open window and records the visit (except in incognito).
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pinned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly position?: ActionParam.PrimitiveType<'integer'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly tabId: ActionParam.PrimitiveType<'string'>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly url: ActionParam.PrimitiveType<'string'>;

    readonly windowId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a tab in an open window and records the visit (except in incognito).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openTab.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openTab.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a tab in an open window and records the visit (except in incognito).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"boolean">} [pinned]
 * @param {ActionParam.PrimitiveType<"integer">} [position]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} tabId
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"string">} url
 * @param {ActionParam.PrimitiveType<"string">} windowId
 */
export interface openTab extends ActionDefinition<openTab.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openTab';
    description: 'Opens a tab in an open window and records the visit (except in incognito).';
    displayName: 'Open Tab';
    modifiedEntities: {
      Tab: {
        created: true;
        modified: false;
      };
    };
    parameters: openTab.ParamsDefinition;
    rid: 'ri.action.open-tab';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-tab';

    signatures: openTab.Signatures;
  };
  apiName: 'openTab';
  type: 'action';
  unsanitizedApiName: 'open-tab';
  osdkMetadata: typeof $osdkMetadata;
}

export const openTab: openTab = {
  apiName: 'openTab',
  type: 'action',
  unsanitizedApiName: 'open-tab',
  osdkMetadata: $osdkMetadata,
};
