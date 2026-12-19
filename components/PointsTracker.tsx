"use client";

import { useEffect, useState } from "react";
import { jstDateKey } from "@/lib/retention";
import { readPoints, recordDailyVisit, reportEarnings, writePoints } from "@/lib/points";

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

/** 通知を出しっぱなしにしないための自動消去（ミリ秒） */
const NOTICE_AUTO_HIDE_MS = 12000;

/**
 * ポイントの閲覧分（5pt/日＋連続ボーナス）を全ページで記録する。
 * 1日1回だけ付くため、記録済みの日は何もしない。
 * 付いた日だけ、残高つきの小さな通知を出してポイント節（/my/#my-points）へ案内する。
 * 通知は閉じるボタンと自動消去で消え、付与ルール自体は従来どおり。
 */
export default function PointsTracker() {
  const [notice, setNotice] = useState<VisitNotice | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const result = recordDailyVisit(readPoints(), jstDateKey());
      if (result.earnings.length === 0) return;
      writePoints(result.state);
      reportEarnings(result.earnings, result.state.balance);
      setNotice({
        gained: result.earnings.reduce((total, earning) => total + earning.points, 0),
        balance: result.state.balance,
        streakBonus: result.earnings.find((earning) => earning.kind === "streak")?.points ?? 0,
        streakDays: result.state.streakDays
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), NOTICE_AUTO_HIDE_MS);
    return () => window.clearTimeout(timer);
  }, [notice]);

  if (!notice) return null;

  return (
    <div className="points-toast" role="status">
      <p className="points-toast-text">
        <span>
          {notice.streakBonus > 0 ? "ポイント" : "閲覧ポイント"} <strong>+{notice.gained}pt</strong>
          {notice.streakBonus > 0 ? `（連続${notice.streakDays}日ボーナス込み）` : ""}｜残高 {notice.balance}pt
        </span>
      </p>
      <a className="points-toast-link" href="/my/#my-points">
        ポイントと進捗を見る
      </a>
      <button type="button" className="points-toast-close" aria-label="ポイントの通知を閉じる" onClick={() => setNotice(null)}>
        ×
      </button>
    </div>
  );
}
