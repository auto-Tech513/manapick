"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { jstDateKey } from "@/lib/retention";
import { readPoints, recordDailyVisit, reportEarnings, writePoints } from "@/lib/points";
import {
  decidePopup,
  isSessionPopupShown,
  markSessionPopupShown,
  markWelcomeShown,
  readPopups,
  readWelcomeShown,
  reportPopupClick,
  reportPopupClose,
  reportPopupShow,
  reportWelcomeClick,
  reportWelcomeClose,
  reportWelcomeShow,
  writePopups,
  motivateMilestone,
  WELCOME_AUTO_HIDE_MS,
  WELCOME_DELAY_MS,
  type PopupType
} from "@/lib/popups";
import { readStampState, stampCount } from "@/lib/stamps";

type VisitNotice = {
  /** 今回付いた合計（閲覧分＋連続ボーナス） */
  gained: number;
  /** 付与後の残高 */
  balance: number;
  /** 連続ボーナス分（付いていない日は 0） */
  streakBonus: number;
  /** 付与時点の連続閲覧日数 */
  streakDays: number;
};

type Toast =
  | { kind: "earn"; notice: VisitNotice }
  | { kind: "reach500"; breakdown: string | null; balance: number }
  | { kind: "intro" }
  | { kind: "motivate"; balance: number; streakDays: number; milestone: string | null }
  | { kind: "welcome" };

/** 通知を出しっぱなしにしないための自動消去（ミリ秒）。付与通知は従来どおり12秒 */
const EARN_AUTO_HIDE_MS = 12000;
/** ポップアップの自動消去（共通契約 §1）：R は15秒、F・M は10秒 */
const REACH_AUTO_HIDE_MS = 15000;
const POPUP_AUTO_HIDE_MS = 10000;

function autoHideMs(toast: Toast) {
  if (toast.kind === "earn") return EARN_AUTO_HIDE_MS;
  if (toast.kind === "reach500") return REACH_AUTO_HIDE_MS;
  if (toast.kind === "welcome") return WELCOME_AUTO_HIDE_MS;
  return POPUP_AUTO_HIDE_MS;
}

function popupTypeOf(toast: Toast): PopupType | null {
  return toast.kind === "earn" || toast.kind === "welcome" ? null : toast.kind;
}

/**
 * ポイントの閲覧分（5pt/日＋連続ボーナス）を全ページで記録する。
 * 1日1回だけ付くため、記録済みの日は何もしない。
 * 付いた日だけ、残高つきの小さな通知を出してポイント節（/my/#my-points）へ案内する。
 *
 * あわせてポイント制度のサイト内ポップアップ（共通契約：R＝500pt到達・
 * F＝初回紹介・M＝利用中ユーザー向け）を、既存の付与通知と同じトーストで
 * 直列化して出す。優先順位は R ＞ 付与通知 ＞ M ＞ F、1ページ最大1つ、
 * ポップアップは1セッション最大1つ。判定と状態は lib/popups.ts が正本。
 * ポイント画面（/my/）ではポップアップを出さない。
 */
export default function PointsTracker() {
  const [toast, setToast] = useState<Toast | null>(null);
  const pathname = usePathname() ?? "";

  useEffect(() => {
    const isPointsPage = pathname === "/my" || pathname.startsWith("/my/");
    const before = readPoints();
    const result = recordDailyVisit(before, jstDateKey());
    if (result.earnings.length > 0) {
      writePoints(result.state);
      reportEarnings(result.earnings, result.state.balance);
    }
    const points = result.state;
    const gained = result.earnings.reduce((total, earning) => total + earning.points, 0);
    const streakBonus = result.earnings.find((earning) => earning.kind === "streak")?.points ?? 0;

    // 到達を起こした付与の内訳行（R が付与通知を兼ねるときに使う）。
    const reachBreakdown =
      result.earnings.length > 0
        ? `${streakBonus > 0 ? "ポイント" : "閲覧ポイント"} +${gained}pt${
            streakBonus > 0 ? `（連続${points.streakDays}日ボーナス込み）` : ""
          }｜残高 ${points.balance}pt`
        : null;

    const stamps = stampCount(readStampState());
    const popupsBefore = readPopups();
    // 初回紹介（指示245）：この端末で初めてのページ表示（ポップアップ状態の pv がまだ0）で、
    // ポイント画面以外なら、ポイント系の表示より優先して1回だけ出す。
    // 検索やSNSから記事に直接来た人の本文を隠さないため、初回の案内はトップページだけで出す（2026-12-30）
    const isTop = pathname === "/";
    const welcomeEligible = isTop && !isPointsPage && !readWelcomeShown() && popupsBefore.pv === 0;
    const decision = decidePopup(popupsBefore, {
      balanceBefore: before.balance,
      balance: points.balance,
      streakDays: points.streakDays,
      stampTotal: stamps,
      today: jstDateKey(),
      now: new Date().toISOString(),
      isPointsPage,
      sessionShown: isSessionPopupShown(),
      hasEarnings: result.earnings.length > 0,
      reachBreakdown
    });
    writePopups(decision.next);
    if (welcomeEligible) {
      const welcomeTimer = window.setTimeout(() => {
        markWelcomeShown();
        markSessionPopupShown();
        reportWelcomeShow();
        setToast({ kind: "welcome" });
      }, WELCOME_DELAY_MS);
      return () => window.clearTimeout(welcomeTimer);
    }
    if (!decision.show || (popupsBefore.pv === 0 && !isTop)) return;

    const showTimer = window.setTimeout(() => {
      if (decision.show === "earn") {
        setToast({
          kind: "earn",
          notice: { gained, balance: points.balance, streakBonus, streakDays: points.streakDays }
        });
        return;
      }
      if (!decision.show) return;
      // 表示したときにだけ消費する（送られただけでは消費しない）。
      writePopups(decision.consumed);
      markSessionPopupShown();
      reportPopupShow(decision.show);
      if (decision.show === "reach500") {
        setToast({ kind: "reach500", breakdown: decision.breakdown, balance: points.balance });
      } else if (decision.show === "intro") {
        setToast({ kind: "intro" });
      } else {
        setToast({
          kind: "motivate",
          balance: points.balance,
          streakDays: points.streakDays,
          milestone: motivateMilestone(points.balance, points.streakDays, stamps)
        });
      }
    }, decision.delayMs);
    return () => window.clearTimeout(showTimer);
    // ページ表示ごとに1回だけ判定する（本家のリンクは全ページ読み直しのため、
    // マウント＝ページ表示とみなす）。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      const type = popupTypeOf(toast);
      if (type) reportPopupClose(type, "timeout");
      if (toast.kind === "welcome") reportWelcomeClose("timeout");
      setToast(null);
    }, autoHideMs(toast));
    return () => window.clearTimeout(timer);
  }, [toast]);

  if (!toast) return null;

  const type = popupTypeOf(toast);
  const isWelcome = toast.kind === "welcome";

  function handleClose() {
    if (type) reportPopupClose(type, "button");
    if (isWelcome) reportWelcomeClose("button");
    setToast(null);
  }

  function handleLinkClick() {
    // リンククリックで遷移した場合は click のみを送り、close は送らない。
    if (type) reportPopupClick(type);
    if (isWelcome) reportWelcomeClick();
  }

  return (
    <div className="points-toast" role="status">
      <p className="points-toast-text">
        {toast.kind === "earn" ? (
          <span>
            {toast.notice.streakBonus > 0 ? "ポイント" : "閲覧ポイント"} <strong>+{toast.notice.gained}pt</strong>
            {toast.notice.streakBonus > 0 ? `（連続${toast.notice.streakDays}日ボーナス込み）` : ""}｜残高 {toast.notice.balance}pt
          </span>
        ) : toast.kind === "reach500" ? (
          <>
            <span>
              <strong>500ptたまりました</strong>
            </span>
            {toast.breakdown ? <span>{toast.breakdown}</span> : null}
            <span>プレミアムと交換できます。</span>
          </>
        ) : toast.kind === "intro" ? (
          <>
            <span>
              <strong>ポイント・スタンプラリー</strong>
            </span>
            <span>
              読むだけでポイントがたまります。閲覧で1日5pt、共有で1件5pt、6サイトのスタンプを全部（30個）集めると100pt。500ptでプレミアムと交換できます。
            </span>
          </>
        ) : toast.kind === "welcome" ? (
          <>
            <span>
              <strong>ようこそ、manapickへ</strong>
            </span>
            <span>
              manapickは、YouTubeの学習動画を7つの基準で採点して紹介するサイトです。資格・AI・仕事・お金など10分野・900本以上から、今の自分に合う1本が見つかります。まずは3つの質問に答える「今日の1本診断」からどうぞ。
            </span>
          </>
        ) : (
          <>
            <span>
              <strong>ポイントの進捗</strong>
            </span>
            <span>
              残高 {toast.balance}pt・連続{toast.streakDays}日
            </span>
            {toast.milestone ? <span>{toast.milestone}</span> : null}
          </>
        )}
      </p>
      {isWelcome ? (
        <a className="points-toast-link" href="/start/" onClick={handleLinkClick}>
          今日の1本診断をはじめる
        </a>
      ) : (
        <a className="points-toast-link" href="/my/#my-points" onClick={handleLinkClick}>
          ポイントと進捗を見る
        </a>
      )}
      <button
        type="button"
        className="points-toast-close"
        aria-label={isWelcome ? "サイト紹介を閉じる" : "ポイントの通知を閉じる"}
        onClick={handleClose}
      >
        ×
      </button>
    </div>
  );
}
