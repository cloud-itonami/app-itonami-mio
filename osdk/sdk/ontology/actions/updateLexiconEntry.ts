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
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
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
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lexiconId: {
      displayName: 'LexiconId';
      multiplicity: false;
      nullable: false;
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Updates the definition, category, or version of an existing lexicon entry in the mio kotoba system.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly definition: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lexiconId: ActionParam.PrimitiveType<'string'>;

    readonly term: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the definition, category, or version of an existing lexicon entry in the mio kotoba system.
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
 * Updates the definition, category, or version of an existing lexicon entry in the mio kotoba system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} definition
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} lexiconId
 * @param {ActionParam.PrimitiveType<"string">} term
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [version]
 */
export interface updateLexiconEntry extends ActionDefinition<updateLexiconEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLexiconEntry';
    description: 'Updates the definition, category, or version of an existing lexicon entry in the mio kotoba system.';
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
