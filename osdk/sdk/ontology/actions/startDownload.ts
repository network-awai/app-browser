import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startDownload {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    dangerVerdict: {
      displayName: 'dangerVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    downloadId: {
      displayName: 'downloadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileName: {
      displayName: 'fileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mimeType: {
      displayName: 'mimeType';
      multiplicity: false;
      nullable: true;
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
    sourceUrl: {
      displayName: 'sourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalBytes: {
      displayName: 'totalBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Starts downloading a file; files flagged dangerous are refused.
   */
  export interface Params {
    readonly dangerVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly downloadId: ActionParam.PrimitiveType<'string'>;

    readonly fileName: ActionParam.PrimitiveType<'string'>;

    readonly mimeType?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly siteHost?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly totalBytes?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Starts downloading a file; files flagged dangerous are refused.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startDownload.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startDownload.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Starts downloading a file; files flagged dangerous are refused.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [dangerVerdict]
 * @param {ActionParam.PrimitiveType<"string">} downloadId
 * @param {ActionParam.PrimitiveType<"string">} fileName
 * @param {ActionParam.PrimitiveType<"string">} [mimeType]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} [siteHost]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"integer">} [totalBytes]
 */
export interface startDownload extends ActionDefinition<startDownload.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startDownload';
    description: 'Starts downloading a file; files flagged dangerous are refused.';
    displayName: 'Start Download';
    modifiedEntities: {
      Download: {
        created: true;
        modified: false;
      };
    };
    parameters: startDownload.ParamsDefinition;
    rid: 'ri.action.start-download';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-download';

    signatures: startDownload.Signatures;
  };
  apiName: 'startDownload';
  type: 'action';
  unsanitizedApiName: 'start-download';
  osdkMetadata: typeof $osdkMetadata;
}

export const startDownload: startDownload = {
  apiName: 'startDownload',
  type: 'action',
  unsanitizedApiName: 'start-download',
  osdkMetadata: $osdkMetadata,
};
