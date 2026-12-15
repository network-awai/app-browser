import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-browser under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBrowserAgent = defineObject({
  apiName: "BrowserAgent",
  displayName: "Browser Agent",
  pluralDisplayName: "Browser Agents",
  description: "A WASM-compiled browser agent instance that orchestrates LLM-driven page navigation and interaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentName: str(),
    wasmModulePath: str(),
    llmModelId: str(),
    isActive: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawlEngine = defineObject({
  apiName: "CrawlEngine",
  displayName: "Crawl Engine",
  pluralDisplayName: "Crawl Engines",
  description: "The core crawling engine responsible for fetching, rendering, parsing, and fingerprinting web content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engineVersion: str(),
    concurrencyLimit: int(),
    renderTimeoutMs: int(),
    antibotEnabled: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFrontierQueue = defineObject({
  apiName: "FrontierQueue",
  displayName: "Frontier Queue",
  pluralDisplayName: "Frontier Queues",
  description: "A prioritized queue of URLs awaiting crawl, managed via WASM frontier modules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queueDepth: int(),
    priorityThreshold: dbl(),
    isDraining: bool(),
    lastEnqueueAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawlResult = defineObject({
  apiName: "CrawlResult",
  displayName: "Crawl Result",
  pluralDisplayName: "Crawl Results",
  description: "The extracted and parsed output from a single crawl operation, including content and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    httpStatusCode: int(),
    contentLengthBytes: int(),
    parseConfidence: dbl(),
    extractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserlessInstance = defineObject({
  apiName: "BrowserlessInstance",
  displayName: "Browserless Instance",
  pluralDisplayName: "Browserless Instances",
  description: "A headless browserless server instance providing isolated browsing environments with optional Tor SOCKS5 proxying.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instanceName: str(),
    torProxyEnabled: bool(),
    maxSessions: int(),
    containerImage: str(),
    provisionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLlmBrowserPipeline = defineObject({
  apiName: "LlmBrowserPipeline",
  displayName: "LLM Browser Pipeline",
  pluralDisplayName: "LLM Browser Pipelines",
  description: "A pipeline definition connecting LLM reasoning nodes to browser actions for autonomous web navigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    nodeCount: int(),
    toolCount: int(),
    isProduction: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentOperatesEngine = defineLink({
  apiName: "agentOperatesEngine",
  one: {
    object: objBrowserAgent,
    metadata: {
      apiName: "operatedEngines",
      displayName: "operatedEngines",
      pluralDisplayName: "operatedEngines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawlEngine,
    metadata: {
      apiName: "operatingAgents",
      displayName: "operatingAgents",
      pluralDisplayName: "operatingAgents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngineFeedsFrontier = defineLink({
  apiName: "engineFeedsFrontier",
  one: {
    object: objCrawlEngine,
    metadata: {
      apiName: "sourceQueues",
      displayName: "sourceQueues",
      pluralDisplayName: "sourceQueues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrontierQueue,
    metadata: {
      apiName: "feedingEngines",
      displayName: "feedingEngines",
      pluralDisplayName: "feedingEngines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFrontierYieldsResult = defineLink({
  apiName: "frontierYieldsResult",
  one: {
    object: objFrontierQueue,
    metadata: {
      apiName: "producedResults",
      displayName: "producedResults",
      pluralDisplayName: "producedResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawlResult,
    metadata: {
      apiName: "sourceQueue",
      displayName: "sourceQueue",
      pluralDisplayName: "sourceQueue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngineUsesBrowserless = defineLink({
  apiName: "engineUsesBrowserless",
  one: {
    object: objCrawlEngine,
    metadata: {
      apiName: "usedInstances",
      displayName: "usedInstances",
      pluralDisplayName: "usedInstances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserlessInstance,
    metadata: {
      apiName: "providingEngines",
      displayName: "providingEngines",
      pluralDisplayName: "providingEngines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineDrivesAgent = defineLink({
  apiName: "pipelineDrivesAgent",
  one: {
    object: objLlmBrowserPipeline,
    metadata: {
      apiName: "drivenAgents",
      displayName: "drivenAgents",
      pluralDisplayName: "drivenAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserAgent,
    metadata: {
      apiName: "drivingPipelines",
      displayName: "drivingPipelines",
      pluralDisplayName: "drivingPipelines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionBrowserAgent = defineCreateObjectAction({
  objectType: objBrowserAgent,
  apiName: "provision-browser-agent",
  displayName: "Provision Browser Agent",
  description: "Provision a new WASM browser agent instance with LLM model binding and WASM module assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentName: reqStr(),
    wasmModulePath: reqStr(),
    llmModelId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnqueueCrawlUrl = defineCreateObjectAction({
  objectType: objFrontierQueue,
  apiName: "enqueue-crawl-url",
  displayName: "Enqueue Crawl URL",
  description: "Add a new URL to the frontier queue with priority scoring based on domain authority and freshness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queueDepth: reqInt(),
    priorityThreshold: reqDbl(),
    isDraining: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployCrawlEngine = defineCreateObjectAction({
  objectType: objCrawlEngine,
  apiName: "deploy-crawl-engine",
  displayName: "Deploy Crawl Engine",
  description: "Deploy or update a crawl engine version with updated concurrency limits and antibot configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engineVersion: reqStr(),
    concurrencyLimit: reqInt(),
    renderTimeoutMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSpinUpBrowserless = defineCreateObjectAction({
  objectType: objBrowserlessInstance,
  apiName: "spin-up-browserless",
  displayName: "Spin Up Browserless",
  description: "Provision a new browserless server instance with optional Tor SOCKS5 proxy configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instanceName: reqStr(),
    torProxyEnabled: reqBool(),
    maxSessions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateLlmPipeline = defineCreateObjectAction({
  objectType: objLlmBrowserPipeline,
  apiName: "activate-llm-pipeline",
  displayName: "Activate LLM Pipeline",
  description: "Activate or promote an LLM browser pipeline to production status for autonomous browsing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    nodeCount: reqInt(),
    toolCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
