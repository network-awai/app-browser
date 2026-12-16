import type { Client } from "@osdk/client";
import { OsdkProvider, useOsdkObjects } from "@osdk/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type MouseEvent, type ReactNode } from "react";
import { BrowserWindow, Profile, Tab, openTab, openWindow, updateTab } from "@burauza/osdk";
import { NEW_TAB_URL, PROFILE_ID, WINDOW_ID, hostOfUrl } from "./osdk/burauza.js";
import type { LocalOntologyEngine } from "./osdk/localEngine.js";
import type { ShellHost } from "./osdk/shell.js";
import { BookmarksScreen } from "./screens/BookmarksScreen.js";
import { BrowserScreen, type OpenRequest } from "./screens/BrowserScreen.js";
import { DownloadsScreen } from "./screens/DownloadsScreen.js";
import { HistoryScreen } from "./screens/HistoryScreen.js";
import { SettingsScreen } from "./screens/SettingsScreen.js";
import { TabsScreen } from "./screens/TabsScreen.js";
import { AwaiProvider, useAwai } from "./ui/AwaiContext.js";
import { useLaunchTargets } from "./ui/useLaunchTargets.js";
import { newId, useRunAction } from "./ui/useRunAction.js";

export type Screen = "browser" | "tabs" | "bookmarks" | "history" | "downloads" | "settings";

const SCREENS: ReadonlyArray<[Screen, string]> = [
  ["browser", "ブラウザ"],
  ["tabs", "タブ"],
  ["bookmarks", "ブックマーク"],
  ["history", "履歴"],
  ["downloads", "ダウンロード"],
  ["settings", "設定"],
];

export interface BrowserState {
  readonly profileId: string;
  setProfileId(id: string): void;
  /** The focused, open window of the current profile. */
  readonly windowId: string | undefined;
  setWindowId(id: string): void;
  readonly incognito: boolean;
  /** Shows a page in the active tab (or a new tab when there is none). */
  navigate(url: string, title?: string): Promise<boolean>;
  /** Opens a page in a new tab of the current window. */
  openInNewTab(url: string, title?: string): Promise<boolean>;
  go(screen: Screen): void;
}

const Ctx = createContext<BrowserState | null>(null);

export function useBrowser(): BrowserState {
  const v = useContext(Ctx);
  if (!v) throw new Error("BrowserProvider is missing");
  return v;
}

export function titleFor(url: string, title?: string): string {
  if (title) return title;
  if (url === NEW_TAB_URL) return "新しいタブ";
  return hostOfUrl(url) ?? url;
}

export interface AppProps {
  client: Client;
  engine: LocalOntologyEngine;
  shell: ShellHost;
  initialUrl?: string;
}

export function App({ client, engine, shell, initialUrl }: AppProps) {
  return (
    <OsdkProvider client={client}>
      <AwaiProvider engine={engine} shell={shell}>
        <Workspace initialUrl={initialUrl} />
      </AwaiProvider>
    </OsdkProvider>
  );
}

function BrowserProvider({ children, screen, setScreen }: { children: ReactNode; screen: Screen; setScreen: (s: Screen) => void }) {
  const { setStatus } = useAwai();
  const profiles = useOsdkObjects(Profile, {});
  const [profileId, setProfileId] = useState(PROFILE_ID);
  const [chosenWindow, setWindowId] = useState<string | undefined>(WINDOW_ID);
  const windows = useOsdkObjects(BrowserWindow, { where: { profileId: { $eq: profileId } } });
  const open = (windows.data ?? []).filter((w) => w.state !== "closed");
  const current = open.find((w) => w.windowId === chosenWindow) ?? open.find((w) => w.focused === true) ?? open[0];
  const tabs = useOsdkObjects(Tab, { where: { windowId: { $eq: current?.windowId ?? "-" } } });
  const active = (tabs.data ?? []).find((t) => t.state !== "closed" && t.active === true);
  const update = useRunAction(updateTab);
  const create = useRunAction(openTab);
  const createWindow = useRunAction(openWindow);

  useEffect(() => {
    const ids = (profiles.data ?? []).map((p) => p.profileId);
    if (ids.length > 0 && !ids.includes(profileId)) setProfileId((profiles.data ?? []).find((p) => p.isDefault)?.profileId ?? ids[0]!);
  }, [profiles.data, profileId]);

  const ensureWindow = useCallback(async (): Promise<string | undefined> => {
    if (current) return current.windowId;
    const id = newId("window");
    const r = await createWindow.run({ windowId: id, profileId, kind: "normal", focused: true });
    if (!r.ok) {
      setStatus(r.message ?? "ウィンドウを開けませんでした。");
      return undefined;
    }
    setWindowId(id);
    return id;
  }, [createWindow, current, profileId, setStatus]);

  const openInNewTab = useCallback(
    async (url: string, title?: string) => {
      const windowId = await ensureWindow();
      if (!windowId) return false;
      const openTabs = (tabs.data ?? []).filter((t) => t.state !== "closed");
      if (active) await update.run({ objectToModifyParameter: active.tabId, active: false });
      const r = await create.run({ tabId: newId("tab"), windowId, profileId, url, title: titleFor(url, title), position: openTabs.length, active: true });
      if (!r.ok) setStatus(r.message ?? "タブを開けませんでした。");
      return r.ok;
    },
    [active, create, ensureWindow, profileId, setStatus, tabs.data, update],
  );

  const navigate = useCallback(
    async (url: string, title?: string) => {
      if (!active) return openInNewTab(url, title);
      const r = await update.run({ objectToModifyParameter: active.tabId, url, title: titleFor(url, title) });
      if (!r.ok) setStatus(r.message ?? "ページを開けませんでした。");
      return r.ok;
    },
    [active, openInNewTab, setStatus, update],
  );

  const value = useMemo<BrowserState>(
    () => ({
      profileId,
      setProfileId,
      windowId: current?.windowId,
      setWindowId,
      incognito: current?.kind === "incognito",
      navigate,
      openInNewTab,
      go: setScreen,
    }),
    [profileId, current?.windowId, current?.kind, navigate, openInNewTab, setScreen],
  );
  void screen;
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

function Workspace({ initialUrl }: { initialUrl?: string }) {
  const { status, engine } = useAwai();
  const [screen, setScreen] = useState<Screen>("browser");
  const [request, setRequest] = useState<OpenRequest | undefined>(initialUrl ? { text: initialUrl, nonce: 1 } : undefined);
  useLaunchTargets((t) => {
    if (!t.text) return;
    setScreen("browser");
    setRequest({ text: t.text, nonce: Date.now() });
  });
  useEffect(() => {
    document.title = `ブラウザ — ${SCREENS.find(([s]) => s === screen)?.[1] ?? ""}`;
  }, [screen]);
  const go = (s: Screen) => (e: MouseEvent) => {
    e.preventDefault();
    setScreen(s);
  };
  return (
    <BrowserProvider screen={screen} setScreen={setScreen}>
      <div className="awai-container">
        {engine.loadError ? (
          <p role="alert" className="awai-error">
            保存データを読めませんでした。データは消さずに残し、変更を止めています。
          </p>
        ) : null}
        <main>
          {screen === "browser" ? <BrowserScreen request={request} /> : null}
          {screen === "tabs" ? <TabsScreen /> : null}
          {screen === "bookmarks" ? <BookmarksScreen /> : null}
          {screen === "history" ? <HistoryScreen /> : null}
          {screen === "downloads" ? <DownloadsScreen /> : null}
          {screen === "settings" ? <SettingsScreen /> : null}
        </main>
        <p className="awai-status app-status" role="status" aria-live="polite">
          {status}
        </p>
        <nav className="awai-navigation" aria-label="画面">
          <ul>
            {SCREENS.map(([s, label]) => (
              <li key={s}>
                <a href={`#${s}`} aria-current={screen === s ? "page" : undefined} onClick={go(s)}>
                  <span className="awai-nav-indicator">
                    <span className="awai-nav-mark" aria-hidden="true" />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </BrowserProvider>
  );
}
