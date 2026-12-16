// ブックマーク: folders (built-in and your own, nested), the bookmarks of a
// folder (Function `bookmarksInFolder`, optionally with subfolders), add,
// rename, move and delete.
import { useOsdkFunction, useOsdkObject, useOsdkObjects } from "@osdk/react";
import { useState } from "react";
import {
  Bookmark,
  BookmarkFolder,
  addBookmark,
  bookmarksInFolder,
  createBookmarkFolder,
  deleteBookmark,
  deleteBookmarkFolder,
  updateBookmark,
  updateBookmarkFolder,
} from "@burauza/osdk";
import { useBrowser } from "../App.js";
import { NEW_TAB_URL, toUrl } from "../osdk/burauza.js";
import { useAwai } from "../ui/AwaiContext.js";
import { ConfirmDialog } from "../ui/ConsentDialog.js";
import { newId, nowIso, useRunAction, type RunResult } from "../ui/useRunAction.js";

export function BookmarksScreen() {
  const { profileId } = useBrowser();
  const { setStatus } = useAwai();
  const folders = useOsdkObjects(BookmarkFolder, { where: { profileId: { $eq: profileId } }, orderBy: { position: "asc" } });
  const all = folders.data ?? [];
  const [folderId, setFolderId] = useState<string | null>(null);
  const [recursive, setRecursive] = useState(false);
  const current = all.find((f) => f.folderId === folderId);
  const report = (r: RunResult, ok: string) => setStatus(r.ok ? ok : (r.message ?? "操作できませんでした。"));
  const createFolder = useRunAction(createBookmarkFolder);
  const renameFolder = useRunAction(updateBookmarkFolder);
  const removeFolder = useRunAction(deleteBookmarkFolder);
  const [newFolder, setNewFolder] = useState("");
  const [confirming, setConfirming] = useState(false);

  if (!current) {
    const roots = all.filter((f) => f.kind !== "user");
    return (
      <section className="awai-stack" aria-labelledby="bm-title">
        <h1 id="bm-title" className="awai-heading">
          ブックマーク
        </h1>
        <ul className="app-list">
          {roots.map((f) => (
            <li key={f.folderId}>
              <button type="button" className="app-result awai-card" onClick={() => setFolderId(f.folderId)}>
                <span className="app-result-title">📁 {f.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const parent = all.find((f) => f.folderId === current.parentFolderId);
  const children = all.filter((f) => f.parentFolderId === current.folderId);
  const moveTargets = all.filter((f) => f.folderId !== current.folderId && f.folderId !== current.parentFolderId);
  return (
    <section className="awai-stack" aria-labelledby="bm-title">
      <div className="app-row">
        <button type="button" className="awai-button awai-button--text app-compact" onClick={() => setFolderId(parent?.folderId ?? null)}>
          ← {parent ? parent.name : "ブックマーク"}
        </button>
      </div>
      <h1 id="bm-title" className="awai-heading">
        📁 {current.name}
      </h1>
      {current.kind === "user" ? (
        <div className="awai-card">
          <div className="awai-field">
            <label htmlFor="folder-name">フォルダの名前</label>
            <input
              id="folder-name"
              defaultValue={current.name}
              key={current.folderId}
              maxLength={256}
              onBlur={async (e) => {
                const n = e.target.value.trim();
                if (n && n !== current.name) report(await renameFolder.run({ objectToModifyParameter: current.folderId, name: n }), "フォルダの名前を変えました。");
              }}
            />
          </div>
          <div className="app-row">
            <label htmlFor="folder-move" className="awai-sr-only">
              移す先のフォルダ
            </label>
            <select id="folder-move" defaultValue="">
              <option value="" disabled>
                移す先を選ぶ
              </option>
              {moveTargets.map((f) => (
                <option key={f.folderId} value={f.folderId}>
                  {f.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="awai-button awai-button--text app-compact"
              onClick={async () => {
                const target = (document.getElementById("folder-move") as HTMLSelectElement).value;
                if (target) report(await renameFolder.run({ objectToModifyParameter: current.folderId, parentFolderId: target }), "フォルダを移しました。");
              }}
            >
              フォルダを移す
            </button>
            <button type="button" className="awai-button awai-button--text app-compact" onClick={() => setConfirming(true)}>
              フォルダを削除
            </button>
          </div>
        </div>
      ) : null}
      {children.length > 0 ? (
        <ul className="app-list" aria-label="フォルダ">
          {children.map((f) => (
            <li key={f.folderId}>
              <button type="button" className="app-result awai-card" onClick={() => setFolderId(f.folderId)}>
                <span className="app-result-title">📁 {f.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <label>
        <input type="checkbox" checked={recursive} onChange={(e) => setRecursive(e.target.checked)} />
        中のフォルダのブックマークも表示
      </label>
      <FolderBookmarks folderId={current.folderId} recursive={recursive} />
      <AddBookmark folderId={current.folderId} />
      <form
        className="app-row"
        onSubmit={async (e) => {
          e.preventDefault();
          const r = await createFolder.run({ folderId: newId("folder"), profileId, parentFolderId: current.folderId, name: newFolder.trim(), kind: "user", position: children.length });
          report(r, `フォルダ「${newFolder}」を作りました。`);
          if (r.ok) setNewFolder("");
        }}
      >
        <label htmlFor="new-folder" className="awai-sr-only">
          新しいフォルダの名前
        </label>
        <input id="new-folder" placeholder="新しいフォルダ" value={newFolder} onChange={(e) => setNewFolder(e.target.value)} required maxLength={256} />
        <button type="submit" className="awai-button awai-button--tonal app-compact">
          フォルダを作る
        </button>
      </form>
      {confirming ? (
        <ConfirmDialog
          title={`「${current.name}」を削除しますか？`}
          detail="空のフォルダだけ削除できます。"
          confirmLabel="削除"
          onAnswer={async (ok) => {
            setConfirming(false);
            if (!ok) return;
            const r = await removeFolder.run({ objectToDeleteParameter: current.folderId });
            report(r, "フォルダを削除しました。");
            if (r.ok) setFolderId(parent?.folderId ?? null);
          }}
        />
      ) : null}
    </section>
  );
}

function FolderBookmarks({ folderId, recursive }: { folderId: string; recursive: boolean }) {
  const list = useOsdkFunction(bookmarksInFolder, { params: { folderId, recursive }, dependsOn: [Bookmark, BookmarkFolder] });
  const keys = (list.data ?? []).map((b) => String(b.$primaryKey));
  if (keys.length === 0) return <p className="awai-muted">このフォルダにはブックマークがありません。</p>;
  return (
    <ul className="app-list" aria-label="ブックマーク">
      {keys.map((k) => (
        <BookmarkRow key={k} bookmarkId={k} />
      ))}
    </ul>
  );
}

function BookmarkRow({ bookmarkId }: { bookmarkId: string }) {
  const { navigate, go, profileId } = useBrowser();
  const { setStatus } = useAwai();
  const { object: b } = useOsdkObject(Bookmark, bookmarkId);
  const folders = useOsdkObjects(BookmarkFolder, { where: { profileId: { $eq: profileId } } });
  const edit = useRunAction(updateBookmark);
  const del = useRunAction(deleteBookmark);
  const [editing, setEditing] = useState(false);
  if (!b) return null;
  const report = (r: RunResult, ok: string) => setStatus(r.ok ? ok : (r.message ?? "操作できませんでした。"));
  return (
    <li className="awai-card">
      <button
        type="button"
        className="app-result"
        aria-label={`${b.title}を開く`}
        onClick={async () => {
          await edit.run({ objectToModifyParameter: bookmarkId, lastVisitedAt: nowIso() });
          if (await navigate(b.url ?? NEW_TAB_URL, b.title)) go("browser");
        }}
      >
        <span className="app-result-title">{b.title}</span>
        <span className="awai-caption awai-muted app-url">{b.url}</span>
      </button>
      <div className="app-row">
        <button type="button" className="awai-button awai-button--text app-compact" aria-expanded={editing} aria-label={`${b.title}を編集`} onClick={() => setEditing((v) => !v)}>
          編集
        </button>
        <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${b.title}を削除`} onClick={async () => report(await del.run({ objectToDeleteParameter: bookmarkId }), "ブックマークを削除しました。")}>
          削除
        </button>
      </div>
      {editing ? (
        <form
          className="awai-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const title = String(f.get("title") ?? "").trim();
            const url = toUrl(String(f.get("url") ?? "")) ?? "";
            const folderId = String(f.get("folder") ?? "");
            const r = await edit.run({
              objectToModifyParameter: bookmarkId,
              ...(title !== b.title ? { title } : {}),
              ...(url && url !== b.url ? { url } : {}),
              ...(folderId && folderId !== b.folderId ? { folderId } : {}),
            });
            report(r, "ブックマークを直しました。");
            if (r.ok) setEditing(false);
          }}
        >
          <div className="awai-field">
            <label htmlFor={`t-${bookmarkId}`}>名前</label>
            <input id={`t-${bookmarkId}`} name="title" defaultValue={b.title} required maxLength={512} />
          </div>
          <div className="awai-field">
            <label htmlFor={`u-${bookmarkId}`}>アドレス</label>
            <input id={`u-${bookmarkId}`} name="url" defaultValue={b.url} required maxLength={2048} />
          </div>
          <div className="awai-field">
            <label htmlFor={`f-${bookmarkId}`}>フォルダ</label>
            <select id={`f-${bookmarkId}`} name="folder" defaultValue={b.folderId}>
              {(folders.data ?? []).map((f) => (
                <option key={f.folderId} value={f.folderId}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="awai-button awai-button--tonal">
            保存する
          </button>
        </form>
      ) : null}
    </li>
  );
}

function AddBookmark({ folderId }: { folderId: string }) {
  const { profileId } = useBrowser();
  const { setStatus } = useAwai();
  const add = useRunAction(addBookmark);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  return (
    <form
      className="awai-card"
      aria-label="ブックマークを加える"
      onSubmit={async (e) => {
        e.preventDefault();
        const u = toUrl(url);
        if (!u) {
          setStatus("アドレスを確かめてください（例: example.org）。");
          return;
        }
        const r = await add.run({ bookmarkId: newId("bm"), profileId, folderId, title: title.trim(), url: u });
        setStatus(r.ok ? `「${title}」を加えました。` : (r.message ?? ""));
        if (r.ok) {
          setTitle("");
          setUrl("");
        }
      }}
    >
      <h2 className="awai-heading">ブックマークを加える</h2>
      <div className="awai-field">
        <label htmlFor="bm-new-title">名前</label>
        <input id="bm-new-title" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={512} />
      </div>
      <div className="awai-field">
        <label htmlFor="bm-new-url">アドレス</label>
        <input id="bm-new-url" value={url} onChange={(e) => setUrl(e.target.value)} required maxLength={2048} inputMode="url" placeholder="example.org" />
      </div>
      <button type="submit" className="awai-button awai-button--tonal">
        加える
      </button>
    </form>
  );
}
