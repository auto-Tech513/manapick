"use client";

import type { ReactNode } from "react";
import { sendGaEvent } from "@/lib/retention";

type TrackedBuyLinkProps = {
  className?: string;
  href: string;
  productSlug: string;
  priceYen: number;
  placement: string;
  children: ReactNode;
};

// 購入ボタンのクリック計測（GA4 の premium_buy_click）。収益チームの日次報告で
// 商品ごとに「ページ閲覧数（GA4 標準）と購入ボタンクリック数」を並べるための計測で、
// 既存の PR リンク計測（TrackedPrLink の pr_link_click）と同じ流儀にそろえる。
export default function TrackedBuyLink({ className, href, productSlug, priceYen, placement, children }: TrackedBuyLinkProps) {
  return (
    <a
      className={className}
      href={href}
      rel="noopener"
      onClick={() => sendGaEvent("premium_buy_click", { product_slug: productSlug, price_yen: priceYen, placement })}
    >
      {children}
    </a>
  );
}
