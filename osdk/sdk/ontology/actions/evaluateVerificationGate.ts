import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateVerificationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    evidenceHash: {
      displayName: 'EvidenceHash';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateResult: {
      displayName: 'GateResult';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    gateType: {
      displayName: 'GateType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateWeight: {
      displayName: 'GateWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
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
   * Runs a specific §9 gate (baseline, additionality, measurement, double-count-key, or leakage) against a pending claim and records the pass/fail result.
   */
  export interface Params {
    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateResult: ActionParam.PrimitiveType<'boolean'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly gateWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a specific §9 gate (baseline, additionality, measurement, double-count-key, or leakage) against a pending claim and records the pass/fail result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateVerificationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateVerificationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a specific §9 gate (baseline, additionality, measurement, double-count-key, or leakage) against a pending claim and records the pass/fail result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"boolean">} gateResult
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"double">} [gateWeight]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateVerificationGate extends ActionDefinition<evaluateVerificationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateVerificationGate';
    description: 'Runs a specific §9 gate (baseline, additionality, measurement, double-count-key, or leakage) against a pending claim and records the pass/fail result.';
    displayName: 'Evaluate §9 Verification Gate';
    modifiedEntities: {
      VerificationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateVerificationGate.ParamsDefinition;
    rid: 'ri.action.evaluate-verification-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-verification-gate';

    signatures: evaluateVerificationGate.Signatures;
  };
  apiName: 'evaluateVerificationGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-verification-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateVerificationGate: evaluateVerificationGate = {
  apiName: 'evaluateVerificationGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-verification-gate',
  osdkMetadata: $osdkMetadata,
};
