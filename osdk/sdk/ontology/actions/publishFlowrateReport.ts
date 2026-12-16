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
    engagementScore: {
      displayName: 'EngagementScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationActive: {
      displayName: 'PublicationActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationChannel: {
      displayName: 'PublicationChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDigest: {
      displayName: 'PublicationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedTimestamp: {
      displayName: 'PublishedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Publishes a flowrate accounting report as a social artifact for governance transparency.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationChannel: ActionParam.PrimitiveType<'string'>;

    readonly publicationDigest: ActionParam.PrimitiveType<'string'>;

    readonly publishedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a flowrate accounting report as a social artifact for governance transparency.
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
 * Publishes a flowrate accounting report as a social artifact for governance transparency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [engagementScore]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [publicationActive]
 * @param {ActionParam.PrimitiveType<"string">} publicationChannel
 * @param {ActionParam.PrimitiveType<"string">} publicationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishFlowrateReport extends ActionDefinition<publishFlowrateReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishFlowrateReport';
    description: 'Publishes a flowrate accounting report as a social artifact for governance transparency.';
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
