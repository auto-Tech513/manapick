"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HONKE_PRODUCTS } from "@/app/premium/_lib/products";
import { jstDateKey, sendGaEvent } from "@/lib/retention";
import {
  REDEEM_COST,
  REDEEMABLE_PRODUCT_SLUGS,
  applyRedemption,
  buildExportText,
  markScreenshotSent,
  parseImportText,
  readPoints,
  requestRedeemCode,
  sendRedeemScreenshot,
  writePoints,
  type PointsImportSummary
} from "@/lib/points";
import { usePointsState } from "@/lib/usePointsState";
import {
  BALANCE_SITES,
  EMPTY_BALANCES,
  mirrorOwnBalance,
  readBalances,
  type BalancesState
} from "@/lib/balances";
import {
  EMPTY_STAMPS,
  HONKE_STAMPS,
  STAMP_EVENT,
  STAMP_SITES,
  STAMP_TOTAL,
  STAMPS_PER_SITE,
  hasStamp,
  readStampState,
  stampCount,
  stampCountForSite,
  writeStampState,
  type StampState
} from "@/lib/stamps";

const redeemableProducts = HONKE_PRODUCTS.filter((product) =>
  (REDEEMABLE_PRODUCT_SLUGS as readonly string[]).includes(product.slug)
);

type ShotFile = { base64: string; mime: string; name: string };

function readShotFile(file: File): Promise<ShotFile> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const comma = result.indexOf(",");
      if (comma < 0) {
        reject(new Error("read"));
        return;
      }
      resolve({ base64: result.slice(comma + 1), mime: file.type, name: file.name });
    };
    reader.onerror = () => reject(new Error("read"));
    reader.readAsDataURL(file);
  });
}

function formatDateTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Tokyo"
  }).format(date);
}

export default function PointsPanel() {
  const points = usePointsState();
  const [stampState, setStampState] = useState<StampState>(EMPTY_STAMPS);
  const [stampsReady, setStampsReady] = useState(false);
  const [balances, setBalances] = useState<BalancesState>(EMPTY_BALANCES);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStampState(readStampState());
      setStampsReady(true);
      // 残高一覧の自己回復（共通契約 §3）：ポイント画面の表示時に、自サイトの
      // 残高を localStorage（正本）から共有クッキーへ書き写し直す。
      mirrorOwnBalance("honke", readPoints().balance);
      setBalances(readBalances());
    }, 0);
    function sync() {
      setStampState(readStampState());
    }
    window.addEventListener(STAMP_EVENT, sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(STAMP_EVENT, sync);
    };
  }, []);

  const [productSlug, setProductSlug] = useState<string>(redeemableProducts[0]?.slug ?? "");
  const [shot, setShot] = useState<ShotFile | null>(null);
  const [shotError, setShotError] = useState("");
  const [busy, setBusy] = useState(false);
  const [redeemMessage, setRedeemMessage] = useState("");
  const [issuedCode, setIssuedCode] = useState("");
  const [exportCopied, setExportCopied] = useState(false);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState("");
  const [importSummary, setImportSummary] = useState<PointsImportSummary | null>(null);
  const [importDone, setImportDone] = useState(false);
  const importFileRef = useRef<HTMLInputElement>(null);

  const today = jstDateKey();
  // 残高一覧の合計：記録のあるサイト分だけの単純合計（自サイトは正本、
  // 他サイトは共有クッキーの値。記録の無いサイトは含めない）。
  const balanceTotal = BALANCE_SITES.reduce((sum, info) => {
    if (info.site === "honke") return sum + points.state.balance;
    const value = balances.b[info.site];
    return typeof value === "number" ? sum + value : sum;
  }, 0);
  const sharesToday = points.state.shareDate === today ? points.state.sharesToday : 0;
  const remaining = Math.max(0, REDEEM_COST - points.state.balance);
  const productName = useMemo(
    () => new Map(HONKE_PRODUCTS.map((product) => [product.slug, product.name])),
    []
  );

  async function handleShotChange(file: File | null) {
    setShotError("");
    setShot(null);
    if (!file) return;
    if (file.type !== "image/jpeg" && file.type !== "image/png") {
      setShotError("スクリーンショットは JPEG か PNG の画像で選んでください。");
      return;
    }
    if (file.size > 1_000_000) {
      setShotError("画像が大きすぎます（1MBまで）。撮り直すか、サイズを小さくしてください。");
      return;
    }
    try {
      setShot(await readShotFile(file));
    } catch {
      setShotError("画像を読み込めませんでした。別の画像で試してください。");
    }
  }

  async function handleRedeem() {
    if (busy) return;
    setRedeemMessage("");
    setIssuedCode("");
    if (points.state.balance < REDEEM_COST) {
      setRedeemMessage(`交換には${REDEEM_COST}pt必要です。あと${remaining}ptで交換できます。`);
      return;
    }
    if (!shot) {
      setRedeemMessage("交換には、このポイント画面のスクリーンショットの添付が必要です。先に画像を選んでください。");
      return;
    }
    setBusy(true);
    const result = await requestRedeemCode(productSlug);
    if (!result.ok) {
      setBusy(false);
      if (result.reason === "rate_limited") {
        setRedeemMessage(
          "発行が混み合っています（短い間隔での発行には制限があります）。ポイントは差し引いていません。時間をおいて、もう一度お試しください。"
        );
      } else {
        setRedeemMessage("コードを発行できませんでした。ポイントは差し引いていません。時間をおいて、もう一度お試しください。");
      }
      return;
    }
    const next = applyRedemption(readPoints(), productSlug, result.code);
    writePoints(next);
    points.save(next);
    sendGaEvent("points_redeem", { product_slug: productSlug, points: REDEEM_COST, balance: next.balance });
    setIssuedCode(result.code);
    const sent = await sendRedeemScreenshot(productSlug, result.code, shot.base64, shot.mime);
    if (sent) {
      const marked = markScreenshotSent(readPoints(), result.code);
      writePoints(marked);
      points.save(marked);
      setRedeemMessage("割引コードを発行し、スクリーンショットを記録しました。");
    } else {
      setRedeemMessage("割引コードを発行しました。スクリーンショットの送信だけ失敗したため、下の交換履歴から送り直せます。");
    }
    setBusy(false);
  }

  async function handleRetryScreenshot(code: string, slug: string) {
    if (!shot || busy) return;
    setBusy(true);
    const sent = await sendRedeemScreenshot(slug, code, shot.base64, shot.mime);
    if (sent) {
      const marked = markScreenshotSent(readPoints(), code);
      writePoints(marked);
      points.save(marked);
      setRedeemMessage("スクリーンショットを記録しました。");
    } else {
      setRedeemMessage("スクリーンショットを送信できませんでした。時間をおいて、もう一度お試しください。");
    }
    setBusy(false);
  }

  function handleExportDownload() {
    const text = buildExportText(readPoints(), readStampState());
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "manapick-points-honke.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function handleExportCopy() {
    try {
      await navigator.clipboard.writeText(buildExportText(readPoints(), readStampState()));
      setExportCopied(true);
      window.setTimeout(() => setExportCopied(false), 1800);
    } catch {
      setExportCopied(false);
    }
  }

  function checkImport(text: string) {
    setImportError("");
    setImportSummary(null);
    setImportDone(false);
    if (!text.trim()) return;
    const result = parseImportText(text);
    if (!result.ok) {
      setImportError(result.error);
      return;
    }
    setImportSummary(result.summary);
    pendingImportText.current = text;
  }

  const pendingImportText = useRef("");

  function confirmImport() {
    const result = parseImportText(pendingImportText.current);
    if (!result.ok) {
      setImportError(result.error);
      setImportSummary(null);
      return;
    }
    points.save(result.state);
    // スタンプ分は共有クッキーへ戻す。完了付与済みの印は今の状態と合わせて
    // 保持し、二重付与を防ぐ。
    const currentStamps = readStampState();
    writeStampState({
      v: 1,
      got: result.stamps.got,
      done: currentStamps.done || result.stamps.done,
      doneAt: result.stamps.doneAt ?? currentStamps.doneAt
    });
    setStampState(readStampState());
    setImportSummary(null);
    setImportText("");
    pendingImportText.current = "";
    setImportDone(true);
  }

  async function handleImportFile(file: File | null) {
    if (!file) return;
    try {
      const text = await file.text();
      setImportText(text);
      checkImport(text);
    } catch {
      setImportError("ファイルを読み込めませんでした。");
    }
  }

  return (
    <>
      <section className="my-stat-grid" aria-label="ポイントの状況">
        <article className="my-stat-card">
          <p>現在のポイント</p>
          <strong>{points.ready ? points.state.balance : 0}pt</strong>
          <span>この端末に保存されています</span>
        </article>
        <article className="my-stat-card">
          <p>交換まで</p>
          <strong>{remaining > 0 ? `あと${remaining}pt` : "交換できます"}</strong>
          <span>{REDEEM_COST}ptで割引コードと交換</span>
        </article>
        <article className="my-stat-card">
          <p>連続閲覧日数</p>
          <strong>{points.ready ? points.state.streakDays : 0}日連続</strong>
          <span>節目でボーナス（30日周期）</span>
        </article>
        <article className="my-stat-card">
          <p>今日の共有</p>
          <strong>{sharesToday}件</strong>
          <span>1件5pt、節目でボーナス</span>
        </article>
      </section>

      <section className="my-section" aria-labelledby="my-points-earn-title">
        <div className="my-section-heading">
          <div>
            <p className="section-eyebrow">ため方</p>
            <h2 id="my-points-earn-title">ポイントのため方</h2>
          </div>
        </div>
        <ul className="points-rule-list">
          <li>サイトを見ると 5pt（1日1回）。</li>
          <li>連続閲覧の節目でボーナス：3日 +10pt、5日 +20pt、10日 +40pt、20日 +80pt、30日 +120pt（30日周期で繰り返し。1日空くと連続は最初から）。</li>
          <li>記事の共有で 5pt（同じ記事は1回まで）。その日の共有が3件目で +5pt、5件目で +10pt、10件目で +20pt。</li>
          <li>6サイトに隠れた学習スタンプ（各サイト5個・全部で30個）を全部集めると、最後のスタンプを取得したサイトへ 100pt（1回のみ）。</li>
          <li>{REDEEM_COST}pt たまると、下の商品の100%割引コード（1回限り）と交換できます。</li>
        </ul>
      </section>

      <section className="my-section" aria-labelledby="my-points-redeem-title">
        <div className="my-section-heading">
          <div>
            <p className="section-eyebrow">交換</p>
            <h2 id="my-points-redeem-title">割引コードと交換する</h2>
          </div>
        </div>
        <p className="my-empty">
          交換には、このポイント画面のスクリーンショットの添付が必要です（記録用です。コードの発行は自動で行われます）。
          先にスクリーンショットを撮って、画像を選んでから交換してください。
        </p>
        <div className="points-form-row">
          <label htmlFor="points-product">交換する商品</label>
          <select
            id="points-product"
            value={productSlug}
            onChange={(event) => setProductSlug(event.target.value)}
          >
            {redeemableProducts.map((product) => (
              <option key={product.slug} value={product.slug}>
                {product.name}（{product.priceYen}円）
              </option>
            ))}
          </select>
        </div>
        <div className="points-form-row">
          <label htmlFor="points-shot">ポイント画面のスクリーンショット（JPEG / PNG、1MBまで）</label>
          <input
            id="points-shot"
            type="file"
            accept="image/jpeg,image/png"
            onChange={(event) => handleShotChange(event.target.files?.[0] ?? null)}
          />
          {shot ? <span className="points-note">{shot.name} を選んでいます</span> : null}
          {shotError ? <span className="points-error">{shotError}</span> : null}
        </div>
        <div className="points-form-row">
          <button type="button" className="points-primary-button" onClick={handleRedeem} disabled={busy || !points.ready}>
            {busy ? "発行しています…" : `${REDEEM_COST}ptで交換する`}
          </button>
          {redeemMessage ? <p className="points-note" role="status">{redeemMessage}</p> : null}
          {issuedCode ? (
            <p className="points-code">
              割引コード：<strong>{issuedCode}</strong>
              <span>購入画面でこのコードを入力すると、選んだ商品が100%割引になります（1回限り）。</span>
            </p>
          ) : null}
        </div>
        {points.state.redemptions.length > 0 ? (
          <div className="points-history">
            <h3>交換履歴</h3>
            <ul>
              {points.state.redemptions.map((redemption) => (
                <li key={redemption.code}>
                  <span>{productName.get(redemption.productSlug) ?? redemption.productSlug}</span>
                  <strong>{redemption.code}</strong>
                  <span>{formatDateTime(redemption.redeemedAt)}</span>
                  {redemption.screenshotSent ? (
                    <span>スクリーンショット記録済み</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRetryScreenshot(redemption.code, redemption.productSlug)}
                      disabled={busy || !shot}
                    >
                      スクリーンショットを送る（上の画像選択が必要）
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="my-section" aria-labelledby="my-points-stamps-title">
        <div className="my-section-heading">
          <div>
            <p className="section-eyebrow">スタンプラリー</p>
            <h2 id="my-points-stamps-title">6サイトを回って集めるスタンプ</h2>
          </div>
        </div>
        <p className="my-empty">
          集めたスタンプ：{stampsReady ? stampCount(stampState) : 0}/{STAMP_TOTAL}個
          {stampState.done ? (
            <>（全{STAMP_TOTAL}個そろいました。100ptは最後のスタンプを取得したサイトの残高に加わっています）</>
          ) : (
            <>（あと{STAMP_TOTAL - stampCount(stampState)}個。全{STAMP_TOTAL}個そろうと、最後のスタンプを取得したサイトへ100pt）</>
          )}
        </p>
        <div className="points-stamp-grid">
          {HONKE_STAMPS.map((stamp) => {
            const got = hasStamp(stampState, "honke", stamp.id);
            return (
              <div key={stamp.id} className="points-stamp-tile">
                <span className={"stamp-mark" + (got ? " is-collected" : "")} aria-hidden="true">
                  <span className="stamp-mark-kanji">{stamp.kanji}</span>
                </span>
                <strong>{stamp.label}</strong>
                {got ? <span>取得済み</span> : <Link href={stamp.href}>探しに行く</Link>}
              </div>
            );
          })}
        </div>
        <ul className="points-site-list">
          {STAMP_SITES.filter((info) => info.site !== "honke").map((info) => {
            const count = stampCountForSite(stampState, info.site);
            return (
              <li key={info.site}>
                <strong>{info.label}</strong>
                <span>
                  {count}/{STAMPS_PER_SITE}個
                </span>
                {count < STAMPS_PER_SITE ? (
                  <a href={info.url} target="_blank" rel="noopener noreferrer">
                    スタンプを探しに行く
                  </a>
                ) : (
                  <span>全部そろっています</span>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="my-section" aria-labelledby="my-points-balances-title">
        <div className="my-section-heading">
          <div>
            <p className="section-eyebrow">残高一覧</p>
            <h2 id="my-points-balances-title">6サイトの残高一覧</h2>
          </div>
        </div>
        <ul className="points-site-list">
          {BALANCE_SITES.map((info) => {
            const isOwn = info.site === "honke";
            const value = isOwn ? points.state.balance : balances.b[info.site];
            return (
              <li key={info.site}>
                <strong>{info.label}</strong>
                <span>{typeof value === "number" ? `${value} pt` : "—"}</span>
                {isOwn ? <span>このサイト</span> : null}
                {isOwn ? (
                  <a href={info.url}>ポイント画面へ</a>
                ) : (
                  <a href={info.url} target="_blank" rel="noopener noreferrer">
                    ポイント画面へ
                  </a>
                )}
              </li>
            );
          })}
          <li>
            <strong>合計</strong>
            <span>{balanceTotal} pt</span>
          </li>
        </ul>
        <p className="my-empty">
          残高はサイトごとに分かれています。合計は記録のあるサイト分を足した目安で、プレミアムとの交換はサイトごとの残高（500pt）で行います。
        </p>
      </section>

      <section className="my-section" aria-labelledby="my-points-transfer-title">
        <div className="my-section-heading">
          <div>
            <p className="section-eyebrow">機種変更</p>
            <h2 id="my-points-transfer-title">書き出し・読み込み</h2>
          </div>
        </div>
        <p className="my-empty">
          ポイントはこの端末のブラウザにだけ保存されます。機種変更のときは、先に書き出して、新しい端末で読み込んでください。
          読み込みは今の内容との合算ではなく、書き出した内容への置き換えです。
        </p>
        <div className="points-form-row">
          <div className="points-button-row">
            <button type="button" onClick={handleExportDownload}>ファイルに書き出す（JSON）</button>
            <button type="button" onClick={handleExportCopy}>{exportCopied ? "コピー済み" : "テキストをコピー"}</button>
          </div>
        </div>
        <div className="points-form-row">
          <label htmlFor="points-import-text">読み込むデータ（ファイルを選ぶか、テキストを貼り付け）</label>
          <input
            ref={importFileRef}
            id="points-import-file"
            type="file"
            accept="application/json,.json,.txt"
            onChange={(event) => handleImportFile(event.target.files?.[0] ?? null)}
          />
          <textarea
            id="points-import-text"
            rows={5}
            value={importText}
            onChange={(event) => setImportText(event.target.value)}
            onBlur={() => checkImport(importText)}
            placeholder="書き出したテキストをここに貼り付け"
          />
          {importError ? <span className="points-error">{importError}</span> : null}
          {importSummary ? (
            <div className="points-import-confirm">
              <p>
                読み込む内容：{importSummary.balance}pt／連続 {importSummary.streakDays}日／最終訪問日{" "}
                {importSummary.lastVisitDate ?? "なし"}／スタンプ {importSummary.stampCount}個／書き出し日時{" "}
                {formatDateTime(importSummary.exportedAt)}
              </p>
              <p className="points-note">今の端末のポイントは、この内容に置き換わります。</p>
              <button type="button" className="points-primary-button" onClick={confirmImport}>
                この内容で置き換える
              </button>
            </div>
          ) : null}
          {importDone ? <p className="points-note" role="status">読み込みました。</p> : null}
        </div>
      </section>
    </>
  );
}
