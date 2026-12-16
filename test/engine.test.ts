import { describe, expect, it } from "vitest";
import { Bookmark, HistoryEntry, SitePermission, bookmarksInFolder, downloads, grantSitePermission, historyByDate, historyBySite, openTabs, updateProfile } from "@burauza/osdk";
import { FOLDER_BAR, PROFILE_ID, WINDOW_ID, createBurauzaEngine } from "../src/osdk/burauza.js";
import { LOCAL_ORIGIN } from "../src/osdk/localEngine.js";
import { setUp } from "./harness.js";

describe("on-device ontology engine", () => {
  it("serves the generated metadata and never answers outside the ontology", async () => {
    const { engine } = await setUp();
    const meta = await engine.fetch(`${LOCAL_ORIGIN}/api/v2/ontologies/${engine.ontologyRid}/objectTypes/Bookmark/fullMetadata`);
    expect(meta.status).toBe(200);
    expect(((await meta.json()) as { objectType: { primaryKey: string } }).objectType.primaryKey).toBe("bookmarkId");
    expect((await engine.fetch("https://example.org/api/v2/ontologies")).status).toBe(404);
  });

  it("runs actions through VALIDATE_ONLY then VALIDATE_AND_EXECUTE", async () => {
    const { engine, client } = await setUp({ sample: false });
    const params = { permissionId: "perm-t", profileId: PROFILE_ID, origin: "https://example.org", permission: "popups", setting: "block" } as const;
    expect((await client(grantSitePermission).applyAction(params, { $validateOnly: true })).result).toBe("VALID");
    await client(grantSitePermission).applyAction(params);
    expect((await client(SitePermission).fetchOne("perm-t")).setting).toBe("block");
    const modes = engine.auditLog.filter((a) => a.actionApiName === "grant-site-permission").map((a) => a.mode);
    expect(modes).toEqual(expect.arrayContaining(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]));
  });

  it("refuses to allow camera or turn on sync without KOTOBA-164 consent", async () => {
    const { engine, client } = await setUp({ sample: false });
    const allow = { permissionId: "perm-cam", profileId: PROFILE_ID, origin: "https://example.org", permission: "camera", setting: "allow" } as const;
    await expect(client(grantSitePermission).applyAction(allow)).rejects.toThrow();
    expect(engine.runtime.list("SitePermission").length).toBe(0);
    engine.grantConsent("grant-site-permission", { scope: "explicitRecipient", purpose: "test", recipients: ["https://example.org"] });
    await client(grantSitePermission).applyAction(allow);
    expect(engine.runtime.list("SitePermission").length).toBe(1);
    await expect(client(updateProfile).applyAction({ objectToModifyParameter: PROFILE_ID, syncEnabled: true })).rejects.toThrow();
  });

  it("answers every Function through the OSDK client", async () => {
    const { client } = await setUp();
    expect((await client(openTabs).executeFunction({ profileId: PROFILE_ID, windowId: WINDOW_ID })).map((t) => t.$primaryKey)).toEqual(["tab-first"]);
    expect((await client(bookmarksInFolder).executeFunction({ folderId: FOLDER_BAR, recursive: true })).length).toBe(3);
    const now = new Date();
    const from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const today = await client(historyByDate).executeFunction({ profileId: PROFILE_ID, from: from.toISOString(), to: new Date(from.getTime() + 86_400_000).toISOString() });
    expect(today.map((h) => h.$primaryKey)).toEqual(expect.arrayContaining(["h-1", "h-2"]));
    expect((await client(historyBySite).executeFunction({ profileId: PROFILE_ID, siteHost: "news.example.org", limit: 50 })).length).toBe(2);
    expect((await client(downloads).executeFunction({ profileId: PROFILE_ID, state: "completed" })).map((d) => d.$primaryKey)).toEqual(["dl-1"]);
    expect((await client(Bookmark).fetchOne("bm-news")).title).toBe("サンプルニュース");
    expect((await client(HistoryEntry).where({ siteHost: { $eq: "recipes.example.com" } }).fetchPage()).data.length).toBe(1);
  });

  it("persists to the store and refuses to write over unreadable bytes", async () => {
    const { store } = await setUp();
    expect(createBurauzaEngine(store).runtime.list("Bookmark").length).toBe(4);
    const kv = new Map<string, string>([["network.awai.burauza:ontology", "{broken"]]);
    const broken = createBurauzaEngine({ getItem: (k) => kv.get(k) ?? null, setItem: (k, v) => void kv.set(k, v) });
    expect(broken.loadError).toBeTruthy();
    await expect(broken.createOsdkClient()(grantSitePermission).applyAction({ permissionId: "x", profileId: PROFILE_ID, origin: "https://example.org", permission: "popups", setting: "block" })).rejects.toThrow();
    expect(kv.get("network.awai.burauza:ontology")).toBe("{broken");
  });
});
