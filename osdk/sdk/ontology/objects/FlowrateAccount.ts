import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FlowImprovementClaim } from './FlowImprovementClaim.js';
import type { SocialPublication } from './SocialPublication.js';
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

export namespace FlowrateAccount {
  export type PropertyKeys =
    | 'accountActive'
    | 'accountId'
    | 'claimId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastAccountedAt'
    | 'orgUnit'
    | 'pendingFlowTotal'
    | 'rewardBalance'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedFlowTotal';

  export interface Links {
    readonly accountingAccount: $SingleLinkAccessor<FlowImprovementClaim>;
    readonly generatedPublications: SocialPublication.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountActive'
     */
    readonly accountActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AccountId'
     */
    readonly accountId: $PropType['string'];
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
     *   display name: 'LastAccountedAt'
     */
    readonly lastAccountedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrgUnit'
     */
    readonly orgUnit: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PendingFlowTotal'
     */
    readonly pendingFlowTotal: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RewardBalance'
     */
    readonly rewardBalance: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerifiedFlowTotal'
     */
    readonly verifiedFlowTotal: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FlowrateAccount, FlowrateAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowrateAccount.Props = keyof FlowrateAccount.Props,
  > = $Osdk.Instance<FlowrateAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlowrateAccount.Props = keyof FlowrateAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlowrateAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlowrateAccount';
  primaryKeyApiName: 'accountId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlowrateAccount.ObjectSet;
    props: FlowrateAccount.Props;
    linksType: FlowrateAccount.Links;
    strictProps: FlowrateAccount.StrictProps;
    requiredProps: 'accountId';
    apiName: 'FlowrateAccount';
    description: 'An org-wide Flowrate account that tracks verified useful-flow totals and associated rewards.';
    displayName: 'Flowrate Account';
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
      accountingAccount: $ObjectMetadata.Link<FlowImprovementClaim, false>;
      generatedPublications: $ObjectMetadata.Link<SocialPublication, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'accountId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountActive'
       */
      accountActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccountId'
       */
      accountId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'LastAccountedAt'
       */
      lastAccountedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrgUnit'
       */
      orgUnit: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PendingFlowTotal'
       */
      pendingFlowTotal: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RewardBalance'
       */
      rewardBalance: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerifiedFlowTotal'
       */
      verifiedFlowTotal: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.FlowrateAccount';
    status: 'ACTIVE';
    titleProperty: 'accountId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlowrateAccount = {
  type: 'object',
  apiName: 'FlowrateAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'accountId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlowrateAccount',
  },
} satisfies FlowrateAccount & { internalDoNotUseMetadata: { rid: string } } as FlowrateAccount;
