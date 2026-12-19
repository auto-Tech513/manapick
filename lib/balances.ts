// 6サイト残高一覧（指示229追加・オーナー指示 2026-12-19 確定の共通契約）。
// 作法は lib/stamps.ts（スタンプラリーの共有クッキー）に倣うが、クッキーは
// スタンプとは別にする（理由は共通契約 §2：スタンプ側の正規化が未知の項目を
// 落とすため、相乗りすると残高の項目が消える）。
//
// 共通契約（6サイト共通・厳密に一致させること）：
// - 共有クッキー：名前 manapick-points-balances、Path=/、Max-Age=31536000、
//   SameSite=Lax、manapick.app 配下では Domain=.manapick.app、https では Secure。
//   値は URL エンコードした JSON
//   {"v":1,"b":{"honke":120,"ai":45},"u":{"honke":"2026-12-19T01:23:45.000Z"}}
//   b はサイトキー→残高（0以上の整数）、u はサイトキー→最終書き写し日時（ISO）。
// - 残高の正本はサイト別 localStorage。各サイトは自サイトの値だけを書き写し、
//   他サイトの値は読み取り専用で絶対に書き換えない。
// - 読み取りは正規化する：未知キーは捨てる、残高は0以上の整数へ丸める、
//   u は文字列でなければ捨てる、v が 1 でない・JSON でない場合は「記録なし」。
// - 書き出し／読み込みには含めない（書き出し形式の版数は2のまま）。GA4 なし。

export const BALANCES_COOKIE_NAME = "manapick-points-balances";
export const BALANCES_SITE = "honke";

export const BALANCE_SITE_KEYS = ["honke", "ai", "career", "license", "company", "politics"] as const;
export type BalanceSiteKey = (typeof BALANCE_SITE_KEYS)[number];

export type BalanceSiteInfo = { site: BalanceSiteKey; label: string; url: string };

/** 残高一覧の6サイト（固定順・表示名・ポイント画面へのリンク先は共通契約 §4） */
export const BALANCE_SITES: BalanceSiteInfo[] = [
  { site: "honke", label: "本家 Manapick", url: "https://manapick.app/my/" },
  { site: "ai", label: "Manapick AI", url: "https://ai.manapick.app/points/" },
  { site: "career", label: "Manapick Career", url: "https://career.manapick.app/points/" },
  { site: "license", label: "Manapick License", url: "https://license.manapick.app/points/" },
  { site: "company", label: "Manapick Company", url: "https://company.manapick.app/points/" },
  { site: "politics", label: "Manapick Politics", url: "https://politics.manapick.app/points/" }
];

/** 共有クッキーの値（共通契約の形そのまま） */
export type BalancesState = {
  v: 1;
  b: Partial<Record<BalanceSiteKey, number>>;
  u: Partial<Record<BalanceSiteKey, string>>;
};

export const EMPTY_BALANCES: BalancesState = { v: 1, b: {}, u: {} };

/** 読み取り時は未知キー・不正値を捨てる（例外で落とさない） */
export function normalizeBalances(raw: unknown): BalancesState {
  if (!raw || typeof raw !== "object") return EMPTY_BALANCES;
  const value = raw as { v?: unknown; b?: unknown; u?: unknown };
  if (value.v !== 1) return EMPTY_BALANCES;
  const rawB = value.b && typeof value.b === "object" ? (value.b as Record<string, unknown>) : {};
  const rawU = value.u && typeof value.u === "object" ? (value.u as Record<string, unknown>) : {};
  const b: Partial<Record<BalanceSiteKey, number>> = {};
  const u: Partial<Record<BalanceSiteKey, string>> = {};
  for (const key of BALANCE_SITE_KEYS) {
    const balance = Number(rawB[key]);
    if (!Number.isFinite(balance)) continue;
    b[key] = Math.max(0, Math.floor(balance));
    if (typeof rawU[key] === "string") u[key] = rawU[key] as string;
  }
  return { v: 1, b, u };
}

export function readBalances(): BalancesState {
  if (typeof document === "undefined") return EMPTY_BALANCES;
  try {
    const prefix = `${BALANCES_COOKIE_NAME}=`;
    const entry = document.cookie.split("; ").find((part) => part.startsWith(prefix));
    if (!entry) return EMPTY_BALANCES;
    return normalizeBalances(JSON.parse(decodeURIComponent(entry.slice(prefix.length))));
  } catch {
    return EMPTY_BALANCES;
  }
}

export function writeBalances(state: BalancesState) {
  if (typeof document === "undefined") return;
  try {
    const value = encodeURIComponent(JSON.stringify(normalizeBalances(state)));
    const attributes = [`${BALANCES_COOKIE_NAME}=${value}`, "Path=/", `Max-Age=${60 * 60 * 24 * 365}`, "SameSite=Lax"];
    // 本番（manapick.app 配下）では共通契約どおり Domain=.manapick.app を付ける。
    // それ以外のホスト（ローカル確認など）ではホスト単位のクッキーにする。
    if (window.location.hostname === "manapick.app" || window.location.hostname.endsWith(".manapick.app")) {
      attributes.push("Domain=.manapick.app");
    }
    if (window.location.protocol === "https:") attributes.push("Secure");
    document.cookie = attributes.join("; ");
  } catch {
    // Cookies can be unavailable; keep the UI usable.
  }
}

/**
 * 自サイトの残高を共有クッキーへ書き写す。読み→自サイトのキーだけ差し替え→
 * 書き、の順で行い、他サイトの b・u はそのまま保持する。
 */
export function mirrorOwnBalance(site: BalanceSiteKey, balance: number) {
  if (typeof document === "undefined") return;
  const current = readBalances();
  const value = Math.max(0, Math.floor(Number(balance) || 0));
  writeBalances({
    v: 1,
    b: { ...current.b, [site]: value },
    u: { ...current.u, [site]: new Date().toISOString() }
  });
}
