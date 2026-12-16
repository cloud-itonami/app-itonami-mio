import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitFlowClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    additionalityScore: {
      displayName: 'AdditionalityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    baselineFlowrate: {
      displayName: 'BaselineFlowrate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    claimDigest: {
      displayName: 'ClaimDigest';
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
    doubleCountKey: {
      displayName: 'DoubleCountKey';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    improvedFlowrate: {
      displayName: 'ImprovedFlowrate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementConfidence: {
      displayName: 'MeasurementConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a flow-improvement claim with baseline, additionality, measurement, double-count-key, and leakage parameters for §9 verification.
   */
  export interface Params {
    readonly additionalityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly baselineFlowrate: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimDigest: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly doubleCountKey?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly improvedFlowrate: ActionParam.PrimitiveType<'double'>;

    readonly measurementConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a flow-improvement claim with baseline, additionality, measurement, double-count-key, and leakage parameters for §9 verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitFlowClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitFlowClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a flow-improvement claim with baseline, additionality, measurement, double-count-key, and leakage parameters for §9 verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [additionalityScore]
 * @param {ActionParam.PrimitiveType<"double">} baselineFlowrate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} claimDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [doubleCountKey]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} improvedFlowrate
 * @param {ActionParam.PrimitiveType<"double">} [measurementConfidence]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitFlowClaim extends ActionDefinition<submitFlowClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFlowClaim';
    description: 'Submits a flow-improvement claim with baseline, additionality, measurement, double-count-key, and leakage parameters for §9 verification.';
    displayName: 'Submit Flow Improvement Claim';
    modifiedEntities: {
      FlowImprovementClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: submitFlowClaim.ParamsDefinition;
    rid: 'ri.action.submit-flow-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-flow-claim';

    signatures: submitFlowClaim.Signatures;
  };
  apiName: 'submitFlowClaim';
  type: 'action';
  unsanitizedApiName: 'submit-flow-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitFlowClaim: submitFlowClaim = {
  apiName: 'submitFlowClaim',
  type: 'action',
  unsanitizedApiName: 'submit-flow-claim',
  osdkMetadata: $osdkMetadata,
};
