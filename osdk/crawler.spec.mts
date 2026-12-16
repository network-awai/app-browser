// Crawler ontology for app-burauza (namespace "crawler."). The crawler
// (provider/crawl-engine, crawler-frontier, crawler-indexer, browserless ...)
// is not a browser concept, so it lives apart from the user ontology. Its
// results feed Kensaku: CrawlResult links to kensaku Document by reference.
import { bool, dbl, id, int, str, ts, type ActionSpec, type ExternalObjectRef, type LinkSpec, type ObjectSpec, type OntologySpec } from "./oac-spec.mts";

export const CRAWLER_NAMESPACE = "crawler." as const;
export const EXECUTION_MODE_VALUES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export const GOVERNANCE_STATUS_VALUES = ["admitted", "passed", "recorded", "blocked"] as const;
export const VERIFICATION_STATES = ["hypothesis", "observed", "confirmed"] as const;

const governed = {
  repositoryAnchorId: str({ maxLength: 128 }),
  canonicalTargetId: str({ maxLength: 128 }),
  ontologyVerificationState: str({ enum: VERIFICATION_STATES }),
  validationDigest: str({ maxLength: 64, pattern: "^[0-9a-f]{64}$" }),
  executionMode: str({ enum: EXECUTION_MODE_VALUES }),
  egressPermitted: bool(),
  governanceStatus: str({ enum: GOVERNANCE_STATUS_VALUES }),
  createdAt: ts(),
  updatedAt: ts(),
} as const;
export const GOVERNED_PROPERTIES = ["validationDigest", "executionMode", "egressPermitted", "governanceStatus"] as const;

const obj = (apiName: string, displayName: string, description: string, title: string, properties: ObjectSpec["properties"]): ObjectSpec => ({
  apiName,
  displayName,
  pluralDisplayName: `${displayName}s`,
  description,
  primaryKey: "entityId",
  title,
  properties: { entityId: id(), ...properties, ...governed },
});

export const objects: readonly ObjectSpec[] = [
  obj("CrawlEngine", "Crawl Engine", "The crawl execution engine that dispatches URLs to browser agents (provider/crawl-engine).", "engineVersion", {
    engineVersion: str({ required: true, maxLength: 64 }),
    concurrencyLimit: int({ min: 1, max: 1024 }),
    rateLimitPerSecond: dbl({ min: 0, max: 1000 }),
    isDeployed: bool(),
    deployedAt: ts(),
  }),
  obj("FrontierQueue", "Frontier Queue", "URLs awaiting crawl dispatch with depth and budget policy (provider/crawler-frontier).", "seedUrl", {
    crawlEngineId: str({ maxLength: 128 }),
    seedUrl: str({ maxLength: 2048, pattern: "^https://[^\\s]+$" }),
    queueDepth: int({ min: 0 }),
    maxDepth: int({ min: 0, max: 64 }),
    isDraining: bool(),
    lastEnqueueAt: ts(),
  }),
  obj("BrowserAgent", "Browser Agent", "A WASM browser agent that renders and extracts pages for the crawler (provider/browser-agent).", "agentVersion", {
    crawlEngineId: str({ maxLength: 128 }),
    agentVersion: str({ required: true, maxLength: 64 }),
    wasmModulePath: str({ maxLength: 512 }),
    isActive: bool(),
    lastHeartbeat: ts(),
    provisionedAt: ts(),
  }),
  obj("BrowserlessInstance", "Browserless Instance", "A headless browserless runtime for crawl execution (provider/browserless).", "instanceType", {
    browserAgentId: str({ maxLength: 128 }),
    instanceType: str({ required: true, maxLength: 64 }),
    cpuAllocation: int({ min: 1, max: 64 }),
    memoryLimitMb: int({ min: 128, max: 65536 }),
    isHealthy: bool(),
    spunUpAt: ts(),
  }),
  obj("LlmBrowserPipeline", "LLM Browser Pipeline", "An LLM-augmented extraction pipeline attached to a browser agent.", "modelIdentifier", {
    browserAgentId: str({ maxLength: 128 }),
    modelIdentifier: str({ required: true, maxLength: 128 }),
    tokenBudget: int({ min: 1 }),
    isActive: bool(),
    activatedAt: ts(),
  }),
  obj("CrawlResult", "Crawl Result", "Extracted content and metadata from one crawled page; indexed into Kensaku as a Document.", "sourceUrl", {
    browserAgentId: str({ maxLength: 128 }),
    indexedDocumentId: str({ maxLength: 128, description: "kensaku Document primary key once indexed." }),
    sourceUrl: str({ required: true, maxLength: 2048, pattern: "^https://[^\\s]+$" }),
    statusCode: int({ min: 100, max: 599 }),
    contentLengthBytes: int({ min: 0 }),
    extractionConfidence: dbl({ min: 0, max: 1 }),
    completedAt: ts(),
  }),
];

export const externals: readonly ExternalObjectRef[] = [
  {
    apiName: "gov.RepositoryAnchor",
    displayName: "Repository Anchor",
    pluralDisplayName: "Repository Anchors",
    primaryKey: "repoId",
    title: "repoId",
    repo: "com-junkawasaki/west-manifest",
    ontologyRid: "west-manifest.governance-core",
    properties: { repoId: "string", org: "string", verificationState: "string" },
  },
  {
    apiName: "oac.SekaiShushuDomain",
    displayName: "Sekai Shushu Domain",
    pluralDisplayName: "Sekai Shushu Domains",
    primaryKey: "domainId",
    title: "domainId",
    repo: "cloud-itonami/itonami",
    ontologyRid: "itonami.oac.keisan.shushu",
    properties: { domainId: "string", canonicalCode: "string" },
  },
  {
    apiName: "Document",
    displayName: "Document",
    pluralDisplayName: "Documents",
    primaryKey: "documentId",
    title: "title",
    repo: "network-awai/app-kensaku",
    ontologyRid: "ri.ontology.main.ontology.network-awai-app-kensaku-v1",
    properties: { documentId: "string", title: "string" },
  },
];

const link = (apiName: string, one: string, oneToManyName: string, many: string, manyToOneName: string, foreignKey: string): LinkSpec => ({
  apiName,
  one,
  oneToManyName,
  many,
  manyToOneName,
  foreignKey,
});

export const links: readonly LinkSpec[] = [
  link("dispatchesToAgent", "CrawlEngine", "dispatchedAgents", "BrowserAgent", "dispatchingEngine", "crawlEngineId"),
  link("enqueuesToFrontier", "CrawlEngine", "frontierQueues", "FrontierQueue", "enqueuingEngine", "crawlEngineId"),
  link("runsOnInstance", "BrowserAgent", "hostedInstances", "BrowserlessInstance", "hostingAgent", "browserAgentId"),
  link("augmentsWithLlm", "BrowserAgent", "linkedPipelines", "LlmBrowserPipeline", "augmentingAgent", "browserAgentId"),
  link("producesResult", "BrowserAgent", "producedResults", "CrawlResult", "producingAgent", "browserAgentId"),
  link("crawlResultIndexedAsDocument", "Document", "crawlResults", "CrawlResult", "indexedDocument", "indexedDocumentId"),
  link("browserAgentToRepositoryAnchor", "gov.RepositoryAnchor", "governedBrowserAgents", "BrowserAgent", "repositoryAnchor", "repositoryAnchorId"),
  link("browserAgentToCanonicalParent", "oac.SekaiShushuDomain", "browserAgents", "BrowserAgent", "canonicalDomain", "canonicalTargetId"),
];

const gov = ["executionMode", "governanceStatus", "validationDigest", "egressPermitted", "repositoryAnchorId", "canonicalTargetId", "ontologyVerificationState"] as const;

export const actions: readonly ActionSpec[] = [
  {
    apiName: "deploy-crawl-engine",
    kind: "create",
    objectType: "CrawlEngine",
    displayName: "Deploy Crawl Engine",
    description: "Records a crawl engine deployment with concurrency and rate limits.",
    params: ["engineVersion", "concurrencyLimit", "rateLimitPerSecond", "isDeployed", "deployedAt", ...gov],
    requiredParams: ["engineVersion", "concurrencyLimit", "rateLimitPerSecond"],
    validate: (p) => (Number(p.rateLimitPerSecond) > Number(p.concurrencyLimit) * 10 ? "rateLimitPerSecond exceeds 10x concurrencyLimit" : undefined),
  },
  {
    apiName: "enqueue-crawl-url",
    kind: "create",
    objectType: "FrontierQueue",
    displayName: "Enqueue Crawl URL",
    description: "Adds a seed URL to a frontier queue of a deployed engine.",
    params: ["crawlEngineId", "seedUrl", "queueDepth", "maxDepth", "isDraining", "lastEnqueueAt", ...gov],
    requiredParams: ["crawlEngineId", "seedUrl", "maxDepth"],
    validate: (p, ctx) => (ctx.get("CrawlEngine", String(p.crawlEngineId)) ? undefined : "CrawlEngine not found"),
  },
  {
    apiName: "provision-browser-agent",
    kind: "create",
    objectType: "BrowserAgent",
    displayName: "Provision Browser Agent",
    description: "Registers a WASM browser agent for an engine.",
    params: ["crawlEngineId", "agentVersion", "wasmModulePath", "isActive", "provisionedAt", ...gov],
    requiredParams: ["agentVersion", "wasmModulePath"],
    validate: (p) => (String(p.wasmModulePath).endsWith(".wasm") ? undefined : "wasmModulePath must point to a .wasm module"),
  },
  {
    apiName: "spin-up-browserless",
    kind: "create",
    objectType: "BrowserlessInstance",
    displayName: "Spin Up Browserless",
    description: "Records a headless runtime for a browser agent.",
    params: ["browserAgentId", "instanceType", "cpuAllocation", "memoryLimitMb", "isHealthy", "spunUpAt", ...gov],
    requiredParams: ["browserAgentId", "instanceType", "cpuAllocation", "memoryLimitMb"],
    validate: (p, ctx) => (ctx.get("BrowserAgent", String(p.browserAgentId)) ? undefined : "BrowserAgent not found"),
  },
  {
    apiName: "activate-llm-pipeline",
    kind: "create",
    objectType: "LlmBrowserPipeline",
    displayName: "Activate LLM Pipeline",
    description: "Attaches an LLM extraction pipeline to an active browser agent.",
    params: ["browserAgentId", "modelIdentifier", "tokenBudget", "isActive", "activatedAt", ...gov],
    requiredParams: ["browserAgentId", "modelIdentifier", "tokenBudget"],
    validate: (p, ctx) => (ctx.get("BrowserAgent", String(p.browserAgentId))?.isActive === true ? undefined : "The browser agent must be active"),
  },
  {
    apiName: "record-crawl-result",
    kind: "create",
    objectType: "CrawlResult",
    displayName: "Record Crawl Result",
    description: "Records an extracted page; indexedDocumentId points to the kensaku Document.",
    params: ["browserAgentId", "indexedDocumentId", "sourceUrl", "statusCode", "contentLengthBytes", "extractionConfidence", "completedAt", ...gov],
    requiredParams: ["browserAgentId", "sourceUrl", "statusCode"],
    validate: (p, ctx) => {
      if (!ctx.get("BrowserAgent", String(p.browserAgentId))) return "BrowserAgent not found";
      return p.indexedDocumentId !== undefined && Number(p.statusCode) >= 400 ? "A failed fetch cannot be indexed" : undefined;
    },
  },
];

export const crawlerOntologySpec: OntologySpec = { objects, externals, links, actions };
