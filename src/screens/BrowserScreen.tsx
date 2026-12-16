// ブラウザ: address bar (URL or search words), the page of the active tab,
// reload, bookmark star, save page (download), site settings for the page.
// Pages are shown by the OS WebView of the Tauri shell; this build keeps
// external egress off, so remote page content is not fetched.
import { useOsdkFunction, useOsdkObjects } from "@osdk/react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  Bookmark,
  BookmarkFolder,
  HistoryEntry,
  Tab,
  addBookmark,
  bookmarksInFolder,
  deleteBookmark,
  recordHistoryVisit,
  startDownload,
  updateBookmark,
  updateHistoryEntry,
} from "@burauza/osdk";
import { titleFor, useBrowser } from "../App.js";
import { FOLDER_BAR, FOLDER_MOBILE, NEW_TAB_URL, hostOfUrl, toUrl } from "../osdk/burauza.js";
import { useAwai } from "../ui/AwaiContext.js";
import { newId, nowIso, useRunAction } from "../ui/useRunAction.js";

/** An address handed over by another app (or at launch); `nonce` makes a repeat count. */
export interface OpenRequest {
  readonly text: string;
  readonly nonce: number;
}

export function BrowserScreen({ request }: { request?: OpenRequest }) {
  const { windowId, navigate, incognito, go } = useBrowser();
  const { openApp, setStatus } = useAwai();
  const tabs = useOsdkObjects(Tab, { where: { windowId: { $eq: windowId ?? "-" } } });
  const open = (tabs.data ?? []).filter((t) => t.state !== "closed");
  const active = open.find((t) => t.active === true);
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(false);
  const listId = useId();
  const handed = useRef(0);

  useEffect(() => {
    if (!request || handed.current === request.nonce || !windowId) return;
    handed.current = request.nonce;
    const url = toUrl(request.text);
    if (url) void navigate(url);
    else setText(request.text);
  }, [request, navigate, windowId]);

  useEffect(() => {
    if (!editing) setText(active && active.url !== NEW_TAB_URL ? (active.url ?? "") : "");
  }, [active?.url, editing]); // eslint-disable-line react-hooks/exhaustive-deps

  const term = editing ? text.trim() : "";
  const matches = useOsdkObjects(HistoryEntry, {
    where: { $or: [{ url: { $containsAllTermsInOrder: term || "-" } }, { title: { $containsAllTermsInOrder: term || "-" } }] },
    orderBy: { visitedAt: "desc" },
    pageSize: 20,
    enabled: term.length > 0,
  });
  const suggestions = term ? [...new Map((matches.data ?? []).map((m) => [m.url, m])).values()].slice(0, 5) : [];

  async function submit(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setEditing(false);
    const url = toUrl(value);
    if (url) {
      await navigate(url);
      return;
    }
    // Search words go to the Kensaku app, which owns search.
    await openApp({ app: "kensaku", objectType: "SearchQuery", text: value });
  }

  return (
    <section className="awai-stack" aria-labelledby="browser-title">
      <h1 id="browser-title" className="awai-sr-only">
        ブラウザ
      </h1>
      <form role="search" onSubmit={submit} className="app-search-form">
        <div className="awai-search" data-incognito={incognito}>
          <label htmlFor="address" className="awai-sr-only">
            アドレスまたは検索する言葉
          </label>
          <input
            id="address"
            type="text"
            inputMode="url"
            role="combobox"
            aria-expanded={suggestions.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            autoComplete="off"
            enterKeyHint="go"
            placeholder={incognito ? "シークレット: アドレスか言葉を入力" : "アドレスか言葉を入力"}
            value={text}
            onFocus={() => setEditing(true)}
            onBlur={() => setTimeout(() => setEditing(false), 150)}
            onChange={(e) => {
              setEditing(true);
              setText(e.target.value);
            }}
          />
          <button type="button" className="awai-button awai-button--text app-compact" onClick={() => go("tabs")} aria-label={`タブ ${open.length}個`}>
            <span className="app-tabcount" aria-hidden="true">
              {open.length}
            </span>
          </button>
        </div>
        {suggestions.length > 0 ? (
          <ul id={listId} role="listbox" aria-label="候補" className="app-suggestions awai-card">
            {suggestions.map((s) => (
              <li
                key={s.entryId}
                role="option"
                aria-selected={false}
                className="app-suggestion"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setEditing(false);
                  void navigate(s.url ?? NEW_TAB_URL, s.title);
                }}
              >
                <span className="app-grow">{s.title ?? s.url}</span>
                <span className="awai-caption awai-muted">{hostOfUrl(s.url ?? "")}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </form>
      {incognito ? <p className="awai-status">シークレット ウィンドウです。閲覧履歴は残りません。</p> : null}
      {!active ? (
        <p className="awai-muted">開いているタブがありません。「タブ」から新しいタブを開いてください。</p>
      ) : active.url === NEW_TAB_URL ? (
        <NewTabPage />
      ) : (
        <PageView tabId={active.tabId} url={active.url ?? ""} title={active.title ?? ""} onError={(m) => setStatus(m)} />
      )}
    </section>
  );
}

function NewTabPage() {
  const { navigate } = useBrowser();
  const { openApp } = useAwai();
  const bar = useOsdkFunction(bookmarksInFolder, { params: { folderId: FOLDER_BAR, recursive: false }, dependsOn: [Bookmark] });
  const keys = (bar.data ?? []).map((b) => String(b.$primaryKey));
  const marks = useOsdkObjects(Bookmark, { where: { bookmarkId: { $in: keys.length ? keys : ["-"] } }, orderBy: { position: "asc" } });
  const recent = useOsdkObjects(HistoryEntry, { where: { url: { $ne: NEW_TAB_URL } }, orderBy: { visitedAt: "desc" }, pageSize: 6 });
  return (
    <div className="awai-stack">
      <h2 className="awai-heading">新しいタブ</h2>
      <button type="button" className="awai-button awai-button--tonal" onClick={() => void openApp({ app: "kensaku", objectType: "SearchQuery" })}>
        検索アプリで探す
      </button>
      <section aria-label="ブックマークバー">
        <h3 className="awai-heading">ブックマークバー</h3>
        {(marks.data ?? []).length === 0 ? (
          <p className="awai-muted awai-caption">まだありません。</p>
        ) : (
          <ul className="app-tiles">
            {(marks.data ?? []).map((b) => (
              <li key={b.bookmarkId}>
                <button type="button" className="app-tile awai-card" onClick={() => void navigate(b.url ?? NEW_TAB_URL, b.title)}>
                  {b.title}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section aria-label="最近見たページ">
        <h3 className="awai-heading">最近見たページ</h3>
        <ul className="app-list">
          {(recent.data ?? []).map((h) => (
            <li key={h.entryId}>
              <button type="button" className="awai-button awai-button--text app-left" onClick={() => void navigate(h.url ?? NEW_TAB_URL, h.title)}>
                {h.title ?? h.url}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function PageView({ tabId, url, title, onError }: { tabId: string; url: string; title: string; onError: (m: string) => void }) {
  const { profileId, go } = useBrowser();
  const { setStatus } = useAwai();
  const marks = useOsdkObjects(Bookmark, { where: { $and: [{ profileId: { $eq: profileId } }, { url: { $eq: url } }] } });
  const folders = useOsdkObjects(BookmarkFolder, { where: { profileId: { $eq: profileId } }, orderBy: { position: "asc" } });
  const visits = useOsdkObjects(HistoryEntry, { where: { $and: [{ tabId: { $eq: tabId } }, { url: { $eq: url } }] }, orderBy: { visitedAt: "desc" } });
  const add = useRunAction(addBookmark);
  const edit = useRunAction(updateBookmark);
  const remove = useRunAction(deleteBookmark);
  const visit = useRunAction(recordHistoryVisit);
  const revisit = useRunAction(updateHistoryEntry);
  const download = useRunAction(startDownload);
  const [folder, setFolder] = useState(FOLDER_MOBILE);
  const mark = marks.data?.[0];
  const host = hostOfUrl(url);

  async function reload() {
    const last = visits.data?.[0];
    const r = last
      ? await revisit.run({ objectToModifyParameter: last.entryId, visitCount: Number(last.visitCount ?? 1) + 1, visitedAt: nowIso() })
      : await visit.run({ entryId: newId("visit"), profileId, tabId, url, title, transition: "reload", visitedAt: nowIso() });
    if (r.ok) setStatus("再読み込みしました。");
    else if (!r.cancelled) onError(r.message ?? "");
  }

  async function toggleMark() {
    if (mark) {
      const r = await remove.run({ objectToDeleteParameter: mark.bookmarkId });
      if (r.ok) setStatus("ブックマークから外しました。");
      else onError(r.message ?? "");
      return;
    }
    const r = await add.run({ bookmarkId: newId("bm"), profileId, folderId: folder, title: titleFor(url, title), url });
    if (r.ok) setStatus("ブックマークに入れました。");
    else onError(r.message ?? "");
  }

  async function save() {
    const name = (() => {
      try {
        const last = new URL(url).pathname.split("/").filter(Boolean).pop();
        return last && /\.[A-Za-z0-9]{1,8}$/.test(last) ? decodeURIComponent(last) : `${host ?? "page"}.html`;
      } catch {
        return "page.html";
      }
    })();
    const r = await download.run({ downloadId: newId("dl"), profileId, sourceUrl: url, fileName: name, mimeType: "text/html", dangerVerdict: "unknown" });
    if (r.ok) setStatus(`「${name}」のダウンロードを始めました。外部通信が止められている間は待機します。`);
    else onError(r.message ?? "");
  }

  return (
    <article className="awai-stack" aria-labelledby="page-title">
      <div className="awai-card">
        <h2 id="page-title" className="awai-heading">
          {title || host || url}
        </h2>
        <p className="awai-caption awai-muted app-url">{url}</p>
        <p className="awai-caption">
          この端末では外部への通信が止められているため、ページの中身は読み込みません（Green-Cross）。ブックマーク・履歴・ダウンロードはこの端末に保存されます。
        </p>
      </div>
      <div className="app-row">
        <button type="button" className="awai-button awai-button--tonal app-compact" onClick={() => void reload()}>
          再読み込み
        </button>
        <button type="button" className="awai-button awai-button--tonal app-compact" aria-pressed={!!mark} onClick={() => void toggleMark()}>
          {mark ? "★ ブックマーク済み" : "☆ ブックマーク"}
        </button>
        <button type="button" className="awai-button awai-button--tonal app-compact" onClick={() => void save()}>
          このページを保存
        </button>
        {host ? (
          <button type="button" className="awai-button awai-button--text app-compact" onClick={() => go("settings")}>
            サイトの設定
          </button>
        ) : null}
      </div>
      {mark ? (
        <div className="awai-field">
          <label htmlFor="mark-title">ブックマークの名前</label>
          <input
            id="mark-title"
            defaultValue={mark.title}
            maxLength={512}
            onBlur={async (e) => {
              const t = e.target.value.trim();
              if (t && t !== mark.title) {
                const r = await edit.run({ objectToModifyParameter: mark.bookmarkId, title: t, lastVisitedAt: nowIso() });
                if (r.ok) setStatus("ブックマークの名前を変えました。");
                else onError(r.message ?? "");
              }
            }}
          />
        </div>
      ) : (
        <div className="awai-field">
          <label htmlFor="mark-folder">ブックマークを入れるフォルダ</label>
          <select id="mark-folder" value={folder} onChange={(e) => setFolder(e.target.value)}>
            {(folders.data ?? []).map((f) => (
              <option key={f.folderId} value={f.folderId}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </article>
  );
}
