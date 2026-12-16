// User ontology for Burauza (browser): only user browsing data lives here.
// Crawler types live in crawler.spec.mts (namespace "crawler.").
import {
  bool,
  choice,
  id,
  int,
  str,
  ts,
  type ActionContext,
  type ActionSpec,
  type ExternalObjectRef,
  type LinkSpec,
  type ObjectSpec,
  type OntologySpec,
} from "./oac-spec.mts";

export const WINDOW_KINDS = ["normal", "incognito", "popup", "app"] as const;
export const WINDOW_STATES = ["open", "minimized", "maximized", "fullscreen", "closed"] as const;
export const TAB_STATES = ["open", "discarded", "closed"] as const;
export const FOLDER_KINDS = ["bookmarksBar", "otherBookmarks", "mobileBookmarks", "user"] as const;
export const TRANSITIONS = ["link", "typed", "reload", "bookmark", "formSubmit", "generated"] as const;
export const DOWNLOAD_STATES = ["inProgress", "paused", "completed", "cancelled", "failed"] as const;
export const DANGER_VERDICTS = ["safe", "uncommon", "dangerous", "unknown"] as const;
export const PERMISSION_KINDS = [
  "geolocation",
  "camera",
  "microphone",
  "notifications",
  "clipboard",
  "popups",
  "automaticDownloads",
  "storageAccess",
] as const;
export const PERMISSION_SETTINGS = ["allow", "block", "ask"] as const;
/** Permissions whose "allow" hands personal data (location, camera, mic, clipboard) to the site's origin. */
export const PERSONAL_DATA_PERMISSIONS: readonly string[] = ["geolocation", "camera", "microphone", "clipboard"];

const createdAt = ts({ description: "When the record was created (UTC)." });
const updatedAt = ts({ description: "When the record last changed (UTC)." });
const text = (maxLength: number, required = false) => str({ maxLength, required });
const url = (required = false) => str({ required, maxLength: 2048, pattern: "^(https?|awai|about|file):[^\\s]+$" });
const origin = () => str({ required: true, maxLength: 512, pattern: "^https?://[A-Za-z0-9.-]+(:\\d+)?$" });
const host = () => str({ maxLength: 255, pattern: "^[A-Za-z0-9.-]+$" });

export const objects: readonly ObjectSpec[] = [
  {
    apiName: "Profile",
    displayName: "Profile",
    pluralDisplayName: "Profiles",
    description: "A browser profile: its own windows, bookmarks, history, downloads and site settings.",
    primaryKey: "profileId",
    title: "displayName",
    properties: {
      profileId: id(),
      displayName: text(128, true),
      ownerPersonId: str({ maxLength: 128, description: "renrakusaki Person primary key of the profile owner." }),
      isDefault: bool(),
      syncEnabled: bool(),
      historyClearedBefore: ts({ description: "Browsing data before this time was cleared." }),
      createdAt,
      updatedAt,
    },
  },
  {
    apiName: "BrowserWindow",
    displayName: "Window",
    pluralDisplayName: "Windows",
    description: "A browser window holding tabs.",
    primaryKey: "windowId",
    title: "windowId",
    properties: {
      windowId: id(),
      profileId: id(),
      kind: choice(WINDOW_KINDS, { required: true }),
      state: choice(WINDOW_STATES),
      focused: bool(),
      openedAt: ts(),
      closedAt: ts(),
      createdAt,
      updatedAt,
    },
  },
  {
    apiName: "Tab",
    displayName: "Tab",
    pluralDisplayName: "Tabs",
    description: "A tab showing one page in a window.",
    primaryKey: "tabId",
    title: "title",
    properties: {
      tabId: id(),
      windowId: id(),
      profileId: id(),
      url: url(true),
      title: text(512),
      position: int({ min: 0 }),
      pinned: bool(),
      muted: bool(),
      active: bool(),
      state: choice(TAB_STATES),
      openedAt: ts(),
      lastActiveAt: ts(),
      closedAt: ts(),
      createdAt,
      updatedAt,
    },
  },
  {
    apiName: "BookmarkFolder",
    displayName: "Bookmark Folder",
    pluralDisplayName: "Bookmark Folders",
    description: "A folder of bookmarks; folders can nest.",
    primaryKey: "folderId",
    title: "name",
    properties: {
      folderId: id(),
      profileId: id(),
      parentFolderId: str({ maxLength: 128 }),
      name: text(256, true),
      kind: choice(FOLDER_KINDS, { required: true }),
      position: int({ min: 0 }),
      createdAt,
      updatedAt,
    },
  },
  {
    apiName: "Bookmark",
    displayName: "Bookmark",
    pluralDisplayName: "Bookmarks",
    description: "A saved page in a bookmark folder.",
    primaryKey: "bookmarkId",
    title: "title",
    properties: {
      bookmarkId: id(),
      profileId: id(),
      folderId: id(),
      title: text(512, true),
      url: url(true),
      position: int({ min: 0 }),
      lastVisitedAt: ts(),
      createdAt,
      updatedAt,
    },
  },
  {
    apiName: "HistoryEntry",
    displayName: "History Entry",
    pluralDisplayName: "History Entries",
    description: "A visit to a page, grouped by site and date in history views.",
    primaryKey: "entryId",
    title: "title",
    properties: {
      entryId: id(),
      profileId: id(),
      tabId: str({ maxLength: 128 }),
      url: url(true),
      title: text(512),
      siteHost: host(),
      transition: choice(TRANSITIONS),
      visitCount: int({ min: 1 }),
      visitedAt: ts({ required: true }),
      createdAt,
      updatedAt,
    },
  },
  {
    apiName: "Download",
    displayName: "Download",
    pluralDisplayName: "Downloads",
    description: "A file downloaded from a site; a completed download can be saved to hozon as a File.",
    primaryKey: "downloadId",
    title: "fileName",
    properties: {
      downloadId: id(),
      profileId: id(),
      sourceUrl: url(true),
      siteHost: host(),
      fileName: text(255, true),
      mimeType: str({ maxLength: 128 }),
      totalBytes: int({ min: 0 }),
      receivedBytes: int({ min: 0 }),
      state: choice(DOWNLOAD_STATES),
      dangerVerdict: choice(DANGER_VERDICTS),
      savedFileId: str({ maxLength: 128, description: "hozon File primary key once saved." }),
      startedAt: ts(),
      endedAt: ts(),
      createdAt,
      updatedAt,
    },
  },
  {
    apiName: "SitePermission",
    displayName: "Site Permission",
    pluralDisplayName: "Site Permissions",
    description: "Whether a site may use a capability (location, camera, notifications ...).",
    primaryKey: "permissionId",
    title: "origin",
    properties: {
      permissionId: id(),
      profileId: id(),
      origin: origin(),
      permission: choice(PERMISSION_KINDS, { required: true }),
      setting: choice(PERMISSION_SETTINGS, { required: true }),
      grantedAt: ts(),
      expiresAt: ts(),
      createdAt,
      updatedAt,
    },
  },
];

export const externals: readonly ExternalObjectRef[] = [
  {
    apiName: "File",
    displayName: "File",
    pluralDisplayName: "Files",
    primaryKey: "fileId",
    title: "name",
    repo: "network-awai/app-hozon",
    ontologyRid: "ri.ontology.main.ontology.network-awai-app-hozon-v1",
    properties: { fileId: "string", name: "string" },
  },
  {
    apiName: "Person",
    displayName: "Person",
    pluralDisplayName: "Persons",
    primaryKey: "personId",
    title: "displayName",
    repo: "network-awai/app-renrakusaki",
    ontologyRid: "ri.ontology.main.ontology.network-awai-app-renrakusaki-v1",
    properties: { personId: "string", displayName: "string" },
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
  link("profileHasWindow", "Profile", "windows", "BrowserWindow", "profile", "profileId"),
  link("profileHasTab", "Profile", "tabs", "Tab", "profile", "profileId"),
  link("windowHasTab", "BrowserWindow", "tabs", "Tab", "window", "windowId"),
  link("profileHasBookmarkFolder", "Profile", "bookmarkFolders", "BookmarkFolder", "profile", "profileId"),
  link("bookmarkFolderHasSubfolder", "BookmarkFolder", "subfolders", "BookmarkFolder", "parentFolder", "parentFolderId"),
  link("bookmarkFolderHasBookmark", "BookmarkFolder", "bookmarks", "Bookmark", "folder", "folderId"),
  link("profileHasBookmark", "Profile", "bookmarks", "Bookmark", "profile", "profileId"),
  link("profileHasHistoryEntry", "Profile", "historyEntries", "HistoryEntry", "profile", "profileId"),
  link("tabVisitedHistoryEntry", "Tab", "historyEntries", "HistoryEntry", "tab", "tabId"),
  link("profileHasDownload", "Profile", "downloads", "Download", "profile", "profileId"),
  link("profileHasSitePermission", "Profile", "sitePermissions", "SitePermission", "profile", "profileId"),
  link("fileSavedFromDownload", "File", "burauzaDownloads", "Download", "savedFile", "savedFileId"),
  link("personOwnsProfile", "Person", "burauzaProfiles", "Profile", "ownerPerson", "ownerPersonId"),
];

const needProfile = (p: Readonly<Record<string, unknown>>, ctx: ActionContext) =>
  ctx.get("Profile", String(p.profileId)) ? undefined : `Profile not found: ${String(p.profileId)}`;

const permissionConsent = (permission: unknown, setting: unknown) => ({
  reversible: true,
  impactScope: setting === "allow" ? ("external" as const) : ("self" as const),
  externalTransmission: setting === "allow",
  personalData: setting === "allow" && PERSONAL_DATA_PERMISSIONS.includes(String(permission)),
});

const isFuture = (value: unknown, ctx: ActionContext) => Date.parse(String(value)) > Date.parse(ctx.now) + 60_000;

export const actions: readonly ActionSpec[] = [
  {
    apiName: "create-profile",
    kind: "create",
    objectType: "Profile",
    displayName: "Add Profile",
    description: "Adds a browser profile.",
    params: ["displayName", "ownerPersonId", "isDefault", "syncEnabled"],
    requiredParams: ["displayName"],
    validate: (p, ctx) =>
      p.isDefault === true && ctx.list("Profile").some((x) => x.isDefault === true) ? "Only one profile can be the default" : undefined,
  },
  {
    apiName: "update-profile",
    kind: "modify",
    objectType: "Profile",
    displayName: "Edit Profile",
    description: "Renames a profile or turns sync on or off.",
    params: ["displayName", "syncEnabled"],
    // Turning sync on sends browsing data to the sync service: external transmission of personal data.
    consent: (p) => ({ reversible: true, impactScope: p.syncEnabled === true ? "external" : "self", externalTransmission: p.syncEnabled === true, personalData: p.syncEnabled === true }),
  },
  {
    apiName: "clear-browsing-data",
    kind: "modify",
    objectType: "Profile",
    displayName: "Clear Browsing Data",
    description: "Deletes history entries and finished downloads from before historyClearedBefore.",
    params: ["historyClearedBefore"],
    requiredParams: ["historyClearedBefore"],
    validate: (p, ctx) => (isFuture(p.historyClearedBefore, ctx) ? "historyClearedBefore is in the future" : undefined),
  },
  {
    apiName: "delete-profile",
    kind: "delete",
    objectType: "Profile",
    displayName: "Remove Profile",
    description: "Removes a profile and everything in it.",
    validate: (p, ctx) => (ctx.get("Profile", String(p.profileId))?.isDefault === true ? "The default profile cannot be removed" : undefined),
  },
  {
    apiName: "open-window",
    kind: "create",
    objectType: "BrowserWindow",
    displayName: "Open Window",
    description: "Opens a window (normal or incognito).",
    params: ["profileId", "kind", "focused"],
    requiredParams: ["profileId", "kind"],
    validate: needProfile,
  },
  {
    apiName: "update-window",
    kind: "modify",
    objectType: "BrowserWindow",
    displayName: "Focus, Minimize or Maximize Window",
    description: "Changes a window's state or focus.",
    params: ["state", "focused"],
    validate: (p, ctx) => {
      if (p.state === "closed") return "Use close-window to close a window";
      return ctx.get("BrowserWindow", String(p.windowId))?.state === "closed" ? "A closed window cannot change" : undefined;
    },
  },
  {
    apiName: "close-window",
    kind: "modify",
    objectType: "BrowserWindow",
    displayName: "Close Window",
    description: "Closes a window and its tabs (they stay in recently closed).",
    params: ["closedAt"],
    requiredParams: ["closedAt"],
    validate: (p, ctx) => (ctx.get("BrowserWindow", String(p.windowId))?.state === "closed" ? "The window is already closed" : undefined),
  },
  {
    apiName: "forget-window",
    kind: "delete",
    objectType: "BrowserWindow",
    displayName: "Forget Closed Window",
    description: "Removes a closed window from recently closed.",
    validate: (p, ctx) => (ctx.get("BrowserWindow", String(p.windowId))?.state !== "closed" ? "Close the window first" : undefined),
  },
  {
    apiName: "open-tab",
    kind: "create",
    objectType: "Tab",
    displayName: "Open Tab",
    description: "Opens a tab in an open window and records the visit (except in incognito).",
    params: ["windowId", "profileId", "url", "title", "position", "pinned", "active"],
    requiredParams: ["windowId", "profileId", "url"],
    validate: (p, ctx) => {
      const w = ctx.get("BrowserWindow", String(p.windowId));
      if (!w) return `BrowserWindow not found: ${String(p.windowId)}`;
      if (w.state === "closed") return "Cannot open a tab in a closed window";
      return w.profileId === p.profileId ? undefined : "The tab's profile must match its window's profile";
    },
  },
  {
    apiName: "update-tab",
    kind: "modify",
    objectType: "Tab",
    displayName: "Navigate, Pin, Mute or Move Tab",
    description: "Navigates a tab or changes pin, mute, position, activity or its window.",
    params: ["url", "title", "position", "pinned", "muted", "active", "windowId", "state"],
    validate: (p, ctx) => {
      const tab = ctx.get("Tab", String(p.tabId));
      if (tab?.state === "closed") return "A closed tab cannot change";
      if (p.state === "closed") return "Use close-tab to close a tab";
      if (p.windowId !== undefined) {
        const w = ctx.get("BrowserWindow", String(p.windowId));
        if (!w || w.state === "closed") return "Target window is missing or closed";
        if (w.profileId !== tab?.profileId) return "Tabs cannot move between profiles";
      }
      return undefined;
    },
  },
  {
    apiName: "close-tab",
    kind: "modify",
    objectType: "Tab",
    displayName: "Close Tab",
    description: "Closes a tab (it stays in recently closed).",
    params: ["closedAt"],
    requiredParams: ["closedAt"],
    validate: (p, ctx) => (ctx.get("Tab", String(p.tabId))?.state === "closed" ? "The tab is already closed" : undefined),
  },
  {
    apiName: "forget-tab",
    kind: "delete",
    objectType: "Tab",
    displayName: "Forget Closed Tab",
    description: "Removes a closed tab from recently closed.",
    validate: (p, ctx) => (ctx.get("Tab", String(p.tabId))?.state !== "closed" ? "Close the tab first" : undefined),
  },
  {
    apiName: "create-bookmark-folder",
    kind: "create",
    objectType: "BookmarkFolder",
    displayName: "New Bookmark Folder",
    description: "Creates a bookmark folder, optionally inside another.",
    params: ["profileId", "parentFolderId", "name", "kind", "position"],
    requiredParams: ["profileId", "name", "kind"],
    validate: (p, ctx) => {
      const missing = needProfile(p, ctx);
      if (missing) return missing;
      if (p.kind !== "user") {
        if (p.parentFolderId !== undefined) return "Built-in folders are top level";
        return ctx.list("BookmarkFolder").some((f) => f.profileId === p.profileId && f.kind === p.kind) ? `The profile already has ${String(p.kind)}` : undefined;
      }
      const parent = ctx.get("BookmarkFolder", String(p.parentFolderId));
      if (!parent) return "A user folder needs an existing parentFolderId";
      return parent.profileId === p.profileId ? undefined : "The parent folder belongs to another profile";
    },
  },
  {
    apiName: "update-bookmark-folder",
    kind: "modify",
    objectType: "BookmarkFolder",
    displayName: "Rename or Move Bookmark Folder",
    description: "Renames or moves a user folder; a folder cannot move into itself.",
    params: ["name", "parentFolderId", "position"],
    validate: (p, ctx) => {
      const folder = ctx.get("BookmarkFolder", String(p.folderId));
      if (folder?.kind !== "user") return "Built-in folders cannot be renamed or moved";
      if (p.parentFolderId === undefined) return undefined;
      let cursor = ctx.get("BookmarkFolder", String(p.parentFolderId));
      if (!cursor) return "parentFolderId not found";
      for (let guard = 0; cursor && guard < 1000; guard++) {
        if (cursor.folderId === p.folderId) return "A folder cannot move into itself";
        cursor = cursor.parentFolderId === undefined ? undefined : ctx.get("BookmarkFolder", String(cursor.parentFolderId));
      }
      return undefined;
    },
  },
  {
    apiName: "delete-bookmark-folder",
    kind: "delete",
    objectType: "BookmarkFolder",
    displayName: "Delete Bookmark Folder",
    description: "Deletes an empty user folder.",
    validate: (p, ctx) => {
      if (ctx.get("BookmarkFolder", String(p.folderId))?.kind !== "user") return "Built-in folders cannot be deleted";
      const used = ctx.list("Bookmark").some((b) => b.folderId === p.folderId) || ctx.list("BookmarkFolder").some((f) => f.parentFolderId === p.folderId);
      return used ? "Empty the folder first" : undefined;
    },
  },
  {
    apiName: "add-bookmark",
    kind: "create",
    objectType: "Bookmark",
    displayName: "Bookmark Page",
    description: "Bookmarks a page into a folder.",
    params: ["profileId", "folderId", "title", "url", "position"],
    requiredParams: ["profileId", "folderId", "title", "url"],
    validate: (p, ctx) => {
      const folder = ctx.get("BookmarkFolder", String(p.folderId));
      if (!folder) return `BookmarkFolder not found: ${String(p.folderId)}`;
      if (folder.profileId !== p.profileId) return "The folder belongs to another profile";
      return ctx.list("Bookmark").some((b) => b.folderId === p.folderId && b.url === p.url) ? "This page is already bookmarked in the folder" : undefined;
    },
  },
  {
    apiName: "update-bookmark",
    kind: "modify",
    objectType: "Bookmark",
    displayName: "Edit Bookmark",
    description: "Renames, re-points or moves a bookmark.",
    params: ["title", "url", "folderId", "position", "lastVisitedAt"],
    validate: (p, ctx) => {
      if (p.folderId === undefined) return undefined;
      const folder = ctx.get("BookmarkFolder", String(p.folderId));
      return folder && folder.profileId === ctx.get("Bookmark", String(p.bookmarkId))?.profileId ? undefined : "Target folder is missing or in another profile";
    },
  },
  {
    apiName: "delete-bookmark",
    kind: "delete",
    objectType: "Bookmark",
    displayName: "Delete Bookmark",
    description: "Deletes a bookmark.",
  },
  {
    apiName: "record-history-visit",
    kind: "create",
    objectType: "HistoryEntry",
    displayName: "Record Visit",
    description: "Records a page visit in history.",
    params: ["profileId", "tabId", "url", "title", "siteHost", "transition", "visitCount", "visitedAt"],
    requiredParams: ["profileId", "url", "visitedAt"],
    validate: (p, ctx) => {
      const missing = needProfile(p, ctx);
      if (missing) return missing;
      if (isFuture(p.visitedAt, ctx)) return "visitedAt is in the future";
      const tab = p.tabId === undefined ? undefined : ctx.get("Tab", String(p.tabId));
      const window = tab ? ctx.get("BrowserWindow", String(tab.windowId)) : undefined;
      return window?.kind === "incognito" ? "Incognito visits are never recorded" : undefined;
    },
  },
  {
    apiName: "update-history-entry",
    kind: "modify",
    objectType: "HistoryEntry",
    displayName: "Update History Entry",
    description: "Updates a history entry's title or visit count on a repeat visit.",
    params: ["title", "visitCount", "visitedAt"],
    validate: (p, ctx) => {
      const cur = ctx.get("HistoryEntry", String(p.entryId));
      return typeof p.visitCount === "number" && p.visitCount < Number(cur?.visitCount ?? 1) ? "visitCount cannot go down" : undefined;
    },
  },
  {
    apiName: "delete-history-entry",
    kind: "delete",
    objectType: "HistoryEntry",
    displayName: "Delete From History",
    description: "Deletes one visit from history.",
  },
  {
    apiName: "start-download",
    kind: "create",
    objectType: "Download",
    displayName: "Start Download",
    description: "Starts downloading a file; files flagged dangerous are refused.",
    params: ["profileId", "sourceUrl", "siteHost", "fileName", "mimeType", "totalBytes", "dangerVerdict"],
    requiredParams: ["profileId", "sourceUrl", "fileName"],
    validate: (p, ctx) => {
      const missing = needProfile(p, ctx);
      if (missing) return missing;
      if (p.dangerVerdict === "dangerous") return "Dangerous downloads are blocked";
      if (/[\\/]|^\.\.?$/.test(String(p.fileName))) return "fileName must not contain a path";
      const site = ctx.list("SitePermission").find(
        (s) => s.profileId === p.profileId && s.permission === "automaticDownloads" && s.setting === "block" && String(p.sourceUrl).startsWith(String(s.origin)),
      );
      return site ? "Downloads are blocked for this site" : undefined;
    },
  },
  {
    apiName: "update-download",
    kind: "modify",
    objectType: "Download",
    displayName: "Pause, Resume or Finish Download",
    description: "Records progress, pauses, resumes, completes or saves a download to hozon.",
    params: ["state", "receivedBytes", "savedFileId", "endedAt"],
    validate: (p, ctx) => {
      const d = ctx.get("Download", String(p.downloadId));
      if (d && (d.state === "cancelled" || d.state === "completed") && p.state !== undefined) return `A ${String(d.state)} download cannot change state`;
      if (p.state === "cancelled") return "Use cancel-download to cancel";
      if (typeof p.receivedBytes === "number" && typeof d?.totalBytes === "number" && p.receivedBytes > d.totalBytes) return "receivedBytes exceeds totalBytes";
      if (p.savedFileId !== undefined && (p.state ?? d?.state) !== "completed") return "Only a completed download can be saved to hozon";
      return undefined;
    },
  },
  {
    apiName: "cancel-download",
    kind: "modify",
    objectType: "Download",
    displayName: "Cancel Download",
    description: "Cancels a download that is still in progress or paused.",
    params: ["state", "endedAt"],
    requiredParams: ["state"],
    validate: (p, ctx) => {
      if (p.state !== "cancelled") return "cancel-download sets state=cancelled";
      const d = ctx.get("Download", String(p.downloadId));
      return d?.state === "inProgress" || d?.state === "paused" ? undefined : "Only an active download can be cancelled";
    },
  },
  {
    apiName: "delete-download",
    kind: "delete",
    objectType: "Download",
    displayName: "Remove From Downloads",
    description: "Removes a finished download from the list (the saved file stays in hozon).",
    validate: (p, ctx) => {
      const state = ctx.get("Download", String(p.downloadId))?.state;
      return state === "inProgress" || state === "paused" ? "Cancel the download first" : undefined;
    },
  },
  {
    apiName: "grant-site-permission",
    kind: "create",
    objectType: "SitePermission",
    displayName: "Set Site Permission",
    description: "Allows, blocks or asks for a capability on a site. Allowing location, camera, microphone or clipboard needs per-site consent.",
    params: ["profileId", "origin", "permission", "setting", "grantedAt", "expiresAt"],
    requiredParams: ["profileId", "origin", "permission", "setting"],
    consent: (p) => permissionConsent(p.permission, p.setting),
    validate: (p, ctx) => {
      const missing = needProfile(p, ctx);
      if (missing) return missing;
      if (p.expiresAt !== undefined && Date.parse(String(p.expiresAt)) <= Date.parse(ctx.now)) return "expiresAt must be in the future";
      return ctx.list("SitePermission").some((s) => s.profileId === p.profileId && s.origin === p.origin && s.permission === p.permission)
        ? "The site already has this permission set; use update-site-permission"
        : undefined;
    },
  },
  {
    apiName: "update-site-permission",
    kind: "modify",
    objectType: "SitePermission",
    displayName: "Change Site Permission",
    description: "Changes a site permission setting or its expiry.",
    params: ["setting", "expiresAt"],
    // The permission kind is only known from the stored record; be conservative and treat "allow" as personal data.
    consent: (p) => ({ reversible: true, impactScope: p.setting === "allow" ? "external" : "self", externalTransmission: p.setting === "allow", personalData: p.setting === "allow" }),
  },
  {
    apiName: "revoke-site-permission",
    kind: "delete",
    objectType: "SitePermission",
    displayName: "Reset Site Permission",
    description: "Removes a site permission so the site asks again.",
  },
];

export const userOntologySpec: OntologySpec = { objects, externals, links, actions };
