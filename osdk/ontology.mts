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

export const objBrowsingSession = defineObject({
  apiName: "BrowsingSession",
  displayName: "Browsing Session",
  pluralDisplayName: "Browsing Sessions",
  description: "A single browsing session initiated by the user, containing multiple tabs and navigation history.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    startedAt: ts(),
    endedAt: ts(),
    isActive: bool(),
    totalTabCount: int(),
    deviceType: str(),
    historyEntryId: str(),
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

export const objBrowserTab = defineObject({
  apiName: "BrowserTab",
  displayName: "Browser Tab",
  pluralDisplayName: "Browser Tabs",
  description: "An individual tab within a browsing session, tracking the current URL and page state.",
  primaryKeyPropertyApiName: "tabId",
  titlePropertyApiName: "tabId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tabId: str(),
    currentUrl: str(),
    title: str(),
    openedAt: ts(),
    isPinned: bool(),
    loadDurationMs: int(),
    sessionId: str(),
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

export const objBookmark = defineObject({
  apiName: "Bookmark",
  displayName: "Bookmark",
  pluralDisplayName: "Bookmarks",
  description: "A saved bookmark entry pointing to a specific URL with metadata.",
  primaryKeyPropertyApiName: "bookmarkId",
  titlePropertyApiName: "bookmarkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookmarkId: str(),
    url: str(),
    label: str(),
    visitCount: int(),
    lastVisitedAt: ts(),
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

export const objBookmarkFolder = defineObject({
  apiName: "BookmarkFolder",
  displayName: "Bookmark Folder",
  pluralDisplayName: "Bookmark Folders",
  description: "A folder used to organize bookmarks into hierarchical categories.",
  primaryKeyPropertyApiName: "folderId",
  titlePropertyApiName: "folderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    folderId: str(),
    name: str(),
    depth: int(),
    isDefault: bool(),
    bookmarkId: str(),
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

export const objDownloadArtifact = defineObject({
  apiName: "DownloadArtifact",
  displayName: "Download Artifact",
  pluralDisplayName: "Download Artifacts",
  description: "A file download initiated or completed through the browser.",
  primaryKeyPropertyApiName: "downloadId",
  titlePropertyApiName: "downloadId",
  implementsInterfaces: interfaceMapping,
  properties: {
    downloadId: str(),
    fileName: str(),
    sourceUrl: str(),
    fileSizeBytes: int(),
    startedAt: ts(),
    completedAt: ts(),
    isCancelled: bool(),
    tabId: str(),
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

export const objBrowsingHistoryEntry = defineObject({
  apiName: "BrowsingHistoryEntry",
  displayName: "Browsing History Entry",
  pluralDisplayName: "Browsing History Entrys",
  description: "A single entry in the user's browsing history recording a page visit.",
  primaryKeyPropertyApiName: "historyEntryId",
  titlePropertyApiName: "historyEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    historyEntryId: str(),
    url: str(),
    visitedAt: ts(),
    visitDurationSeconds: int(),
    referrerUrl: str(),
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

export const linkSessionContainsTab = defineLink({
  apiName: "sessionContainsTab",
  one: {
    object: objBrowsingSession,
    metadata: {
      apiName: "tabs",
      displayName: "tabs",
      pluralDisplayName: "tabs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserTab,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkBookmarkBelongsToFolder = defineLink({
  apiName: "bookmarkBelongsToFolder",
  one: {
    object: objBookmark,
    metadata: {
      apiName: "bookmarks",
      displayName: "bookmarks",
      pluralDisplayName: "bookmarks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookmarkFolder,
    metadata: {
      apiName: "parentFolder",
      displayName: "parentFolder",
      pluralDisplayName: "parentFolder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookmarkId",
});

export const linkDownloadOriginatesFromTab = defineLink({
  apiName: "downloadOriginatesFromTab",
  one: {
    object: objBrowserTab,
    metadata: {
      apiName: "downloads",
      displayName: "downloads",
      pluralDisplayName: "downloads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDownloadArtifact,
    metadata: {
      apiName: "sourceTab",
      displayName: "sourceTab",
      pluralDisplayName: "sourceTab",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tabId",
});

export const linkHistoryEntryBelongsToSession = defineLink({
  apiName: "historyEntryBelongsToSession",
  one: {
    object: objBrowsingHistoryEntry,
    metadata: {
      apiName: "historyEntries",
      displayName: "historyEntries",
      pluralDisplayName: "historyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowsingSession,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "historyEntryId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "burauzaBrowsingOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "burauzaBrowsingOntologyGovernedRecords",
      displayName: "burauzaBrowsingOntologyGovernedRecords",
      pluralDisplayName: "burauzaBrowsingOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowsingSession,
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
  apiName: "burauzaBrowsingOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "burauzaBrowsingOntologyDomainItems",
      displayName: "burauzaBrowsingOntologyDomainItems",
      pluralDisplayName: "burauzaBrowsingOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowsingSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateBrowsingSession = defineCreateObjectAction({
  objectType: objBrowsingSession,
  apiName: "create-browsing-session",
  displayName: "Create Browsing Session",
  description: "Initiates a new browsing session and records the start timestamp.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseBrowsingSession = defineCreateObjectAction({
  objectType: objBrowsingSession,
  apiName: "close-browsing-session",
  displayName: "Close Browsing Session",
  description: "Marks the browsing session as inactive and records the end timestamp.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddBookmark = defineCreateObjectAction({
  objectType: objBookmark,
  apiName: "add-bookmark",
  displayName: "Add Bookmark",
  description: "Creates a new bookmark entry from the current tab URL and associates it with a folder.",
  status: "active",
  parameterConfiguration: {
    bookmarkId: reqStr(),
    url: reqStr(),
    label: reqStr(),
    visitCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCancelDownload = defineCreateObjectAction({
  objectType: objDownloadArtifact,
  apiName: "cancel-download",
  displayName: "Cancel Download",
  description: "Cancels an in-progress download and marks the artifact as cancelled.",
  status: "active",
  parameterConfiguration: {
    downloadId: reqStr(),
    fileName: reqStr(),
    sourceUrl: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateBookmarkFolder = defineCreateObjectAction({
  objectType: objBookmarkFolder,
  apiName: "create-bookmark-folder",
  displayName: "Create Bookmark Folder",
  description: "Creates a new bookmark folder, optionally nested under an existing folder.",
  status: "active",
  parameterConfiguration: {
    folderId: reqStr(),
    name: reqStr(),
    depth: reqInt(),
    isDefault: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClearBrowsingHistory = defineCreateObjectAction({
  objectType: objBrowsingHistoryEntry,
  apiName: "clear-browsing-history",
  displayName: "Clear Browsing History",
  description: "Removes all browsing history entries associated with the current session.",
  status: "active",
  parameterConfiguration: {
    historyEntryId: reqStr(),
    url: reqStr(),
    visitedAt: reqTs(),
    visitDurationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
