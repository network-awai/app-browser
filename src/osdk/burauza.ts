// Burauza wiring: this repo's ontology spec, effects, Functions and generated
// metadata bound into the on-device engine, plus first-start setup and an
// optional synthetic sample, both written through the OSDK client.
import type { Client } from "@osdk/client";
import {
  Bookmark,
  addBookmark,
  createBookmarkFolder,
  createProfile,
  grantSitePermission,
  openTab,
  openWindow,
  recordHistoryVisit,
  startDownload,
  updateDownload,
} from "@burauza/osdk";
import metadata from "../../osdk/ontology-metadata.json";
import { effects } from "../../osdk/effects.mts";
import { bookmarksInFolder, downloads, historyByDate, historyBySite, openTabs } from "../../osdk/functions.mts";
import { userOntologySpec } from "../../osdk/ontology-spec.mts";
import { LocalOntologyEngine, type FunctionImpl, type KeyValueStore } from "./localEngine.js";

export const STORAGE_KEY = "network.awai.burauza:ontology";
export const PROFILE_ID = "profile-default";
export const WINDOW_ID = "window-main";
export const NEW_TAB_URL = "awai://newtab";
export const FOLDER_BAR = "folder-bar";
export const FOLDER_OTHER = "folder-other";
export const FOLDER_MOBILE = "folder-mobile";

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

export const burauzaFunctions: Record<string, FunctionImpl> = {
  openTabs: (r, p) => openTabs(r, { profileId: String(p.profileId ?? ""), ...(str(p.windowId) ? { windowId: str(p.windowId) } : {}) }),
  bookmarksInFolder: (r, p) => bookmarksInFolder(r, { folderId: String(p.folderId ?? ""), recursive: p.recursive === true }),
  historyByDate: (r, p) => historyByDate(r, { profileId: String(p.profileId ?? ""), from: String(p.from ?? ""), to: String(p.to ?? "") }),
  historyBySite: (r, p) =>
    historyBySite(r, { profileId: String(p.profileId ?? ""), siteHost: String(p.siteHost ?? ""), ...(typeof p.limit === "number" ? { limit: p.limit } : {}) }),
  downloads: (r, p) => downloads(r, { profileId: String(p.profileId ?? ""), ...(str(p.state) ? { state: str(p.state) } : {}) }),
};

const REASONS: Array<[RegExp, string]> = [
  [/KOTOBA-164 consent/, "外部に送る前の同意が必要です。"],
  [/Green-Cross/, "外部への送信は止められています。"],
  [/Credential Cards/, "パスワードや鍵のような秘密の情報は入れられません。"],
  [/must not be empty|Missing required parameter/, "必要な項目が空です。"],
  [/exceeds (\d+) characters/, "文字数が多すぎます。"],
  [/has an invalid format/, "アドレスの形式が正しくありません。"],
  [/must be one of/, "選べない値です。"],
  [/Duplicate .* primary key/, "同じものがすでにあります。"],
  [/This page is already bookmarked/, "このページはもうこのフォルダにあります。"],
  [/Only one profile can be the default/, "いつも使うプロフィールは1つだけです。"],
  [/The default profile cannot be removed/, "いつも使うプロフィールは削除できません。"],
  [/Incognito visits are never recorded/, "シークレットの閲覧は履歴に残しません。"],
  [/Dangerous downloads are blocked/, "危険なファイルなのでダウンロードを止めました。"],
  [/Downloads are blocked for this site/, "このサイトからのダウンロードは止められています。"],
  [/fileName must not contain a path/, "ファイル名にフォルダの区切りは使えません。"],
  [/Only a completed download can be saved/, "ダウンロードが終わってから保存に入れられます。"],
  [/cannot change state/, "このダウンロードは変更できません。"],
  [/Only an active download can be cancelled/, "進行中のダウンロードだけ取り消せます。"],
  [/Cancel the download first/, "先にダウンロードを取り消してください。"],
  [/Empty the folder first/, "先にフォルダを空にしてください。"],
  [/Built-in folders/, "最初からあるフォルダは変更できません。"],
  [/A folder cannot move into itself/, "フォルダを自分の中には移せません。"],
  [/already has this permission set/, "このサイトにはもう設定があります。"],
  [/Close the tab first|Close the window first/, "先に閉じてください。"],
  [/closed/, "閉じたものは変更できません。"],
  [/in the future/, "未来の日時は使えません。"],
  [/not found/, "見つかりません。消された可能性があります。"],
  [/changes nothing/, "変更がありません。"],
  [/stored-state-unreadable/, "保存データを読めませんでした。データは残したまま、変更を止めています。"],
];

export function translateReason(reason: string): string {
  for (const [re, ja] of REASONS) if (re.test(reason)) return ja;
  return `操作できませんでした（${reason}）`;
}

export function createBurauzaEngine(storage?: KeyValueStore, now?: () => string) {
  return new LocalOntologyEngine({
    spec: userOntologySpec,
    effects,
    functions: burauzaFunctions,
    metadata,
    storageKey: STORAGE_KEY,
    translate: translateReason,
    ...(storage ? { storage } : {}),
    ...(now ? { now } : {}),
  });
}

/** First start: the default profile, the built-in bookmark folders, one window with a new tab. */
export async function setUpFirstStart(client: Client): Promise<void> {
  await client(createProfile).applyAction({ profileId: PROFILE_ID, displayName: "あなた", isDefault: true, syncEnabled: false });
  await client(createBookmarkFolder).applyAction({ folderId: FOLDER_BAR, profileId: PROFILE_ID, name: "ブックマークバー", kind: "bookmarksBar", position: 0 });
  await client(createBookmarkFolder).applyAction({ folderId: FOLDER_OTHER, profileId: PROFILE_ID, name: "その他のブックマーク", kind: "otherBookmarks", position: 1 });
  await client(createBookmarkFolder).applyAction({ folderId: FOLDER_MOBILE, profileId: PROFILE_ID, name: "モバイルのブックマーク", kind: "mobileBookmarks", position: 2 });
  await client(openWindow).applyAction({ windowId: WINDOW_ID, profileId: PROFILE_ID, kind: "normal", focused: true });
  await client(openTab).applyAction({ tabId: "tab-first", windowId: WINDOW_ID, profileId: PROFILE_ID, url: NEW_TAB_URL, title: "新しいタブ", position: 0, active: true });
}

const days = (n: number, hour = 9) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

/** Synthetic, PII-free sample: example.org / example.com pages, made-up names. */
export async function loadSample(client: Client): Promise<number> {
  const present = await client(Bookmark).where({ bookmarkId: { $eq: "bm-news" } }).fetchPage();
  if (present.data.length > 0) return 0;
  const steps: Array<() => Promise<unknown>> = [
    () => client(createBookmarkFolder).applyAction({ folderId: "folder-travel", profileId: PROFILE_ID, parentFolderId: FOLDER_BAR, name: "旅行", kind: "user", position: 0 }),
    () => client(createBookmarkFolder).applyAction({ folderId: "folder-recipes", profileId: PROFILE_ID, parentFolderId: FOLDER_OTHER, name: "料理", kind: "user", position: 0 }),
    () => client(addBookmark).applyAction({ bookmarkId: "bm-news", profileId: PROFILE_ID, folderId: FOLDER_BAR, title: "サンプルニュース", url: "https://news.example.org/", position: 1 }),
    () => client(addBookmark).applyAction({ bookmarkId: "bm-travel-1", profileId: PROFILE_ID, folderId: "folder-travel", title: "旅行の持ち物リスト", url: "https://example.org/travel-checklist", position: 0 }),
    () => client(addBookmark).applyAction({ bookmarkId: "bm-travel-2", profileId: PROFILE_ID, folderId: "folder-travel", title: "温泉宿の比べ方", url: "https://travel.example.com/onsen", position: 1 }),
    () => client(addBookmark).applyAction({ bookmarkId: "bm-recipe-1", profileId: PROFILE_ID, folderId: "folder-recipes", title: "簡単な味噌汁", url: "https://recipes.example.com/miso", position: 0 }),
    () => client(recordHistoryVisit).applyAction({ entryId: "h-1", profileId: PROFILE_ID, url: "https://news.example.org/", title: "サンプルニュース", transition: "typed", visitedAt: days(0, 8) }),
    () => client(recordHistoryVisit).applyAction({ entryId: "h-2", profileId: PROFILE_ID, url: "https://news.example.org/weather", title: "今日の天気（サンプル）", transition: "link", visitedAt: days(0, 9) }),
    () => client(recordHistoryVisit).applyAction({ entryId: "h-3", profileId: PROFILE_ID, url: "https://example.org/travel-checklist", title: "旅行の持ち物リスト", transition: "bookmark", visitedAt: days(1, 20) }),
    () => client(recordHistoryVisit).applyAction({ entryId: "h-4", profileId: PROFILE_ID, url: "https://travel.example.com/onsen", title: "温泉宿の比べ方", transition: "link", visitedAt: days(1, 21) }),
    () => client(recordHistoryVisit).applyAction({ entryId: "h-5", profileId: PROFILE_ID, url: "https://recipes.example.com/miso", title: "簡単な味噌汁", transition: "typed", visitedAt: days(3, 18) }),
    () => client(startDownload).applyAction({ downloadId: "dl-1", profileId: PROFILE_ID, sourceUrl: "https://example.org/files/checklist.pdf", fileName: "持ち物リスト.pdf", mimeType: "application/pdf", totalBytes: 120000, dangerVerdict: "safe" }),
    () => client(updateDownload).applyAction({ objectToModifyParameter: "dl-1", state: "completed", receivedBytes: 120000 }),
    () => client(startDownload).applyAction({ downloadId: "dl-2", profileId: PROFILE_ID, sourceUrl: "https://recipes.example.com/files/miso.png", fileName: "味噌汁.png", mimeType: "image/png", totalBytes: 480000, dangerVerdict: "safe" }),
    () => client(updateDownload).applyAction({ objectToModifyParameter: "dl-2", receivedBytes: 200000 }),
    () => client(grantSitePermission).applyAction({ permissionId: "perm-1", profileId: PROFILE_ID, origin: "https://news.example.org", permission: "notifications", setting: "block" }),
    () => client(grantSitePermission).applyAction({ permissionId: "perm-2", profileId: PROFILE_ID, origin: "https://travel.example.com", permission: "popups", setting: "ask" }),
    () => client(createProfile).applyAction({ profileId: "profile-family", displayName: "家族（サンプル）", ownerPersonId: "person-sample-1", isDefault: false, syncEnabled: false }),
  ];
  let done = 0;
  for (const step of steps) {
    try {
      await step();
      done++;
    } catch {
      // already present: skip
    }
  }
  return done;
}

/** Address bar text -> URL, or undefined when it is a search. */
export function toUrl(input: string): string | undefined {
  const t = input.trim();
  if (!t || /\s/.test(t)) return undefined;
  if (/^(https?|awai|about):/i.test(t)) return t;
  if (/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+(:\d+)?(\/.*)?$/u.test(t)) return `https://${t}`;
  return undefined;
}

export function hostOfUrl(url: string): string | undefined {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:" ? u.hostname : undefined;
  } catch {
    return undefined;
  }
}

export function originOf(url: string): string | undefined {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:" ? u.origin : undefined;
  } catch {
    return undefined;
  }
}
