import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { glossaryTerms } from "@/content/glossary";
import GlossarySearch from "@/components/GlossarySearch";
import StampMark from "@/components/StampMark";
import { absoluteUrl } from "@/lib/manapick";
import Phrase from "@/components/Phrase";
import PrBand from "@/components/PrBand";
import { fitMetaDescription } from "@/lib/meta-description";

const glossaryTitle = "用語集 | Manapick";
// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実だけ。
const glossaryDescriptionLead =
  "生成AI、プログラミング、動画編集、英語、資格学習など、Manapickで使う学び直し用語を平易に整理しました。動画を見ていて分からない言葉が出てきたときに、その場で意味と関連する学び方を確認できる用語集です。";
const glossaryDescription = fitMetaDescription(
  glossaryDescriptionLead,
  [
    `収録は${glossaryTerms.length}語。`,
    "Manapickスコアや7軸35点、初級・中級・上級の意味も確認できます。",
    "各用語から関連する動画やページへ進めます。",
    "採点方法へのリンクつき。"
  ]
);

export const metadata: Metadata = {
  title: glossaryTitle,
  description: glossaryDescription,
  alternates: {
    canonical: absoluteUrl("/glossary/")
  },
  openGraph: {
    title: glossaryTitle,
    description: glossaryDescription,
    url: absoluteUrl("/glossary/"),
    type: "article",
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  },
  twitter: {
    card: "summary_large_image",
    site: "@manapick_app",
    title: glossaryTitle,
    description: glossaryDescription,
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  }
};

export default function GlossaryPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet",
        name: "Manapick 用語集",
        url: absoluteUrl("/glossary/"),
        hasDefinedTerm: glossaryTerms.map((item) => ({
          "@type": "DefinedTerm",
          name: item.term,
          description: item.body,
          url: absoluteUrl("/glossary/#" + encodeURIComponent(item.term))
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "用語集", item: absoluteUrl("/glossary/") }
        ]
      }
    ]
  };

  return (
    <main className="knowledge-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="knowledge-header google-anno-skip">
        <Link href="/" aria-label="Manapick トップへ">
          <BrandLogo compact />
        </Link>
        <Link className="knowledge-header-link" href="/faq/">FAQ</Link>
      </header>
      <nav className="knowledge-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link>
        <span aria-hidden="true">›</span>
        <span>用語集</span>
      </nav>
      <section className="knowledge-hero">
        <p className="section-eyebrow">Glossary</p>
        <h1><Phrase>学び直し用語集</Phrase></h1>
        <p>{glossaryDescriptionLead}</p>
      </section>
      <section className="knowledge-section" aria-labelledby="glossary-list-title">
        <h2 id="glossary-list-title">用語一覧</h2>
        <GlossarySearch terms={glossaryTerms.map((item) => item.term)} />
        <div className="glossary-grid">
          {glossaryTerms.map((item) => (
            <article id={item.term} key={item.term} className="glossary-card">
              <h3>{item.term}</h3>
              <p>{item.body}</p>
              <Link href={item.href}>{item.label}へ</Link>
              {item.sourceUrl ? <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">出典：{item.sourceName}</a> : null}
            </article>
          ))}
        </div>
        <div className="stamp-mark-row">
          <StampMark stampId="s3" />
        </div>
      </section>
      <section className="knowledge-section" aria-labelledby="glossary-study-title">
        <h2 id="glossary-study-title">用語を覚える・確認する</h2>
        <div className="glossary-grid">
          <article className="glossary-card">
            <h3>用語クイズ</h3>
            <p>定義を読んで正しい用語を当てる4択クイズです。分類ごとに5問ずつ、毎回ランダムに出題されます。</p>
            <Link href="/quiz/">用語クイズへ</Link>
          </article>
          <article className="glossary-card">
            <h3>用語フラッシュカード</h3>
            <p>カードをめくって意味を確認し、「覚えた」「まだ」で仕分ける暗記用のページです。覚えた記録はこの端末に保存されます。</p>
            <Link href="/glossary/cards/">フラッシュカードへ</Link>
          </article>
        </div>
      </section>
      <PrBand page="/glossary/" placement="glossary-band" />
    </main>
  );
}
