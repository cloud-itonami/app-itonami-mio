import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mio under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFlowImprovementClaim = defineObject({
  apiName: "FlowImprovementClaim",
  displayName: "Flow Improvement Claim",
  pluralDisplayName: "Flow Improvement Claims",
  description: "A claim submitted by a suite actor (tawami, okibi, toi, or yudane) asserting a measurable energy-flow improvement.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    submittingActor: str(),
    claimedFlowDelta: dbl(),
    baselineReference: str(),
    measurementMethod: str(),
    submittedAt: ts(),
    claimStatus: str(),
    lexiconId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationGate = defineObject({
  apiName: "VerificationGate",
  displayName: "§9 Verification Gate",
  pluralDisplayName: "§9 Verification Gates",
  description: "A gate in the §9 verification pipeline that a flow-improvement claim must pass (baseline, additionality, measurement, double-count-key, leakage).",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateType: str(),
    gateResult: bool(),
    evidenceHash: str(),
    evaluatedAt: ts(),
    gateWeight: dbl(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowrateAccount = defineObject({
  apiName: "FlowrateAccount",
  displayName: "Flowrate Account",
  pluralDisplayName: "Flowrate Accounts",
  description: "An org-wide Flowrate account that tracks verified useful-flow totals and associated rewards.",
  primaryKeyPropertyApiName: "accountId",
  titlePropertyApiName: "accountId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accountId: str(),
    orgUnit: str(),
    verifiedFlowTotal: dbl(),
    pendingFlowTotal: dbl(),
    rewardBalance: dbl(),
    lastAccountedAt: ts(),
    accountActive: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProfile = defineObject({
  apiName: "ActorProfile",
  displayName: "Actor Profile",
  pluralDisplayName: "Actor Profiles",
  description: "A profile for an actor in the Energy Order Protocol suite (tawami, okibi, toi, yudane, hikari).",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    actorRole: str(),
    claimCount: int(),
    verifiedClaimCount: int(),
    registeredAt: ts(),
    actorActive: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A published social post or report generated from verified flowrate data via the social-publication dependency.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationType: str(),
    publishedAt: ts(),
    contentHash: str(),
    reachCount: int(),
    publicationActive: bool(),
    accountId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconEntry = defineObject({
  apiName: "LexiconEntry",
  displayName: "Lexicon Entry",
  pluralDisplayName: "Lexicon Entrys",
  description: "A lexicon entry in the mio kotoba system defining a flow-claim term or concept.",
  primaryKeyPropertyApiName: "lexiconId",
  titlePropertyApiName: "lexiconId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lexiconId: str(),
    term: str(),
    definition: str(),
    category: str(),
    version: str(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimSubmittedByActor = defineLink({
  apiName: "claimSubmittedByActor",
  one: {
    object: objFlowImprovementClaim,
    metadata: {
      apiName: "submittedClaims",
      displayName: "submittedClaims",
      pluralDisplayName: "submittedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorProfile,
    metadata: {
      apiName: "submittingActor",
      displayName: "submittingActor",
      pluralDisplayName: "submittingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkClaimEvaluatedByGate = defineLink({
  apiName: "claimEvaluatedByGate",
  one: {
    object: objFlowImprovementClaim,
    metadata: {
      apiName: "evaluationGates",
      displayName: "evaluationGates",
      pluralDisplayName: "evaluationGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationGate,
    metadata: {
      apiName: "evaluatedClaim",
      displayName: "evaluatedClaim",
      pluralDisplayName: "evaluatedClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkVerifiedClaimFeedsAccount = defineLink({
  apiName: "verifiedClaimFeedsAccount",
  one: {
    object: objFlowImprovementClaim,
    metadata: {
      apiName: "contributedClaims",
      displayName: "contributedClaims",
      pluralDisplayName: "contributedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowrateAccount,
    metadata: {
      apiName: "accountingAccount",
      displayName: "accountingAccount",
      pluralDisplayName: "accountingAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkAccountGeneratesPublication = defineLink({
  apiName: "accountGeneratesPublication",
  one: {
    object: objFlowrateAccount,
    metadata: {
      apiName: "generatedPublications",
      displayName: "generatedPublications",
      pluralDisplayName: "generatedPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublication,
    metadata: {
      apiName: "sourceAccount",
      displayName: "sourceAccount",
      pluralDisplayName: "sourceAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountId",
});

export const linkLexiconDefinesClaimTerm = defineLink({
  apiName: "lexiconDefinesClaimTerm",
  one: {
    object: objLexiconEntry,
    metadata: {
      apiName: "applicableEntries",
      displayName: "applicableEntries",
      pluralDisplayName: "applicableEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowImprovementClaim,
    metadata: {
      apiName: "definingEntry",
      displayName: "definingEntry",
      pluralDisplayName: "definingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lexiconId",
});

export const actionSubmitFlowClaim = defineCreateObjectAction({
  objectType: objFlowImprovementClaim,
  apiName: "submit-flow-claim",
  displayName: "Submit Flow Improvement Claim",
  description: "Creates a new flow-improvement claim from an actor, validating the submission against the actor's profile and setting status to pending.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    submittingActor: reqStr(),
    claimedFlowDelta: reqDbl(),
    baselineReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateVerificationGate = defineCreateObjectAction({
  objectType: objVerificationGate,
  apiName: "evaluate-verification-gate",
  displayName: "Evaluate §9 Verification Gate",
  description: "Runs a specific §9 gate (baseline, additionality, measurement, double-count-key, or leakage) against a pending claim and records the pass/fail result.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    gateResult: reqBool(),
    evidenceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleFlowrateAccount = defineCreateObjectAction({
  objectType: objFlowrateAccount,
  apiName: "settle-flowrate-account",
  displayName: "Settle Flowrate Account",
  description: "Recalculates the verified flow total and reward balance for an account by aggregating all verified claims, updating lastAccountedAt.",
  status: "active",
  parameterConfiguration: {
    accountId: reqStr(),
    orgUnit: reqStr(),
    verifiedFlowTotal: reqDbl(),
    pendingFlowTotal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishFlowrateReport = defineCreateObjectAction({
  objectType: objSocialPublication,
  apiName: "publish-flowrate-report",
  displayName: "Publish Flowrate Report",
  description: "Generates and issues a social publication summarizing current flowrate account status and recent verified claims.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationType: reqStr(),
    publishedAt: reqTs(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorProfile = defineCreateObjectAction({
  objectType: objActorProfile,
  apiName: "register-actor-profile",
  displayName: "Register Actor Profile",
  description: "Registers a new actor (tawami, okibi, toi, yudane, or hikari) in the Energy Order Protocol suite with initial claim counters.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    claimCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLexiconEntry = defineCreateObjectAction({
  objectType: objLexiconEntry,
  apiName: "update-lexicon-entry",
  displayName: "Update Lexicon Entry",
  description: "Updates the definition, category, or version of an existing lexicon entry in the mio kotoba system.",
  status: "active",
  parameterConfiguration: {
    lexiconId: reqStr(),
    term: reqStr(),
    definition: reqStr(),
    category: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
