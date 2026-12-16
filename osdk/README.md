<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mio — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mio-v1`
- **Display Name**: Mio Flowrate Verification Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mioFlowrateVerificationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mioFlowrateVerificationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorProfile` (PK: `entityId`) — Registered actor in the Energy Order Protocol suite, representing a flow-improvement participant (e.g., tawami, okibi, toi, yudane, hikari).
- `FlowImprovementClaim` (PK: `entityId`) — A claim submitted by an actor asserting a flowrate improvement, subject to §9 verification gates.
- `FlowrateAccount` (PK: `entityId`) — Org-wide Flowrate accounting record tracking verified useful-flow totals and SBT reward allocations.
- `VerificationGate` (PK: `entityId`) — A §9 verification gate instance that evaluates a flow-improvement claim against baseline, additionality, measurement, double-count-key, and leakage criteria.
- `LexiconEntry` (PK: `entityId`) — A kotoba lexicon entry defining domain-specific terms and their semantic bindings within the mio ontology.
- `SocialPublication` (PK: `entityId`) — A published social artifact from the mio actor suite, used for community-facing flowrate reporting and governance transparency.
