import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { absoluteUrl } from "@/lib/manapick";
import Phrase from "@/components/Phrase";
import TrackedPrLink from "@/components/TrackedPrLink";
import { shopCategories, shopPicks, shopProducts } from "@/lib/shop-products";
import { fitMetaDescription } from "@/lib/meta-description";

const title = `manapi商店 | 学びとAI作業を続けやすくする${shopProducts.length}の定番`;
// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実だけ。
const descriptionLead =
  "学習動画やAI作業を続けやすくする実在の道具と本を、AI・プログラミング、データ分析、語学、資格、机まわりなどの用途別に1商品ずつ紹介します。";
const description = fitMetaDescription(
  descriptionLead,
  [
    `${shopProducts.length}商品に絞り、買う前に何を見るかを整理。`,
    "掲載基準は1用途1商品・公式仕様を確認・価格や在庫を断定しない。",
    "編集部のいちおしも紹介。",
    "本ページはPRを含みます。",
    `用途は${shopCategories.filter((category) => shopProducts.some((product) => product.category === category.key)).length}分類。`
  ]
);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/shop/") },
  openGraph: { title, description, url: absoluteUrl("/shop/"), type: "website", images: [{ url: absoluteUrl("/brand/ogp-manapick.png"), width: 1200, height: 630, alt: "Manapick - 学び直しを、最短ルートに。" }] },
  twitter: { card: "summary", title, description }
};

const products = shopProducts;
const categories = shopCategories.filter((category) => products.some((product) => product.category === category.key));
const productById = new Map(products.map((product) => [product.id, product]));
const picks = shopPicks.flatMap((pick) => {
  const product = productById.get(pick.id);
  return product ? [{ ...pick, product }] : [];
});
const categoryName = (key: string) => shopCategories.find((category) => category.key === key)?.name ?? key;

export default function ShopPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "トップ", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "manapi商店", item: absoluteUrl("/shop/") }
    ]
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description: descriptionLead,
    url: absoluteUrl("/shop/"),
    mainEntity: { "@type": "ItemList", numberOfItems: products.length, itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: absoluteUrl(`/shop/#${product.id}`) })) }
  };

  return (
    <main className="mp-shop-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
      <header className="mp-shop-topbar google-anno-skip"><Link href="/" aria-label="Manapickトップへ"><BrandLogo /></Link><Link href="/">学習動画へ戻る</Link></header>
      <nav className="mp-shop-breadcrumbs" aria-label="パンくず"><Link href="/">トップ</Link><span>/</span><span>manapi商店</span></nav>
      <header className="mp-shop-hero">
        <span aria-hidden="true">MP</span>
        <div><p>PR / MANAPI SHOP</p><h1><Phrase>manapi商店</Phrase></h1><strong><Phrase>学ぶ前に買うのではなく、続かない理由が道具にあるときだけ。</Phrase></strong><p>{products.length}商品に絞り、学習とAI作業のどこで役立つか、買う前に何を見るかを整理しました。</p></div>
      </header>

      <nav className="mp-shop-network" aria-label="3サイトのmanapi商店">
        <span aria-current="page"><strong>学ぶ</strong><small>manapick</small></span>
        <a href="https://ai.manapick.app/shop/" target="_blank" rel="noopener"><strong>AIを選ぶ</strong><small>manapick AI</small></a>
        <a href="https://license.manapick.app/shop/" target="_blank" rel="noopener"><strong>資格を選ぶ</strong><small>manapick license</small></a>
      </nav>

      <section className="mp-shop-policy" aria-label="掲載基準"><strong>掲載基準</strong><span>✓ 1用途1商品</span><span>✓ 公式仕様を確認</span><span>✓ 価格・在庫を断定しない</span></section>
      <nav className="mp-shop-categories" aria-label="商品カテゴリ"><a href="#category-picks">編集部のいちおし</a>{categories.map((category) => <a href={`#category-${category.key}`} key={category.key}>{category.name}</a>)}</nav>

      <section className="mp-shop-section mp-shop-picks" id="category-picks" aria-labelledby="shop-picks-title">
        <p className="mp-shop-eyebrow">EDITOR&apos;S PICK</p><h2 id="shop-picks-title">manapi編集部のいちおし</h2>
        <ol className="mp-shop-pick-list">
          {picks.map(({ id, reason, product }) => (
            <li key={id}><a href={`#${id}`}><small>{categoryName(product.category)}</small><strong><Phrase>{product.name}</Phrase></strong><span>{reason}</span><em>商品の紹介へ <span aria-hidden="true">↓</span></em></a></li>
          ))}
        </ol>
      </section>

      {categories.map((category) => (
        <section className="mp-shop-section" id={`category-${category.key}`} key={category.key}>
          <p className="mp-shop-eyebrow">ONE PICK FOR ONE JOB</p><h2>{category.name}</h2>
          <div className="mp-shop-grid">
            {products.filter((product) => product.category === category.key).map((product) => (
              <article className={product.image ? "mp-shop-card" : "mp-shop-card is-text"} id={product.id} key={product.id}>
                {product.image ? (
                  <figure className="mp-shop-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt={`${product.name}の製品画像`} width={900} height={560} loading="lazy" />
                    {product.imageCredit ? <figcaption>{product.imageCredit}</figcaption> : null}
                  </figure>
                ) : null}
                <div><p className="mp-shop-maker"><span>PR案内</span>{product.maker}</p><h3>{product.name}</h3><p className="mp-shop-fit"><strong>向いている人</strong>{product.fit}</p><p>{product.reason}</p>{product.price ? <p>価格の目安 {product.price}</p> : null}<ul>{product.checks.map((check) => <li key={check}>{check}</li>)}</ul><div className="mp-shop-actions"><TrackedPrLink genre="shop" kind="product" label={product.name} placement="shop-card" store="amazon" href={product.amazon}>Amazonで見る <span aria-hidden="true">↗</span></TrackedPrLink>{product.rakuten ? <TrackedPrLink genre="shop" kind="product" label={product.name} placement="shop-card" store="rakuten" href={product.rakuten}>楽天で見る <span aria-hidden="true">↗</span></TrackedPrLink> : null}{product.officialUrl ? <a href={product.officialUrl} target="_blank" rel="noopener noreferrer">公式仕様 <span aria-hidden="true">↗</span></a> : null}{product.guide ? <Link href={product.guide.href} aria-label={`${product.guide.title}へ`}>{product.guide.href.startsWith("/guide/") ? "関連ロードマップ" : "関連する動画"} <span aria-hidden="true">→</span></Link> : null}</div></div>
              </article>
            ))}
          </div>
        </section>
      ))}
      <p className="mp-shop-disclosure">このページの「Amazonで見る」「楽天で見る」は広告（アフィリエイト）リンクです。価格・在庫・販売元・返品条件は購入先でご確認ください。掲載順は報酬額ではなく、学習と作業への対応関係で決めています。</p>
    </main>
  );
}
