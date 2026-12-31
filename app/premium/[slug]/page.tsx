/* 自動で配った物。正本は ops/kit/premium（直すときは正本を直して deploy.py） */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import AdFreeScreen from "@/components/AdFreeScreen";
import { HONKE_PRODUCTS, honkeProduct, paymentLinkFor } from "../_lib/products";
import { PremiumTrial } from "@/components/premium/PremiumApp";
import { Lines, PremiumShow, type Fold } from "@/components/premium/PremiumShow";
import samples from "@/components/premium/samples.json";
import { viewOf } from "@/components/premium/view";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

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

/* 見せ方（以下は deploy.py が書く） */
const INDEX = "プレミアム";
const USE = { site: "honke", points: "/my/#my-points", library: "/premium/library/", refund: <>デジタルの商品のため、原則として返金はできません。開けない・こわれているなどの不具合のときは、直すか、返金で対応します。買ったときのメールアドレスを添えて<a href="/contact/">お問い合わせ</a>ください。</> };

export default async function PremiumProductPage({ params }: Params) {
  const { slug } = await params;
  const product = honkeProduct(slug);
  const v = viewOf(slug);
  if (!product || !v) notFound();
  const buyUrl = paymentLinkFor(slug), name = product.name;
  const LEAF = v.cover.join(" "), PATH = v.path;
  void PATH;
  const mates = HONKE_PRODUCTS.filter((p) => p.slug !== slug && p.slug.startsWith("honke-")).map((p) => ({ view: viewOf(p.slug)!, href: `/premium/${p.slug}/` }));
  const folds: Fold[] = [{ title: "どんな商品か", body: <p>{product.summary}</p> }, { title: "中身をぜんぶ見る", body: <Lines items={product.includes} /> }, { title: "必要なもの", body: <Lines items={product.requirements} /> }, { title: "できること・できないこと", body: <><p>できること</p><Lines items={product.canDo} /><p>できないこと</p><Lines items={product.cannotDo} /></> }, { title: "無料のページ", body: <p>解説動画は、無料で紹介しています（YouTube の外部リンクです）。<a href={product.related.href}>{product.related.label}</a></p> }];
  const legal = <dl><dt>販売事業者</dt><dd>manapick Engineering</dd><dt>責任者・所在地・電話番号</dt><dd>請求があれば遅滞なく開示します。<a href="/contact/">お問い合わせ</a>からご請求ください。</dd><dt>販売価格</dt><dd>100円（税込）。ほかに料金はかかりません（通信料はお客様の負担です）。</dd><dt>支払いの方法と時期</dt><dd>クレジットカードなど、Stripe の決済画面で選べる方法。購入の手続きが終わったときに確定します。</dd><dt>引き渡しの時期</dt><dd>決済の確認が取れた後、購入者ページで使えます。</dd><dt>返品・返金</dt><dd>上のとおりです。</dd><dt>動作環境</dt><dd>JavaScript と Cookie が使えるブラウザ。</dd></dl>;
  return <><AdFreeScreen /><main className="study-plan-page"><header className="knowledge-header google-anno-skip"><Link href="/" aria-label="Manapick トップへ"><BrandLogo compact /></Link><Link className="knowledge-header-link" href="/start/">今日の1本診断</Link></header><nav className="knowledge-breadcrumb" aria-label="パンくず"><Link href="/">ホーム</Link><span aria-hidden="true">›</span>{LEAF ? <><Link href="/premium/">{INDEX}</Link><span aria-hidden="true">›</span><span>{LEAF}</span></> : <span>{INDEX}</span>}</nav><div style={{ maxWidth: 1152, margin: "0 auto", padding: "14px 16px 72px" }}><PremiumShow v={v} name={name} buyUrl={buyUrl} use={USE} trial={<PremiumTrial slug={slug} body={(samples as Record<string, string>)[slug] ?? ""} />} folds={folds} legal={legal} mates={mates} /></div></main></>;
}
