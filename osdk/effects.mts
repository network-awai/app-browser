// Burauza action effects: derived fields and cascades applied in the same
// VALIDATE_AND_EXECUTE transaction as the action itself.
import { hostOf } from "./functions.mts";
import type { ActionEffect, Row, Transaction } from "./runtime.mts";

const PROFILE_OWNED = ["BrowserWindow", "Tab", "BookmarkFolder", "Bookmark", "HistoryEntry", "Download", "SitePermission"] as const;
const PRIMARY_KEYS: Record<string, string> = {
  BrowserWindow: "windowId",
  Tab: "tabId",
  BookmarkFolder: "folderId",
  Bookmark: "bookmarkId",
  HistoryEntry: "entryId",
  Download: "downloadId",
  SitePermission: "permissionId",
};

function isIncognito(tx: Transaction, windowId: unknown) {
  return tx.get("BrowserWindow", String(windowId))?.kind === "incognito";
}

function recordVisit(tx: Transaction, tab: Row, transition: string) {
  if (isIncognito(tx, tab.windowId)) return;
  const n = tx.list("HistoryEntry").filter((e) => e.tabId === tab.tabId).length + 1;
  tx.put("HistoryEntry", {
    entryId: `${String(tab.tabId)}:visit:${n}`,
    profileId: tab.profileId,
    tabId: tab.tabId,
    url: tab.url,
    ...(tab.title !== undefined ? { title: tab.title } : {}),
    ...(hostOf(tab.url) ? { siteHost: hostOf(tab.url) } : {}),
    transition,
    visitCount: 1,
    visitedAt: tx.now,
    createdAt: tx.now,
    updatedAt: tx.now,
  });
}

export const effects: Readonly<Record<string, ActionEffect>> = {
  "open-window": (p, tx, record) => {
    if (p.focused === true) {
      for (const w of tx.list("BrowserWindow")) {
        if (w.windowId !== p.windowId && w.profileId === p.profileId && w.focused === true) tx.put("BrowserWindow", { ...w, focused: false, updatedAt: tx.now });
      }
    }
    tx.put("BrowserWindow", { ...record, state: "open", openedAt: tx.now });
  },
  "close-window": (p, tx, record) => {
    tx.put("BrowserWindow", { ...record, state: "closed", focused: false });
    for (const t of tx.list("Tab")) {
      if (t.windowId === p.windowId && t.state !== "closed") tx.put("Tab", { ...t, state: "closed", active: false, closedAt: p.closedAt, updatedAt: tx.now });
    }
  },
  "forget-window": (p, tx) => {
    for (const t of tx.list("Tab").filter((x) => x.windowId === p.windowId)) tx.remove("Tab", String(t.tabId));
  },
  "open-tab": (_p, tx, record) => {
    const tab = { ...record, state: "open", openedAt: tx.now, lastActiveAt: tx.now };
    tx.put("Tab", tab);
    recordVisit(tx, tab, "typed");
  },
  "update-tab": (p, tx, record) => {
    if (p.url !== undefined && record) recordVisit(tx, record, "link");
    if (p.active === true && record) tx.put("Tab", { ...record, lastActiveAt: tx.now });
  },
  "close-tab": (_p, tx, record) => {
    tx.put("Tab", { ...record, state: "closed", active: false });
  },
  "record-history-visit": (p, tx, record) => {
    tx.put("HistoryEntry", { ...record, siteHost: p.siteHost ?? hostOf(p.url), visitCount: p.visitCount ?? 1 });
  },
  "start-download": (p, tx, record) => {
    tx.put("Download", { ...record, state: "inProgress", receivedBytes: 0, startedAt: tx.now, siteHost: p.siteHost ?? hostOf(p.sourceUrl), dangerVerdict: p.dangerVerdict ?? "unknown" });
  },
  "update-download": (p, tx, record) => {
    if ((p.state === "completed" || p.state === "failed") && p.endedAt === undefined) tx.put("Download", { ...record, endedAt: tx.now });
  },
  "cancel-download": (p, tx, record) => {
    if (p.endedAt === undefined) tx.put("Download", { ...record, endedAt: tx.now });
  },
  "grant-site-permission": (p, tx, record) => {
    if (p.setting === "allow" && p.grantedAt === undefined) tx.put("SitePermission", { ...record, grantedAt: tx.now });
  },
  "clear-browsing-data": (p, tx) => {
    const cutoff = Date.parse(String(p.historyClearedBefore));
    for (const e of tx.list("HistoryEntry")) {
      if (e.profileId === p.profileId && Date.parse(String(e.visitedAt)) < cutoff) tx.remove("HistoryEntry", String(e.entryId));
    }
    for (const d of tx.list("Download")) {
      const finished = d.state === "completed" || d.state === "cancelled" || d.state === "failed";
      if (d.profileId === p.profileId && finished && Date.parse(String(d.startedAt)) < cutoff) tx.remove("Download", String(d.downloadId));
    }
  },
  "delete-profile": (p, tx) => {
    for (const type of PROFILE_OWNED) {
      for (const row of tx.list(type).filter((r) => r.profileId === p.profileId)) tx.remove(type, String(row[PRIMARY_KEYS[type]!]));
    }
  },
};
