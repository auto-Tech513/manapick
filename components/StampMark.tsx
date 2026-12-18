"use client";

import { useEffect, useState } from "react";
import { readPoints, reportEarnings, writePoints } from "@/lib/points";
import {
  HONKE_STAMPS,
  STAMP_COMPLETE_POINTS,
  STAMP_EVENT,
  STAMP_SITE,
  STAMP_TOTAL,
  collectStamp,
  hasStamp,
  readStampState,
  removeStamp,
  reportStampCollect,
  reportStampComplete,
  stampCount,
  writeStampState,
  type StampState
} from "@/lib/stamps";

/**
 * スタンプラリーの印（指示232）。サ印帳の印の形（CSSで描く円形の印＋漢字1字、
 * 画像なし）を土台に、本家の設置場所へ小さく置く。レイアウトには触らない。
 * 取得は自己申告の押印：タップで即時取得、確認ダイアログなし、対象ごとに1回。
 * 取得後は「取り消す」で戻せる（完了付与は取り消さない）。
 */
export default function StampMark({ stampId }: { stampId: string }) {
  const def = HONKE_STAMPS.find((stamp) => stamp.id === stampId);
  const [state, setState] = useState<StampState | null>(null);
  const [pressed, setPressed] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setState(readStampState()), 0);
    function sync() {
      setState(readStampState());
    }
    window.addEventListener(STAMP_EVENT, sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(STAMP_EVENT, sync);
    };
  }, []);

  if (!def) return null;
  const collected = state ? hasStamp(state, STAMP_SITE, stampId) : false;

  function handleCollect() {
    const result = collectStamp(readStampState(), STAMP_SITE, stampId);
    if (result.already) {
      setState(result.state);
      return;
    }
    writeStampState(result.state);
    setState(result.state);
    setPressed(true);
    window.setTimeout(() => setPressed(false), 320);
    if ("vibrate" in navigator && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigator.vibrate([20, 30, 20]);
    }
    reportStampCollect(stampId, STAMP_SITE);
    if (result.completedNow) {
      // 最後のスタンプを取得したサイト（ここ）へ 100pt を付与する（1回のみ）。
      const points = readPoints();
      const next = {
        ...points,
        balance: points.balance + STAMP_COMPLETE_POINTS,
        updatedAt: new Date().toISOString()
      };
      writePoints(next);
      reportEarnings([{ kind: "stamp_complete", points: STAMP_COMPLETE_POINTS }], next.balance);
      reportStampComplete(STAMP_SITE);
      setMessage(`全${STAMP_TOTAL}個そろいました。${STAMP_COMPLETE_POINTS}ptをこのサイトの残高に加えました。`);
    } else {
      setMessage(`スタンプを取得しました（${stampCount(result.state)}/${STAMP_TOTAL}個）。`);
    }
  }

  function handleRemove() {
    const next = removeStamp(readStampState(), STAMP_SITE, stampId);
    writeStampState(next);
    setState(next);
    setMessage("スタンプを取り消しました。");
  }

  return (
    <div className="stamp-mark-wrap">
      <button
        type="button"
        className={
          "stamp-mark" + (collected ? " is-collected" : "") + (pressed ? " is-pressed" : "")
        }
        onClick={handleCollect}
        disabled={collected}
        aria-label={collected ? `学習スタンプ（${def.label}）取得済み` : `学習スタンプ（${def.label}）を取得する`}
      >
        <span className="stamp-mark-kanji" aria-hidden="true">{def.kanji}</span>
      </button>
      <span className="stamp-mark-caption">{collected ? "取得済み" : "学習スタンプ"}</span>
      {collected ? (
        <button type="button" className="stamp-mark-undo" onClick={handleRemove}>
          取り消す
        </button>
      ) : null}
      {message ? (
        <p className="stamp-mark-message" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
