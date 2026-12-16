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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateActive: {
      displayName: 'GateActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    gateResult: {
      displayName: 'GateResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateThreshold: {
      displayName: 'GateThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    gateType: {
      displayName: 'GateType';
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
   * Evaluates a §9 verification gate against a submitted flow-improvement claim and records the pass/fail result.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly gateResult: ActionParam.PrimitiveType<'string'>;

    readonly gateThreshold: ActionParam.PrimitiveType<'double'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a §9 verification gate against a submitted flow-improvement claim and records the pass/fail result.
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
 * Evaluates a §9 verification gate against a submitted flow-improvement claim and records the pass/fail result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [gateActive]
 * @param {ActionParam.PrimitiveType<"string">} gateResult
 * @param {ActionParam.PrimitiveType<"double">} gateThreshold
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateVerificationGate extends ActionDefinition<evaluateVerificationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateVerificationGate';
    description: 'Evaluates a §9 verification gate against a submitted flow-improvement claim and records the pass/fail result.';
    displayName: 'Evaluate Verification Gate';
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
