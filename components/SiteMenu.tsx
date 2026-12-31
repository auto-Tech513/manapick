"use client";

import { usePathname } from "next/navigation";
import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from "react";
import PwaInstallButton from "@/components/PwaInstallButton";
import NetMenu, { type NmGroup } from "@/components/NetMenu";
import SiteSearchForm from "@/components/SiteSearchForm";
import { NETWORK_STATIONS } from "@/lib/network-stations";
import { reportEntryClick } from "@/lib/popups";
import { sendGaEvent } from "@/lib/retention";
import { MENU_INFO_LINKS, currentMenuHref } from "@/lib/site-menu";

export type SiteMenuGenre = { key: string; label: string; count: number };
export type SiteMenuProfession = { id: string; title: string; href: string };

const STATION_EVENT: Record<string, string> = {
  AI: "ai",
  LI: "license",
  CA: "career",
  CO: "company",
  PO: "politics"
};

// 本家のメニュー（ホーム・下層ページ共通）。並びは6サイト共通の部品 components/NetMenu。
// リンクはすべて通常の <a>（ページを読み直して先頭に着地させる。client 遷移だと前のページの位置を引き継ぐ）。
export default function SiteMenu({
  id,
  drawerRef,
  genres,
  professions,
  onClose,
  onKeyDown
}: {
  id: string;
  drawerRef: RefObject<HTMLElement>;
  genres: SiteMenuGenre[];
  professions: SiteMenuProfession[];
  breaks: Record<string, number[]>;
  onClose: () => void;
  onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => void;
}) {
  const pathname = usePathname() ?? "/";
  const currentHref = currentMenuHref(pathname);
  const at = (href: string) => href === currentHref;
  const item = (href: string, label: string, note?: string) => ({ href, label, note, current: at(href) });
  const groups: NmGroup[] = [
    {
      key: "category",
      title: "カテゴリーから探す",
      icon: "category",
      grid: true,
      items: genres.map((genre) => ({ href: `/genre/${genre.key}/`, label: genre.label, count: genre.count, current: pathname.startsWith(`/genre/${genre.key}/`) }))
    },
    { key: "job", title: "なりたい職業から探す", icon: "job", grid: true, items: professions.map((route) => ({ href: route.href, label: route.title })) },
    {
      key: "tool",
      title: "診断・学習プラン",
      icon: "find",
      items: [item("/start/", "今日の1本診断", "3つの質問で、今日見る1本を選ぶ"), item("/study-plan/", "7日学習プラン", "無料動画を、今週の予定にする"), item("/quiz/joshiki/", "大人の常識チェック", "お金・仕事・法律・AIの全48問")]
    },
    {
      key: "my",
      title: "保存・マイページ",
      icon: "save",
      items: [item("/my/", "マイページ", "あとで見る・学習記録・進捗")],
      body: <PwaInstallButton />
    },
    { key: "info", title: "よくある質問・サイト情報", icon: "info", grid: true, items: [item("/faq/", "よくある質問"), ...MENU_INFO_LINKS.map((link) => item(link.href, link.label))] },
    {
      key: "network",
      title: "姉妹サイト",
      icon: "network",
      items: NETWORK_STATIONS.map((station) => ({
        href: station.url,
        label: station.name,
        note: station.description,
        dot: station.color,
        external: true,
        current: Boolean(station.current),
        onClick: () => {
          const key = STATION_EVENT[station.code];
          if (key) sendGaEvent(`${key}_crosslink_click`, { placement: "menu", target: `manapick_${key}` });
        }
      }))
    }
  ];
  const titleId = `${id}-title`;

  return (
    <div className="mp-menu-layer google-anno-skip">
      <button type="button" className="mp-menu-backdrop" aria-label="メニューを閉じる" tabIndex={-1} onClick={onClose} />
      <aside id={id} ref={drawerRef} className="mp-menu" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onKeyDown}>
        <div className="mp-menu-head">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- 意図した全ページ読み直し（トップへ着地）。client遷移では前ページのスクロール位置を引き継ぐため <Link> にしない。 */}
          <a className="lb-wordmark mp-menu-mark" href="/" aria-label="manapick トップへ">
            manapick
          </a>
          <h2 id={titleId} className="mp-menu-kicker">
            <span style={{ fontSize: 17, color: "var(--nw-ink)" }}>メニュー</span>
          </h2>
          <button type="button" className="mp-menu-close" onClick={onClose} aria-label="メニューを閉じる">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="mp-menu-body">
          <NetMenu
            site="mp"
            onNavigate={onClose}
            search={<SiteSearchForm id={`${id}-search`} className="is-menu" />}
            main={[
              { icon: "news", ...item("/news/", "ニュース") },
              { icon: "guide", ...item("/guide/", "ガイド") },
              { icon: "video", ...item("/youtube-learning/", "おすすめ動画") },
              { icon: "rank", ...item("/ranking/", "ランキング") },
              { icon: "theme", ...item("/learn/", "学習テーマ") },
              { icon: "word", ...item("/glossary/", "用語集") }
            ]}
            shop={[
              { icon: "shop", ...item("/shop/", "manapi商店") },
              { icon: "premium", ...item("/premium/", "プレミアム") },
              { icon: "point", href: "/my/#my-points", label: "ポイント", onClick: () => reportEntryClick("drawer") }
            ]}
            groups={groups}
          />
        </div>
      </aside>
    </div>
  );
}
