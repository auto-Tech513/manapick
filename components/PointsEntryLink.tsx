"use client";

import type { ReactNode } from "react";
import { reportEntryClick, type PointsEntryKind } from "@/lib/popups";

/**
 * ポイント制度の入口リンク（フッター・ドロワー・トップ紹介節）。
 * クリックで points_entry_click（site・entry）を送る（共通契約 §9.2）。
 * 見た目は呼び出し側の className のまま（既存トークンのみ）。
 */
export default function PointsEntryLink({
  entry,
  href,
  className,
  children
}: {
  entry: PointsEntryKind;
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} onClick={() => reportEntryClick(entry)}>
      {children}
    </a>
  );
}
