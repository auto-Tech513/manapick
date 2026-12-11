import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import FlashCards from "@/components/FlashCards";
import Phrase from "@/components/Phrase";
import { glossaryTerms } from "@/content/glossary";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

const cardsTitle = "用語フラッシュカード | Manapick";
const cardsDescription = fitMetaDescription(
  `Manapick用語集（全${glossaryTerms.length}語）をフラッシュカードで覚えられます。用語を見て意味を思い出し、カードをめくって確認。「覚えた」はこの端末に記録され、覚えた用語を除いて繰り返せます。`,
  ["分類は生成AI、資格、プログラミング、会計、お金などから選べます。", "仕事や試験で使う分野から集中的に覚えられます。", "登録は不要です。"]
);

export const metadata: Metadata = {
  title: cardsTitle,
  description: cardsDescription,
  alternates: {
    canonical: absoluteUrl("/glossary/cards/")
  },
  openGraph: {
    title: cardsTitle,
    description: cardsDescription,
    url: absoluteUrl("/glossary/cards/"),
    type: "website",
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  },
  twitter: {
    card: "summary_large_image",
    site: "@manapick_app",
    title: cardsTitle,
    description: cardsDescription,
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  }
};

export default function GlossaryCardsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "用語集", item: absoluteUrl("/glossary/") },
      { "@type": "ListItem", position: 3, name: "フラッシュカード", item: absoluteUrl("/glossary/cards/") }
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
        <Link href="/glossary/">用語集</Link>
        <span aria-hidden="true">›</span>
        <span>フラッシュカード</span>
      </nav>
      <section className="knowledge-hero">
        <p className="section-eyebrow">Flashcards</p>
        <h1><Phrase>用語フラッシュカード</Phrase></h1>
        <p>
          用語集の{glossaryTerms.length}語をカード形式で覚えるためのページです。用語を見て意味を思い出してからカードをめくり、「覚えた」「まだ」で仕分けます。覚えた記録はこの端末にだけ保存されます。
        </p>
      </section>
      <FlashCards />
      <section className="knowledge-section" aria-labelledby="cards-more-title">
        <h2 id="cards-more-title">覚えたあとは</h2>
        <p>
          仕分けが終わったら、<Link href="/quiz/">用語クイズ</Link>で4択の確認ができます。意味を文章で読み直すときは
          <Link href="/glossary/">用語集</Link>へどうぞ。
        </p>
      </section>
    </main>
  );
}
