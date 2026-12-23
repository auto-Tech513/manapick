import type { Metadata } from "next";
import AdFreeScreen from "@/components/AdFreeScreen";
import PolicyPage from "@/components/PolicyPage";
import TrackedEntryLink from "@/components/TrackedEntryLink";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";
import { HONKE_PRODUCTS, paymentLinkFor } from "./_lib/products";

// プレミアム（デジタル教材）の一覧ページ。指示244（2026-12-21）でメニュー最上位に「プレミアム」を置くための受け皿として新設。
// 様式は商品ページ（app/premium/[slug]）と同じ PolicyPage＋カードを使い、新しい様式は作らない。
// 広告は置かない（AdFreeScreen）。構造化データ（Offer など）は出さない。
export const metadata: Metadata = {
  title: "プレミアム（デジタル教材）| Manapick",
  description: fitMetaDescription(
    "動画で学んだ内容を、問題と手順で定着させる有料教材の一覧。販売中の教材は各100円（税込）で、購入後すぐにブラウザで読めます。見る・共有・スタンプ集めで500ptためるとポイント交換もできます。支払いはStripeの決済ページで行います。",
    ["購入後は購入者ページからいつでも読み直せます。", "返金と特定商取引法に基づく表記は各教材のページに載せています。"]
  ),
  openGraph: { url: absoluteUrl("/premium/") },
  alternates: { canonical: absoluteUrl("/premium/") }
};

const CARD = "min-w-0 rounded-lg border border-ink/10 bg-white p-5 shadow-card";
const LINK = "font-black text-primary";

export default function PremiumHubPage() {
  return (
    <>
      <AdFreeScreen />
      <PolicyPage
        title="プレミアム（デジタル教材）"
        lead="動画で学んだ内容を、問題と手順で定着させる有料教材です。販売中の教材は各100円（税込）で、購入後すぐにブラウザで読めます。見る・共有・スタンプ集めで500ptためると、ポイント交換で手に入れることもできます。"
        sections={[
          {
            heading: "買い方と読み方",
            body: "各教材のページから購入できます。支払いは Stripe の決済ページで行い、購入後は購入者ページからいつでも読み直せます。返金と特定商取引法に基づく表記は、各教材のページに載せています。"
          },
          {
            heading: "ポイントで交換する",
            body: (
              <>
                ポイントの残高と交換はマイページで確認できます。
                <br />
                <a className={LINK} href="/my/#my-points">
                  ポイントと進捗を見る
                </a>
              </>
            )
          }
        ]}
      >
        <div className="grid gap-6">
          {HONKE_PRODUCTS.map((product) => {
            const selling = Boolean(paymentLinkFor(product.slug));
            return (
              <section key={product.slug} className={CARD} aria-labelledby={`premium-hub-${product.slug}`}>
                <h2 id={`premium-hub-${product.slug}`} className="text-xl font-black">
                  {product.name}
                </h2>
                <p className="mt-3 leading-8">{product.summary}</p>
                <p className="mt-3 leading-8">
                  価格：{product.priceYen.toLocaleString("ja-JP")}円（税込）{selling ? "" : "（準備中）"}
                </p>
                <p className="mt-4">
                  <TrackedEntryLink
                    className={LINK}
                    href={`/premium/${product.slug}/`}
                    productSlug={product.slug}
                    placement="premium-hub"
                  >
                    {selling ? "教材のページを見る" : "準備中のページを見る"}
                    <span aria-hidden="true"> →</span>
                  </TrackedEntryLink>
                </p>
              </section>
            );
          })}
        </div>
      </PolicyPage>
    </>
  );
}
