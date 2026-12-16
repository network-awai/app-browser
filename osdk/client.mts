// Binds the generated OSDK client SDK, the spec-driven runtime and the schema summary.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  CONSENT_SCOPE_RULE,
  CREDENTIAL_CARDS_ADR,
  GREEN_CROSS_ADR,
  ONTOLOGY_API_NAME,
  ONTOLOGY_NAMESPACE,
  ONTOLOGY_RID,
  REPO_FULL_NAME,
  CRAWLER_ONTOLOGY_RID,
  RESERVED_YATAVERSE_PORT,
} from "./constants.mts";
import { effects } from "./effects.mts";
import { userOntologySpec } from "./ontology-spec.mts";
import { crawlerOntologySpec } from "./crawler.spec.mts";
import { createOntologyRuntime, type RuntimeOptions } from "./runtime.mts";
import { $Actions, $Objects, $Queries, $ontologyRid } from "./sdk/dist/index.js";

export { $Actions, $Objects, $Queries, $ontologyRid };

const osdkDir = import.meta.dirname;

/** Loopback-only OSDK client bound to the generated SDK (no network egress). */
export function createLocalClient(): Client {
  return createClient("http://127.0.0.1:0", $ontologyRid, async () => "local-inprocess");
}

export function createBurauzaRuntime(options: Omit<RuntimeOptions, "effects"> = {}) {
  return createOntologyRuntime(userOntologySpec, { ...options, effects });
}

export function createCrawlerRuntime(options: Omit<RuntimeOptions, "effects"> = {}) {
  return createOntologyRuntime(crawlerOntologySpec, options);
}

function readIr(rel: string) {
  return JSON.parse(readFileSync(join(osdkDir, rel), "utf8")) as {
    ontology: Record<"objectTypes" | "actionTypes" | "linkTypes" | "interfaceTypes", Record<string, unknown>>;
    importedOntology: { objectTypes: Record<string, unknown> };
  };
}

export function getSchemaSummary() {
  const user = readIr("ontology.json");
  const crawler = readIr("crawler/ontology.json");
  const metadata = JSON.parse(readFileSync(join(osdkDir, "ontology-metadata.json"), "utf8")) as { queryTypes?: Record<string, unknown> };
  return {
    repo: REPO_FULL_NAME,
    ontologyRid: ONTOLOGY_RID,
    crawlerOntologyRid: CRAWLER_ONTOLOGY_RID,
    ontologyNamespace: ONTOLOGY_NAMESPACE,
    ontologyApiName: ONTOLOGY_API_NAME,
    objectTypes: Object.keys(user.ontology.objectTypes),
    actionTypes: Object.keys(user.ontology.actionTypes),
    linkTypes: Object.keys(user.ontology.linkTypes),
    queryTypes: Object.keys(metadata.queryTypes ?? {}),
    referencedObjectTypes: Object.keys(user.importedOntology.objectTypes),
    crawler: {
      objectTypes: Object.keys(crawler.ontology.objectTypes),
      referencedObjectTypes: Object.keys(crawler.importedOntology.objectTypes),
      actionTypes: Object.keys(crawler.ontology.actionTypes),
      linkTypes: Object.keys(crawler.ontology.linkTypes),
    },
    kotobaOacPresent: existsSync(join(osdkDir, "ontology.oac.kotoba")),
    docsManifestPresent: existsSync(join(osdkDir, "docs-manifest.oac.kotoba")),
    adrs: { greenCross: GREEN_CROSS_ADR, credentialCards: CREDENTIAL_CARDS_ADR, consentScope: CONSENT_SCOPE_RULE },
    reservedYataversePort: RESERVED_YATAVERSE_PORT,
  };
}
