export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mio" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mio-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mioflowrateverification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMio" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mio Flowrate Verification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the mio verification and accounting backbone of the Energy Order Protocol, tracking flow-improvement claims, §9 verification gates, and org-wide Flowrate accounting." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mio-flowrate-verification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlowImprovementClaim": "claimId",
  "VerificationGate": "gateId",
  "FlowrateAccount": "accountId",
  "ActorProfile": "actorId",
  "SocialPublication": "publicationId",
  "LexiconEntry": "lexiconId"
} as const;
export const ACTION_BINDINGS = {
  "submit-flow-claim": {
    "objectType": "FlowImprovementClaim",
    "primaryKey": "claimId"
  },
  "evaluate-verification-gate": {
    "objectType": "VerificationGate",
    "primaryKey": "gateId"
  },
  "settle-flowrate-account": {
    "objectType": "FlowrateAccount",
    "primaryKey": "accountId"
  },
  "publish-flowrate-report": {
    "objectType": "SocialPublication",
    "primaryKey": "publicationId"
  },
  "register-actor-profile": {
    "objectType": "ActorProfile",
    "primaryKey": "actorId"
  },
  "update-lexicon-entry": {
    "objectType": "LexiconEntry",
    "primaryKey": "lexiconId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
