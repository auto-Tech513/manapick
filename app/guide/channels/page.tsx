import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { findGuide, guidePath } from "@/lib/guides";
import { absoluteUrl, videos } from "@/lib/manapick";
import Phrase from "@/components/Phrase";
import AdSlot from "@/components/AdSlot";
import { channelFeatures } from "@/content/channel-features";
import { fitMetaDescription } from "@/lib/meta-description";

const pageTitle = "チャンネル特集一覧｜見る順番つきで学ぶ | Manapick";
// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実だけ。
const pageDescriptionLead =
  "Manapick に掲載本数の多いYouTubeチャンネルを、見る順番つきで特集する一覧です。各特集は入門から応用までの並び、つまずきポイント、向いていないケースまでをまとめ、動画はすべて無料で見られます。";
const pageDescription = fitMetaDescription(
  pageDescriptionLead,
  [
    `特集は${channelFeatures.length}チャンネル。`,
    "会員登録は不要です。",
    "チャンネルごとに、最初に見る1本と続ける順番が分かります。"
  ]
);

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: absoluteUrl("/guide/channels/") },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: absoluteUrl("/guide/channels/"),
    type: "website",
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  },
  twitter: {
    card: "summary_large_image",
    site: "@manapick_app",
    title: pageTitle,
    description: pageDescription,
    images: [absoluteUrl("/brand/ogp-manapick.png")]
  }
};

export default function ChannelFeaturesPage() {
  const pageUrl = absoluteUrl("/guide/channels/");
  const entries = channelFeatures.map((feature) => {
    const guide = findGuide(feature.guideSlug);
    const channelVideos = videos.filter((video) => video.channel.trim() === feature.channel.trim());
    const scored = channelVideos.filter((video) => typeof video.score === "number");
    const average = scored.length
      ? scored.reduce((sum, video) => sum + (video.score as number), 0) / scored.length
      : 0;
    return { feature, guide, count: channelVideos.length, average };
  }).filter((entry) => entry.guide);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "チャンネル特集一覧",
        description: pageDescriptionLead,
        url: pageUrl,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: entries.length,
          itemListElement: entries.map((entry, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: entry.feature.channel,
            url: absoluteUrl(guidePath(entry.feature.guideSlug))
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "学習ロードマップ", item: absoluteUrl("/guide/") },
          { "@type": "ListItem", position: 3, name: "チャンネル特集", item: pageUrl }
        ]
      }
    ]
  };

  return (
    <main className="guide-index-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="knowledge-header google-anno-skip">
        <Link href="/" aria-label="Manapick トップへ"><BrandLogo compact /></Link>
        <Link className="knowledge-header-link" href="/start/">今日の1本診断</Link>
      </header>
      <nav className="knowledge-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link><span aria-hidden="true">/</span><Link href="/guide/">学習ロードマップ</Link><span aria-hidden="true">/</span><span>チャンネル特集</span>
      </nav>
      <section className="guide-index-hero">
        <p className="section-eyebrow">シリーズで学ぶ</p>
        <h1><Phrase>チャンネル特集一覧</Phrase></h1>
        <p>同じチャンネルの動画は、入門から応用までが一続きになっています。掲載本数の多いチャンネルを、見る順番・つまずきポイント・向いていないケースつきで特集しました。</p>
      </section>
      <AdSlot slot="1438236565" placement="guide-channels-after-hero" />
      <section className="guide-index-list" aria-label="チャンネル特集">
        {entries.map((entry, index) => (
          <Link key={entry.feature.guideSlug} href={guidePath(entry.feature.guideSlug)}>
            <span className="guide-index-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="guide-index-copy">
              <small>{entry.feature.theme}・掲載{entry.count}本・平均{entry.average.toFixed(1)}点</small>
              <strong><Phrase>{entry.feature.channel}</Phrase></strong>
              <span>{entry.guide?.description}</span>
            </span>
            <span className="guide-index-arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
