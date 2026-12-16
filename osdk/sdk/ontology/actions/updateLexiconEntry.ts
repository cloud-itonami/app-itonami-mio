import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateLexiconEntry {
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
    definition: {
      displayName: 'Definition';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryActive: {
      displayName: 'EntryActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    entryVersion: {
      displayName: 'EntryVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastUpdatedTimestamp: {
      displayName: 'LastUpdatedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lexiconNamespace: {
      displayName: 'LexiconNamespace';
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
    term: {
      displayName: 'Term';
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
   * Updates a kotoba lexicon entry with revised semantic definition and version increment.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly definition: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entryVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lexiconNamespace: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly term: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a kotoba lexicon entry with revised semantic definition and version increment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateLexiconEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateLexiconEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a kotoba lexicon entry with revised semantic definition and version increment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} definition
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [entryActive]
 * @param {ActionParam.PrimitiveType<"integer">} [entryVersion]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} lexiconNamespace
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} term
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateLexiconEntry extends ActionDefinition<updateLexiconEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLexiconEntry';
    description: 'Updates a kotoba lexicon entry with revised semantic definition and version increment.';
    displayName: 'Update Lexicon Entry';
    modifiedEntities: {
      LexiconEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateLexiconEntry.ParamsDefinition;
    rid: 'ri.action.update-lexicon-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-lexicon-entry';

    signatures: updateLexiconEntry.Signatures;
  };
  apiName: 'updateLexiconEntry';
  type: 'action';
  unsanitizedApiName: 'update-lexicon-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateLexiconEntry: updateLexiconEntry = {
  apiName: 'updateLexiconEntry',
  type: 'action',
  unsanitizedApiName: 'update-lexicon-entry',
  osdkMetadata: $osdkMetadata,
};
