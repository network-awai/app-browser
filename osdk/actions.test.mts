import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createBurauzaRuntime, createCrawlerRuntime } from "./client.mts";
import { checkConsent } from "./consent.mts";
import { crawlerOntologySpec } from "./crawler.spec.mts";
import { actionCases, crawlerCases, FIXED_NOW, fixedClock, locationConsent, seed, type ActionCase, type Step } from "./fixtures.mts";
import { userOntologySpec } from "./ontology-spec.mts";
import type { OntologyRuntime } from "./runtime.mts";

const seeded = () => {
  const runtime = createBurauzaRuntime({ now: fixedClock });
  seed(runtime);
  return runtime;
};
const apply = (runtime: OntologyRuntime, step: Step) => runtime.run(step.action, step.params, step.consent ? { consent: step.consent } : {});

function runCase(make: () => OntologyRuntime, c: ActionCase) {
  const runtime = make();
  for (const step of c.setup ?? []) {
    const r = apply(runtime, step);
    assert.equal(r.ok, true, `${step.action}: ${r.reason}`);
  }
  const ok = apply(runtime, c.valid);
  assert.equal(ok.ok, true, ok.reason);
  assert.equal(ok.receipt?.actionApiName, c.action);
  assert.equal(ok.receipt?.proposalOnly, true);
  const rejected = apply(runtime, c.invalid);
  assert.equal(rejected.ok, false);
  assert.match(rejected.reason ?? "", c.invalid.reason);
}

describe("every user action has a valid and a rejected case", () => {
  it("covers all user actions", () => {
    assert.deepEqual(actionCases.map((c) => c.action).sort(), userOntologySpec.actions.map((a) => a.apiName).sort());
  });
  for (const c of actionCases) it(c.action, () => runCase(seeded, c));
});

describe("every crawler action has a valid and a rejected case", () => {
  it("covers all crawler actions", () => {
    assert.deepEqual(crawlerCases.map((c) => c.action).sort(), crawlerOntologySpec.actions.map((a) => a.apiName).sort());
  });
  for (const c of crawlerCases) it(`crawler.${c.action}`, () => runCase(() => createCrawlerRuntime({ now: fixedClock }), c));
});

describe("browser semantics", () => {
  it("VALIDATE_AND_EXECUTE needs the VALIDATE_ONLY digest of the same payload", () => {
    const runtime = seeded();
    const params = { windowId: "win-x", profileId: "prof-1", kind: "normal" };
    const dry = runtime.validateOnly("open-window", params);
    assert.equal(dry.ok, true);
    assert.equal(runtime.get("BrowserWindow", "win-x"), undefined);
    assert.equal(runtime.execute("open-window", params).ok, false);
    assert.equal(runtime.execute("open-window", { ...params, kind: "popup" }, { validationDigest: dry.validationDigest }).ok, false);
    assert.equal(runtime.execute("open-window", params, { validationDigest: dry.validationDigest }).ok, true);
  });

  it("rejects secrets, credential keys and egressPermitted=true fail-closed", () => {
    const runtime = seeded();
    assert.match(runtime.validateOnly("update-tab", { tabId: "tab-1", cookie: "x" }).reason ?? "", /ADR-0093/);
    assert.match(runtime.validateOnly("update-tab", { tabId: "tab-1", title: ["ghp", "syntheticTest00000000000000000"].join("_") }).reason ?? "", /ADR-0093/);
    assert.match(runtime.validateOnly("update-tab", { tabId: "tab-1", egressPermitted: true }).reason ?? "", /ADR-2608130100/);
  });

  it("opening and navigating tabs records history, except in incognito", () => {
    const runtime = seeded();
    assert.ok(runtime.get("HistoryEntry", "tab-1:visit:1"));
    assert.equal(runtime.get("HistoryEntry", "tab-1:visit:1")?.siteHost, "example.org");
    assert.equal(runtime.list("HistoryEntry").some((e) => e.tabId === "tab-3"), false);
    assert.equal(runtime.run("update-tab", { tabId: "tab-1", url: "https://example.org/next" }).ok, true);
    assert.ok(runtime.get("HistoryEntry", "tab-1:visit:2"));
  });

  it("closing a window closes its tabs; forgetting it removes them", () => {
    const runtime = seeded();
    assert.equal(runtime.run("close-window", { windowId: "win-1", closedAt: FIXED_NOW }).ok, true);
    assert.deepEqual(runtime.list("Tab").filter((t) => t.windowId === "win-1").map((t) => t.state), ["closed", "closed"]);
    assert.equal(runtime.run("open-tab", { tabId: "tab-9", windowId: "win-1", profileId: "prof-1", url: "https://example.org/" }).ok, false);
    assert.equal(runtime.run("forget-window", { windowId: "win-1" }).ok, true);
    assert.equal(runtime.list("Tab").some((t) => t.windowId === "win-1"), false);
  });

  it("clear-browsing-data removes older history and finished downloads only", () => {
    const runtime = seeded();
    assert.equal(runtime.run("clear-browsing-data", { profileId: "prof-1", historyClearedBefore: "2026-12-10T00:00:00.000Z" }).ok, true);
    assert.equal(runtime.get("HistoryEntry", "hist-old"), undefined);
    assert.ok(runtime.get("HistoryEntry", "hist-news"));
    assert.equal(runtime.run("clear-browsing-data", { profileId: "prof-1", historyClearedBefore: FIXED_NOW.replace("00:00:00", "00:00:30") }).ok, true);
    assert.equal(runtime.get("Download", "dl-2"), undefined, "completed download cleared");
    assert.ok(runtime.get("Download", "dl-1"), "in-progress download kept");
  });

  it("bookmark folders cannot move into themselves", () => {
    const runtime = seeded();
    assert.equal(runtime.run("create-bookmark-folder", { folderId: "fold-child", profileId: "prof-1", parentFolderId: "fold-read", name: "Child", kind: "user" }).ok, true);
    assert.match(runtime.run("update-bookmark-folder", { folderId: "fold-read", parentFolderId: "fold-child" }).reason ?? "", /into itself/);
  });

  it("deleting a profile removes everything it owns", () => {
    const runtime = seeded();
    assert.equal(runtime.run("delete-profile", { profileId: "prof-2" }).ok, true);
    assert.equal(runtime.list("BrowserWindow").some((w) => w.profileId === "prof-2"), false);
  });

  it("dangerous downloads and path-like file names are refused", () => {
    const runtime = seeded();
    const base = { profileId: "prof-1", sourceUrl: "https://example.org/x", fileName: "x.bin" };
    assert.match(runtime.validateOnly("start-download", { ...base, downloadId: "d-a", dangerVerdict: "dangerous" }).reason ?? "", /Dangerous/);
    assert.match(runtime.validateOnly("start-download", { ...base, downloadId: "d-b", fileName: "../x.bin" }).reason ?? "", /path/);
  });
});

describe("KOTOBA-164 consent for site permissions and sync", () => {
  it("allowing a personal-data permission needs explicit per-site consent naming the origin", () => {
    const runtime = seeded();
    const params = { permissionId: "perm-cam", profileId: "prof-1", origin: "https://maps.example.org", permission: "camera", setting: "allow" };
    assert.match(runtime.validateOnly("grant-site-permission", params, { consent: { ...locationConsent, recipients: [] } }).reason ?? "", /recipients/);
    assert.match(runtime.validateOnly("grant-site-permission", params, { consent: { ...locationConsent, scope: "explicit" } }).reason ?? "", /narrower/);
    assert.match(
      runtime.validateOnly("grant-site-permission", params, { consent: { ...locationConsent, grantedAt: "2026-12-15T20:00:00.000Z" } }).reason ?? "",
      /stale/,
    );
    assert.equal(runtime.run("grant-site-permission", params, { consent: locationConsent }).ok, true);
    assert.equal(runtime.get("SitePermission", "perm-cam")?.grantedAt, FIXED_NOW);
  });
  it("blocking needs no consent; allowing notifications needs explicit consent", () => {
    const runtime = seeded();
    assert.equal(runtime.run("grant-site-permission", { permissionId: "perm-mic", profileId: "prof-1", origin: "https://example.net", permission: "microphone", setting: "block" }).ok, true);
    const notif = { reversible: true, impactScope: "external", externalTransmission: true, personalData: false } as const;
    assert.equal(checkConsent(notif, undefined, FIXED_NOW).ok, false);
  });
});
