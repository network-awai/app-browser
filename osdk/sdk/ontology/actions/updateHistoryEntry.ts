import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { HistoryEntry } from '../objects/HistoryEntry.js';

export namespace updateHistoryEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<HistoryEntry>;
    };
    title: {
      displayName: 'title';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Updates a history entry's title or visit count on a repeat visit.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<HistoryEntry>;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly visitCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly visitedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a history entry's title or visit count on a repeat visit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateHistoryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateHistoryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a history entry's title or visit count on a repeat visit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.ObjectType<HistoryEntry>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"integer">} [visitCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [visitedAt]
 */
export interface updateHistoryEntry extends ActionDefinition<updateHistoryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateHistoryEntry';
    description: "Updates a history entry's title or visit count on a repeat visit.";
    displayName: 'Update History Entry';
    modifiedEntities: {
      HistoryEntry: {
        created: false;
        modified: true;
      };
    };
    parameters: updateHistoryEntry.ParamsDefinition;
    rid: 'ri.action.update-history-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-history-entry';

    signatures: updateHistoryEntry.Signatures;
  };
  apiName: 'updateHistoryEntry';
  type: 'action';
  unsanitizedApiName: 'update-history-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateHistoryEntry: updateHistoryEntry = {
  apiName: 'updateHistoryEntry',
  type: 'action',
  unsanitizedApiName: 'update-history-entry',
  osdkMetadata: $osdkMetadata,
};
