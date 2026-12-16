import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleFlowrateAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountOwner: {
      displayName: 'AccountOwner';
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
    lastSettlementTimestamp: {
      displayName: 'LastSettlementTimestamp';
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
    pendingFlowrate: {
      displayName: 'PendingFlowrate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settledSbtAmount: {
      displayName: 'SettledSbtAmount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    settlementActive: {
      displayName: 'SettlementActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalVerifiedFlowrate: {
      displayName: 'TotalVerifiedFlowrate';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Settles verified flowrate into SBT allocations (1 SBT = 1 vote) for the actor's account.
   */
  export interface Params {
    readonly accountOwner: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSettlementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pendingFlowrate: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settledSbtAmount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly settlementActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalVerifiedFlowrate: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Settles verified flowrate into SBT allocations (1 SBT = 1 vote) for the actor's account.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleFlowrateAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleFlowrateAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Settles verified flowrate into SBT allocations (1 SBT = 1 vote) for the actor's account.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountOwner
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSettlementTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} pendingFlowrate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [settledSbtAmount]
 * @param {ActionParam.PrimitiveType<"boolean">} [settlementActive]
 * @param {ActionParam.PrimitiveType<"double">} totalVerifiedFlowrate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleFlowrateAccount extends ActionDefinition<settleFlowrateAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleFlowrateAccount';
    description: "Settles verified flowrate into SBT allocations (1 SBT = 1 vote) for the actor's account.";
    displayName: 'Settle Flowrate Account';
    modifiedEntities: {
      FlowrateAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: settleFlowrateAccount.ParamsDefinition;
    rid: 'ri.action.settle-flowrate-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-flowrate-account';

    signatures: settleFlowrateAccount.Signatures;
  };
  apiName: 'settleFlowrateAccount';
  type: 'action';
  unsanitizedApiName: 'settle-flowrate-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleFlowrateAccount: settleFlowrateAccount = {
  apiName: 'settleFlowrateAccount',
  type: 'action',
  unsanitizedApiName: 'settle-flowrate-account',
  osdkMetadata: $osdkMetadata,
};
