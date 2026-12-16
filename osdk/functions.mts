// Burauza query types (OSDK Functions): QueryTypeV2 declarations merged into
// the generated SDK metadata by generate-sdk.mts, plus pure implementations.
import type { QueryDataType, QueryTypeV2 } from "@osdk/foundry.ontologies";

export type Row = Record<string, unknown>;
export interface ObjectReader {
  list(objectType: string): ReadonlyArray<Row>;
  get?(objectType: string, primaryKey: string): Row | undefined;
}

const FUNCTION_VERSION = "1.0.0";
const rid = (name: string) => `ri.function-registry.main.function.network-awai-app-burauza.${name}`;
const string: QueryDataType = { type: "string" };
const integer: QueryDataType = { type: "integer" };
const timestamp: QueryDataType = { type: "timestamp" };
const boolean: QueryDataType = { type: "boolean" };
const arrayOf = (apiName: string): QueryDataType => ({ type: "array", subType: { type: "object", objectApiName: apiName, objectTypeApiName: apiName } });
const q = (apiName: string, displayName: string, description: string, parameters: QueryTypeV2["parameters"], output: QueryDataType): QueryTypeV2 => ({
  apiName,
  displayName,
  description,
  parameters,
  output,
  rid: rid(apiName),
  version: FUNCTION_VERSION,
  typeReferences: {},
});

export const QUERY_TYPES: Record<string, QueryTypeV2> = {
  openTabs: q(
    "openTabs",
    "Open Tabs",
    "Tabs that are open (or discarded) in open windows, by window then position.",
    {
      profileId: { dataType: string, required: true, description: "Profile to list." },
      windowId: { dataType: string, required: false, description: "Only this window." },
    },
    arrayOf("Tab"),
  ),
  bookmarksInFolder: q(
    "bookmarksInFolder",
    "Bookmarks In Folder",
    "Bookmarks in a folder by position; recursive includes subfolders.",
    {
      folderId: { dataType: string, required: true, description: "Folder to list." },
      recursive: { dataType: boolean, required: false, description: "Include subfolders." },
    },
    arrayOf("Bookmark"),
  ),
  historyByDate: q(
    "historyByDate",
    "History By Date",
    "History entries visited in [from, to), newest first.",
    {
      profileId: { dataType: string, required: true, description: "Profile to search." },
      from: { dataType: timestamp, required: true, description: "Start (inclusive)." },
      to: { dataType: timestamp, required: true, description: "End (exclusive)." },
    },
    arrayOf("HistoryEntry"),
  ),
  historyBySite: q(
    "historyBySite",
    "History By Site",
    "History entries for one site host (subdomains included), newest first.",
    {
      profileId: { dataType: string, required: true, description: "Profile to search." },
      siteHost: { dataType: string, required: true, description: "Host such as example.org." },
      limit: { dataType: integer, required: false, description: "Maximum entries (1-500)." },
    },
    arrayOf("HistoryEntry"),
  ),
  downloads: q(
    "downloads",
    "Downloads",
    "Downloads newest first, optionally only one state.",
    {
      profileId: { dataType: string, required: true, description: "Profile to list." },
      state: { dataType: string, required: false, description: "Only downloads in this state." },
    },
    arrayOf("Download"),
  ),
};

const byString = (key: string, dir: 1 | -1 = 1) => (a: Row, b: Row) => dir * String(a[key] ?? "").localeCompare(String(b[key] ?? ""));

export function openTabs(reader: ObjectReader, args: { profileId: string; windowId?: string }): Row[] {
  const openWindows = new Map(
    reader
      .list("BrowserWindow")
      .filter((w) => w.profileId === args.profileId && w.state !== "closed")
      .map((w) => [w.windowId, w] as const),
  );
  return reader
    .list("Tab")
    .filter((t) => t.state !== "closed" && openWindows.has(t.windowId) && (args.windowId === undefined || t.windowId === args.windowId))
    .sort((a, b) => byString("windowId")(a, b) || Number(a.position ?? 0) - Number(b.position ?? 0) || byString("tabId")(a, b));
}

export function bookmarksInFolder(reader: ObjectReader, args: { folderId: string; recursive?: boolean }): Row[] {
  const folders = new Set([args.folderId]);
  if (args.recursive) {
    let grew = true;
    while (grew) {
      grew = false;
      for (const f of reader.list("BookmarkFolder")) {
        if (folders.has(String(f.parentFolderId)) && !folders.has(String(f.folderId))) {
          folders.add(String(f.folderId));
          grew = true;
        }
      }
    }
  }
  return reader
    .list("Bookmark")
    .filter((b) => folders.has(String(b.folderId)))
    .sort((a, b) => (a.folderId === b.folderId ? 0 : a.folderId === args.folderId ? -1 : b.folderId === args.folderId ? 1 : byString("folderId")(a, b)) || Number(a.position ?? 0) - Number(b.position ?? 0) || byString("bookmarkId")(a, b));
}

const newestFirst = (a: Row, b: Row) => byString("visitedAt", -1)(a, b) || byString("entryId")(a, b);

export function historyByDate(reader: ObjectReader, args: { profileId: string; from: string; to: string }): Row[] {
  const from = Date.parse(args.from);
  const to = Date.parse(args.to);
  return reader
    .list("HistoryEntry")
    .filter((e) => {
      const t = Date.parse(String(e.visitedAt));
      return e.profileId === args.profileId && t >= from && t < to;
    })
    .sort(newestFirst);
}

export function hostOf(url: unknown): string | undefined {
  try {
    return new URL(String(url)).hostname.toLowerCase();
  } catch {
    return undefined;
  }
}

export function historyBySite(reader: ObjectReader, args: { profileId: string; siteHost: string; limit?: number }): Row[] {
  const site = args.siteHost.toLowerCase().replace(/^www\./, "");
  const limit = typeof args.limit === "number" ? Math.min(500, Math.max(1, Math.trunc(args.limit))) : 100;
  return reader
    .list("HistoryEntry")
    .filter((e) => {
      const h = String(e.siteHost ?? hostOf(e.url) ?? "").toLowerCase().replace(/^www\./, "");
      return e.profileId === args.profileId && (h === site || h.endsWith(`.${site}`));
    })
    .sort(newestFirst)
    .slice(0, limit);
}

export function downloads(reader: ObjectReader, args: { profileId: string; state?: string }): Row[] {
  return reader
    .list("Download")
    .filter((d) => d.profileId === args.profileId && (args.state === undefined || d.state === args.state))
    .sort((a, b) => byString("startedAt", -1)(a, b) || byString("downloadId")(a, b));
}
