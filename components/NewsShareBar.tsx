"use client";

import { useState } from "react";
import { jstDateKey } from "@/lib/retention";
import { readPoints, recordShare, reportEarnings, writePoints } from "@/lib/points";

type NewsShareBarProps = {
  title: string;
  url: string;
};

export default function NewsShareBar({ title, url }: NewsShareBarProps) {
  const [copied, setCopied] = useState(false);
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  // ポイント制度（指示229）：記事の共有で 5pt（同じ記事は1回まで）＋その日の節目ボーナス。
  function awardSharePoint() {
    const result = recordShare(readPoints(), url, jstDateKey());
    if (result.earnings.length === 0) return;
    writePoints(result.state);
    reportEarnings(result.earnings, result.state.balance);
  }

  async function share() {
    if (!navigator.share) {
      awardSharePoint();
      await copyUrl();
      return;
    }
    try {
      await navigator.share({ title, url });
      awardSharePoint();
    } catch {
      // 共有画面を閉じただけのときは何もしない
    }
  }

  async function copyUrl() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  async function copyUrlWithPoint() {
    awardSharePoint();
    await copyUrl();
  }

  return (
    <div className="news-share-bar" aria-label="この記事を共有">
      <div>
        <strong>このページを共有</strong>
        <span>家族や友だちに送る・あとで読む</span>
      </div>
      <div className="news-share-actions">
        <button type="button" className="is-primary" onClick={share}>共有</button>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={awardSharePoint}
        >
          X
        </a>
        <a
          href={`https://social-plugins.line.me/lineit/share?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={awardSharePoint}
        >
          LINE
        </a>
        <a
          href={`https://b.hatena.ne.jp/entry/panel/?url=${encodedUrl}&btitle=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={awardSharePoint}
        >
          はてブ
        </a>
        <button type="button" onClick={copyUrlWithPoint}>{copied ? "コピー済み" : "URLコピー"}</button>
      </div>
    </div>
  );
}
