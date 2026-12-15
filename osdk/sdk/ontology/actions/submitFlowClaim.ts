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
    baselineReference: {
      displayName: 'BaselineReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimedFlowDelta: {
      displayName: 'ClaimedFlowDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimStatus: {
      displayName: 'ClaimStatus';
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
    lexiconId: {
      displayName: 'LexiconId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    measurementMethod: {
      displayName: 'MeasurementMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    submittingActor: {
      displayName: 'SubmittingActor';
      multiplicity: false;
      nullable: false;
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
   * Creates a new flow-improvement claim from an actor, validating the submission against the actor's profile and setting status to pending.
   */
  export interface Params {
    readonly baselineReference: ActionParam.PrimitiveType<'string'>;

    readonly claimedFlowDelta: ActionParam.PrimitiveType<'double'>;

    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly claimStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lexiconId?: ActionParam.PrimitiveType<'string'> | null;

    readonly measurementMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly submittingActor: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new flow-improvement claim from an actor, validating the submission against the actor's profile and setting status to pending.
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
 * Creates a new flow-improvement claim from an actor, validating the submission against the actor's profile and setting status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} baselineReference
 * @param {ActionParam.PrimitiveType<"double">} claimedFlowDelta
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"string">} [claimStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [lexiconId]
 * @param {ActionParam.PrimitiveType<"string">} [measurementMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} submittingActor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitFlowClaim extends ActionDefinition<submitFlowClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFlowClaim';
    description: "Creates a new flow-improvement claim from an actor, validating the submission against the actor's profile and setting status to pending.";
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
