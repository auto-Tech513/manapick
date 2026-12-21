import { REDEEM_COST, STREAK_BONUSES } from "@/lib/points";
import { sendGaEvent } from "@/lib/retention";
import { STAMP_TOTAL } from "@/lib/stamps";

// ポイント制度のサイト内ポップアップ（指示229拡張・オーナー追加指示 2026-12-19）の
// 共通契約に基づく、本家分の状態管理と判定。契約の要点（6サイト厳密一致）：
// - 種別は reach500（R）／intro（F）／motivate（M）の3種。優先順位は
//   R ＞ 付与通知 ＞ M ＞ F で、1ページ表示につき浮き出しは最大1つ。
// - ポップアップ（R・F・M の合算）は1セッションに最大1つ。ただし R は到達した
//   ページで出すことを優先し、そのセッションで既に F/M を出していた場合は
//   次のページ表示で出す（到達の記録は消費しない）。
// - 状態はサイト別 localStorage の新キー manapick-points-popups に置く
//   （共有クッキーには入れない。残高一覧の共有クッキーも使わない）。
//   セッション上限は sessionStorage の同名キー {"popupShown":true} で判定する。
// - 書き出し／読み込みデータには含めない（ポイント形式の版数は2のまま）。
// - ポイント画面（本家は /my/）ではポップアップを出さない。pv は数える。

export const POPUPS_KEY = "manapick-points-popups";
export const POPUPS_SITE = "honke";

export type PopupType = "reach500" | "intro" | "motivate";
export type PointsEntryKind = "footer" | "drawer" | "top_section";

/** 共通契約 §6 の値の形そのまま */
export type PopupsState = {
  v: 1;
  pv: number;
  pointsSeen: boolean;
  f: { shown: boolean; at: string | null };
  m: { lastDate: string | null; lastAt: string | null; bal: number; stamps: number };
  r: { inEpisode: boolean; shown: number; lastAt: string | null };
};

export const EMPTY_POPUPS: PopupsState = {
  v: 1,
  pv: 0,
  pointsSeen: false,
  f: { shown: false, at: null },
  m: { lastDate: null, lastAt: null, bal: 0, stamps: 0 },
  r: { inEpisode: false, shown: 0, lastAt: null }
};

/** 読み取り時は正規化する：欠けた項目は初期値で補い、未知の項目は捨て、v が1でない・JSON でない場合は初期状態として扱う */
export function normalizePopups(raw: unknown): PopupsState {
  if (!raw || typeof raw !== "object") return EMPTY_POPUPS;
  const value = raw as Partial<PopupsState>;
  if (value.v !== 1) return EMPTY_POPUPS;
  const rawF: Partial<PopupsState["f"]> = value.f && typeof value.f === "object" ? value.f : {};
  const rawM: Partial<PopupsState["m"]> = value.m && typeof value.m === "object" ? value.m : {};
  const rawR: Partial<PopupsState["r"]> = value.r && typeof value.r === "object" ? value.r : {};
  return {
    v: 1,
    pv: Math.max(0, Math.floor(Number(value.pv) || 0)),
    pointsSeen: value.pointsSeen === true,
    f: {
      shown: rawF.shown === true,
      at: typeof rawF.at === "string" ? rawF.at : null
    },
    m: {
      lastDate: typeof rawM.lastDate === "string" ? rawM.lastDate : null,
      lastAt: typeof rawM.lastAt === "string" ? rawM.lastAt : null,
      bal: Math.max(0, Math.floor(Number(rawM.bal) || 0)),
      stamps: Math.max(0, Math.floor(Number(rawM.stamps) || 0))
    },
    r: {
      inEpisode: rawR.inEpisode === true,
      shown: Math.max(0, Math.floor(Number(rawR.shown) || 0)),
      lastAt: typeof rawR.lastAt === "string" ? rawR.lastAt : null
    }
  };
}

export function readPopups(): PopupsState {
  if (typeof window === "undefined") return EMPTY_POPUPS;
  try {
    const raw = window.localStorage.getItem(POPUPS_KEY);
    return normalizePopups(raw ? JSON.parse(raw) : null);
  } catch {
    return EMPTY_POPUPS;
  }
}

export function writePopups(state: PopupsState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(POPUPS_KEY, JSON.stringify(normalizePopups(state)));
  } catch {
    // localStorage can be unavailable; keep the UI usable.
  }
}

/** セッション上限（契約 §2-3）：このセッションでポップアップを既に出したか */
export function isSessionPopupShown(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.sessionStorage.getItem(POPUPS_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { popupShown?: unknown };
    return parsed.popupShown === true;
  } catch {
    return false;
  }
}

export function markSessionPopupShown() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(POPUPS_KEY, JSON.stringify({ popupShown: true }));
  } catch {
    // sessionStorage can be unavailable; keep the UI usable.
  }
}

// ---- 計測（契約 §9.2。送信は既存の sendGaEvent を使う） ----

export function reportPopupShow(type: PopupType) {
  sendGaEvent("points_popup_show", { popup_type: type, site: POPUPS_SITE });
}

export function reportPopupClick(type: PopupType) {
  sendGaEvent("points_popup_click", { popup_type: type, site: POPUPS_SITE });
}

export function reportPopupClose(type: PopupType, method: "button" | "timeout") {
  sendGaEvent("points_popup_close", { popup_type: type, site: POPUPS_SITE, method });
}

/** 入口（フッター・ドロワー・トップ紹介節）のクリック計測 */
export function reportEntryClick(entry: PointsEntryKind) {
  sendGaEvent("points_entry_click", { site: POPUPS_SITE, entry });
}

// ---- 初回訪問者向けサイト紹介ポップアップ（指示245、2026-12-21） ----
// ポイント系ポップアップ（上の共通契約）とは別の状態を持ち、競合させない。
// - 出すのは「この端末で初めてのページ表示」の1回だけ（localStorage の専用キーで判定）。
// - 優先順位は最上位：初回表示のページでは付与通知・R・M・F のいずれも出さず、
//   紹介を出したセッションでは他のポップアップも出さない（セッション印を併用）。
// - ポイント画面（/my/）では出さず、その場合は表示済みにもしない。

export const WELCOME_KEY = "manapick-site-intro";
export const WELCOME_DELAY_MS = 1500;
export const WELCOME_AUTO_HIDE_MS = 12000;

export function readWelcomeShown(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(WELCOME_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { shown?: unknown };
    return parsed.shown === true;
  } catch {
    return false;
  }
}

export function markWelcomeShown() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WELCOME_KEY, JSON.stringify({ v: 1, shown: true, at: new Date().toISOString() }));
  } catch {
    // localStorage can be unavailable; keep the UI usable.
  }
}

export function reportWelcomeShow() {
  sendGaEvent("site_intro_show", { site: POPUPS_SITE });
}

export function reportWelcomeClick() {
  sendGaEvent("site_intro_click", { site: POPUPS_SITE });
}

export function reportWelcomeClose(method: "button" | "timeout") {
  sendGaEvent("site_intro_close", { site: POPUPS_SITE, method });
}

// ---- M の節目（契約 §5。本家は第1段なので「あと◯ptで500ptです」を使ってよい） ----

/** 次の連続ボーナスまでの日数。連続日数は30日周期で繰り返す */
export function daysToNextStreakBonus(streakDays: number): number {
  const bonusDays = Object.keys(STREAK_BONUSES)
    .map((key) => Number(key))
    .sort((a, b) => a - b);
  if (streakDays <= 0) return bonusDays[0];
  const position = ((streakDays - 1) % 30) + 1;
  const next = bonusDays.find((day) => day > position);
  if (next) return next - position;
  return 30 - position + bonusDays[0];
}

/**
 * 次の節目のうち最も近いものを1つだけ返す（距離が同じ場合は契約の列挙順：
 * 500pt → スタンプ → 連続ボーナス）。該当が無ければ null。
 */
export function motivateMilestone(balance: number, streakDays: number, stampTotal: number): string | null {
  const candidates: { gap: number; text: string }[] = [];
  if (balance < REDEEM_COST) {
    candidates.push({ gap: REDEEM_COST - balance, text: `あと${REDEEM_COST - balance}ptで500ptです` });
  }
  const stampsLeft = STAMP_TOTAL - stampTotal;
  if (stampsLeft > 0) {
    candidates.push({ gap: stampsLeft, text: `スタンプはあと${stampsLeft}個です` });
  }
  const streakGap = daysToNextStreakBonus(streakDays);
  candidates.push({ gap: streakGap, text: `あと${streakGap}日で連続ボーナスです` });
  if (candidates.length === 0) return null;
  return candidates.reduce((best, item) => (item.gap < best.gap ? item : best)).text;
}

// ---- 表示の判定（契約 §2・§3・§4・§5。純粋関数として切り出し、動作確認に使う） ----

export type PopupContext = {
  /** このページの付与前の残高（到達が今回の付与によるかの判定用） */
  balanceBefore: number;
  /** 付与後の残高（自サイトの localStorage 正本） */
  balance: number;
  /** 現在の連続閲覧日数 */
  streakDays: number;
  /** スタンプ取得総数（共有クッキー） */
  stampTotal: number;
  /** 今日（日本時間の YYYY-MM-DD） */
  today: string;
  /** 現在時刻（ISO）。表示消費の記録用 */
  now: string;
  /** ポイント画面（本家は /my/）かどうか */
  isPointsPage: boolean;
  /** このセッションでポップアップを既に出したか */
  sessionShown: boolean;
  /** このページで付与があったか（付与通知の候補になるか） */
  hasEarnings: boolean;
  /** 到達を起こした付与の内訳行（例「閲覧ポイント +5pt｜残高 505pt」）。到達が今回の付与によらない場合は null */
  reachBreakdown: string | null;
};

export type PopupDecision = {
  /** このページで出す浮き出し。"earn" は既存の付与通知 */
  show: PopupType | "earn" | null;
  /** 表示までの遅延（F は1.5秒後、M は2秒後、R と付与通知は即時） */
  delayMs: number;
  /** R の中に兼ねる付与の内訳行（到達が今回の付与による場合のみ） */
  breakdown: string | null;
  /** pv の加算と到達エピソードの進行だけを反映した状態（表示しなくても保存する） */
  next: PopupsState;
  /** 実際に表示したときに保存する状態（next に表示の消費を反映したもの） */
  consumed: PopupsState;
};

export const INTRO_DELAY_MS = 1500;
export const MOTIVATE_DELAY_MS = 2000;

export function decidePopup(state: PopupsState, ctx: PopupContext): PopupDecision {
  const next = normalizePopups(state);
  next.pv += 1;

  // 到達エピソードの管理（契約 §3）：残高が500未満に戻ったらエピソードは終わる。
  // 500以上へ移った（または500以上のまま未表示の）場合は R が未表示として立つ。
  let reachPending = false;
  if (ctx.balance < REDEEM_COST) {
    if (next.r.inEpisode) next.r = { inEpisode: false, shown: 0, lastAt: next.r.lastAt };
  } else if (!next.r.inEpisode) {
    next.r = { inEpisode: true, shown: 0, lastAt: next.r.lastAt };
    reachPending = true;
  } else {
    reachPending = next.r.shown === 0;
  }
  // 内訳行は「500未満 → 500以上」へ移した今回の付与のときだけ R に入れる。
  const breakdown = reachPending && ctx.balanceBefore < REDEEM_COST ? ctx.reachBreakdown : null;

  // M をまだ一度も出していないユーザーについては、最初の評価で残高・スタンプ数を
  // 「前回表示時点」の基準としてだけ記録し（lastAt に基準を記録した印を残し、
  // lastDate は表示した日ではないので null のまま）、その場では出さない。
  // 基準が無いまま初期値（0）との差で「前進」と判定すると、新規ユーザーの
  // 2ページ目で進捗が出てしまい、F の「3ページ目で出す」タイミング
  // （契約 §4・§11）と競合するため。基準の記録は1回だけ（lastAt が印）で、
  // 付与通知や R が出るページでも記録されるよう、優先順位の判定より前に置く。
  const isPointsUser = ctx.balance >= 1 || ctx.streakDays >= 2 || ctx.stampTotal >= 1;
  if (isPointsUser && next.m.lastDate === null && next.m.lastAt === null) {
    next.m = { lastDate: null, lastAt: ctx.now, bal: ctx.balance, stamps: ctx.stampTotal };
  }

  const base: PopupDecision = { show: null, delayMs: 0, breakdown: null, next, consumed: next };

  // ポイント画面自身では出さない（pv は数え、pointsSeen を立てる。契約 §2-5・§4・§6）。
  if (ctx.isPointsPage) {
    next.pointsSeen = true;
    return base;
  }

  // R が最優先。到達を起こした付与の付与通知は出さず、R が内訳を兼ねる（契約 §3）。
  // セッション上限に当たっている場合は消費せず、次のページ表示へ送る（契約 §2-3）。
  if (reachPending) {
    if (ctx.sessionShown) return base;
    const consumed: PopupsState = {
      ...next,
      r: { inEpisode: true, shown: next.r.shown + 1, lastAt: ctx.now }
    };
    return { show: "reach500", delayMs: 0, breakdown, next, consumed };
  }

  // 付与通知（従来どおり）。出るページでは M・F は次のページ表示へ送る（消費しない）。
  if (ctx.hasEarnings) {
    return { ...base, show: "earn" };
  }

  // ポップアップは1セッションに最大1つ（契約 §2-3）。
  if (ctx.sessionShown) return base;

  // M：ポイントを使っているユーザーが、前回表示から暦日が変わり、状態が前進したとき。
  const progressed = ctx.balance > next.m.bal || ctx.stampTotal > next.m.stamps;
  if (isPointsUser && progressed && next.m.lastDate !== ctx.today) {
    const consumed: PopupsState = {
      ...next,
      m: { lastDate: ctx.today, lastAt: ctx.now, bal: ctx.balance, stamps: ctx.stampTotal }
    };
    return { show: "motivate", delayMs: MOTIVATE_DELAY_MS, breakdown: null, next, consumed };
  }

  // F：そのサイトでまだ見ておらず、ポイント画面も見ていないユーザーへ、
  // ページ表示数が3回目に達したページで1回限り。
  if (!next.f.shown && !next.pointsSeen && next.pv >= 3) {
    const consumed: PopupsState = { ...next, f: { shown: true, at: ctx.now } };
    return { show: "intro", delayMs: INTRO_DELAY_MS, breakdown: null, next, consumed };
  }

  return base;
}
