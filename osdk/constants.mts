import { actions as crawlerActions, CRAWLER_NAMESPACE, objects as crawlerObjects } from "./crawler.spec.mts";
import { actions as userActions, objects as userObjects } from "./ontology-spec.mts";

export const REPO_FULL_NAME = "network-awai/app-burauza" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-burauza-v1" as const;
export const CRAWLER_ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-burauza-crawler-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.networkawaibrowserorchestration" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppBurauza" as const;
export const ONTOLOGY_DISPLAY_NAME = "Burauza Browser Ontology" as const;
export const ONTOLOGY_SUMMARY =
  "User ontology for Awai Burauza (browser): profiles, windows, tabs, bookmarks and folders, history, downloads and site permissions. Crawler types live in the crawler. namespace." as const;
export const SDK_PACKAGE_NAME = "@itonami/network-awai-browser-orchestration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const CONSENT_SCOPE_RULE = "KOTOBA-164" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS: Readonly<Record<string, string>> = Object.fromEntries(userObjects.map((o) => [o.apiName, o.primaryKey]));
export const ACTION_BINDINGS: Readonly<Record<string, { objectType: string; kind: string }>> = Object.fromEntries(
  userActions.map((a) => [a.apiName, { objectType: a.objectType, kind: a.kind }]),
);
export const CRAWLER_OBJECT_TYPES: readonly string[] = crawlerObjects.map((o) => `${CRAWLER_NAMESPACE}${o.apiName}`);
export const CRAWLER_ACTIONS: readonly string[] = crawlerActions.map((a) => `${CRAWLER_NAMESPACE}${a.apiName}`);
export type ActionApiName = string;
