import type { Metadata } from "next";
import Image from "next/image";
import Phrase from "@/components/Phrase";
import TopicMap from "@/components/TopicMap";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import BrandLogo from "@/components/BrandLogo";
import NetworkContextBand from "@/components/NetworkContextBand";
import PrBand from "@/components/PrBand";
import { externalRel } from "@/lib/network-links";
import { fitMetaDescription } from "@/lib/meta-description";
import {
  absoluteUrl,
  genreDisplayName,
  scoreText,
  videoPath,
  youtubeThumbnail,
  type Video
} from "@/lib/manapick";
import {
  findLearningIntent,
  intentVideoSummary,
  learningIntentPath,
  learningIntents,
  learningIntentVideos,
  relatedLearningIntents,
  type LearningIntent
} from "@/lib/learning-intents";

// 「関連ページへ進む」だけでは行き先が分からないため、行き先の種類に合わせた文言にする。
function stepLinkLabel(href: string) {
  const url = new URL(href, "https://manapick.app");
  const parts = url.pathname.split("/").filter(Boolean).map((part) => decodeURIComponent(part));
  if (parts[0] === "guide" && parts[1]) return "ロードマップを見る";
  if (parts[0] === "genre" && parts[1] && parts[2]) return `${parts[2]}の動画一覧を見る`;
  if (parts[0] === "genre" && parts[1]) return `${genreDisplayName(parts[1])}の動画一覧を見る`;
  if (parts.length === 0 && url.searchParams.get("sub")) return `${url.searchParams.get("sub")}の動画を探す`;
  if (parts.length === 0 && url.searchParams.get("genre")) return `${genreDisplayName(url.searchParams.get("genre") ?? "")}の動画を探す`;
  if (parts[0] === "shop") return "manapi商店で見る";
  if (parts[0] === "start") return "今日の1本診断へ";
  if (parts[0] === "learn" && parts[1]) return "関連テーマを見る";
  return "関連ページへ進む";
}

type LearnPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return learningIntents.map((intent) => ({ slug: intent.slug }));
}

export async function generateMetadata({ params }: LearnPageProps): Promise<Metadata> {
  const { slug } = await params;
  const intent = findLearningIntent(slug);
  if (!intent) return {};
  const pageUrl = absoluteUrl(learningIntentPath(intent.slug));
  // Bing の「説明が短すぎる」指摘への対応：対象読者（intent.audience）を足して具体性と長さを確保する。
  // 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実（厳選本数・3ステップ・情報確認日）だけ。
  const description = fitMetaDescription(`${intent.description}対象は${intent.audience}です。`, [
    `採点済みの無料動画${learningIntentVideos(intent, 6).length}本を厳選。`,
    "見る順は迷わない3ステップで整理。",
    intent.lastReviewed ? `情報確認は${formatReviewedDate(intent.lastReviewed)}。` : null,
    "よくある質問も掲載。",
    "スマホで15分から。",
    "ランキングも見られます。"
  ]);

  return {
    title: intent.title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: intent.title,
      description,
      url: pageUrl,
      type: "article",
      images: [absoluteUrl("/brand/ogp-manapick.png")]
    },
    twitter: {
      card: "summary_large_image",
      site: "@manapick_app",
      title: intent.title,
      description,
      images: [absoluteUrl("/brand/ogp-manapick.png")]
    }
  };
}

export default async function LearnIntentPage({ params }: LearnPageProps) {
  const { slug } = await params;
  const intent = findLearningIntent(slug);
  if (!intent) notFound();

  const pageUrl = absoluteUrl(learningIntentPath(intent.slug));
  const selectedVideos = learningIntentVideos(intent, 6);
  const relatedIntents = relatedLearningIntents(intent);
  const structuredData = buildStructuredData(intent, pageUrl, selectedVideos);

  return (
    <main className="knowledge-page learning-intent-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="knowledge-header google-anno-skip">
        <Link href="/" aria-label="Manapick トップへ">
          <BrandLogo compact />
        </Link>
        <Link className="knowledge-header-link" href="/learn/">学習テーマ一覧</Link>
      </header>

      <nav className="knowledge-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link>
        <span aria-hidden="true">›</span>
        <Link href="/learn/">学習テーマ別入口</Link>
        <span aria-hidden="true">›</span>
        <span>{intent.query}</span>
      </nav>

      <section className="knowledge-hero learning-intent-hero">
        <p className="section-eyebrow">検索テーマ: {intent.query}</p>
        <h1><Phrase>{intent.h1}</Phrase></h1>
        <p>{intent.lead}</p>
        <div className="learning-intent-meta" aria-label="ページの対象">
          <span>無料YouTube動画</span>
          <span>採点済み {selectedVideos.length}本を厳選</span>
          <span>スマホで15分から</span>
          {intent.lastReviewed ? <span>情報確認 {formatReviewedDate(intent.lastReviewed)}</span> : null}
        </div>
        <div className="youtube-learning-cta-row">
          <Link href="#intent-videos-title">おすすめ動画を見る</Link>
          <Link href="/start/">3つの質問で今日の1本</Link>
        </div>
      </section>

      <section className="knowledge-section learning-answer-section" aria-labelledby="intent-answer-title">
        <p className="section-eyebrow">結論</p>
        <h2 id="intent-answer-title">まず何から始める？</h2>
        <p>{intent.answer}</p>
        <p className="learning-audience"><strong>対象：</strong>{intent.audience}</p>
      </section>

      {intent.officialSources?.length ? (
        <section className="knowledge-section learning-source-section" aria-labelledby="intent-sources-title">
          <div className="learning-source-heading">
            <div>
              <p className="section-eyebrow">一次情報と選定基準</p>
              <h2 id="intent-sources-title">確認した公式情報</h2>
            </div>
            <p>
              制度・仕様は公式情報を優先し、動画は運営者が7軸35点で採点しています。
              <Link href="/about-score/">採点方法</Link>と<Link href="/operator/">運営者情報</Link>も公開しています。
            </p>
          </div>
          <div className="learning-source-list">
            {intent.officialSources.map((source) => (
              <a key={source.href} href={source.href} target="_blank" rel={externalRel(source.href)}>
                <strong><Phrase>{source.label}</Phrase></strong>
                <small>{source.note}</small>
                <span aria-hidden="true">公式サイト ↗</span>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <TopicMap list={selectedVideos} name={intent.query} firstId={selectedVideos[0]?.ytid} />

      <section className="knowledge-section" aria-labelledby="intent-steps-title">
        <p className="section-eyebrow">見る順</p>
        <h2 id="intent-steps-title">迷わない3ステップ</h2>
        <ol className="learning-step-list">
          {intent.steps.map((step, index) => {
            const isExternal = step.href.startsWith("http");
            return (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong><Phrase>{step.title}</Phrase></strong>
                  <p>{step.body}</p>
                  {isExternal ? (
                    <a href={step.href} target="_blank" rel={externalRel(step.href)}>公式サイトで確認する</a>
                  ) : (
                    <Link href={step.href}>{stepLinkLabel(step.href)}</Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <AdSlot slot="1438236565" placement="learn-after-steps" />

      <section className="knowledge-section" aria-labelledby="intent-videos-title">
        <div className="youtube-section-head">
          <div>
            <p className="section-eyebrow">厳選動画</p>
            <h2 id="intent-videos-title">このテーマでまず見たい無料動画</h2>
          </div>
          <Link href="/ranking/">ランキングも見る</Link>
        </div>
        <div className="learning-intent-video-grid">
          {selectedVideos.map((video, index) => (
            <IntentVideoCard key={video.ytid} video={video} rank={index + 1} />
          ))}
        </div>
      </section>

      <AdSlot slot="1438236565" placement="learn-after-videos" />

      <section className="knowledge-section" aria-labelledby="intent-links-title">
        <p className="section-eyebrow">次の入口</p>
        <h2 id="intent-links-title">もっと深く探す</h2>
        <div className="learning-intent-links">
          {intent.links.map((link) => {
            const isExternal = link.href.startsWith("http");
            const content = (
              <>
                <strong><Phrase>{link.label}</Phrase></strong>
                <small>{link.note}</small>
              </>
            );

            return isExternal ? (
              <a key={link.href + link.label} href={link.href} target="_blank" rel={externalRel(link.href)}>
                {content}
              </a>
            ) : (
              <Link key={link.href + link.label} href={link.href}>
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      <PrBand page={`/learn/${intent.slug}/`} placement="learn-theme-band" />

      <NetworkContextBand genreKey={intent.filters.genres[0]} pagePath={`/learn/${intent.slug}/`} />

      {relatedIntents.length ? (
        <section className="knowledge-section" aria-labelledby="related-intents-title">
          <p className="section-eyebrow">関連テーマ</p>
          <h2 id="related-intents-title">次の疑問を続けて解決する</h2>
          <div className="learning-intent-links">
            {relatedIntents.map((related) => (
              <Link key={related.slug} href={learningIntentPath(related.slug)}>
                <strong>{related.query}</strong>
                <small>{related.description}</small>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="knowledge-section" aria-labelledby="intent-faq-title">
        <p className="section-eyebrow">FAQ</p>
        <h2 id="intent-faq-title"><Phrase>{intent.query}のよくある質問</Phrase></h2>
        <div className="guide-faq-list">
          {intent.faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

function buildStructuredData(intent: LearningIntent, pageUrl: string, selectedVideos: readonly Video[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: intent.h1,
        description: intent.description,
        inLanguage: "ja",
        mainEntityOfPage: pageUrl,
        author: { "@id": absoluteUrl("/#organization") },
        publisher: { "@id": absoluteUrl("/#organization") },
        about: intent.query,
        image: [absoluteUrl("/brand/ogp-manapick.png")],
        ...(intent.lastReviewed ? { dateModified: intent.lastReviewed } : {}),
        ...(intent.officialSources?.length
          ? { citation: intent.officialSources.map((source) => source.href) }
          : {})
      },
      {
        "@type": "HowTo",
        name: intent.h1,
        description: intent.answer,
        inLanguage: "ja",
        step: intent.steps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.body,
          url: step.href.startsWith("http") ? step.href : absoluteUrl(step.href)
        }))
      },
      {
        "@type": "FAQPage",
        mainEntity: intent.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer
          }
        }))
      },
      {
        "@type": "ItemList",
        name: intent.query + "のおすすめ無料動画",
        numberOfItems: selectedVideos.length,
        itemListElement: selectedVideos.map((video, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: video.title,
          url: absoluteUrl(videoPath(video.ytid))
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "学習テーマ別入口", item: absoluteUrl("/learn/") },
          { "@type": "ListItem", position: 3, name: intent.query, item: pageUrl }
        ]
      }
    ]
  };
}

function formatReviewedDate(value: string) {
  const [year, month, day] = value.split("-");
  return year && month && day ? `${year}/${month}/${day}` : value;
}

function IntentVideoCard({ video, rank }: { video: Video; rank: number }) {
  return (
    <Link className="learning-intent-video-card" href={videoPath(video.ytid)}>
      <span className="youtube-video-thumb">
        <Image
          src={youtubeThumbnail(video.ytid)}
          alt={video.title + "のサムネイル"}
          width={480}
          height={270}
          sizes="(min-width: 920px) 320px, (min-width: 560px) 46vw, 92vw"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span>{rank}</span>
      </span>
      <span className="youtube-video-body">
        <small>{intentVideoSummary(video)}</small>
        <strong><Phrase>{video.title}</Phrase></strong>
        <em>{video.review[0] ?? scoreText(video)}</em>
      </span>
    </Link>
  );
}
