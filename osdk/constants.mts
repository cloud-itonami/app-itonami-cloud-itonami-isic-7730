export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7730" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-773-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.machineryequipmentrentaloperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7730" as const;
export const ONTOLOGY_DISPLAY_NAME = "Equipment Rental Fleet Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for construction, event, and agricultural equipment rental fleets with proposal-driven oversight, safety compliance, and phased rollout tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/machinery-equipment-rental-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RentalAsset": "entityId",
  "RentalProposal": "entityId",
  "SafetyClearanceRecord": "entityId",
  "FleetRestockOrder": "entityId",
  "GovernorDecisionLog": "entityId",
  "RolloutPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-rental-record": {
    "objectType": "RentalProposal",
    "primaryKey": "entityId"
  },
  "schedule-maintenance-inspection": {
    "objectType": "RentalProposal",
    "primaryKey": "entityId"
  },
  "coordinate-fleet-restock": {
    "objectType": "RentalProposal",
    "primaryKey": "entityId"
  },
  "flag-equipment-safety-concern": {
    "objectType": "RentalProposal",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecisionLog",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
