import GuideRoute from "@/components/GuideRoute";
import BridgeLinks from "@/components/BridgeLinks";
import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import LinkText from "@/components/LinkText";
import Phrase from "@/components/Phrase";
import StampMark from "@/components/StampMark";
import { notFound } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import GuidePrCard from "@/components/GuidePrCard";
import NetworkContextBand from "@/components/NetworkContextBand";
import FoldSection from "@/components/FoldSection";
import TrackedEntryLink from "@/components/TrackedEntryLink";
import prLinksData from "@/content/pr-links.json";
import { findGuide, guidePath, guides, guideStepVideos, type Guide } from "@/lib/guides";
import { newsItems, newsPath } from "@/lib/news";
import {
  absoluteUrl,
  genreDisplayName,
  genreLabel,
  scoreText,
  videoPath,
  youtubeThumbnail,
  type Video
} from "@/lib/manapick";
import type { GuidePrLink } from "@/lib/pr-links";
import { siteStats } from "@/lib/site-stats";
import AdSlot from "@/components/AdSlot";
import ArticleTerms from "@/components/ArticleTerms";
import NewsShareBar from "@/components/NewsShareBar";
import { META_DESCRIPTION_MAX, META_DESCRIPTION_MIN, fitMetaDescription } from "@/lib/meta-description";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

// 最終更新日はガイドデータの updatedAt（実際に改訂したガイドだけが持つ）を正とし、
// 無い場合は公開日に一致させる。ビルド日を使うとデプロイのたびに全ガイドが
// 「今日更新」に見えてしまうため使わない（SEO専門家レビュー 2026-11-04）。
function guideModifiedAt(guide: Guide): string {
  return guide.updatedAt ?? guide.publishedAt;
}
// ガイド固有の生成 OG 画像（scripts/generate-guide-og.mjs、prebuild で生成）。
const guideOgImage = (slug: string) => absoluteUrl(`/og/guides/${slug}.png`);
const guideIconSources: Record<string, string> = {
  ai: "/brand/icon-ai.png",
  prog: "/brand/icon-prog.png",
  video: "/brand/icon-video.png",
  english: "/brand/icon-english.png",
  data: "/brand/icon-data.png",
  marke: "/brand/icon-marke.png",
  biz: "/brand/icon-biz.png",
  shikaku: "/brand/icon-shikaku.png",
  kaikei: "/brand/icon-kaikei.png",
  money: "/brand/icon-money.png"
};
const guidePrLinks = prLinksData as Record<string, GuidePrLink[]>;

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return {};

  const pageUrl = absoluteUrl(guidePath(guide.slug));
  // Bing の「説明が短すぎる」指摘への対応：ガイド自身の対象読者文を続けて長さと具体性を確保する。
  // 2026-12-05（seo-1205 仕様 5）：150〜160字にそろえる。150〜160字のものは従来のまま。
  // 長いものは説明文を160字以内の文末で切り、短いものは画面に出ている事実（STEP数・本数・合計時間・読了目安・日付）を足す。
  const legacyDescription = guide.audience ? `${guide.description}${guide.audience}` : guide.description;
  const description = guideMetaDescription(guide, legacyDescription);

  return {
    title: guide.title,
    description,
    alternates: {
      canonical: pageUrl
    },
    openGraph: {
      title: guide.title,
      description,
      url: pageUrl,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guideModifiedAt(guide),
      images: [
        {
          url: guideOgImage(guide.slug),
          width: 1200,
          height: 630,
          alt: "Manapick - 学び直しを、最短ルートに。"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      site: "@manapick_app",
      title: guide.title,
      description,
      images: [guideOgImage(guide.slug)]
    }
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();

  const pageUrl = absoluteUrl(guidePath(guide.slug));
  const totalVideos = guide.steps.reduce((sum, step) => sum + step.videos.length, 0);
  const totalMinutes = guide.steps.reduce((sum, step) => {
    return sum + guideStepVideos(step).reduce((stepSum, item) => stepSum + item.video.minutes, 0);
  }, 0);
  const newsCategory = ({ ai: "ai", data: "data", biz: "work" } as Record<string, string>)[guide.genre];
  const latestNews = newsCategory ? newsItems.find((item) => item.category === newsCategory) : undefined;
  const readingMinutes = guideReadingMinutes(guide);
  const learnPoints = guideLearnPoints(guide);
  const stumbleRows = guideStumbleRows(guide);
  const studyPlans = guideStudyPlans(guide, totalMinutes);
  const relatedLinks = guideRelatedLinks(guide);
  const directAnswer = guide.directAnswer ?? guideDirectAnswer(guide, totalVideos, totalMinutes);
  const quickFaq = guide.faq.slice(0, 4);
  const remainingFaq = guide.faq.slice(4);
  // STEP の一覧の中ほどに置く手動枠の位置。STEP が4つ以上のときだけ（3つ以下では前後の枠と1画面に並ぶため置かない）
  const showStepsAd = guide.steps.length >= 4;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        dateModified: guideModifiedAt(guide),
        inLanguage: "ja",
        mainEntityOfPage: pageUrl,
        image: guideOgImage(guide.slug),
        author: {
          "@id": absoluteUrl("/#organization")
        },
        publisher: {
          "@id": absoluteUrl("/#organization")
        }
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer
          }
        }))
      },
      {
        "@type": "HowTo",
        name: guide.title,
        description: guide.intro.replace(/\*\*/g, ""),
        step: guide.steps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.videos.map((item) => item.why).join(" / "),
          url: absoluteUrl(guidePath(guide.slug)) + `#step-${index + 1}`
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "ホーム",
            item: absoluteUrl("/")
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "学習ロードマップ",
            item: absoluteUrl("/guide/")
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: pageUrl
          }
        ]
      }
    ]
  };

  return (
    <main className="guide-page">
      <div className="guide-progress" aria-hidden="true" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="guide-page-header google-anno-skip">
        <Link href="/" aria-label="Manapick トップへ">
          <BrandLogo compact />
        </Link>
        <Link className="guide-header-link" href="/about-score/">採点方法</Link>
      </header>

      <nav className="guide-breadcrumb" aria-label="パンくず">
        <Link href="/">ホーム</Link>
        <span aria-hidden="true">/</span>
        <Link href="/guide/">学習ロードマップ</Link>
        <span aria-hidden="true">/</span>
        <span>{guide.title}</span>
      </nav>

      <article className="guide-article">
        <header className="guide-hero">
          <p className="section-eyebrow">{genreDisplayName(guide.genre)}ロードマップ</p>
          <h1>{guideTitle(guide.title)}</h1>
          <p>{strongText(guide.intro)}</p>
          <div className="guide-trust-row" aria-label="記事の信頼情報">
            <span>公開日: {formatDate(new Date(guide.publishedAt))}</span>
            {guide.updatedAt ? (
              <span>最終更新日: {formatDate(new Date(guide.updatedAt))}</span>
            ) : null}
            <span>読了目安: 約{readingMinutes}分</span>
            <Link href="/about-score/">採点方法を見る</Link>
            <span>情報商材誘導・誇大表現の動画は除外</span>
          </div>
        </header>

        <section className="guide-section guide-intro-section" aria-labelledby="guide-overview-title">
          <div className="guide-answer-box">
            <p className="section-eyebrow">結論先出し</p>
            <h2 id="guide-answer-title">{guide.answerTitle ?? "まず何をすればいい？"}</h2>
            <p>{strongText(directAnswer)}</p>
            <p>{guide.conclusionClosing}</p>
          </div>
          {(guide.factTables ?? []).map((table) => (
            <div className="guide-fact-table" key={table.title}>
              <h3>{table.title}</h3>
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead><tr>{table.head.map((cell) => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row.join("|")}>{row.map((cell, index) => <td key={index} data-label={table.head[index]}>{cell}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {table.note ? <p className="guide-fact-note">{table.note}</p> : null}
            </div>
          ))}
          <div className="guide-quick-faq" aria-labelledby="guide-quick-faq-title">
            <h2 id="guide-quick-faq-title">このページのQ&amp;A</h2>
            <div className="guide-faq-list">
              {quickFaq.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p><LinkText text={item.answer} /></p>
                </details>
              ))}
            </div>
          </div>
          <details className="guide-overview-fold">
            <summary>
              <h2 id="guide-overview-title">この記事でわかること</h2>
              <span className="fold-section-toggle" aria-hidden="true" />
            </summary>
          <div className="guide-point-box">
            <ul>
              {learnPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p><strong>想定読者：</strong>{guide.audience ?? genreDisplayName(guide.genre) + "を無料動画で基礎から学びたい社会人向けです。"}</p>
            <p><strong>合計視聴時間：</strong>{totalVideos}本・約{durationLabel(totalMinutes)}。動画カードの時間はvideos.jsonから自動で表示しています。</p>
          </div>
          </details>
        </section>

        <FoldSection className="guide-section" titleId="guide-reason-title" title={guide.reasonTitle ?? "なぜこの順番か（多くの人がつまずく理由）"}>
          {guide.reasonParagraphs.map((paragraph) => (
            <p key={paragraph}>{strongText(paragraph)}</p>
          ))}
        </FoldSection>

        <AdSlot slot="1438236565" placement="guide-after-reason" />
          <details className="guide-toc">
            <summary>目次</summary>
            <ol>
              <li><a href="#guide-answer-title">{guide.answerTitle ?? "まず何をすればいい？"}</a></li>
              <li><a href="#guide-quick-faq-title">このページのQ&amp;A</a></li>
              <li><a href="#guide-reason-title">なぜこの順番か</a></li>
              {guide.steps.filter((step) => guideStepVideos(step).length > 0).length >= 2 ? <li><a href="#guide-route-title">見る順の路線図</a></li> : null}
              <li><a href="#guide-videos-title">各STEPの厳選動画</a></li>
              <li><a href="#guide-next-title">つまずきポイントと回避策</a></li>
              <li><a href="#guide-plan-title">学習プラン例</a></li>
              {remainingFaq.length > 0 ? <li><a href="#guide-faq-title">補足FAQ</a></li> : null}
              <li><a href="#guide-cta-title">関連ロードマップ</a></li>
            </ol>
          </details>
        <GuideRoute steps={guide.steps.map((step) => ({ title: step.title, items: guideStepVideos(step).map((item) => item.video) }))} />
        <section className="guide-section" aria-labelledby="guide-videos-title">
          <h2 id="guide-videos-title">各STEPの厳選動画</h2>
          <div className="guide-step-list">
            {guide.steps.map((step, stepIndex) => {
              const items = guideStepVideos(step);
              const stepMinutes = items.reduce((sum, item) => sum + item.video.minutes, 0);

              return (
                <Fragment key={step.title}>
                <section
                  id={`step-${stepIndex + 1}`}
                  className={`guide-step-block is-step-${stepIndex + 1}`}
                >
                  <div className="guide-step-heading">
                    <h3>
                      <span className="guide-step-number" aria-hidden="true">{stepIndex + 1}</span>
                      <span><Phrase>{step.title}</Phrase></span>
                    </h3>
                    <span>{items.length}本・約{stepMinutes}分</span>
                  </div>
                  <div className="guide-video-grid">
                    {items.map((item) => (
                      <GuideVideoCard key={item.video.ytid} video={item.video} why={item.why} />
                    ))}
                  </div>
                </section>
                {/* 手動枠（rev-1204、2026-12-05）：STEP2 と STEP3 の切れ目（STEP が3つ以上のガイドだけ）。カードの格子の中ではなく、
                    STEP の節と節の間。前後の枠（guide-after-reason・guide-after-steps）とは STEP の節をはさむ */}
                {stepIndex === 1 && guide.steps.length >= 3 ? <AdSlot slot="1438236565" placement="guide-mid-steps" /> : null}
                </Fragment>
              );
            })}
          </div>
        </section>

        {/* PRセクションは 2026-11-29 に記事末尾からここ（STEP一覧の直後）へ移動。末尾では最初の
            アフィリエイトリンクがページの75〜84%の深さにあり、読了前に離脱する読者に届いていなかった
            （2026-11-29 実測、オーナー指摘）。部品・見た目・件数は不変で、広告枠の位置は動かしていない */}
        <GuidePrSection guide={guide} />

        <AdSlot slot="1438236565" placement="guide-after-steps" />
        <FoldSection className="guide-section" titleId="guide-next-title" title="つまずきポイントと回避策" hint={`${stumbleRows.length}項目`}>
          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  <th>つまずき</th>
                  <th>回避策</th>
                </tr>
              </thead>
              <tbody>
                {stumbleRows.map((row) => (
                  <tr key={row.stumble}>
                    <td>{row.stumble}</td>
                    <td>{row.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {(() => {
            // 表が stumblingBlocks から生成されている場合（stumbleTable が無い
            // ガイド）、同じ項目を直下のリストで二重に表示しない。
            // 表に出ていない項目（「次の一歩」等）だけをリストに残す。
            const shownLabels = new Set(stumbleRows.map((row) => row.stumble));
            const extraBlocks = guide.stumblingBlocks.filter((item) => !shownLabels.has(item.label));
            if (extraBlocks.length === 0) return null;
            return (
              <ul className="guide-advice-list">
                {extraBlocks.map((item) => (
                  <li key={item.label}>
                    <strong><Phrase>{item.label}</Phrase></strong>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            );
          })()}
        </FoldSection>

        <FoldSection className="guide-section" titleId="guide-plan-title" title="学習プラン例" hint={`${studyPlans.length}パターン`}>
          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  <th>進め方</th>
                  <th>ペース</th>
                  <th>具体例</th>
                </tr>
              </thead>
              <tbody>
                {studyPlans.map((plan) => (
                  <tr key={plan.label}>
                    <td>{plan.label}</td>
                    <td>{plan.pace}</td>
                    <td>{plan.plan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FoldSection>

        {remainingFaq.length > 0 ? (
          <section className="guide-section" aria-labelledby="guide-faq-title">
            <h2 id="guide-faq-title">補足FAQ</h2>
            <div className="guide-faq-list">
              {remainingFaq.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p><LinkText text={item.answer} /></p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <ArticleTerms title={guide.title} body={JSON.stringify([guide.intro, guide.steps, guide.faq])} />

        <BridgeLinks path={`/guide/${guide.slug}/`} />
        <NewsShareBar title={guide.title} url={absoluteUrl(`/guide/${guide.slug}/`)} />

        <section className="guide-section guide-section-muted" aria-labelledby="guide-cta-title">
          <h2 id="guide-cta-title">関連ロードマップ</h2>
          <div className="guide-cta-row">
            {relatedLinks.map((link) =>
              link.href.startsWith("/premium/") ? (
                <TrackedEntryLink key={link.href + link.label} href={link.href} productSlug={link.href.split("/")[2] ?? ""} placement="guide-related">
                  <Phrase>{link.label}</Phrase>
                </TrackedEntryLink>
              ) : (
                <a key={link.href + link.label} href={link.href}><Phrase>{link.label}</Phrase></a>
              )
            )}
          </div>
        </section>

        {slug === "g-kentei" ? (
          <div className="stamp-mark-row">
            <StampMark stampId="s2" />
          </div>
        ) : null}

        {/* 手動枠（2026-11-19 上部アンカー広告をやめた分の補い）。2026-11-26 に STEP の一覧の中ほどから STEP セクションの直前へ移したが、
            直前の枠（guide-after-reason）との間が閉じた目次だけで約406px しかなく、2枠がほぼ続いて見えていた（2026-11-28 実測、HQ 02 #89）。
            STEP・つまずき・学習プラン・補足FAQ・関連ロードマップの後（本文のまとまりの後）へ移す。表示条件（STEP 4つ以上）と枠数は不変 */}
        {showStepsAd ? <AdSlot slot="1438236565" placement="guide-after-roadmap" /> : null}

        {latestNews ? (
          <section className="guide-section guide-related-news" aria-labelledby="guide-news-title">
            <p className="section-eyebrow">Related News</p>
            <h2 id="guide-news-title">関連する公式アップデート</h2>
            <p>
              <Link href={newsPath(latestNews.id)}>
                <time dateTime={latestNews.publishedAt}>{latestNews.publishedAt.replaceAll("-", "/")}</time>
                {" "}{latestNews.headline}
              </Link>
            </p>
          </section>
        ) : null}

        <NetworkContextBand genreKey={guide.genre} pagePath={`/guide/${guide.slug}/`} />

        {/* 手動枠（2026-11-19 上部アンカー広告をやめた分の補い）：記事を読み終えた位置。直前の枠（STEP 4つ以上のガイドは
            guide-after-roadmap、それ以外は guide-after-steps）との間に、関連情報・ネットワークの帯をはさむ */}
        <AdSlot slot="1438236565" placement="guide-before-pr" />
      </article>
    </main>
  );
}

function GuidePrSection({ guide }: { guide: Guide }) {
  // 分野ぶん全部（多いと60点以上）を並べると、宅建のページに看護師の教材が並ぶなど選びにくい。
  // このガイドの題名・説明に近いものを先に6点見せ、残りは「ほかの教材も見る」に畳む（2026-12-31。点数は減らさない）
  const guideText = [guide.slug, guide.title, guide.description, ...guide.learnPoints ?? []].join(" ");
  const grams = (text: string) => Array.from(new Set(Array.from({ length: Math.max(0, text.length - 1) }, (_, i) => text.slice(i, i + 2)).filter((gram) => /^[一-龠ァ-ヶーA-Za-z0-9]{2}$/.test(gram))));
  const common = /教材|講座|資格|試験|検定|問題|テキ|キス|スト|対策|学習|勉強|無料|動画|入門|完全|攻略|2026|2027|20|02|26|27/;
  const closeness = (item: (typeof guidePrLinks)[string][number]) => grams(item.label).filter((gram) => !common.test(gram) && guideText.includes(gram)).length / Math.sqrt(grams(item.label).length + 1);
  const prItems = [...(guidePrLinks[guide.genre] ?? [])].map((item, order) => ({ item, order, near: closeness(item) })).sort((a, b) => b.near - a.near || a.order - b.order).map((entry) => entry.item);
  const firstItems = prItems.slice(0, 6);
  const moreItems = prItems.slice(6);
  const moneyNote = guide.genre === "money" ? (
    <p className="guide-pr-note">※教材・講座の紹介です。特定の金融商品の推奨ではありません。</p>
  ) : null;

  if (prItems.length > 0) {
    return (
      <section className="guide-section guide-pr-section" aria-labelledby="guide-pr-title">
        <div className="guide-pr-heading">
          <div>
            <p className="section-eyebrow">【PR】広告</p>
            <h2 id="guide-pr-title">あわせて使いたい教材・講座(PR)</h2>
            <p className="guide-pr-disclosure">本ページにはアフィリエイト広告（PR）を含みます。</p>
            <p className="guide-pr-lead">ガイドで進め方が見えたら、あとは実践あるのみです。内容に関連する講座と教材を集めました。</p>
          </div>
          <span className="guide-pr-badge">PR</span>
        </div>
        <div className="guide-pr-grid">
          {firstItems.map((item) => (
            <GuidePrCard key={item.url} genre={guide.genre} item={item} placement="guide" />
          ))}
        </div>
        {moreItems.length ? (
          <details className="guide-pr-more">
            <summary>ほかの教材・講座も見る（あと{moreItems.length}点）</summary>
            <div className="guide-pr-grid">
              {moreItems.map((item) => (
                <GuidePrCard key={item.url} genre={guide.genre} item={item} placement="guide" />
              ))}
            </div>
          </details>
        ) : null}
        {moneyNote}
      </section>
    );
  }

  const placeholderItems = [
    {
      title: "入門書・参考書",
      body: "基礎を手元で確認したい人向けの教材枠です。"
    },
    {
      title: "動画講座・スクール",
      body: "独学後に演習量を増やしたい人向けの比較枠です。"
    },
    {
      title: "実務テンプレート・ツール",
      body: "学んだ内容を仕事に移すための補助教材枠です。"
    }
  ];

  return (
    <section className="guide-section guide-pr-section" aria-labelledby="guide-pr-title">
      <div className="guide-pr-heading">
        <div>
          <p className="section-eyebrow">【PR】広告</p>
          <h2 id="guide-pr-title">あわせて使いたい教材・講座(PR)</h2>
          <p className="guide-pr-disclosure">本ページにはアフィリエイト広告（PR）を含みます。</p>
        </div>
        <span className="guide-pr-badge">PR</span>
      </div>
      <div className="guide-pr-grid">
        {placeholderItems.map((item) => (
          <div key={item.title} className="guide-pr-card" aria-disabled="true">
            <strong><Phrase>{item.title}</Phrase></strong>
            <span>{item.body}</span>
            <em>掲載準備中</em>
          </div>
        ))}
      </div>
      {moneyNote}
    </section>
  );
}

function GuideGenreIcon({ genre, className = "guide-step-icon" }: { genre: string; className?: string }) {
  const src = guideIconSources[genre];
  if (!src) return null;

  return (
    <Image
      src={src}
      alt={genreDisplayName(genre) + "のアイコン"}
      width={28}
      height={28}
      className={className}
    />
  );
}

function guideLearnPoints(guide: Guide) {
  if (guide.learnPoints && guide.learnPoints.length >= 3) return guide.learnPoints.slice(0, 3);
  return guide.conclusionBullets.slice(0, 3).map((item) => item.text);
}

function guideStumbleRows(guide: Guide) {
  if (guide.stumbleTable && guide.stumbleTable.length >= 3) return guide.stumbleTable.slice(0, 5);

  return guide.stumblingBlocks.slice(0, 3).map((item) => ({
    stumble: item.label,
    cause: "",
    solution: item.text
  }));
}

function guideStudyPlans(guide: Guide, totalMinutes: number) {
  if (guide.studyPlans && guide.studyPlans.length >= 2) return guide.studyPlans;

  return [
    {
      label: "平日15分×2週間",
      pace: "1日15分で小分け視聴",
      plan: "最初の週でSTEP1〜2を見て、2週目にSTEP3と復習へ進む"
    },
    {
      label: "週末集中",
      pace: "土日で約" + durationLabel(Math.min(totalMinutes, 240)),
      plan: "動画を一気に見ず、STEPごとに手を動かす時間を挟む"
    }
  ];
}

function guideRelatedLinks(guide: Guide) {
  const links = [
    ...guide.relatedLinks.map((link) => ({
      ...link,
      label: link.label === "ジャンルの地図を見る" ? siteStats.publishedGenreCount + "ジャンルの地図を見る" : link.label
    })),
    {
      label: genreDisplayName(guide.genre) + "の動画一覧",
      href: `/genre/${guide.genre}/`
    },
    {
      label: "トップの学習ロードマップへ",
      href: "/#roadmap"
    }
  ];
  const seen = new Set<string>();
  return links.filter((link) => {
    const key = link.href + link.label;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function guideReadingMinutes(guide: Guide) {
  const text = [
    guide.title,
    guide.description,
    guide.intro,
    ...guide.conclusionBullets.map((item) => item.label + item.text),
    ...guide.reasonParagraphs,
    ...guide.steps.flatMap((step) => [step.title, ...step.videos.map((item) => item.why)]),
    ...guide.stumblingBlocks.map((item) => item.label + item.text),
    ...guide.faq.map((item) => item.question + item.answer)
  ].join("");

  return Math.max(3, Math.ceil(text.length / 520));
}

function guideDirectAnswer(guide: Guide, totalVideos: number, totalMinutes: number) {
  const first = guide.conclusionBullets[0]?.text ?? "最初の動画で全体像をつかみ、次のSTEPで実践へ進みます";
  const second = guide.conclusionBullets[1]?.text ?? "基礎を触ったあと、応用・実務の順に進むと迷いにくくなります";
  return `結論は、${guide.steps.length}STEPを上から順番に進めることです。まず${first}。その後、${second}。合計${totalVideos}本・約${durationLabel(totalMinutes)}なので、短い時間に分けて進められます。`;
}

function GuideVideoCard({ video, why }: { video: Video; why: string }) {
  return (
    <article className="guide-video-card">
      <a className="guide-video-thumb" href={videoPath(video.ytid)} aria-label={video.title + "の詳細ページを開く"}>
        <Image
          src={youtubeThumbnail(video.ytid)}
          alt={video.title + "のサムネイル"}
          width={480}
          height={270}
          sizes="(min-width: 900px) 300px, (min-width: 560px) 44vw, 92vw"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="guide-video-thumb-pills">
          <span>{scoreText(video)}</span>
          <span>{video.minutes}分</span>
        </span>
      </a>
      <div className="guide-video-body">
        <div className="guide-video-meta">
          <GuideLevelBadge level={video.level} />
          <span>{genreLabel(video.genre)}</span>
          <a className={guideScoreClass(video)} href="/about-score/" aria-label={scoreText(video) + "。採点方法を開く"}>
            <span>{scoreText(video)}</span>
            <span className="score-badge-status is-confirmed">
              運営者が採点済み
            </span>
          </a>
        </div>
        <h4>
          <a href={videoPath(video.ytid)}><Phrase>{video.title}</Phrase></a>
        </h4>
        <p className="guide-video-why">
          <strong>なぜ選んだか：</strong>{why}
        </p>
        <a className="guide-detail-link" href={videoPath(video.ytid)}>詳細ページへ</a>
      </div>
    </article>
  );
}

function guideTitle(title: string) {
  const suffix = "完全ロードマップ【YouTube無料・2026年版】";
  if (title.endsWith(suffix)) {
    const prefix = title.slice(0, -suffix.length);
    return (
      <>
        <span><Phrase>{prefix}</Phrase></span>
        <span className="guide-title-nowrap">完全ロードマップ</span>
        <span className="guide-title-nowrap">【YouTube無料・</span>
        <span className="guide-title-nowrap">2026年版】</span>
      </>
    );
  }
  return <Phrase>{title}</Phrase>;
}

function GuideLevelBadge({ level }: { level: Video["level"] }) {
  const meta = {
    初級: { icon: "●", className: "is-beginner" },
    中級: { icon: "▲", className: "is-intermediate" },
    上級: { icon: "★", className: "is-advanced" }
  }[level];

  return (
    <span className={["level-badge", meta.className].join(" ")}>
      <span aria-hidden="true">{meta.icon}</span>
      <span>{level}</span>
    </span>
  );
}

function guideScoreClass(video: Video) {
  if (video.score === null) return "score-badge is-empty is-compact";
  if (video.score >= 28) return "score-badge is-confirmed is-high is-compact";
  if (video.score >= 20) return "score-badge is-confirmed is-mid is-compact";
  return "score-badge is-confirmed is-low is-compact";
}

function guideMetaDescription(guide: Guide, legacyDescription: string) {
  const length = legacyDescription.replace(/\s+/g, " ").trim().length;
  if (length >= META_DESCRIPTION_MIN && length <= META_DESCRIPTION_MAX) return legacyDescription;
  const totalVideos = guide.steps.reduce((sum, step) => sum + step.videos.length, 0);
  const totalMinutes = guide.steps.reduce((sum, step) => {
    return sum + guideStepVideos(step).reduce((stepSum, item) => stepSum + item.video.minutes, 0);
  }, 0);
  return fitMetaDescription(guide.description, [
    guide.audience,
    `${guide.steps.length}STEPの見る順で、合計${totalVideos}本・約${durationLabel(totalMinutes)}。`,
    `読了目安は約${guideReadingMinutes(guide)}分。`,
    guide.updatedAt ? `最終更新日は${formatDate(new Date(guide.updatedAt))}。` : `公開日は${formatDate(new Date(guide.publishedAt))}。`,
    "情報商材誘導・誇大表現の動画は除外。"
  ]);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Tokyo"
  }).format(date);
}

function durationLabel(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours <= 0) return rest + "分";
  if (rest === 0) return hours + "時間";
  return hours + "時間" + rest + "分";
}

function strongText(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, index) => (index % 2 === 1 ? <strong key={part}>{part}</strong> : part));
}
