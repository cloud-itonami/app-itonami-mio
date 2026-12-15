import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerActorProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorActive: {
      displayName: 'ActorActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorRole: {
      displayName: 'ActorRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimCount: {
      displayName: 'ClaimCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    verifiedClaimCount: {
      displayName: 'VerifiedClaimCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Registers a new actor (tawami, okibi, toi, yudane, or hikari) in the Energy Order Protocol suite with initial claim counters.
   */
  export interface Params {
    readonly actorActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly actorRole: ActionParam.PrimitiveType<'string'>;

    readonly claimCount: ActionParam.PrimitiveType<'integer'>;

    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedClaimCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new actor (tawami, okibi, toi, yudane, or hikari) in the Energy Order Protocol suite with initial claim counters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerActorProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerActorProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new actor (tawami, okibi, toi, yudane, or hikari) in the Energy Order Protocol suite with initial claim counters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [actorActive]
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} actorRole
 * @param {ActionParam.PrimitiveType<"integer">} claimCount
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [verifiedClaimCount]
 */
export interface registerActorProfile extends ActionDefinition<registerActorProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerActorProfile';
    description: 'Registers a new actor (tawami, okibi, toi, yudane, or hikari) in the Energy Order Protocol suite with initial claim counters.';
    displayName: 'Register Actor Profile';
    modifiedEntities: {
      ActorProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerActorProfile.ParamsDefinition;
    rid: 'ri.action.register-actor-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-actor-profile';

    signatures: registerActorProfile.Signatures;
  };
  apiName: 'registerActorProfile';
  type: 'action';
  unsanitizedApiName: 'register-actor-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerActorProfile: registerActorProfile = {
  apiName: 'registerActorProfile',
  type: 'action',
  unsanitizedApiName: 'register-actor-profile',
  osdkMetadata: $osdkMetadata,
};
