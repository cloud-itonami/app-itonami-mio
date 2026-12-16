import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorProfile = defineObject({
  apiName: "ActorProfile",
  displayName: "Actor Profile",
  pluralDisplayName: "Actor Profiles",
  description: "Registered actor in the Energy Order Protocol suite, representing a flow-improvement participant (e.g., tawami, okibi, toi, yudane, hikari).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorRole: str(),
    registrationTimestamp: ts(),
    profileActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowImprovementClaim = defineObject({
  apiName: "FlowImprovementClaim",
  displayName: "Flow Improvement Claim",
  pluralDisplayName: "Flow Improvement Claims",
  description: "A claim submitted by an actor asserting a flowrate improvement, subject to §9 verification gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimDigest: str(),
    baselineFlowrate: dbl(),
    improvedFlowrate: dbl(),
    additionalityScore: dbl(),
    measurementConfidence: dbl(),
    doubleCountKey: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowrateAccount = defineObject({
  apiName: "FlowrateAccount",
  displayName: "Flowrate Account",
  pluralDisplayName: "Flowrate Accounts",
  description: "Org-wide Flowrate accounting record tracking verified useful-flow totals and SBT reward allocations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountOwner: str(),
    totalVerifiedFlowrate: dbl(),
    pendingFlowrate: dbl(),
    settledSbtAmount: int(),
    lastSettlementTimestamp: ts(),
    settlementActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationGate = defineObject({
  apiName: "VerificationGate",
  displayName: "Verification Gate",
  pluralDisplayName: "Verification Gates",
  description: "A §9 verification gate instance that evaluates a flow-improvement claim against baseline, additionality, measurement, double-count-key, and leakage criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateType: str(),
    gateThreshold: dbl(),
    gateResult: str(),
    evaluationTimestamp: ts(),
    gateActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconEntry = defineObject({
  apiName: "LexiconEntry",
  displayName: "Lexicon Entry",
  pluralDisplayName: "Lexicon Entrys",
  description: "A kotoba lexicon entry defining domain-specific terms and their semantic bindings within the mio ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    term: str(),
    definition: str(),
    lexiconNamespace: str(),
    entryVersion: int(),
    lastUpdatedTimestamp: ts(),
    entryActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A published social artifact from the mio actor suite, used for community-facing flowrate reporting and governance transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDigest: str(),
    publicationChannel: str(),
    publishedTimestamp: ts(),
    publicationActive: bool(),
    engagementScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorSubmittedClaims = defineLink({
  apiName: "actorSubmittedClaims",
  one: {
    object: objActorProfile,
    metadata: {
      apiName: "submittedClaims",
      displayName: "submittedClaims",
      pluralDisplayName: "submittedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowImprovementClaim,
    metadata: {
      apiName: "submittingActor",
      displayName: "submittingActor",
      pluralDisplayName: "submittingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimEvaluatedByGate = defineLink({
  apiName: "claimEvaluatedByGate",
  one: {
    object: objFlowImprovementClaim,
    metadata: {
      apiName: "evaluatingGates",
      displayName: "evaluatingGates",
      pluralDisplayName: "evaluatingGates",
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
  manyForeignKeyProperty: "entityId",
});

export const linkActorOwnsAccount = defineLink({
  apiName: "actorOwnsAccount",
  one: {
    object: objActorProfile,
    metadata: {
      apiName: "ownedAccounts",
      displayName: "ownedAccounts",
      pluralDisplayName: "ownedAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowrateAccount,
    metadata: {
      apiName: "accountOwnerRef3",
      displayName: "accountOwnerRef3",
      pluralDisplayName: "accountOwnerRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccountPublishesVia = defineLink({
  apiName: "accountPublishesVia",
  one: {
    object: objFlowrateAccount,
    metadata: {
      apiName: "publishedArtifacts",
      displayName: "publishedArtifacts",
      pluralDisplayName: "publishedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublication,
    metadata: {
      apiName: "publishingAccount",
      displayName: "publishingAccount",
      pluralDisplayName: "publishingAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateReferencesLexicon = defineLink({
  apiName: "gateReferencesLexicon",
  one: {
    object: objVerificationGate,
    metadata: {
      apiName: "referencedEntries",
      displayName: "referencedEntries",
      pluralDisplayName: "referencedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconEntry,
    metadata: {
      apiName: "referencingGate",
      displayName: "referencingGate",
      pluralDisplayName: "referencingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mioFlowrateVerificationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mioFlowrateVerificationGovernedRecords",
      displayName: "mioFlowrateVerificationGovernedRecords",
      pluralDisplayName: "mioFlowrateVerificationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mioFlowrateVerificationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mioFlowrateVerificationDomainItems",
      displayName: "mioFlowrateVerificationDomainItems",
      pluralDisplayName: "mioFlowrateVerificationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorProfile = defineCreateObjectAction({
  objectType: objActorProfile,
  apiName: "register-actor-profile",
  displayName: "Register Actor Profile",
  description: "Registers a new actor in the Energy Order Protocol suite with validation digest binding and egress posture configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFlowClaim = defineCreateObjectAction({
  objectType: objFlowImprovementClaim,
  apiName: "submit-flow-claim",
  displayName: "Submit Flow Improvement Claim",
  description: "Submits a flow-improvement claim with baseline, additionality, measurement, double-count-key, and leakage parameters for §9 verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimDigest: reqStr(),
    baselineFlowrate: reqDbl(),
    improvedFlowrate: reqDbl(),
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
  displayName: "Evaluate Verification Gate",
  description: "Evaluates a §9 verification gate against a submitted flow-improvement claim and records the pass/fail result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateType: reqStr(),
    gateThreshold: reqDbl(),
    gateResult: reqStr(),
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
  description: "Settles verified flowrate into SBT allocations (1 SBT = 1 vote) for the actor's account.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accountOwner: reqStr(),
    totalVerifiedFlowrate: reqDbl(),
    pendingFlowrate: reqDbl(),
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
  description: "Publishes a flowrate accounting report as a social artifact for governance transparency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDigest: reqStr(),
    publicationChannel: reqStr(),
    publishedTimestamp: reqTs(),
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
  description: "Updates a kotoba lexicon entry with revised semantic definition and version increment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    term: reqStr(),
    definition: reqStr(),
    lexiconNamespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
