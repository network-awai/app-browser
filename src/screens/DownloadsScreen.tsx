// ダウンロード: newest first (Function `downloads`, filter by state); pause,
// resume, cancel, remove from the list; a finished file is handed to the Hozon
// app (保存) and opened there — Burauza never shows Hozon's screens itself.
import { useOsdkFunction, useOsdkObject } from "@osdk/react";
import { useState } from "react";
import { Download, cancelDownload, deleteDownload, downloads, updateDownload } from "@burauza/osdk";
import { useBrowser } from "../App.js";
import { useAwai } from "../ui/AwaiContext.js";
import { nowIso, useRunAction, type RunResult } from "../ui/useRunAction.js";

const STATES: ReadonlyArray<[string, string]> = [
  ["", "すべて"],
  ["inProgress", "進行中"],
  ["paused", "一時停止"],
  ["completed", "完了"],
  ["failed", "失敗"],
  ["cancelled", "取り消し"],
];
const STATE_LABEL = Object.fromEntries(STATES) as Record<string, string>;

const size = (n: unknown) => {
  const v = Number(n ?? 0);
  return v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(v / 1000))} KB`;
};

export function DownloadsScreen() {
  const { profileId } = useBrowser();
  const [state, setState] = useState("");
  const list = useOsdkFunction(downloads, { params: { profileId, ...(state ? { state } : {}) }, dependsOn: [Download] });
  const keys = (list.data ?? []).map((d) => String(d.$primaryKey));
  return (
    <section className="awai-stack" aria-labelledby="dl-title">
      <h1 id="dl-title" className="awai-heading">
        ダウンロード
      </h1>
      <div className="app-chips" role="group" aria-label="状態でしぼる">
        {STATES.map(([v, label]) => (
          <button key={v || "all"} type="button" className="app-chip" aria-pressed={state === v} data-checked={state === v} onClick={() => setState(v)}>
            {label}
          </button>
        ))}
      </div>
      {keys.length === 0 ? (
        <p className="awai-muted">ダウンロードはありません。</p>
      ) : (
        <ul className="app-list" aria-label="ダウンロード一覧">
          {keys.map((k) => (
            <DownloadRow key={k} downloadId={k} />
          ))}
        </ul>
      )}
    </section>
  );
}

function DownloadRow({ downloadId }: { downloadId: string }) {
  const { setStatus, openApp } = useAwai();
  const { object: d } = useOsdkObject(Download, downloadId);
  const update = useRunAction(updateDownload);
  const cancel = useRunAction(cancelDownload);
  const remove = useRunAction(deleteDownload);
  if (!d) return null;
  const report = (r: RunResult, ok: string) => setStatus(r.ok ? ok : (r.message ?? "操作できませんでした。"));
  const active = d.state === "inProgress" || d.state === "paused";
  const percent = d.totalBytes ? Math.round((Number(d.receivedBytes ?? 0) / Number(d.totalBytes)) * 100) : undefined;

  async function saveToHozon() {
    if (!d) return;
    const fileId = `file-from-${downloadId}`;
    // Hand the finished file to Hozon, then remember which Hozon File holds it.
    await openApp({ app: "hozon", objectType: "File", primaryKey: fileId, text: d.fileName ?? "" });
    report(await update.run({ objectToModifyParameter: downloadId, savedFileId: fileId }), `「${d.fileName}」を保存に入れました。`);
  }

  return (
    <li className="awai-card">
      <span className="app-result-title">{d.fileName}</span>
      <span className="awai-caption awai-muted">
        {STATE_LABEL[d.state ?? ""] ?? d.state} · {d.siteHost ?? ""}
        {d.totalBytes ? ` · ${size(d.totalBytes)}` : ""}
        {active && percent !== undefined ? ` · ${percent}%` : ""}
      </span>
      {active ? (
        <progress max={100} value={percent ?? 0} aria-label={`${d.fileName}の進み具合`}>
          {percent ?? 0}%
        </progress>
      ) : null}
      {d.state === "inProgress" ? <span className="awai-caption">外部通信が止められている間は待機します。</span> : null}
      <div className="app-row">
        {d.state === "inProgress" ? (
          <button type="button" className="awai-button awai-button--text app-compact" onClick={async () => report(await update.run({ objectToModifyParameter: downloadId, state: "paused" }), "一時停止しました。")}>
            一時停止
          </button>
        ) : null}
        {d.state === "paused" ? (
          <button type="button" className="awai-button awai-button--text app-compact" onClick={async () => report(await update.run({ objectToModifyParameter: downloadId, state: "inProgress" }), "再開しました。")}>
            再開
          </button>
        ) : null}
        {active ? (
          <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${d.fileName}を取り消す`} onClick={async () => report(await cancel.run({ objectToModifyParameter: downloadId, state: "cancelled", endedAt: nowIso() }), "取り消しました。")}>
            取り消す
          </button>
        ) : null}
        {d.state === "completed" && !d.savedFileId ? (
          <button type="button" className="awai-button awai-button--tonal app-compact" onClick={() => void saveToHozon()}>
            保存に入れる
          </button>
        ) : null}
        {d.savedFileId ? (
          <button type="button" className="awai-button awai-button--tonal app-compact" onClick={() => void openApp({ app: "hozon", objectType: "File", primaryKey: d.savedFileId! })}>
            保存で開く
          </button>
        ) : null}
        {!active ? (
          <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${d.fileName}を一覧から消す`} onClick={async () => report(await remove.run({ objectToDeleteParameter: downloadId }), "一覧から消しました。保存したファイルは残ります。")}>
            一覧から消す
          </button>
        ) : null}
      </div>
    </li>
  );
}
