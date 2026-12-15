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

export namespace LexiconEntry {
  export type PropertyKeys =
    | 'category'
    | 'createdAt'
    | 'definition'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastModifiedAt'
    | 'lexiconId'
    | 'term'
    | 'updatedAt'
    | 'validationDigest'
    | 'version';

  export interface Links {
    readonly applicableEntries: FlowImprovementClaim.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Category'
     */
    readonly category: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Definition'
     */
    readonly definition: $PropType['string'] | undefined;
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
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LexiconId'
     */
    readonly lexiconId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Term'
     */
    readonly term: $PropType['string'] | undefined;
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
     *   display name: 'Version'
     */
    readonly version: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LexiconEntry, LexiconEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LexiconEntry.Props = keyof LexiconEntry.Props,
  > = $Osdk.Instance<LexiconEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LexiconEntry.Props = keyof LexiconEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LexiconEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LexiconEntry';
  primaryKeyApiName: 'lexiconId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LexiconEntry.ObjectSet;
    props: LexiconEntry.Props;
    linksType: LexiconEntry.Links;
    strictProps: LexiconEntry.StrictProps;
    requiredProps: 'lexiconId';
    apiName: 'LexiconEntry';
    description: 'A lexicon entry in the mio kotoba system defining a flow-claim term or concept.';
    displayName: 'Lexicon Entry';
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
      applicableEntries: $ObjectMetadata.Link<FlowImprovementClaim, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lexiconId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Category'
       */
      category: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Definition'
       */
      definition: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LexiconId'
       */
      lexiconId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Term'
       */
      term: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Version'
       */
      version: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LexiconEntry';
    status: 'ACTIVE';
    titleProperty: 'lexiconId';
    type: 'object';
    visibility: undefined;
  };
}

export const LexiconEntry = {
  type: 'object',
  apiName: 'LexiconEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lexiconId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LexiconEntry',
  },
} satisfies LexiconEntry & { internalDoNotUseMetadata: { rid: string } } as LexiconEntry;
