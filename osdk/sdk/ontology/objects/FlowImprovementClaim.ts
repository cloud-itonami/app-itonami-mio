import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActorProfile } from './ActorProfile.js';
import type { VerificationGate } from './VerificationGate.js';
import type { FlowrateAccount } from './FlowrateAccount.js';
import type { LexiconEntry } from './LexiconEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FlowImprovementClaim {
  export type PropertyKeys =
    | 'baselineReference'
    | 'claimedFlowDelta'
    | 'claimId'
    | 'claimStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lexiconId'
    | 'measurementMethod'
    | 'submittedAt'
    | 'submittingActor'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contributedClaims: FlowrateAccount.ObjectSet;
    readonly definingEntry: $SingleLinkAccessor<LexiconEntry>;
    readonly evaluationGates: VerificationGate.ObjectSet;
    readonly submittedClaims: ActorProfile.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BaselineReference'
     */
    readonly baselineReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimedFlowDelta'
     */
    readonly claimedFlowDelta: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClaimStatus'
     */
    readonly claimStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LexiconId'
     */
    readonly lexiconId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementMethod'
     */
    readonly measurementMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittingActor'
     */
    readonly submittingActor: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FlowImprovementClaim, FlowImprovementClaim.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowImprovementClaim.Props = keyof FlowImprovementClaim.Props,
  > = $Osdk.Instance<FlowImprovementClaim, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowImprovementClaim.Props = keyof FlowImprovementClaim.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlowImprovementClaim extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlowImprovementClaim';
  primaryKeyApiName: 'claimId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlowImprovementClaim.ObjectSet;
    props: FlowImprovementClaim.Props;
    linksType: FlowImprovementClaim.Links;
    strictProps: FlowImprovementClaim.StrictProps;
    requiredProps: 'claimId';
    apiName: 'FlowImprovementClaim';
    description: 'A claim submitted by a suite actor (tawami, okibi, toi, or yudane) asserting a measurable energy-flow improvement.';
    displayName: 'Flow Improvement Claim';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      contributedClaims: $ObjectMetadata.Link<FlowrateAccount, true>;
      definingEntry: $ObjectMetadata.Link<LexiconEntry, false>;
      evaluationGates: $ObjectMetadata.Link<VerificationGate, true>;
      submittedClaims: $ObjectMetadata.Link<ActorProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'claimId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BaselineReference'
       */
      baselineReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimedFlowDelta'
       */
      claimedFlowDelta: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimStatus'
       */
      claimStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LexiconId'
       */
      lexiconId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementMethod'
       */
      measurementMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittingActor'
       */
      submittingActor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FlowImprovementClaim';
    status: 'ACTIVE';
    titleProperty: 'claimId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlowImprovementClaim = {
  type: 'object',
  apiName: 'FlowImprovementClaim',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'claimId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlowImprovementClaim',
  },
} satisfies FlowImprovementClaim & { internalDoNotUseMetadata: { rid: string } } as FlowImprovementClaim;
