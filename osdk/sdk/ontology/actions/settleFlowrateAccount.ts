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
    accountActive: {
      displayName: 'AccountActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    accountId: {
      displayName: 'AccountId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    lastAccountedAt: {
      displayName: 'LastAccountedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orgUnit: {
      displayName: 'OrgUnit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pendingFlowTotal: {
      displayName: 'PendingFlowTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rewardBalance: {
      displayName: 'RewardBalance';
      multiplicity: false;
      nullable: true;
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
    verifiedFlowTotal: {
      displayName: 'VerifiedFlowTotal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Recalculates the verified flow total and reward balance for an account by aggregating all verified claims, updating lastAccountedAt.
   */
  export interface Params {
    readonly accountActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly accountId: ActionParam.PrimitiveType<'string'>;

    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAccountedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orgUnit: ActionParam.PrimitiveType<'string'>;

    readonly pendingFlowTotal: ActionParam.PrimitiveType<'double'>;

    readonly rewardBalance?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedFlowTotal: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the verified flow total and reward balance for an account by aggregating all verified claims, updating lastAccountedAt.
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
 * Recalculates the verified flow total and reward balance for an account by aggregating all verified claims, updating lastAccountedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [accountActive]
 * @param {ActionParam.PrimitiveType<"string">} accountId
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAccountedAt]
 * @param {ActionParam.PrimitiveType<"string">} orgUnit
 * @param {ActionParam.PrimitiveType<"double">} pendingFlowTotal
 * @param {ActionParam.PrimitiveType<"double">} [rewardBalance]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} verifiedFlowTotal
 */
export interface settleFlowrateAccount extends ActionDefinition<settleFlowrateAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleFlowrateAccount';
    description: 'Recalculates the verified flow total and reward balance for an account by aggregating all verified claims, updating lastAccountedAt.';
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
