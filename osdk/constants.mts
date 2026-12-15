export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6430" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-643-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.trustfundvehicle" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6430" as const;
export const ONTOLOGY_DISPLAY_NAME = "Trust Fund Vehicle Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ISIC Rev.5 6430 trust/fund legal entity that holds LP subscriptions, issues capital-call notices, and discloses NAV to limited partners under governor-gated custody." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/trust-fund-vehicle-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FundVehicle": "entityId",
  "LimitedPartnerSubscription": "subscriptionId",
  "CapitalCallNotice": "noticeId",
  "NavDisclosure": "disclosureId",
  "TrustDeedCustodyRecord": "custodyId",
  "GovernorGateDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "issue-capital-call-notice": {
    "objectType": "CapitalCallNotice",
    "primaryKey": "noticeId"
  },
  "record-lp-subscription": {
    "objectType": "LimitedPartnerSubscription",
    "primaryKey": "subscriptionId"
  },
  "publish-nav-disclosure": {
    "objectType": "NavDisclosure",
    "primaryKey": "disclosureId"
  },
  "register-document-custody": {
    "objectType": "TrustDeedCustodyRecord",
    "primaryKey": "custodyId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGateDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
