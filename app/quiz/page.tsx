import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import GlossaryQuiz from "@/components/GlossaryQuiz";
import QuizQuestions from "@/components/QuizQuestions";
import Phrase from "@/components/Phrase";
import { glossaryTerms } from "@/content/glossary";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

const quizTitle = "用語クイズ | Manapick";
const quizDescription = fitMetaDescription(
  `Manapick用語集（全${glossaryTerms.length}語）から、定義を読んで用語を当てる4択クイズを出題します。生成AI、資格、プログラミング、会計、お金など分類ごとに5問ずつ、毎回ランダムに出ます。`,
  ["間違えた用語は、その場で関連ページと用語集へ進んで復習できます。", "解説つきの確認問題61問も収録しています。", "登録は不要で、すぐに始められます。"]
);

export const metadata: Metadata = {
  title: quizTitle,
  description: quizDescription,
  alternates: {
    canonical: absoluteUrl("/quiz/")
  },
  openGraph: {
    title: quizTitle,
    description: quizDescription,
    url: absoluteUrl("/quiz/"),
    type: "website",
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  },
  twitter: {
    card: "summary_large_image",
    site: "@manapick_app",
    title: quizTitle,
    description: quizDescription,
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  }
};

export default function QuizPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "用語クイズ", item: absoluteUrl("/quiz/") }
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
        <Link className="knowledge-header-link" href="/glossary/">用語集</Link>
      </header>
      <nav className="knowledge-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link>
        <span aria-hidden="true">›</span>
        <span>用語クイズ</span>
      </nav>
      <section className="knowledge-hero">
        <p className="section-eyebrow">Quiz</p>
        <h1><Phrase>用語クイズ</Phrase></h1>
        <p>
          用語集の定義を読んで、正しい用語を4択で当てるクイズです。動画を見る前後の確認に使えます。分類は生成AI、資格、プログラミング、会計資格、Office・資料、お金・投資、英語、データ分析と総合から選べます。
        </p>
      </section>
      <p style={{ maxWidth: 860, margin: "0 auto 20px", padding: "0 16px", fontSize: 17, fontWeight: 700 }}>
        言葉だけでなく、お金・仕事・法律まで広くためしたい人は<Link href="/quiz/joshiki/" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>大人の常識チェック（全48問）</Link>へ。
      </p>
      <GlossaryQuiz />
      <QuizQuestions />
      <section className="knowledge-section" aria-labelledby="quiz-more-title">
        <h2 id="quiz-more-title">復習のしかた</h2>
        <p>
          間違えた用語は、クイズの結果画面から関連ページへ進めます。まとめて覚え直すときは
          <Link href="/glossary/cards/">フラッシュカード</Link>、意味を一覧で確認するときは
          <Link href="/glossary/">用語集</Link>が向いています。
        </p>
      </section>
    </main>
  );
}
