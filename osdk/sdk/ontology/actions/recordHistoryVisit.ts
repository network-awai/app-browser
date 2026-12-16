import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHistoryVisit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    entryId: {
      displayName: 'entryId';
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
    siteHost: {
      displayName: 'siteHost';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tabId: {
      displayName: 'tabId';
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
    transition: {
      displayName: 'transition';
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
    visitCount: {
      displayName: 'visitCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    visitedAt: {
      displayName: 'visitedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Records a page visit in history.
   */
  export interface Params {
    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly siteHost?: ActionParam.PrimitiveType<'string'> | null;

    readonly tabId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly transition?: ActionParam.PrimitiveType<'string'> | null;

    readonly url: ActionParam.PrimitiveType<'string'>;

    readonly visitCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly visitedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a page visit in history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHistoryVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHistoryVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a page visit in history.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} [siteHost]
 * @param {ActionParam.PrimitiveType<"string">} [tabId]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"string">} [transition]
 * @param {ActionParam.PrimitiveType<"string">} url
 * @param {ActionParam.PrimitiveType<"integer">} [visitCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} visitedAt
 */
export interface recordHistoryVisit extends ActionDefinition<recordHistoryVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHistoryVisit';
    description: 'Records a page visit in history.';
    displayName: 'Record Visit';
    modifiedEntities: {
      HistoryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHistoryVisit.ParamsDefinition;
    rid: 'ri.action.record-history-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-history-visit';

    signatures: recordHistoryVisit.Signatures;
  };
  apiName: 'recordHistoryVisit';
  type: 'action';
  unsanitizedApiName: 'record-history-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHistoryVisit: recordHistoryVisit = {
  apiName: 'recordHistoryVisit',
  type: 'action',
  unsanitizedApiName: 'record-history-visit',
  osdkMetadata: $osdkMetadata,
};
