import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowImprovementClaim } from './FlowImprovementClaim.js';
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

export namespace VerificationGate {
  export type PropertyKeys =
    | 'claimId'
    | 'createdAt'
    | 'egressPermitted'
    | 'evaluatedAt'
    | 'evidenceHash'
    | 'executionMode'
    | 'gateId'
    | 'gateResult'
    | 'gateType'
    | 'gateWeight'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedClaim: $SingleLinkAccessor<FlowImprovementClaim>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'] | undefined;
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
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceHash'
     */
    readonly evidenceHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GateResult'
     */
    readonly gateResult: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateType'
     */
    readonly gateType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateWeight'
     */
    readonly gateWeight: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<VerificationGate, VerificationGate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationGate.Props = keyof VerificationGate.Props,
  > = $Osdk.Instance<VerificationGate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VerificationGate.Props = keyof VerificationGate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VerificationGate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VerificationGate';
  primaryKeyApiName: 'gateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VerificationGate.ObjectSet;
    props: VerificationGate.Props;
    linksType: VerificationGate.Links;
    strictProps: VerificationGate.StrictProps;
    requiredProps: 'gateId';
    apiName: 'VerificationGate';
    description: 'A gate in the §9 verification pipeline that a flow-improvement claim must pass (baseline, additionality, measurement, double-count-key, leakage).';
    displayName: '§9 Verification Gate';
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
      evaluatedClaim: $ObjectMetadata.Link<FlowImprovementClaim, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceHash'
       */
      evidenceHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateResult'
       */
      gateResult: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateType'
       */
      gateType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateWeight'
       */
      gateWeight: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.VerificationGate';
    status: 'ACTIVE';
    titleProperty: 'gateId';
    type: 'object';
    visibility: undefined;
  };
}

export const VerificationGate = {
  type: 'object',
  apiName: 'VerificationGate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VerificationGate',
  },
} satisfies VerificationGate & { internalDoNotUseMetadata: { rid: string } } as VerificationGate;
