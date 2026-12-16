import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addBookmark {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookmarkId: {
      displayName: 'BookmarkId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    label: {
      displayName: 'Label';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVisitedAt: {
      displayName: 'LastVisitedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    url: {
      displayName: 'Url';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visitCount: {
      displayName: 'VisitCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Creates a new bookmark entry from the current tab URL and associates it with a folder.
   */
  export interface Params {
    readonly bookmarkId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly label: ActionParam.PrimitiveType<'string'>;

    readonly lastVisitedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly url: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new bookmark entry from the current tab URL and associates it with a folder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addBookmark.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addBookmark.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new bookmark entry from the current tab URL and associates it with a folder.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookmarkId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} label
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVisitedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} url
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} visitCount
 */
export interface addBookmark extends ActionDefinition<addBookmark.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addBookmark';
    description: 'Creates a new bookmark entry from the current tab URL and associates it with a folder.';
    displayName: 'Add Bookmark';
    modifiedEntities: {
      Bookmark: {
        created: true;
        modified: false;
      };
    };
    parameters: addBookmark.ParamsDefinition;
    rid: 'ri.action.add-bookmark';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-bookmark';

    signatures: addBookmark.Signatures;
  };
  apiName: 'addBookmark';
  type: 'action';
  unsanitizedApiName: 'add-bookmark';
  osdkMetadata: typeof $osdkMetadata;
}

export const addBookmark: addBookmark = {
  apiName: 'addBookmark',
  type: 'action',
  unsanitizedApiName: 'add-bookmark',
  osdkMetadata: $osdkMetadata,
};
