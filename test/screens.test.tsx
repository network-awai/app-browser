import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderApp } from "./harness.js";

const nav = (name: string) => userEvent.setup().click(screen.getByRole("link", { name }));

async function openAddress(text: string) {
  const user = userEvent.setup();
  const box = await screen.findByRole("combobox", { name: "アドレスまたは検索する言葉" });
  await user.clear(box);
  await user.type(box, `${text}{Enter}`);
  return user;
}

describe("ブラウザ screen", () => {
  it("opens an address in the current tab, records history and bookmarks it", async () => {
    const { engine } = await renderApp();
    const user = await openAddress("example.org/travel-checklist");
    expect(await screen.findByRole("heading", { name: /旅行の持ち物リスト|example\.org/ })).toBeInTheDocument();
    expect(screen.getByText(/ページの中身は読み込みません/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "再読み込み" }));
    await screen.findByText("再読み込みしました。");
    await user.click(screen.getByRole("button", { name: "★ ブックマーク済み" }));
    await screen.findByText("ブックマークから外しました。");
    await user.click(await screen.findByRole("button", { name: "☆ ブックマーク" }));
    await screen.findByText("ブックマークに入れました。");
    await user.click(screen.getByRole("button", { name: "このページを保存" }));
    await screen.findByText(/ダウンロードを始めました/);
    expect(engine.runtime.list("Download").some((d) => d.fileName === "example.org.html" || d.fileName === "travel-checklist")).toBe(true);
  });

  it("suggests from history while typing", async () => {
    await renderApp();
    const user = userEvent.setup();
    await user.type(await screen.findByRole("combobox", { name: "アドレスまたは検索する言葉" }), "味噌");
    const list = await screen.findByRole("listbox", { name: "候補" });
    expect(within(list).getByRole("option", { name: /簡単な味噌汁/ })).toBeInTheDocument();
  });

  it("sends search words to the Kensaku app instead of searching itself", async () => {
    const { opened } = await renderApp();
    await openAddress("温泉 宿");
    await waitFor(() => expect(opened.at(-1)).toEqual({ app: "kensaku", objectType: "SearchQuery", text: "温泉 宿" }));
  });
});

describe("タブ screen", () => {
  it("opens, pins, closes and reopens tabs and an incognito window", async () => {
    const { engine } = await renderApp();
    await nav("タブ");
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "新しいタブ" }));
    await screen.findByText("新しいタブを開きました。");
    await nav("タブ");
    const pins = await screen.findAllByRole("button", { name: /を固定する$/ });
    await user.click(pins[0]!);
    await screen.findByText("タブを固定しました。");
    const closes = screen.getAllByRole("button", { name: /^新しいタブを閉じる$/ });
    await user.click(closes.at(-1)!);
    await screen.findByText("タブを閉じました。");
    await user.click(await screen.findByRole("button", { name: /を開き直す$/ }));
    await screen.findByText("タブを開き直しました。");
    await nav("タブ");
    await user.click(await screen.findByRole("button", { name: "シークレット ウィンドウ" }));
    await screen.findByText("シークレット ウィンドウを開きました。");
    expect(engine.runtime.list("BrowserWindow").some((w) => w.kind === "incognito")).toBe(true);
    await nav("タブ");
    await user.click(await screen.findByRole("button", { name: "シークレット ウィンドウを閉じる" }));
    await screen.findByText("ウィンドウを閉じました。");
    await user.click(await screen.findByRole("button", { name: /閉じたウィンドウを一覧から消す/ }));
    await waitFor(() => expect(engine.runtime.list("BrowserWindow").some((w) => w.kind === "incognito")).toBe(false));
  });
});

describe("ブックマーク screen", () => {
  it("walks folders, adds and edits a bookmark, makes and deletes a folder", async () => {
    const { engine } = await renderApp();
    await nav("ブックマーク");
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "📁 ブックマークバー" }));
    await user.click(await screen.findByRole("button", { name: "📁 旅行" }));
    expect(await screen.findByRole("button", { name: "温泉宿の比べ方を開く" })).toBeInTheDocument();
    await user.type(screen.getByLabelText("名前", { selector: "#bm-new-title" }), "地図");
    await user.type(screen.getByLabelText("アドレス", { selector: "#bm-new-url" }), "maps.example.org");
    await user.click(screen.getByRole("button", { name: "加える" }));
    expect(await screen.findByRole("button", { name: "地図を開く" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "地図を編集" }));
    const title = screen.getAllByLabelText("名前").find((e) => e.id.startsWith("t-"))!;
    await user.clear(title);
    await user.type(title, "地図（サンプル）");
    await user.click(screen.getByRole("button", { name: "保存する" }));
    expect(await screen.findByRole("button", { name: "地図（サンプル）を開く" })).toBeInTheDocument();
    await user.type(screen.getByRole("textbox", { name: "新しいフォルダの名前" }), "宿");
    await user.click(screen.getByRole("button", { name: "フォルダを作る" }));
    await user.click(await screen.findByRole("button", { name: "📁 宿" }));
    await user.click(await screen.findByRole("button", { name: "フォルダを削除" }));
    await user.click(within(await screen.findByRole("alertdialog")).getByRole("button", { name: "削除" }));
    await screen.findByText("フォルダを削除しました。");
    expect(engine.runtime.list("BookmarkFolder").some((f) => f.name === "宿")).toBe(false);
  });
});

describe("履歴 screen", () => {
  it("shows history by day and by site, deletes one and clears browsing data", async () => {
    const { engine } = await renderApp();
    await nav("履歴");
    const user = userEvent.setup();
    expect(await screen.findByRole("button", { name: "今日の天気（サンプル）を開く" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "← 前の日" }));
    expect(await screen.findByRole("button", { name: "温泉宿の比べ方を開く" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "サイトごと" }));
    fireEvent.change(document.getElementById("hist-site")!, { target: { value: "recipes.example.com" } });
    expect(await screen.findByRole("button", { name: "簡単な味噌汁を開く" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "簡単な味噌汁を履歴から削除" }));
    await screen.findByText("履歴から削除しました。");
    await user.click(screen.getByRole("button", { name: "閲覧データを削除" }));
    const dialog = await screen.findByRole("alertdialog", { name: "閲覧データを削除" });
    await user.click(within(dialog).getByRole("button", { name: "削除する" }));
    await screen.findByText("閲覧データを削除しました。");
    expect(engine.runtime.list("HistoryEntry").length).toBe(0);
    expect(engine.runtime.list("Bookmark").length).toBe(4);
  });
});

describe("ダウンロード screen", () => {
  it("pauses, resumes, cancels and hands a finished file to Hozon", async () => {
    const { engine, opened } = await renderApp();
    await nav("ダウンロード");
    const user = userEvent.setup();
    const list = await screen.findByRole("list", { name: "ダウンロード一覧" });
    await user.click(await within(list).findByRole("button", { name: "一時停止" }));
    await user.click(await within(list).findByRole("button", { name: "再開" }));
    await user.click(await screen.findByRole("button", { name: "味噌汁.pngを取り消す" }));
    await screen.findByText("取り消しました。");
    await user.click(screen.getByRole("button", { name: "保存に入れる" }));
    await screen.findByText("「持ち物リスト.pdf」を保存に入れました。");
    expect(opened.at(-1)).toEqual({ app: "hozon", objectType: "File", primaryKey: "file-from-dl-1", text: "持ち物リスト.pdf" });
    await user.click(screen.getByRole("button", { name: "保存で開く" }));
    expect(opened.at(-1)).toEqual({ app: "hozon", objectType: "File", primaryKey: "file-from-dl-1" });
    await user.click(screen.getByRole("button", { name: "取り消し" }));
    await user.click(await screen.findByRole("button", { name: "味噌汁.pngを一覧から消す" }));
    await waitFor(() => expect(engine.runtime.list("Download").map((d) => d.downloadId)).toEqual(["dl-1"]));
  });
});

describe("設定 screen", () => {
  it("asks consent before allowing a camera and sends nothing when refused", async () => {
    const { engine } = await renderApp();
    await nav("設定");
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText("サイト", { selector: "#perm-site" }), "example.org");
    fireEvent.change(document.getElementById("perm-kind")!, { target: { value: "camera" } });
    fireEvent.change(document.getElementById("perm-setting")!, { target: { value: "allow" } });
    await user.click(screen.getByRole("button", { name: "設定する" }));
    const dialog = await screen.findByRole("alertdialog", { name: "https://example.org にカメラを許可します" });
    await user.click(within(dialog).getByRole("button", { name: "やめる" }));
    expect(engine.runtime.list("SitePermission").some((p) => p.permission === "camera")).toBe(false);
    await user.click(screen.getByRole("button", { name: "設定する" }));
    await user.click(within(await screen.findByRole("alertdialog")).getByRole("button", { name: "同意して続ける" }));
    await waitFor(() => expect(engine.runtime.list("SitePermission").some((p) => p.permission === "camera" && p.setting === "allow")).toBe(true));
    const receipt = engine.runtime.getReceipts().find((r) => r.actionApiName === "grant-site-permission" && r.consentScope !== "none");
    expect(receipt).toBeTruthy();
    fireEvent.change(await screen.findByRole("combobox", { name: "https://news.example.orgの通知" }), { target: { value: "ask" } });
    await screen.findByText("毎回確認にしました。");
    await user.click(screen.getByRole("button", { name: "https://travel.example.comのポップアップを元に戻す" }));
    await screen.findByText("元に戻しました。");
  });

  it("manages profiles, asks consent for sync and opens the owner in Renrakusaki", async () => {
    const { engine, opened } = await renderApp();
    await nav("設定");
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "家族（サンプル）の持ち主を連絡先で開く" }));
    expect(opened.at(-1)).toEqual({ app: "renrakusaki", objectType: "Person", primaryKey: "person-sample-1" });
    const sync = screen.getAllByRole("checkbox", { name: "ほかの端末と同期する" })[0]!;
    await user.click(sync);
    const dialog = await screen.findByRole("alertdialog", { name: "同期をオンにします" });
    expect(within(dialog).getAllByText(/同期サービス/).length).toBeGreaterThan(0);
    await user.click(within(dialog).getByRole("button", { name: "やめる" }));
    expect(engine.runtime.list("Profile").every((p) => p.syncEnabled !== true)).toBe(true);
    await user.type(screen.getByRole("textbox", { name: "新しいプロフィールの名前" }), "仕事");
    await user.click(screen.getByRole("button", { name: "作る" }));
    await screen.findByText("プロフィール「仕事」を作りました。");
    const name = (await screen.findAllByLabelText("名前")).find((e) => (e as HTMLInputElement).value === "仕事")!;
    await user.clear(name);
    await user.type(name, "仕事用");
    fireEvent.blur(name);
    await screen.findByText("名前を変えました。");
    await user.click(screen.getByRole("button", { name: "仕事用を削除" }));
    await user.click(within(await screen.findByRole("alertdialog")).getByRole("button", { name: "削除" }));
    await screen.findByText("プロフィールを削除しました。");
    await user.click(screen.getAllByRole("button", { name: "このプロフィールを使う" })[0]!);
    expect(await screen.findByText(/家族（サンプル）・使用中/)).toBeInTheDocument();
  });

  it("loads the sample once", async () => {
    await renderApp({ sample: false });
    await nav("設定");
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "サンプルデータを入れる" }));
    await screen.findByText(/サンプルを\d+件入れました。/);
    await user.click(screen.getByRole("button", { name: "サンプルデータを入れる" }));
    await screen.findByText("サンプルはもう入っています。");
  });
});

describe("handed over while running", () => {
  it("opens an address another app sends when the app comes back to the front", async () => {
    const { pending } = await renderApp();
    await nav("履歴");
    pending.push({ objectType: "Tab", text: "https://example.org/travel-checklist" });
    fireEvent(window, new Event("focus"));
    expect(await screen.findByText(/ページの中身は読み込みません/)).toBeInTheDocument();
    expect(screen.getAllByText("https://example.org/travel-checklist").length).toBeGreaterThan(0);
  });

  it("shows the sample right away after loading it", async () => {
    await renderApp({ sample: false });
    await nav("設定");
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "サンプルデータを入れる" }));
    expect(await screen.findByRole("combobox", { name: "https://news.example.orgの通知" })).toBeInTheDocument();
    expect(await screen.findByText(/家族（サンプル）/)).toBeInTheDocument();
  });
});
