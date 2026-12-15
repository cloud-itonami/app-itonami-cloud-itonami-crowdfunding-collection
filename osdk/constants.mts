export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-crowdfunding-collection" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-crowdfun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crowdfundingcollection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCrowdfundingCo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Crowdfunding Collection Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the cloud-itonami crowdfunding collection actor that authorises charges against backers, governs campaign phase transitions, and maintains an append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crowdfunding-collection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Campaign": "entityId",
  "Backer": "entityId",
  "CollectionPlan": "entityId",
  "AuditLedgerEntry": "entityId",
  "RewardTier": "entityId",
  "CollectionAdvisor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "authorise-collection-plan": {
    "objectType": "CollectionPlan",
    "primaryKey": "entityId"
  },
  "finalize-collection-plan": {
    "objectType": "CollectionPlan",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "advance-campaign-phase": {
    "objectType": "Campaign",
    "primaryKey": "entityId"
  },
  "evaluate-collection-eligibility": {
    "objectType": "CollectionAdvisor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
