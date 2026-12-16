// タブ: every open window with its tabs (Function `openTabs`); switch, pin,
// mute, move, close; new tab / window / incognito window; recently closed.
import { useOsdkFunction, useOsdkObject, useOsdkObjects } from "@osdk/react";
import {
  BrowserWindow,
  Tab,
  closeTab,
  closeWindow,
  forgetTab,
  forgetWindow,
  openTab,
  openTabs,
  openWindow,
  updateTab,
  updateWindow,
} from "@burauza/osdk";
import { useBrowser } from "../App.js";
import { NEW_TAB_URL } from "../osdk/burauza.js";
import { useAwai } from "../ui/AwaiContext.js";
import { newId, nowIso, useRunAction, type RunResult } from "../ui/useRunAction.js";

const WINDOW_STATE: Record<string, string> = { open: "表示中", minimized: "最小化", maximized: "最大化", fullscreen: "全画面", closed: "閉じた" };

function useReport() {
  const { setStatus } = useAwai();
  return (r: RunResult, ok: string) => setStatus(r.ok ? ok : (r.message ?? "操作できませんでした。"));
}

export function TabsScreen() {
  const { profileId, windowId, setWindowId, openInNewTab } = useBrowser();
  const report = useReport();
  const windows = useOsdkObjects(BrowserWindow, { where: { profileId: { $eq: profileId } }, orderBy: { openedAt: "asc" } });
  const open = (windows.data ?? []).filter((w) => w.state !== "closed");
  const closed = (windows.data ?? []).filter((w) => w.state === "closed");
  const newWindow = useRunAction(openWindow);
  const addTab = useRunAction(openTab);

  async function makeWindow(kind: "normal" | "incognito") {
    const id = newId("window");
    const r = await newWindow.run({ windowId: id, profileId, kind, focused: true });
    if (r.ok) {
      setWindowId(id);
      await addTab.run({ tabId: newId("tab"), windowId: id, profileId, url: NEW_TAB_URL, title: "新しいタブ", position: 0, active: true });
    }
    report(r, kind === "incognito" ? "シークレット ウィンドウを開きました。" : "新しいウィンドウを開きました。");
  }

  return (
    <section className="awai-stack" aria-labelledby="tabs-title">
      <h1 id="tabs-title" className="awai-heading">
        タブ
      </h1>
      <div className="app-row">
        <button type="button" className="awai-button awai-button--primary app-compact" onClick={async () => void ((await openInNewTab(NEW_TAB_URL)) && report({ ok: true }, "新しいタブを開きました。"))}>
          新しいタブ
        </button>
        <button type="button" className="awai-button awai-button--tonal app-compact" onClick={() => void makeWindow("normal")}>
          新しいウィンドウ
        </button>
        <button type="button" className="awai-button awai-button--tonal app-compact" onClick={() => void makeWindow("incognito")}>
          シークレット ウィンドウ
        </button>
      </div>
      {open.map((w) => (
        <WindowSection key={w.windowId} windowId={w.windowId} current={w.windowId === windowId} otherWindows={open.filter((x) => x.windowId !== w.windowId).map((x) => x.windowId)} />
      ))}
      <RecentlyClosed closedWindowIds={closed.map((w) => w.windowId)} />
    </section>
  );
}

function WindowSection({ windowId, current, otherWindows }: { windowId: string; current: boolean; otherWindows: string[] }) {
  const { profileId, setWindowId, go } = useBrowser();
  const report = useReport();
  const { object: w } = useOsdkObject(BrowserWindow, windowId);
  const tabs = useOsdkFunction(openTabs, { params: { profileId, windowId }, dependsOn: [Tab, BrowserWindow] });
  const keys = (tabs.data ?? []).map((t) => String(t.$primaryKey));
  const update = useRunAction(updateWindow);
  const close = useRunAction(closeWindow);
  if (!w) return null;
  const label = w.kind === "incognito" ? "シークレット ウィンドウ" : "ウィンドウ";
  return (
    <section className="awai-card" aria-label={`${label}（タブ ${keys.length}個）`}>
      <div className="app-row">
        <h2 className="awai-heading app-grow">
          {label}
          {current ? "（使用中）" : ""}
          <span className="awai-caption awai-muted"> · {WINDOW_STATE[w.state ?? "open"]}</span>
        </h2>
        {!current ? (
          <button
            type="button"
            className="awai-button awai-button--text app-compact"
            onClick={async () => {
              const r = await update.run({ objectToModifyParameter: windowId, focused: true, state: "open" });
              if (r.ok) setWindowId(windowId);
              report(r, "このウィンドウに切り替えました。");
            }}
          >
            切り替える
          </button>
        ) : null}
        <button
          type="button"
          className="awai-button awai-button--text app-compact"
          onClick={async () => report(await update.run({ objectToModifyParameter: windowId, state: w.state === "maximized" ? "open" : "maximized" }), w.state === "maximized" ? "元の大きさに戻しました。" : "最大化しました。")}
        >
          {w.state === "maximized" ? "元の大きさ" : "最大化"}
        </button>
        <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${label}を閉じる`} onClick={async () => report(await close.run({ objectToModifyParameter: windowId, closedAt: nowIso() }), "ウィンドウを閉じました。")}>
          閉じる
        </button>
      </div>
      <ul className="app-tab-grid" aria-label="タブ">
        {keys.map((k) => (
          <TabCard key={k} tabId={k} otherWindows={otherWindows} onOpen={() => go("browser")} />
        ))}
      </ul>
    </section>
  );
}

function TabCard({ tabId, otherWindows, onOpen }: { tabId: string; otherWindows: string[]; onOpen: () => void }) {
  const { setWindowId } = useBrowser();
  const report = useReport();
  const { object: t } = useOsdkObject(Tab, tabId);
  const siblings = useOsdkObjects(Tab, { where: { windowId: { $eq: t?.windowId ?? "-" } } });
  const update = useRunAction(updateTab);
  const close = useRunAction(closeTab);
  if (!t) return null;
  const name = t.title || t.url;
  async function activate() {
    for (const s of siblings.data ?? []) if (s.active === true && s.tabId !== tabId && s.state !== "closed") await update.run({ objectToModifyParameter: s.tabId, active: false });
    if (t!.active !== true) await update.run({ objectToModifyParameter: tabId, active: true });
    setWindowId(t!.windowId ?? "");
    onOpen();
  }
  return (
    <li className="app-tab-card" data-active={t.active === true}>
      <button type="button" className="app-result awai-card" onClick={() => void activate()} aria-label={`${name}を表示`}>
        <span className="app-result-title">
          {t.pinned ? "📌 " : ""}
          {name}
        </span>
        <span className="awai-caption awai-muted app-url">{t.url}</span>
      </button>
      <div className="app-row">
        <button type="button" className="awai-button awai-button--text app-compact" aria-pressed={t.pinned === true} aria-label={`${name}を${t.pinned ? "固定から外す" : "固定する"}`} onClick={async () => report(await update.run({ objectToModifyParameter: tabId, pinned: !t.pinned }), t.pinned ? "固定を外しました。" : "タブを固定しました。")}>
          {t.pinned ? "固定を外す" : "固定"}
        </button>
        <button type="button" className="awai-button awai-button--text app-compact" aria-pressed={t.muted === true} aria-label={`${name}を${t.muted ? "ミュート解除" : "ミュート"}`} onClick={async () => report(await update.run({ objectToModifyParameter: tabId, muted: !t.muted }), t.muted ? "音を出します。" : "音を消しました。")}>
          {t.muted ? "ミュート解除" : "ミュート"}
        </button>
        {otherWindows.length > 0 ? (
          <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${name}を別のウィンドウへ移す`} onClick={async () => report(await update.run({ objectToModifyParameter: tabId, windowId: otherWindows[0], active: false }), "別のウィンドウへ移しました。")}>
            別のウィンドウへ
          </button>
        ) : null}
        <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${name}を閉じる`} onClick={async () => report(await close.run({ objectToModifyParameter: tabId, closedAt: nowIso() }), "タブを閉じました。")}>
          閉じる
        </button>
      </div>
    </li>
  );
}

function RecentlyClosed({ closedWindowIds }: { closedWindowIds: string[] }) {
  const { profileId, openInNewTab } = useBrowser();
  const report = useReport();
  const tabs = useOsdkObjects(Tab, { where: { $and: [{ profileId: { $eq: profileId } }, { state: { $eq: "closed" } }] }, orderBy: { closedAt: "desc" } });
  const forget = useRunAction(forgetTab);
  const forgetW = useRunAction(forgetWindow);
  const closed = tabs.data ?? [];
  if (closed.length === 0 && closedWindowIds.length === 0) return null;
  return (
    <section className="awai-card" aria-label="最近閉じたもの">
      <h2 className="awai-heading">最近閉じたタブ</h2>
      <ul className="app-list">
        {closed.map((t) => (
          <li key={t.tabId} className="app-row">
            <span className="app-grow">{t.title || t.url}</span>
            <button
              type="button"
              className="awai-button awai-button--text app-compact"
              aria-label={`${t.title || t.url}を開き直す`}
              onClick={async () => {
                if (await openInNewTab(t.url ?? NEW_TAB_URL, t.title)) report(await forget.run({ objectToDeleteParameter: t.tabId }), "タブを開き直しました。");
              }}
            >
              開き直す
            </button>
            <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${t.title || t.url}を一覧から消す`} onClick={async () => report(await forget.run({ objectToDeleteParameter: t.tabId }), "一覧から消しました。")}>
              消す
            </button>
          </li>
        ))}
      </ul>
      {closedWindowIds.length > 0 ? (
        <button type="button" className="awai-button awai-button--text" onClick={async () => {
          for (const id of closedWindowIds) report(await forgetW.run({ objectToDeleteParameter: id }), "閉じたウィンドウを一覧から消しました。");
        }}>
          閉じたウィンドウを一覧から消す（{closedWindowIds.length}）
        </button>
      ) : null}
    </section>
  );
}
