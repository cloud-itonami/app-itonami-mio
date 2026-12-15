import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishFlowrateReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contentHash: {
      displayName: 'ContentHash';
      multiplicity: false;
      nullable: false;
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
    publicationActive: {
      displayName: 'PublicationActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationType: {
      displayName: 'PublicationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reachCount: {
      displayName: 'ReachCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generates and issues a social publication summarizing current flowrate account status and recent verified claims.
   */
  export interface Params {
    readonly accountId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publicationType: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reachCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates and issues a social publication summarizing current flowrate account status and recent verified claims.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishFlowrateReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishFlowrateReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates and issues a social publication summarizing current flowrate account status and recent verified claims.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accountId]
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [publicationActive]
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"string">} publicationType
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"integer">} [reachCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishFlowrateReport extends ActionDefinition<publishFlowrateReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishFlowrateReport';
    description: 'Generates and issues a social publication summarizing current flowrate account status and recent verified claims.';
    displayName: 'Publish Flowrate Report';
    modifiedEntities: {
      SocialPublication: {
        created: true;
        modified: false;
      };
    };
    parameters: publishFlowrateReport.ParamsDefinition;
    rid: 'ri.action.publish-flowrate-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-flowrate-report';

    signatures: publishFlowrateReport.Signatures;
  };
  apiName: 'publishFlowrateReport';
  type: 'action';
  unsanitizedApiName: 'publish-flowrate-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishFlowrateReport: publishFlowrateReport = {
  apiName: 'publishFlowrateReport',
  type: 'action',
  unsanitizedApiName: 'publish-flowrate-report',
  osdkMetadata: $osdkMetadata,
};
