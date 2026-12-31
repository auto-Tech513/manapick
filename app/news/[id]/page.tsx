import BridgeLinks from "@/components/BridgeLinks";
import type { Metadata } from "next";
import Link from "next/link";
import FoldSection from "@/components/FoldSection";
import ZukaiFigure, { ReadableP, SmartListView, strongNumbers } from "@/components/Zukai";
import { zukaiFor } from "@/lib/zukai";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import AdSlot from "@/components/AdSlot";
import ArticleTerms from "@/components/ArticleTerms";
import BrandLogo from "@/components/BrandLogo";
import NewsShareBar from "@/components/NewsShareBar";
import { absoluteUrl } from "@/lib/manapick";
import { findNews, newsItems, newsModifiedAt, newsPath, newsReadingMinutes, relatedNewsItems, type NewsItem } from "@/lib/news";
import { fitMetaDescription } from "@/lib/meta-description";
import NetworkContextBand from "@/components/NetworkContextBand";
import { externalRel } from "@/lib/network-links";
import Phrase from "@/components/Phrase";
import GuidePrCard from "@/components/GuidePrCard";
import prLinksData from "@/content/pr-links.json";
import type { GuidePrLink } from "@/lib/pr-links";

type NewsDetailPageProps = {
  params: Promise<{ id: string }>;
};

function formatDate(value: string) {
  return value.replaceAll("-", "/");
}

// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。記事の説明文（画面の導入文）に、
// 画面に表示している事実（カテゴリ・発表日・最終確認日・確認できたことの件数・出典・読了目安・執筆）だけを足す。
// 160字を超える説明文は160字以内の文末で切る。JSON-LD の description と画面の導入文は変えない。
function newsMetaDescription(item: NewsItem) {
  return fitMetaDescription(item.description, [
    `発表は${formatDate(item.publishedAt)}、最終確認は${formatDate(item.lastChecked)}。`,
    `公式発表で確認できたこと${item.facts.length}点を整理。`,
    `出典は${item.sourceName}。`,
    `カテゴリは${item.categoryLabel}。`,
    `約${newsReadingMinutes(item)}分で読めます。`,
    "執筆・確認はManapick編集部。"
  ]);
}

export function generateStaticParams() {
  return newsItems.map((item) => ({ id: item.id }));
}

// ニュースのカテゴリを姉妹サイト連携バンドのジャンルへ対応させる。
const NEWS_GENRE: Record<string, string> = { ai: "ai", data: "data", work: "biz" };

// 記事末の PR 枠（設計依頼1、rev-1204 2026-12-05）：ニュースのカテゴリ → content/pr-links.json のジャンル。
// 複数カテゴリ（例 "ai|data|work"）は先頭で決める。2列の格子で段がそろうよう、4件（4件に満たないジャンルは2件）。
const NEWS_PR_GENRE: Record<string, string> = { ai: "ai", data: "data", work: "biz", learning: "shikaku" };
const NEWS_PR_MAX = 4;
const newsPrLinks = prLinksData as Record<string, GuidePrLink[]>;

function dualLinkScore(item: GuidePrLink) {
  const stores = new Set((item.links ?? []).map((link) => link.store));
  return stores.has("amazon") && stores.has("rakuten") ? 1 : 0;
}

function NewsPrSection({ category }: { category: string }) {
  const genre = NEWS_PR_GENRE[category.split("|")[0]];
  const all = genre ? newsPrLinks[genre] ?? [] : [];
  // Amazon・楽天の両ボタンを備えた教材を先に並べる（2026-12-10 収益強化：従来は配列順の先頭4件で、
  // 単独リンクの教材が混ざり、表示4件中ボタンが片方しかないカードが出ていた）。
  const dualFirst = [...all].sort((a, b) => dualLinkScore(b) - dualLinkScore(a));
  const items = dualFirst.slice(0, all.length >= NEWS_PR_MAX ? NEWS_PR_MAX : 2);
  if (!genre || items.length === 0) return null;
  return (
    <section className="pr-band news-pr-section guide-pr-section" aria-labelledby="news-pr-title">
      <div className="guide-pr-heading">
        <div>
          <p className="section-eyebrow">【PR】広告</p>
          <h2 id="news-pr-title">あわせて使いたい教材・講座(PR)</h2>
          <p className="guide-pr-disclosure">本ページにはアフィリエイト広告（PR）を含みます。</p>
        </div>
        <span className="guide-pr-badge">PR</span>
      </div>
      <div className="guide-pr-grid">
        {items.slice(0, 2).map((item) => (
          <GuidePrCard key={item.url} genre={genre} item={item} placement="news-detail" phrase />
        ))}
      </div>
      {/* 本文の前に教材が5点続き、記事の中身までが遠かったため、2点を先に見せて残りは畳む（2026-12-31。点数は減らさない） */}
      {items.length > 2 ? (
        <details className="guide-pr-more">
          <summary>ほかの教材も見る（あと{items.length - 2}点）</summary>
          <div className="guide-pr-grid">
            {items.slice(2).map((item) => (
              <GuidePrCard key={item.url} genre={genre} item={item} placement="news-detail" phrase />
            ))}
          </div>
        </details>
      ) : null}
    </section>
  );
}

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = findNews(id);
  if (!item) return {};
  const url = absoluteUrl(newsPath(item.id));
  const image = absoluteUrl(`/og/news/${item.id}.png`);
  const title = item.headline.length > 44 ? item.headline : `${item.headline} | Manapick 学びニュース`;
  const description = newsMetaDescription(item);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: item.publishedAt,
      modifiedTime: newsModifiedAt(item),
      section: item.categoryLabel,
      images: [{ url: image, width: 1200, height: 630, alt: item.headline }]
    },
    twitter: {
      card: "summary_large_image",
      site: "@manapick_app",
      title,
      description,
      images: [image]
    }
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { id } = await params;
  const item = findNews(id);
  if (!item) notFound();

  const url = absoluteUrl(newsPath(item.id));
  const related = relatedNewsItems(item);
  const image = absoluteUrl(`/og/news/${item.id}.png`);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: item.headline,
        description: item.description,
        image: [image],
        datePublished: item.publishedAt,
        dateModified: newsModifiedAt(item),
        articleSection: item.categoryLabel,
        inLanguage: "ja",
        mainEntityOfPage: url,
        author: { "@id": absoluteUrl("/#organization") },
        publisher: { "@id": absoluteUrl("/#organization") },
        citation: item.sourceUrl
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "学びニュース", item: absoluteUrl("/news/") },
          { "@type": "ListItem", position: 3, name: item.headline, item: url }
        ]
      }
    ]
  };

  return (
    <main className="knowledge-page news-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="knowledge-header google-anno-skip">
        <Link href="/" aria-label="Manapick トップへ"><BrandLogo compact /></Link>
        <Link className="knowledge-header-link" href="/news/">ニュース一覧</Link>
      </header>
      <nav className="knowledge-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link><span aria-hidden="true">›</span>
        <Link href="/news/">学びニュース</Link><span aria-hidden="true">›</span>
        <span>{item.categoryLabel}</span>
      </nav>

      <header className={`news-article-hero is-${item.category}`}>
        <div className="news-article-kicker">
          <span>{item.categoryLabel}</span>
          <span>公式情報を確認</span>
        </div>
        <h1><Phrase>{item.headline}</Phrase></h1>
        <p>{item.description}</p>
        <div className="news-article-dates">
          <time dateTime={item.publishedAt}>発表 {formatDate(item.publishedAt)}</time>
          <time dateTime={item.lastChecked}>最終確認 {formatDate(item.lastChecked)}</time>
          <span>約{newsReadingMinutes(item)}分</span>
        </div>
        <p className="news-article-byline">執筆・確認：<Link href="/operator/">Manapick 編集部</Link></p>
      </header>

      <div className="news-article-layout">
        <article className="news-article-body">
          <section className="news-fact-section" aria-labelledby="facts-title">
            <h2 id="facts-title">公式発表で確認できたこと</h2>
            <ul>{item.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
          </section>

          {item.figure ? (
            <section className="news-figure" aria-labelledby="figure-title">
              <h2 id="figure-title">{item.figure.title}</h2>
              <table>
                {item.figure.type === "compare" ? (
                  <>
                    <thead>
                      <tr><th scope="col">項目</th><th scope="col">変更前</th><th scope="col">変更後</th></tr>
                    </thead>
                    <tbody>
                      {item.figure.rows.map((row) => (
                        <tr key={row.label}><th scope="row">{row.label}</th><td>{row.before}</td><td>{row.after}</td></tr>
                      ))}
                    </tbody>
                  </>
                ) : (
                  <tbody>
                    {item.figure.rows.map((row) => (
                      <tr key={row.label}><th scope="row">{row.label}</th><td>{row.value}</td></tr>
                    ))}
                  </tbody>
                )}
              </table>
            </section>
          ) : null}

          {/* 手動枠（2026-11-19 上部アンカー広告をやめた分の補い）：本文の導入（公式発表で確認できたこと）の直後 */}
          <AdSlot slot="1438236565" placement="news-after-facts" />

          <section className="news-why-care" aria-labelledby="why-care-title">
            <p className="section-eyebrow">Why It Matters</p>
            <h2 id="why-care-title">この更新が学びにどう関係するか</h2>
            <p>{item.whyCare}</p>
          </section>

          {/* PR 枠の前倒し（2026-12-10 収益強化）：従来は記事末（出典・関連の後）で到達率が低かったため、
              既存の NewsPrSection をそのまま「学びとの関係」の直後へ移した。新規の見た目は作っていない */}
          <NewsPrSection category={item.category} />

          {item.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <FoldSection defaultOpen className="news-detail-fold" titleId={`news-section-${index + 1}`} title={section.heading}>
                {zukaiFor(`/news/${item.id}/`).filter((entry) => entry.at === index).map((entry) => <ZukaiFigure key={entry.z.title} z={entry.z} />)}
                {section.paragraphs.map((paragraph) => <ReadableP key={paragraph} text={paragraph} r={strongNumbers} />)}
                {section.bullets?.length ? (
                  <SmartListView items={section.bullets} r={strongNumbers} fallback={<ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>} />
                ) : null}
              </FoldSection>
              {/* 手動枠（2026-11-27 広告配置の原則で関連ニュース後から移設）：本文の節と節の切れ目。
                  段落内・文中への挿入ではなく、2つ目の節を読み終えた位置で目に入る */}
              {index === 1 ? <AdSlot slot="1438236565" placement="news-mid-sections" /> : null}
            </Fragment>
          ))}
          <ArticleTerms title={item.headline} body={JSON.stringify(item)} />
        </article>

        <aside className="news-article-aside" aria-label="出典と次の学習">
          <section>
            <p className="section-eyebrow">Primary Source</p>
            <h2>出典</h2>
            <p>制度・仕様・提供日は変わる場合があります。最新情報は公式発表で確認してください。</p>
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{item.sourceName} <span aria-hidden="true">↗</span></a>
            <small>最終確認 {formatDate(item.lastChecked)}</small>
          </section>
          <section>
            <p className="section-eyebrow">Next Step</p>
            <h2>次に進む</h2>
            <nav aria-label="関連記事">
              {item.relatedLinks.map((link) => {
                const external = link.href.startsWith("http");
                return external ? (
                  <a key={link.href} href={link.href} target="_blank" rel={externalRel(link.href)}>{link.label} <span aria-hidden="true">↗</span></a>
                ) : (
                  <Link key={link.href} href={link.href}>{link.label} <span aria-hidden="true">→</span></Link>
                );
              })}
            </nav>
          </section>
        </aside>
      </div>

      {related.length ? (
        <section className="news-related" aria-labelledby="news-related-title">
          <p className="section-eyebrow">Related News</p>
          <h2 id="news-related-title">同じカテゴリのニュース</h2>
          <ul>
            {related.map((rel) => (
              <li key={rel.id}>
                <Link href={newsPath(rel.id)}>
                  <time dateTime={rel.publishedAt}>{formatDate(rel.publishedAt)}</time>
                  <span>{rel.headline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* 手動枠は本文の節の切れ目へ移設済み（news-mid-sections、2026-11-27 広告配置の原則：
          記事末尾寄りの位置は到達率が低く「配置した」と数えない） */}

      {/* 手動枠（rev-1204、2026-12-05）：読了直後・関連リンク群（姉妹サイトの帯）の前。PR 枠とは「同じカテゴリのニュース」の節をはさむ
          ため、関連ニュースが無い記事では出さない */}
      {related.length ? <AdSlot slot="1438236565" placement="news-after-related" /> : null}

      <NetworkContextBand genreKey={NEWS_GENRE[item.category] ?? "biz"} skipHrefs={item.relatedLinks.map((link) => link.href)} />

      <div className="news-gutter"><BridgeLinks path={`/news/${item.id}/`} /></div>
      <NewsShareBar title={item.headline} url={url} />
    </main>
  );
}
