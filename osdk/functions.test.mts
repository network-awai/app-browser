import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createBurauzaRuntime } from "./client.mts";
import { FIXED_NOW, fixedClock, seed } from "./fixtures.mts";
import { bookmarksInFolder, downloads, historyByDate, historyBySite, openTabs, QUERY_TYPES } from "./functions.mts";

const seeded = () => {
  const runtime = createBurauzaRuntime({ now: fixedClock });
  seed(runtime);
  return runtime;
};
const ids = (rows: ReadonlyArray<Record<string, unknown>>, key: string) => rows.map((r) => r[key]);
const tested = new Set<string>();

describe("Functions", () => {
  it("openTabs lists open tabs by window and position", () => {
    tested.add("openTabs");
    const r = seeded();
    assert.deepEqual(ids(openTabs(r, { profileId: "prof-1" }), "tabId"), ["tab-1", "tab-2", "tab-3"]);
    assert.deepEqual(ids(openTabs(r, { profileId: "prof-1", windowId: "win-2" }), "tabId"), ["tab-3"]);
    assert.equal(r.run("close-tab", { tabId: "tab-2", closedAt: FIXED_NOW }).ok, true);
    assert.deepEqual(ids(openTabs(r, { profileId: "prof-1", windowId: "win-1" }), "tabId"), ["tab-1"]);
    assert.deepEqual(openTabs(r, { profileId: "prof-2" }), []);
  });

  it("bookmarksInFolder lists a folder, optionally with subfolders", () => {
    tested.add("bookmarksInFolder");
    const r = seeded();
    assert.deepEqual(ids(bookmarksInFolder(r, { folderId: "fold-bar" }), "bookmarkId"), ["bm-1"]);
    assert.deepEqual(ids(bookmarksInFolder(r, { folderId: "fold-bar", recursive: true }), "bookmarkId"), ["bm-1", "bm-2"]);
    assert.deepEqual(bookmarksInFolder(r, { folderId: "fold-empty" }), []);
  });

  it("historyByDate returns visits inside [from, to), newest first", () => {
    tested.add("historyByDate");
    const r = seeded();
    const week = historyByDate(r, { profileId: "prof-1", from: "2026-12-09T00:00:00.000Z", to: "2026-12-16T00:00:00.000Z" });
    assert.deepEqual(ids(week, "entryId"), ["hist-news"]);
    const all = historyByDate(r, { profileId: "prof-1", from: "2026-01-01T00:00:00.000Z", to: "2027-01-01T00:00:00.000Z" });
    assert.equal(all[0]!.visitedAt, FIXED_NOW);
    assert.equal(all.at(-1)!.entryId, "hist-old");
  });

  it("historyBySite matches a host and its subdomains", () => {
    tested.add("historyBySite");
    const r = seeded();
    assert.deepEqual(ids(historyBySite(r, { profileId: "prof-1", siteHost: "news.example.com" }), "entryId"), ["hist-news"]);
    assert.deepEqual(ids(historyBySite(r, { profileId: "prof-1", siteHost: "example.org" }), "url").sort(), [
      "https://docs.example.org/guide",
      "https://example.org/",
      "https://example.org/old",
    ]);
    assert.equal(historyBySite(r, { profileId: "prof-1", siteHost: "example.org", limit: 1 }).length, 1);
  });

  it("downloads lists a profile's downloads, optionally by state", () => {
    tested.add("downloads");
    const r = seeded();
    assert.deepEqual(ids(downloads(r, { profileId: "prof-1" }), "downloadId").sort(), ["dl-1", "dl-2"]);
    assert.deepEqual(ids(downloads(r, { profileId: "prof-1", state: "completed" }), "downloadId"), ["dl-2"]);
    assert.deepEqual(ids(downloads(r, { profileId: "prof-1", state: "inProgress" }), "downloadId"), ["dl-1"]);
  });

  it("every declared query type has a test", () => {
    assert.deepEqual([...tested].sort(), Object.keys(QUERY_TYPES).sort());
  });
});
