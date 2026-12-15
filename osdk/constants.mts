export const REPO_FULL_NAME = "network-awai/app-browser" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-browser-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appbrowsercrawlontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppBrowser" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Browser Crawl Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the network-awai app-browser platform covering WASM browser agents, crawl engines, frontier queues, and LLM-driven browsing pipelines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-browser-crawl-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BrowserAgent": "entityId",
  "CrawlEngine": "entityId",
  "FrontierQueue": "entityId",
  "CrawlResult": "entityId",
  "BrowserlessInstance": "entityId",
  "LlmBrowserPipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-browser-agent": {
    "objectType": "BrowserAgent",
    "primaryKey": "entityId"
  },
  "enqueue-crawl-url": {
    "objectType": "FrontierQueue",
    "primaryKey": "entityId"
  },
  "deploy-crawl-engine": {
    "objectType": "CrawlEngine",
    "primaryKey": "entityId"
  },
  "spin-up-browserless": {
    "objectType": "BrowserlessInstance",
    "primaryKey": "entityId"
  },
  "activate-llm-pipeline": {
    "objectType": "LlmBrowserPipeline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
