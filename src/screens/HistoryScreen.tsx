// 履歴: by day (Function `historyByDate`) or by site (Function
// `historyBySite`); open again, delete one, clear browsing data.
import { useOsdkFunction, useOsdkObject, useOsdkObjects } from "@osdk/react";
import { useMemo, useState } from "react";
import { HistoryEntry, clearBrowsingData, deleteHistoryEntry, historyByDate, historyBySite } from "@burauza/osdk";
import { useBrowser } from "../App.js";
import { NEW_TAB_URL, hostOfUrl } from "../osdk/burauza.js";
import { useAwai } from "../ui/AwaiContext.js";
import { useRunAction } from "../ui/useRunAction.js";

const toDateInput = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const CLEAR_RANGES = [
  ["all", "すべての期間"],
  ["7", "7日より前"],
  ["30", "30日より前"],
] as const;

export function cutoffFor(range: string, now = Date.now()): string {
  return range === "all" ? new Date(now).toISOString() : new Date(now - Number(range) * 86_400_000).toISOString();
}

export function HistoryScreen() {
  const { profileId } = useBrowser();
  const { setStatus } = useAwai();
  const [mode, setMode] = useState<"date" | "site">("date");
  const [day, setDay] = useState(() => toDateInput(new Date()));
  const [site, setSite] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [range, setRange] = useState<string>("all");
  const clear = useRunAction(clearBrowsingData);
  const everything = useOsdkObjects(HistoryEntry, { where: { profileId: { $eq: profileId } } });
  const hosts = useMemo(() => [...new Set((everything.data ?? []).map((e) => e.siteHost ?? hostOfUrl(e.url ?? "")).filter((h): h is string => !!h))].sort(), [everything.data]);

  const from = new Date(`${day}T00:00:00`);
  const to = new Date(from.getTime() + 86_400_000);
  const byDate = useOsdkFunction(historyByDate, { params: { profileId, from: from.toISOString(), to: to.toISOString() }, enabled: mode === "date", dependsOn: [HistoryEntry] });
  const bySite = useOsdkFunction(historyBySite, { params: { profileId, siteHost: site || hosts[0] || "-", limit: 200 }, enabled: mode === "site", dependsOn: [HistoryEntry] });
  const keys = ((mode === "date" ? byDate.data : bySite.data) ?? []).map((e) => String(e.$primaryKey));

  return (
    <section className="awai-stack" aria-labelledby="hist-title">
      <div className="app-row">
        <h1 id="hist-title" className="awai-heading app-grow">
          履歴
        </h1>
        <button type="button" className="awai-button awai-button--tonal app-compact" onClick={() => setConfirming(true)}>
          閲覧データを削除
        </button>
      </div>
      <div className="app-chips" role="group" aria-label="並べ方">
        <button type="button" className="app-chip" aria-pressed={mode === "date"} data-checked={mode === "date"} onClick={() => setMode("date")}>
          日付ごと
        </button>
        <button type="button" className="app-chip" aria-pressed={mode === "site"} data-checked={mode === "site"} onClick={() => setMode("site")}>
          サイトごと
        </button>
      </div>
      {mode === "date" ? (
        <div className="app-row">
          <button type="button" className="awai-button awai-button--text app-compact" onClick={() => setDay(toDateInput(new Date(from.getTime() - 86_400_000)))}>
            ← 前の日
          </button>
          <label htmlFor="hist-day" className="awai-sr-only">
            日付
          </label>
          <input id="hist-day" type="date" value={day} onChange={(e) => e.target.value && setDay(e.target.value)} />
          <button type="button" className="awai-button awai-button--text app-compact" onClick={() => setDay(toDateInput(to))} disabled={to.getTime() > Date.now()}>
            次の日 →
          </button>
        </div>
      ) : (
        <div className="awai-field">
          <label htmlFor="hist-site">サイト</label>
          <select id="hist-site" value={site || hosts[0] || ""} onChange={(e) => setSite(e.target.value)}>
            {hosts.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>
      )}
      {keys.length === 0 ? (
        <p className="awai-muted">{mode === "date" ? "この日の履歴はありません。" : "このサイトの履歴はありません。"}</p>
      ) : (
        <ul className="app-list" aria-label="履歴">
          {keys.map((k) => (
            <HistoryRow key={k} entryId={k} />
          ))}
        </ul>
      )}
      {confirming ? (
        <div className="app-scrim" role="presentation">
          <div className="app-dialog awai-card" role="alertdialog" aria-modal="true" aria-labelledby="clear-title">
            <h2 id="clear-title" className="awai-heading">
              閲覧データを削除
            </h2>
            <div className="awai-field">
              <label htmlFor="clear-range">期間</label>
              <select id="clear-range" value={range} onChange={(e) => setRange(e.target.value)}>
                {CLEAR_RANGES.map(([v, label]) => (
                  <option key={v} value={v}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <p className="awai-caption">閲覧履歴と終わったダウンロードの記録を削除します。ブックマークと保存したファイルは残ります。</p>
            <div className="app-row app-row--end">
              <button type="button" className="awai-button awai-button--text" onClick={() => setConfirming(false)}>
                やめる
              </button>
              <button
                type="button"
                className="awai-button awai-button--primary"
                data-destructive="true"
                onClick={async () => {
                  setConfirming(false);
                  const r = await clear.run({ objectToModifyParameter: profileId, historyClearedBefore: cutoffFor(range) });
                  setStatus(r.ok ? "閲覧データを削除しました。" : (r.message ?? ""));
                }}
              >
                削除する
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function HistoryRow({ entryId }: { entryId: string }) {
  const { navigate, go } = useBrowser();
  const { setStatus } = useAwai();
  const { object: e } = useOsdkObject(HistoryEntry, entryId);
  const del = useRunAction(deleteHistoryEntry);
  if (!e) return null;
  const time = new Date(e.visitedAt ?? "").toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const name = e.title || e.url;
  return (
    <li className="app-history-row">
      <button type="button" className="app-result awai-card" aria-label={`${name}を開く`} onClick={async () => (await navigate(e.url ?? NEW_TAB_URL, e.title)) && go("browser")}>
        <span className="app-result-title">{name}</span>
        <span className="awai-caption awai-muted">
          {time} · {e.siteHost ?? hostOfUrl(e.url ?? "")}
          {Number(e.visitCount ?? 1) > 1 ? ` · ${e.visitCount}回` : ""}
        </span>
      </button>
      <button
        type="button"
        className="awai-button awai-button--text app-compact"
        aria-label={`${name}を履歴から削除`}
        onClick={async () => {
          const r = await del.run({ objectToDeleteParameter: entryId });
          setStatus(r.ok ? "履歴から削除しました。" : (r.message ?? ""));
        }}
      >
        削除
      </button>
    </li>
  );
}
