"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import GlobalNav from "@/components/GlobalNav";
import { OPEN_MENU_EVENT } from "@/components/RailMenuButton";
import s from "./SiteTopBar.module.css";

/** 下層ページ共通のヘッダー（ロゴ・上部メニュー・診断・メニュー。検索は上の帯と下のバーにある）。トップは ManapickApp が同じ並びの帯を持つので出さない */
export default function SiteTopBar() {
  if ((usePathname() ?? "/") === "/") return null;
  return (
    <header className={`${s.bar} google-anno-skip`}>
      <div className={s.in}>
        <Link href="/" prefetch={false} className={`lb-wordmark ${s.logo}`} aria-label="Manapick トップへ">manapick</Link>
        <GlobalNav />
        <div className={s.side}>
          <a className={s.my} href="/my/">マイページ</a>
          <a className={s.go} href="/start/">今日の1本診断</a>
          <MenuToggle />
        </div>
      </div>
    </header>
  );
}

/** 右上の☰。PC は上のネットワークの帯に「メニュー」があるため、スマホとタブレットだけに出す */
export function MenuToggle() {
  return (
    <button type="button" className={s.menu} aria-haspopup="dialog" aria-label="メニューを開く" onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    </button>
  );
}
