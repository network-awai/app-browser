// Synthetic, PII-free fixtures. Every id, title and url below is made up;
// sibling-app objects are referenced only by opaque primary keys.
import type { ConsentGrant } from "./consent.mts";
import type { OntologyRuntime, Row } from "./runtime.mts";

export const FIXED_NOW = "2026-12-16T00:00:00.000Z";
export const fixedClock = () => FIXED_NOW;

export const locationConsent: ConsentGrant = {
  scope: "explicitRecipient",
  purpose: "synthetic map site location fixture",
  grantedAt: "2026-12-15T23:55:00.000Z",
  recipients: ["https://maps.example.org"],
};
export const syncConsent: ConsentGrant = {
  scope: "explicitRecipient",
  purpose: "synthetic profile sync fixture",
  grantedAt: "2026-12-15T23:55:00.000Z",
  recipients: ["awai-sync"],
};

export interface Step {
  readonly action: string;
  readonly params: Row;
  readonly consent?: ConsentGrant;
}

const s = (action: string, params: Row, consent?: ConsentGrant): Step => ({ action, params, ...(consent ? { consent } : {}) });

export const seedSteps: readonly Step[] = [
  s("create-profile", { profileId: "prof-1", displayName: "Personal", ownerPersonId: "person-0001", isDefault: true, syncEnabled: false }),
  s("create-profile", { profileId: "prof-2", displayName: "Work", isDefault: false }),
  s("open-window", { windowId: "win-1", profileId: "prof-1", kind: "normal", focused: true }),
  s("open-window", { windowId: "win-2", profileId: "prof-1", kind: "incognito" }),
  s("open-window", { windowId: "win-w", profileId: "prof-2", kind: "normal" }),
  s("open-tab", { tabId: "tab-1", windowId: "win-1", profileId: "prof-1", url: "https://example.org/", title: "Example home", position: 0, active: true }),
  s("open-tab", { tabId: "tab-2", windowId: "win-1", profileId: "prof-1", url: "https://docs.example.org/guide", title: "Guide", position: 1 }),
  s("open-tab", { tabId: "tab-3", windowId: "win-2", profileId: "prof-1", url: "https://example.net/private", title: "Private", position: 0 }),
  s("create-bookmark-folder", { folderId: "fold-bar", profileId: "prof-1", name: "Bookmarks bar", kind: "bookmarksBar" }),
  s("create-bookmark-folder", { folderId: "fold-read", profileId: "prof-1", parentFolderId: "fold-bar", name: "Reading", kind: "user", position: 0 }),
  s("create-bookmark-folder", { folderId: "fold-empty", profileId: "prof-1", parentFolderId: "fold-bar", name: "Empty", kind: "user", position: 1 }),
  s("add-bookmark", { bookmarkId: "bm-1", profileId: "prof-1", folderId: "fold-bar", title: "Example", url: "https://example.org/", position: 0 }),
  s("add-bookmark", { bookmarkId: "bm-2", profileId: "prof-1", folderId: "fold-read", title: "Guide", url: "https://docs.example.org/guide", position: 0 }),
  s("record-history-visit", { entryId: "hist-old", profileId: "prof-1", url: "https://example.org/old", title: "Old page", visitedAt: "2026-12-01T10:00:00.000Z" }),
  s("record-history-visit", { entryId: "hist-news", profileId: "prof-1", url: "https://news.example.com/today", title: "News", visitedAt: "2026-12-14T08:00:00.000Z" }),
  s("start-download", { downloadId: "dl-1", profileId: "prof-1", sourceUrl: "https://example.org/report.pdf", fileName: "report.pdf", mimeType: "application/pdf", totalBytes: 2048, dangerVerdict: "safe" }),
  s("start-download", { downloadId: "dl-2", profileId: "prof-1", sourceUrl: "https://example.org/data.csv", fileName: "data.csv", totalBytes: 100 }),
  s("update-download", { downloadId: "dl-2", state: "completed", receivedBytes: 100 }),
  s("grant-site-permission", { permissionId: "perm-notif", profileId: "prof-1", origin: "https://news.example.com", permission: "notifications", setting: "block" }),
  s("grant-site-permission", { permissionId: "perm-dl", profileId: "prof-1", origin: "https://blocked.example.org", permission: "automaticDownloads", setting: "block" }),
];

export function seed(runtime: OntologyRuntime): void {
  for (const step of seedSteps) {
    const result = runtime.run(step.action, step.params, step.consent ? { consent: step.consent } : {});
    if (!result.ok) throw new Error(`seed step ${step.action} failed: ${result.reason}`);
  }
}

export interface ActionCase {
  readonly action: string;
  readonly setup?: readonly Step[];
  readonly valid: Step;
  readonly invalid: Step & { readonly reason: RegExp };
}

const bad = (action: string, params: Row, reason: RegExp, consent?: ConsentGrant) => ({ ...s(action, params, consent), reason });

/** One valid and one rejected payload for every user action (run on a seeded runtime). */
export const actionCases: readonly ActionCase[] = [
  {
    action: "create-profile",
    valid: s("create-profile", { profileId: "prof-3", displayName: "Guest" }),
    invalid: bad("create-profile", { profileId: "prof-4", displayName: "Second default", isDefault: true }, /Only one profile/),
  },
  {
    action: "update-profile",
    valid: s("update-profile", { profileId: "prof-1", syncEnabled: true }, syncConsent),
    invalid: bad("update-profile", { profileId: "prof-1", syncEnabled: true }, /KOTOBA-164/),
  },
  {
    action: "clear-browsing-data",
    valid: s("clear-browsing-data", { profileId: "prof-1", historyClearedBefore: "2026-12-10T00:00:00.000Z" }),
    invalid: bad("clear-browsing-data", { profileId: "prof-1", historyClearedBefore: "2027-06-01T00:00:00.000Z" }, /in the future/),
  },
  {
    action: "delete-profile",
    valid: s("delete-profile", { profileId: "prof-2" }),
    invalid: bad("delete-profile", { profileId: "prof-1" }, /default profile/),
  },
  {
    action: "open-window",
    valid: s("open-window", { windowId: "win-3", profileId: "prof-1", kind: "popup" }),
    invalid: bad("open-window", { windowId: "win-4", profileId: "prof-missing", kind: "normal" }, /Profile not found/),
  },
  {
    action: "update-window",
    valid: s("update-window", { windowId: "win-1", state: "maximized" }),
    invalid: bad("update-window", { windowId: "win-1", state: "closed" }, /Use close-window/),
  },
  {
    action: "close-window",
    valid: s("close-window", { windowId: "win-2", closedAt: FIXED_NOW }),
    invalid: bad("close-window", { windowId: "win-2" }, /Missing required parameter "closedAt"/),
  },
  {
    action: "forget-window",
    setup: [s("close-window", { windowId: "win-2", closedAt: FIXED_NOW })],
    valid: s("forget-window", { windowId: "win-2" }),
    invalid: bad("forget-window", { windowId: "win-1" }, /Close the window first/),
  },
  {
    action: "open-tab",
    valid: s("open-tab", { tabId: "tab-4", windowId: "win-1", profileId: "prof-1", url: "https://example.org/new", position: 2 }),
    invalid: bad("open-tab", { tabId: "tab-5", windowId: "win-1", profileId: "prof-2", url: "https://example.org/x" }, /profile must match/),
  },
  {
    action: "update-tab",
    valid: s("update-tab", { tabId: "tab-2", url: "https://docs.example.org/next", pinned: true }),
    invalid: bad("update-tab", { tabId: "tab-1", windowId: "win-w" }, /between profiles/),
  },
  {
    action: "close-tab",
    valid: s("close-tab", { tabId: "tab-2", closedAt: FIXED_NOW }),
    invalid: bad("close-tab", { tabId: "tab-2", closedAt: "not-a-time" }, /ISO-8601/),
  },
  {
    action: "forget-tab",
    setup: [s("close-tab", { tabId: "tab-2", closedAt: FIXED_NOW })],
    valid: s("forget-tab", { tabId: "tab-2" }),
    invalid: bad("forget-tab", { tabId: "tab-1" }, /Close the tab first/),
  },
  {
    action: "create-bookmark-folder",
    valid: s("create-bookmark-folder", { folderId: "fold-sub", profileId: "prof-1", parentFolderId: "fold-read", name: "Later", kind: "user" }),
    invalid: bad("create-bookmark-folder", { folderId: "fold-bar-2", profileId: "prof-1", name: "Bar again", kind: "bookmarksBar" }, /already has bookmarksBar/),
  },
  {
    action: "update-bookmark-folder",
    valid: s("update-bookmark-folder", { folderId: "fold-read", name: "To read" }),
    invalid: bad("update-bookmark-folder", { folderId: "fold-bar", name: "Renamed bar" }, /Built-in folders/),
  },
  {
    action: "delete-bookmark-folder",
    valid: s("delete-bookmark-folder", { folderId: "fold-empty" }),
    invalid: bad("delete-bookmark-folder", { folderId: "fold-read" }, /Empty the folder first/),
  },
  {
    action: "add-bookmark",
    valid: s("add-bookmark", { bookmarkId: "bm-3", profileId: "prof-1", folderId: "fold-read", title: "Example net", url: "https://example.net/" }),
    invalid: bad("add-bookmark", { bookmarkId: "bm-4", profileId: "prof-1", folderId: "fold-bar", title: "Dup", url: "https://example.org/" }, /already bookmarked/),
  },
  {
    action: "update-bookmark",
    valid: s("update-bookmark", { bookmarkId: "bm-1", folderId: "fold-read", position: 1 }),
    invalid: bad("update-bookmark", { bookmarkId: "bm-1", url: "javascript:alert(1)" }, /invalid format/),
  },
  {
    action: "delete-bookmark",
    valid: s("delete-bookmark", { bookmarkId: "bm-2" }),
    invalid: bad("delete-bookmark", { bookmarkId: "bm-missing" }, /not found/),
  },
  {
    action: "record-history-visit",
    valid: s("record-history-visit", { entryId: "hist-x", profileId: "prof-1", url: "https://example.org/x", visitedAt: "2026-12-15T12:00:00.000Z" }),
    invalid: bad("record-history-visit", { entryId: "hist-inc", profileId: "prof-1", tabId: "tab-3", url: "https://example.net/private", visitedAt: FIXED_NOW }, /Incognito/),
  },
  {
    action: "update-history-entry",
    valid: s("update-history-entry", { entryId: "hist-news", visitCount: 3 }),
    invalid: bad("update-history-entry", { entryId: "hist-news", visitCount: 0 }, />= 1/),
  },
  {
    action: "delete-history-entry",
    valid: s("delete-history-entry", { entryId: "hist-old" }),
    invalid: bad("delete-history-entry", { entryId: "hist-gone" }, /not found/),
  },
  {
    action: "start-download",
    valid: s("start-download", { downloadId: "dl-3", profileId: "prof-1", sourceUrl: "https://example.org/a.zip", fileName: "a.zip", dangerVerdict: "safe" }),
    invalid: bad("start-download", { downloadId: "dl-4", profileId: "prof-1", sourceUrl: "https://blocked.example.org/f.bin", fileName: "f.bin" }, /blocked for this site/),
  },
  {
    action: "update-download",
    valid: s("update-download", { downloadId: "dl-2", savedFileId: "file-0001" }),
    invalid: bad("update-download", { downloadId: "dl-1", savedFileId: "file-0002" }, /Only a completed download/),
  },
  {
    action: "cancel-download",
    valid: s("cancel-download", { downloadId: "dl-1", state: "cancelled" }),
    invalid: bad("cancel-download", { downloadId: "dl-2", state: "cancelled" }, /Only an active download/),
  },
  {
    action: "delete-download",
    valid: s("delete-download", { downloadId: "dl-2" }),
    invalid: bad("delete-download", { downloadId: "dl-1" }, /Cancel the download first/),
  },
  {
    action: "grant-site-permission",
    valid: s("grant-site-permission", { permissionId: "perm-geo", profileId: "prof-1", origin: "https://maps.example.org", permission: "geolocation", setting: "allow" }, locationConsent),
    invalid: bad("grant-site-permission", { permissionId: "perm-geo-2", profileId: "prof-1", origin: "https://other.example.org", permission: "geolocation", setting: "allow" }, /KOTOBA-164/),
  },
  {
    action: "update-site-permission",
    valid: s("update-site-permission", { permissionId: "perm-notif", setting: "ask" }),
    invalid: bad("update-site-permission", { permissionId: "perm-notif", setting: "allow" }, /KOTOBA-164/),
  },
  {
    action: "revoke-site-permission",
    valid: s("revoke-site-permission", { permissionId: "perm-notif" }),
    invalid: bad("revoke-site-permission", { permissionId: "perm-nope" }, /not found/),
  },
];

const engine = s("deploy-crawl-engine", { entityId: "eng-1", engineVersion: "2.0.0", concurrencyLimit: 4, rateLimitPerSecond: 2, isDeployed: true });
const agent = s("provision-browser-agent", { entityId: "agent-1", crawlEngineId: "eng-1", agentVersion: "1.0.0", wasmModulePath: "provider/browser-agent/agent.wasm", isActive: true });

export const crawlerCases: readonly ActionCase[] = [
  {
    action: "deploy-crawl-engine",
    valid: engine,
    invalid: bad("deploy-crawl-engine", { entityId: "eng-2", engineVersion: "2.0.0", concurrencyLimit: 1, rateLimitPerSecond: 50 }, /exceeds 10x/),
  },
  {
    action: "enqueue-crawl-url",
    setup: [engine],
    valid: s("enqueue-crawl-url", { entityId: "fq-1", crawlEngineId: "eng-1", seedUrl: "https://example.org/", maxDepth: 3 }),
    invalid: bad("enqueue-crawl-url", { entityId: "fq-2", crawlEngineId: "eng-1", seedUrl: "http://example.org/", maxDepth: 3 }, /invalid format/),
  },
  {
    action: "provision-browser-agent",
    setup: [engine],
    valid: agent,
    invalid: bad("provision-browser-agent", { entityId: "agent-2", agentVersion: "1", wasmModulePath: "agent.js" }, /\.wasm/),
  },
  {
    action: "spin-up-browserless",
    setup: [engine, agent],
    valid: s("spin-up-browserless", { entityId: "bl-1", browserAgentId: "agent-1", instanceType: "chromium-headless", cpuAllocation: 2, memoryLimitMb: 2048 }),
    invalid: bad("spin-up-browserless", { entityId: "bl-2", browserAgentId: "agent-1", instanceType: "chromium-headless", cpuAllocation: 2, memoryLimitMb: 64 }, />= 128/),
  },
  {
    action: "activate-llm-pipeline",
    setup: [engine, agent],
    valid: s("activate-llm-pipeline", { entityId: "llm-1", browserAgentId: "agent-1", modelIdentifier: "synthetic-extractor", tokenBudget: 4096 }),
    invalid: bad("activate-llm-pipeline", { entityId: "llm-2", browserAgentId: "agent-1", modelIdentifier: "m", tokenBudget: 1, egressPermitted: true }, /ADR-2608130100/),
  },
  {
    action: "record-crawl-result",
    setup: [engine, agent],
    valid: s("record-crawl-result", { entityId: "cr-1", browserAgentId: "agent-1", indexedDocumentId: "doc-web-1", sourceUrl: "https://example.org/", statusCode: 200, extractionConfidence: 0.9 }),
    invalid: bad("record-crawl-result", { entityId: "cr-2", browserAgentId: "agent-1", indexedDocumentId: "doc-web-2", sourceUrl: "https://example.org/404", statusCode: 404 }, /failed fetch/),
  },
];
