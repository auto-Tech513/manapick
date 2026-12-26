import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdFreeScreen from "@/components/AdFreeScreen";
import PolicyPage from "@/components/PolicyPage";
import TrackedBuyLink from "@/components/TrackedBuyLink";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";
import { REDEEM_COST, REDEEMABLE_PRODUCT_SLUGS } from "@/lib/points";
import { HONKE_PRODUCTS, honkeProduct, paymentLinkFor } from "../_lib/products";

// 有料商品の商品ページ（rev2-1206 段階3。HON-069・HON-075 は 2026-12-08 に販売開始）。
// - 販売中の商品は index・サイトマップ・入口リンク（対応するガイドの relatedLinks）あり。販売していない商品は
//   PAYMENT_LINKS が空で「準備中」表示のまま（このページ自体は生成される）。LIC-105 は license 側の販売開始に合わせ 2026-12-25 に販売中へ切替。
// - 購入ボタンは PAYMENT_LINKS（_lib/products.ts の1か所）に Stripe の Payment Link の形の URL が入るまで出さず「準備中」と表示する（paymentLinkFor）。
// - 特商法の表示は、料金・支払い方法とも Stripe の決済の事実で埋めた（2026-12-08 販売開始時）。
// - 価格・返金・特商法の表示は仕様の決定どおり（特商法は氏名・住所・電話番号を載せず「請求があれば遅滞なく開示します」）。
// - 広告を置かない：AdSense の手動枠を置かず、AdFreeScreen で自動広告も読み込まない（調整役の判断 2026-12-06 J2。仕様「販売ページに AdSense 枠を新しく置かない」）。
// - 構造化データ（Offer など）は出さない。動画は外部リンクだけ（埋め込まない）。
export const dynamicParams = false;

export function generateStaticParams() {
  return HONKE_PRODUCTS.map((product) => ({ slug: product.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = honkeProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} | Manapick`,
    // meta description は seo-1205 仕様（150〜160字）に合わせる。ページ表示のリード文は product.summary のまま変えない（2026-12-27 指示259 是正）。
    description: fitMetaDescription(product.summary, [product.forWhom[0] ?? "", ...product.includes]),
    openGraph: { url: absoluteUrl(`/premium/${product.slug}/`) },
    alternates: { canonical: absoluteUrl(`/premium/${product.slug}/`) },
    // 販売中（Payment Link あり）の商品だけ index する。販売していない商品は noindex のまま。
    ...(paymentLinkFor(product.slug) ? {} : { robots: { index: false, follow: false } })
  };
}

const CARD = "min-w-0 rounded-lg border border-ink/10 bg-white p-5 shadow-card";
const LINK = "font-black text-primary";

/** 箇条を1行ずつ（PolicyPage の本文は p の中に入るため、ul ではなく改行で並べる） */
function lines(items: string[]) {
  return items.map((text, i) => (
    <span key={i}>
      {i ? <br /> : null}・{text}
    </span>
  ));
}

export default async function PremiumProductPage({ params }: Params) {
  const { slug } = await params;
  const product = honkeProduct(slug);
  if (!product) notFound();
  const paymentLink = paymentLinkFor(product.slug);
  const price = `${product.priceYen.toLocaleString("ja-JP")}円（税込）`;

  return (
    <>
      <AdFreeScreen />
      <PolicyPage
        title={product.name}
        lead={product.summary}
        sections={[
          { heading: "価格", body: `${price}。1回払いです。` },
          { heading: "対象の人", body: lines(product.forWhom) },
          { heading: "中身と量", body: lines(product.includes) },
          ...(product.sample
            ? [
                {
                  heading: "サンプル（本文の一部）",
                  body: (
                    <>
                      購入前に、本文の一部をそのまま公開しています（{product.sample.title}）。
                      {product.sample.blocks.map((block, i) => (
                        <p key={i} className="mt-3" style={{ whiteSpace: "pre-line" }}>
                          {block}
                        </p>
                      ))}
                    </>
                  )
                }
              ]
            : []),
          { heading: "読むための前提", body: lines(product.requirements) },
          { heading: "できること", body: lines(product.canDo) },
          { heading: "できないこと", body: lines(product.cannotDo) },
          {
            heading: "関係する無料のページ",
            body: (
              <>
                解説動画は本家のページで無料で紹介しています（動画は YouTube の外部リンクです）。
                <br />
                <a href={product.related.href}>{product.related.label}</a>
              </>
            )
          }
        ]}
      >
        <div className="grid gap-6">
          <section className={CARD} aria-labelledby="premium-buy-heading">
            <h2 id="premium-buy-heading" className="text-xl font-black">購入</h2>
            <p className="mt-3 leading-8">
              {price}。購入した後は、
              <Link className={LINK} href="/premium/library/">購入者ページ</Link>
              で読めます。
            </p>
            {paymentLink ? (
              <>
              <p className="mt-3 leading-8">
                購入後の流れ：①このページの「購入する」から Stripe の決済画面で支払う ②決済が終わったら購入者ページ（この端末ではそのまま開けます）で読み始められます ③別の端末で読むときは、購入時のメールに届くリンクから開いてください（ログインは30日間続きます）。読むには JavaScript と Cookie が使えるブラウザが必要です。
              </p>
              <TrackedBuyLink
                className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-black text-white shadow-button transition duration-200 ease-[var(--ease-standard)] hover:bg-primaryInk focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                href={paymentLink}
                productSlug={product.slug}
                priceYen={product.priceYen}
                placement="product-page"
              >
                購入する（Stripe の決済画面へ）
              </TrackedBuyLink>
              </>
            ) : (
              <p className="mt-5 inline-flex h-11 items-center justify-center rounded-md border border-line bg-white px-5 text-sm font-black" role="status">
                準備中
              </p>
            )}
          </section>

          {(REDEEMABLE_PRODUCT_SLUGS as readonly string[]).includes(product.slug) ? (
            <section className={CARD} aria-labelledby="premium-points-heading">
              <h2 id="premium-points-heading" className="text-xl font-black">ポイントで交換</h2>
              <p className="mt-3 leading-8">
                この商品は、Manapickのポイント{REDEEM_COST}ptで100%割引コードと交換できます。ポイントは、サイトを見ると1日5pt、記事の共有で1件5ptたまります。
                <a className={LINK} href="/my/#my-points">ポイントと進捗を見る</a>
              </p>
            </section>
          ) : null}

          <section className={CARD} aria-labelledby="premium-refund-heading">
            <h2 id="premium-refund-heading" className="text-xl font-black">返金について</h2>
            <p className="mt-3 leading-8">
              デジタルの商品のため、原則として返金はできません。ただし、本文が読めない・ファイルが壊れているなどの不具合のときは、やり直しか返金で対応します。購入時のメールアドレスを添えて
              <a className={LINK} href="/contact/">お問い合わせ</a>
              ください。
            </p>
          </section>

          <section className={CARD} aria-labelledby="premium-law-heading">
            <h2 id="premium-law-heading" className="text-xl font-black">特定商取引法に基づく表記</h2>
            <h3 className="mt-4 font-black">販売事業者</h3>
            <p className="mt-1 leading-8">manapick Engineering</p>
            <h3 className="mt-4 font-black">運営責任者・所在地・電話番号</h3>
            <p className="mt-1 leading-8">
              請求があれば遅滞なく開示します。
              <a className={LINK} href="/contact/">お問い合わせ</a>
              からご請求ください。
            </p>
            <h3 className="mt-4 font-black">販売価格</h3>
            <p className="mt-1 leading-8">{price}</p>
            <h3 className="mt-4 font-black">商品代金以外の必要料金</h3>
            <p className="mt-1 leading-8">商品代金のほかに料金はかかりません。購入者ページの閲覧にかかる通信料は、お客様の負担です。</p>
            <h3 className="mt-4 font-black">お支払い方法・お支払いの時期</h3>
            <p className="mt-1 leading-8">クレジットカードなど、Stripe の決済画面で選べる方法です。お支払いは、購入手続きの完了時に確定します。</p>
            <h3 className="mt-4 font-black">引き渡しの時期</h3>
            <p className="mt-1 leading-8">決済の確認が取れた後、購入者ページで読めます。</p>
            <h3 className="mt-4 font-black">返品・返金</h3>
            <p className="mt-1 leading-8">上の「返金について」のとおりです。</p>
            <h3 className="mt-4 font-black">動作環境</h3>
            <p className="mt-1 leading-8">JavaScript と Cookie が使えるブラウザ。</p>
          </section>
        </div>
      </PolicyPage>
    </>
  );
}
