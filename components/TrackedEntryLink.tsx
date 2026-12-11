"use client";

import type { ReactNode } from "react";
import { sendGaEvent } from "@/lib/retention";

type TrackedEntryLinkProps = {
  className?: string;
  href: string;
  productSlug: string;
  placement: string;
  children: ReactNode;
};

// 商品ページへの入口リンクのクリック計測（GA4 の premium_entry_click）。
// 購入ボタンの計測（TrackedBuyLink）と対で、入口→商品ページ→購入ボタンの流れを見る。
export default function TrackedEntryLink({ className, href, productSlug, placement, children }: TrackedEntryLinkProps) {
  return (
    <a
      className={className}
      href={href}
      onClick={() => sendGaEvent("premium_entry_click", { product_slug: productSlug, placement })}
    >
      {children}
    </a>
  );
}
