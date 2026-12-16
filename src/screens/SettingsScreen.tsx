// 設定: site permissions (allow asks for consent first: the site receives
// data), profiles (sync asks for consent first), sample data. Clearing
// browsing data lives on the 履歴 screen.
import { useObservableClient, useOsdkClient, useOsdkObjects } from "@osdk/react";
import { useState } from "react";
import { Profile, SitePermission, createProfile, deleteProfile, grantSitePermission, revokeSitePermission, updateProfile, updateSitePermission } from "@burauza/osdk";
import { PERMISSION_KINDS, PERMISSION_SETTINGS, PERSONAL_DATA_PERMISSIONS } from "../../osdk/ontology-spec.mts";
import { useBrowser } from "../App.js";
import { loadSample, originOf, toUrl } from "../osdk/burauza.js";
import { useAwai } from "../ui/AwaiContext.js";
import { ConfirmDialog } from "../ui/ConsentDialog.js";
import { newId, useRunAction, type ConsentText, type RunResult } from "../ui/useRunAction.js";

export const PERMISSION_LABELS: Record<string, string> = {
  geolocation: "現在地",
  camera: "カメラ",
  microphone: "マイク",
  notifications: "通知",
  clipboard: "クリップボード",
  popups: "ポップアップ",
  automaticDownloads: "自動ダウンロード",
  storageAccess: "ほかのサイトのデータ",
};
const SETTING_LABELS: Record<string, string> = { allow: "許可", block: "ブロック", ask: "毎回確認" };

function permissionConsent(origin: string, permission: string): ConsentText {
  const label = PERMISSION_LABELS[permission] ?? permission;
  const personal = PERSONAL_DATA_PERMISSIONS.includes(permission);
  return {
    title: `${origin} に${label}を許可します`,
    detail: personal ? `このサイトに${label}の情報を渡します。あとで「ブロック」や「元に戻す」でやめられます。` : `このサイトが${label}を使えるようになります。`,
    recipients: [origin],
    purpose: `site-permission:${permission}`,
  };
}

export function SettingsScreen() {
  return (
    <section className="awai-stack" aria-labelledby="settings-title">
      <h1 id="settings-title" className="awai-heading">
        設定
      </h1>
      <PermissionsSection />
      <ProfilesSection />
      <SampleSection />
    </section>
  );
}

function PermissionsSection() {
  const { profileId } = useBrowser();
  const { setStatus } = useAwai();
  const perms = useOsdkObjects(SitePermission, { where: { profileId: { $eq: profileId } }, orderBy: { origin: "asc" } });
  const grant = useRunAction(grantSitePermission);
  const update = useRunAction(updateSitePermission);
  const revoke = useRunAction(revokeSitePermission);
  const [site, setSite] = useState("");
  const [permission, setPermission] = useState<string>("notifications");
  const [setting, setSetting] = useState<string>("block");
  const report = (r: RunResult, ok: string) => setStatus(r.ok ? ok : (r.message ?? "操作できませんでした。"));
  const rows = perms.data ?? [];
  return (
    <section className="awai-card" aria-labelledby="perm-title">
      <h2 id="perm-title" className="awai-heading">
        サイトの権限
      </h2>
      {rows.length === 0 ? <p className="awai-muted awai-caption">サイトごとの設定はまだありません。</p> : null}
      <ul className="app-list">
        {rows.map((p) => (
          <li key={p.permissionId} className="app-row">
            <span className="app-grow">
              {p.origin}
              <span className="awai-caption awai-muted"> · {PERMISSION_LABELS[p.permission ?? ""]}</span>
            </span>
            <label htmlFor={`set-${p.permissionId}`} className="awai-sr-only">
              {p.origin}の{PERMISSION_LABELS[p.permission ?? ""]}
            </label>
            <select
              id={`set-${p.permissionId}`}
              value={p.setting}
              onChange={async (e) => {
                const next = e.target.value;
                report(await update.run({ objectToModifyParameter: p.permissionId, setting: next }, permissionConsent(p.origin ?? "", p.permission ?? "")), `${SETTING_LABELS[next]}にしました。`);
              }}
            >
              {PERMISSION_SETTINGS.map((s) => (
                <option key={s} value={s}>
                  {SETTING_LABELS[s]}
                </option>
              ))}
            </select>
            <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${p.origin}の${PERMISSION_LABELS[p.permission ?? ""]}を元に戻す`} onClick={async () => report(await revoke.run({ objectToDeleteParameter: p.permissionId }), "元に戻しました。")}>
              元に戻す
            </button>
          </li>
        ))}
      </ul>
      <form
        className="awai-stack"
        onSubmit={async (e) => {
          e.preventDefault();
          const origin = originOf(toUrl(site) ?? "");
          if (!origin) {
            setStatus("サイトのアドレスを確かめてください（例: example.org）。");
            return;
          }
          const r = await grant.run({ permissionId: newId("perm"), profileId, origin, permission, setting }, permissionConsent(origin, permission));
          report(r, `${origin} の${PERMISSION_LABELS[permission]}を${SETTING_LABELS[setting]}にしました。`);
          if (r.ok) setSite("");
        }}
      >
        <h3 className="awai-heading">サイトを加える</h3>
        <div className="awai-field">
          <label htmlFor="perm-site">サイト</label>
          <input id="perm-site" value={site} onChange={(e) => setSite(e.target.value)} required placeholder="example.org" inputMode="url" />
        </div>
        <div className="awai-field">
          <label htmlFor="perm-kind">権限</label>
          <select id="perm-kind" value={permission} onChange={(e) => setPermission(e.target.value)}>
            {PERMISSION_KINDS.map((k) => (
              <option key={k} value={k}>
                {PERMISSION_LABELS[k]}
              </option>
            ))}
          </select>
        </div>
        <div className="awai-field">
          <label htmlFor="perm-setting">設定</label>
          <select id="perm-setting" value={setting} onChange={(e) => setSetting(e.target.value)}>
            {PERMISSION_SETTINGS.map((s) => (
              <option key={s} value={s}>
                {SETTING_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="awai-button awai-button--tonal">
          設定する
        </button>
      </form>
    </section>
  );
}

function ProfilesSection() {
  const { profileId, setProfileId } = useBrowser();
  const { setStatus, openApp } = useAwai();
  const profiles = useOsdkObjects(Profile, { orderBy: { displayName: "asc" } });
  const create = useRunAction(createProfile);
  const update = useRunAction(updateProfile);
  const del = useRunAction(deleteProfile);
  const [name, setName] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);
  const report = (r: RunResult, ok: string) => setStatus(r.ok ? ok : (r.message ?? "操作できませんでした。"));
  return (
    <section className="awai-card" aria-labelledby="profile-title">
      <h2 id="profile-title" className="awai-heading">
        プロフィール
      </h2>
      <ul className="app-list">
        {(profiles.data ?? []).map((p) => (
          <li key={p.profileId} className="awai-stack app-profile">
            <div className="app-row">
              <span className="app-grow app-result-title">
                {p.displayName}
                {p.isDefault ? "（いつも使う）" : ""}
                {p.profileId === profileId ? "・使用中" : ""}
              </span>
              {p.profileId !== profileId ? (
                <button type="button" className="awai-button awai-button--text app-compact" onClick={() => setProfileId(p.profileId)}>
                  このプロフィールを使う
                </button>
              ) : null}
              {p.ownerPersonId ? (
                <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${p.displayName}の持ち主を連絡先で開く`} onClick={() => void openApp({ app: "renrakusaki", objectType: "Person", primaryKey: p.ownerPersonId! })}>
                  連絡先で開く
                </button>
              ) : null}
              {!p.isDefault ? (
                <button type="button" className="awai-button awai-button--text app-compact" aria-label={`${p.displayName}を削除`} onClick={() => setRemoving(p.profileId)}>
                  削除
                </button>
              ) : null}
            </div>
            <div className="awai-field">
              <label htmlFor={`pname-${p.profileId}`}>名前</label>
              <input
                id={`pname-${p.profileId}`}
                defaultValue={p.displayName}
                maxLength={128}
                onBlur={async (e) => {
                  const n = e.target.value.trim();
                  if (n && n !== p.displayName) report(await update.run({ objectToModifyParameter: p.profileId, displayName: n }), "名前を変えました。");
                }}
              />
            </div>
            <label>
              <input
                type="checkbox"
                checked={p.syncEnabled === true}
                onChange={async (e) =>
                  report(
                    await update.run(
                      { objectToModifyParameter: p.profileId, syncEnabled: e.target.checked },
                      {
                        title: "同期をオンにします",
                        detail: "ブックマークと履歴を同期サービスに送り、ほかの端末と同じにします。いつでもオフにできます。",
                        recipients: ["同期サービス"],
                        purpose: "browser-sync",
                      },
                    ),
                    e.target.checked ? "同期をオンにしました。" : "同期をオフにしました。",
                  )
                }
              />
              ほかの端末と同期する
            </label>
          </li>
        ))}
      </ul>
      <form
        className="app-row"
        onSubmit={async (e) => {
          e.preventDefault();
          const r = await create.run({ profileId: newId("profile"), displayName: name.trim(), isDefault: false, syncEnabled: false });
          report(r, `プロフィール「${name}」を作りました。`);
          if (r.ok) setName("");
        }}
      >
        <label htmlFor="new-profile" className="awai-sr-only">
          新しいプロフィールの名前
        </label>
        <input id="new-profile" placeholder="新しいプロフィール" value={name} onChange={(e) => setName(e.target.value)} required maxLength={128} />
        <button type="submit" className="awai-button awai-button--tonal app-compact">
          作る
        </button>
      </form>
      {removing ? (
        <ConfirmDialog
          title="プロフィールを削除しますか？"
          detail="このプロフィールのタブ、ブックマーク、履歴、ダウンロードの記録、サイトの設定も消えます。"
          confirmLabel="削除"
          onAnswer={async (ok) => {
            const id = removing;
            setRemoving(null);
            if (ok && id) report(await del.run({ objectToDeleteParameter: id }), "プロフィールを削除しました。");
          }}
        />
      ) : null}
    </section>
  );
}

function SampleSection() {
  const client = useOsdkClient();
  const observable = useObservableClient();
  const { setStatus } = useAwai();
  return (
    <section className="awai-card" aria-labelledby="sample-title">
      <h2 id="sample-title" className="awai-heading">
        サンプルデータ
      </h2>
      <p className="awai-caption awai-muted">試しに使うための作り物のブックマーク・履歴・ダウンロード・サイト設定を入れます。</p>
      <button
        type="button"
        className="awai-button awai-button--tonal"
        onClick={async () => {
          const n = await loadSample(client);
          // The sample is written with the plain client; refresh what the screens show.
          await observable.invalidateAll();
          setStatus(n > 0 ? `サンプルを${n}件入れました。` : "サンプルはもう入っています。");
        }}
      >
        サンプルデータを入れる
      </button>
    </section>
  );
}
