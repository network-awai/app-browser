import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBrowserAgent = defineObject({
  apiName: "BrowserAgent",
  displayName: "Browser Agent",
  pluralDisplayName: "Browser Agents",
  description: "A WASM-compiled browser agent instance managed by the etzhayyim graph orchestrator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentVersion: str(),
    wasmModulePath: str(),
    isActive: bool(),
    lastHeartbeat: ts(),
    provisionedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserlessInstance = defineObject({
  apiName: "BrowserlessInstance",
  displayName: "Browserless Instance",
  pluralDisplayName: "Browserless Instances",
  description: "A headless browserless runtime spun up for crawl execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instanceType: str(),
    cpuAllocation: int(),
    memoryLimitMb: int(),
    isHealthy: bool(),
    spunUpAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawlEngine = defineObject({
  apiName: "CrawlEngine",
  displayName: "Crawl Engine",
  pluralDisplayName: "Crawl Engines",
  description: "The crawl execution engine that dispatches URLs to browser agents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engineVersion: str(),
    concurrencyLimit: int(),
    rateLimitPerSecond: dbl(),
    isDeployed: bool(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFrontierQueue = defineObject({
  apiName: "FrontierQueue",
  displayName: "Frontier Queue",
  pluralDisplayName: "Frontier Queues",
  description: "A queue of URLs awaiting crawl dispatch, managed by the WASM frontier module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queueDepth: int(),
    maxDepth: int(),
    isDraining: bool(),
    lastEnqueueAt: ts(),
    seedUrl: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLlmBrowserPipeline = defineObject({
  apiName: "LlmBrowserPipeline",
  displayName: "LLM Browser Pipeline",
  pluralDisplayName: "LLM Browser Pipelines",
  description: "An AI-LLM-augmented browser pipeline combining WASM inference with browser automation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelIdentifier: str(),
    tokenBudget: int(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrawlResult = defineObject({
  apiName: "CrawlResult",
  displayName: "Crawl Result",
  pluralDisplayName: "Crawl Results",
  description: "The output artifact of a crawl execution, containing extracted content and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    statusCode: int(),
    contentLengthBytes: int(),
    extractionConfidence: dbl(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDispatchesToAgent = defineLink({
  apiName: "dispatchesToAgent",
  one: {
    object: objCrawlEngine,
    metadata: {
      apiName: "dispatchedAgents",
      displayName: "dispatchedAgents",
      pluralDisplayName: "dispatchedAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserAgent,
    metadata: {
      apiName: "dispatchingEngine",
      displayName: "dispatchingEngine",
      pluralDisplayName: "dispatchingEngine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnqueuesToFrontier = defineLink({
  apiName: "enqueuesToFrontier",
  one: {
    object: objCrawlEngine,
    metadata: {
      apiName: "frontierQueues",
      displayName: "frontierQueues",
      pluralDisplayName: "frontierQueues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrontierQueue,
    metadata: {
      apiName: "enqueuingEngine",
      displayName: "enqueuingEngine",
      pluralDisplayName: "enqueuingEngine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunsOnInstance = defineLink({
  apiName: "runsOnInstance",
  one: {
    object: objBrowserAgent,
    metadata: {
      apiName: "hostedInstances",
      displayName: "hostedInstances",
      pluralDisplayName: "hostedInstances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserlessInstance,
    metadata: {
      apiName: "hostingAgent",
      displayName: "hostingAgent",
      pluralDisplayName: "hostingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAugmentsWithLlm = defineLink({
  apiName: "augmentsWithLlm",
  one: {
    object: objBrowserAgent,
    metadata: {
      apiName: "linkedPipelines",
      displayName: "linkedPipelines",
      pluralDisplayName: "linkedPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLlmBrowserPipeline,
    metadata: {
      apiName: "augmentingAgent",
      displayName: "augmentingAgent",
      pluralDisplayName: "augmentingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesResult = defineLink({
  apiName: "producesResult",
  one: {
    object: objBrowserAgent,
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
      apiName: "producingAgent",
      displayName: "producingAgent",
      pluralDisplayName: "producingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "networkAwaiBrowserOrchestrationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiBrowserOrchestrationGovernedRecords",
      displayName: "networkAwaiBrowserOrchestrationGovernedRecords",
      pluralDisplayName: "networkAwaiBrowserOrchestrationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserAgent,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "networkAwaiBrowserOrchestrationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiBrowserOrchestrationDomainItems",
      displayName: "networkAwaiBrowserOrchestrationDomainItems",
      pluralDisplayName: "networkAwaiBrowserOrchestrationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserAgent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProvisionBrowserAgent = defineCreateObjectAction({
  objectType: objBrowserAgent,
  apiName: "provision-browser-agent",
  displayName: "Provision Browser Agent",
  description: "Provision a new WASM browser agent instance and register it in the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentVersion: reqStr(),
    wasmModulePath: reqStr(),
    isActive: reqBool(),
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
  description: "Deploy a crawl engine with specified concurrency and rate-limit parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engineVersion: reqStr(),
    concurrencyLimit: reqInt(),
    rateLimitPerSecond: reqDbl(),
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
  description: "Add a URL to the frontier queue for subsequent crawl dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queueDepth: reqInt(),
    maxDepth: reqInt(),
    isDraining: reqBool(),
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
  description: "Spin up a new headless browserless runtime with specified resource allocations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instanceType: reqStr(),
    cpuAllocation: reqInt(),
    memoryLimitMb: reqInt(),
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
  description: "Activate an LLM-augmented browser pipeline with validation digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelIdentifier: reqStr(),
    tokenBudget: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
