import JoshikiBand from "@/components/JoshikiBand";
import { PopularPages } from "@/components/PopularPages";
import type { Metadata } from "next";
import ManapickApp from "@/components/ManapickApp";
import LatestNewsBand from "@/components/LatestNewsBand";
import PrBand from "@/components/PrBand";
import PointsEntryLink from "@/components/PointsEntryLink";
import TrackedEntryLink from "@/components/TrackedEntryLink";
import { shopProducts } from "@/lib/shop-products";
import Phrase from "@/components/Phrase";
import StampMark from "@/components/StampMark";
import professionRoutesData from "@/content/professions.json";
import roadmapsData from "@/content/roadmaps.json";
import { absoluteUrl, genreDisplayName, isoDuration, videoPath, videos } from "@/lib/manapick";
import { rankedVideos } from "@/lib/rankings";
import { siteStats } from "@/lib/site-stats";
import { chipBreaks, phraseBreaks } from "@/lib/phrase-breaks";
import { siteMenuBreaks } from "@/lib/site-menu-breaks";
import { fitMetaDescription } from "@/lib/meta-description";

const buildReferenceTime = Date.now();
// 動画タイトルの文節境界（BudouX、ビルド時）。クライアント部品 ManapickApp へオフセットだけ渡す。
const videoTitleBreaks: Record<string, number[]> = Object.fromEntries(
  [
    ...videos.map((video) => [video.ytid, phraseBreaks(video.title)] as const),
    // 「トピックから絞り込む」のチップ（サブジャンル名）。「国家公務員採｜用一般職試験」のような語中改行を防ぐ
    ...Array.from(new Set(videos.map((video) => video.sub).filter(Boolean))).map((sub) => ["sub:" + sub, chipBreaks(sub)] as const)
  ].filter(([, breaks]) => breaks.length > 0)
);
const homeTitle = "Manapick | 無料YouTube学習動画を、見る順まで整理";
// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実だけ。
const homeDescription = fitMetaDescription(
  "社会人の学び直し・リスキリングに役立つ無料YouTube学習動画" +
    siteStats.totalVideos +
    "本を、独自の7軸35点採点レビューとレベル別の見る順（ロードマップ）で整理するメディア。生成AI・プログラミング・資格・英語・お金など10ジャンルを、初級から上級まで登録不要・全部無料で案内します。",
  ["今週のイチオシから見始められます。", "人気・高スコア・新着のランキングも掲載。"]
);
const homeOgImage = absoluteUrl("/brand/ogp-manapick.png");
const homeCarouselVideos = [
  ...rankedVideos("popular", 4),
  ...rankedVideos("new", 4),
  ...rankedVideos("score", 4)
];
const homeFaq = [
  {
    "@type": "Question",
    name: "YouTubeで直接探すのと何が違いますか？",
    acceptedAnswer: {
      "@type": "Answer",
      text: "YouTubeのおすすめは視聴時間を基準に表示されますが、Manapickは学習に役立つかどうかだけを7軸35点満点で採点し、煽り・誇大系の動画は掲載しません。さらに初級→中級→上級のロードマップで見る順番まで設計しているため、次に見る一本を迷わず決められます。"
    }
  },
  {
    "@type": "Question",
    name: "リスキリングは何から始めるのがおすすめですか？",
    acceptedAnswer: {
      "@type": "Answer",
      text: "まずは目的を1つに絞り、15〜30分で見られる初級動画から始めるのがおすすめです。迷う場合は今日の1本診断、職業別の入口、ジャンル別ロードマップから選べます。"
    }
  },
  {
    "@type": "Question",
    name: "無料の学習動画だけで始められますか？",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Manapickで紹介するのはYouTube上で公開されている動画です。リンクまたはYouTube公式プレーヤーから視聴でき、会員登録は不要です。必要になった段階で書籍や講座を補助教材として検討できます。"
    }
  }
];
type ProfessionRoute = {
  id: string;
  title: string;
  skill: string;
  relatedText: string;
  href: string;
  guideHref: string;
  careerLinks: readonly {
    label: string;
    href: string;
  }[];
  destinations: readonly {
    label: string;
    href: string;
    guideHref?: string;
  }[];
};
const professionRoutes = professionRoutesData as readonly ProfessionRoute[];
type RoadmapStep = {
  label: string;
  level: string;
  stage?: string;
  goal: string;
  videos: string[];
};
type Roadmap = {
  genre: string;
  title: string;
  steps: RoadmapStep[];
};
const roadmaps = roadmapsData as readonly Roadmap[];

function roadmapTotalMinutes(roadmap: Roadmap) {
  return roadmap.steps.reduce((total, step) => {
    return total + step.videos.reduce((stepTotal, ytid) => {
      return stepTotal + (videos.find((video) => video.ytid === ytid)?.minutes ?? 0);
    }, 0);
  }, 0);
}

function roadmapHowToNodes() {
  return roadmaps.map((roadmap) => {
    const genreName = genreDisplayName(roadmap.genre);
    const totalMinutes = roadmapTotalMinutes(roadmap);

    return {
      "@type": "HowTo",
      name: `${roadmap.title}｜${genreName}を学ぶ見る順`,
      description: `${genreName}を初級から順番に進めるためのManapickロードマップです。各ステップで見る動画と到達ゴールを整理しています。`,
      totalTime: totalMinutes > 0 ? isoDuration(totalMinutes) : undefined,
      supply: [
        {
          "@type": "HowToSupply",
          name: "YouTubeで公開されている学習動画"
        }
      ],
      tool: [
        {
          "@type": "HowToTool",
          name: "Manapickロードマップ"
        }
      ],
      step: roadmap.steps.map((step, index) => {
        const stepVideos = step.videos
          .map((ytid) => videos.find((video) => video.ytid === ytid))
          .filter((video): video is (typeof videos)[number] => Boolean(video));

        return {
          "@type": "HowToStep",
          position: index + 1,
          name: `${step.label} ${step.stage ?? step.level}: ${step.goal}`,
          text: stepVideos.length > 0
            ? `${step.goal} 視聴する動画: ${stepVideos.map((video) => video.title).join(" / ")}`
            : step.goal,
          url: absoluteUrl(`/#roadmap`)
        };
      })
    };
  });
}

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: absoluteUrl("/")
  },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: absoluteUrl("/"),
    type: "website",
    images: [
      {
        url: homeOgImage,
        width: 1200,
        height: 630,
        alt: "Manapick - 学び直しを、最短ルートに。"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    site: "@manapick_app",
    title: homeTitle,
    description: homeDescription,
    images: [homeOgImage]
  }
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Manapick 注目の12本",
        numberOfItems: homeCarouselVideos.length,
        itemListElement: homeCarouselVideos.map((video, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(videoPath(video.ytid)),
          name: video.title
        }))
      },
      {
        "@type": "ItemList",
        name: "Manapick 職業別の学習入口",
        itemListElement: professionRoutes.map((route, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl("/#profession-" + route.id),
          name: route.title,
          item: {
            "@type": "DefinedTerm",
            name: route.title,
            description: route.skill + " 関連: " + route.relatedText,
            url: absoluteUrl(route.href),
            sameAs: route.careerLinks.map((careerLink) => careerLink.href),
            subjectOf: route.destinations.map((destination) => ({
              "@type": "CreativeWork",
              name: destination.label,
              url: absoluteUrl(destination.guideHref || destination.href)
            }))
          }
        }))
      },
      {
        "@type": "FAQPage",
        mainEntity: homeFaq
      },
      ...roadmapHowToNodes().slice(0, 1)
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <ManapickApp
        referenceTime={buildReferenceTime}
        titleBreaks={videoTitleBreaks}
        menuBreaks={siteMenuBreaks()}
        afterHero={
          // rev-1204（2026-12-05）：manapi商店の入口。PC はヘッダーのナビにあるが、768px 以下ではナビが隠れてフッターにしか
          // 無かったため、ヒーロー直後の最初の節の切れ目に置く（既存の見出し帯 lb-eh とボタン lb-btn-ink だけで組む）
      <>
      <JoshikiBand />
      <section className="lb-sec lb-shop-band" aria-labelledby="shop-band-title">
        <div className="lb-eh">
          <div className="lb-eh-stack">
            <span className="lb-code">PR · MANAPI SHOP</span>
            <h2 id="shop-band-title">manapi商店</h2>
          </div>
          <p><Phrase>{`学びとAI作業を続けやすくする道具と本を、用途別に${shopProducts.length}点。編集部のいちおしもここから。`}</Phrase></p>
          <a className="lb-btn-ink" href="/shop/">
            manapi商店を見る
            <i aria-hidden="true">→</i>
          </a>
        </div>
      </section>
      <section className="lb-sec" aria-labelledby="premium-band-title">
        <div className="lb-eh">
          <div className="lb-eh-stack">
            <span className="lb-code">有料教材 · PREMIUM</span>
            <h2 id="premium-band-title">デジタル教材</h2>
          </div>
          <p><Phrase>{`動画で学んだ内容を、問題と手順で定着させる有料教材。各100円で、購入後すぐにブラウザで読めます。`}</Phrase></p>
          <div className="lb-faq-acts">
            <TrackedEntryLink className="lb-btn-line" href="/premium/honke-g-kentei-check/" productSlug="honke-g-kentei-check" placement="top-band">
              G検定の確認問題50問
              <i aria-hidden="true">→</i>
            </TrackedEntryLink>
            <TrackedEntryLink className="lb-btn-line" href="/premium/honke-excel-analysis-toolpak/" productSlug="honke-excel-analysis-toolpak" placement="top-band">
              Excel分析ツールの手順書
              <i aria-hidden="true">→</i>
            </TrackedEntryLink>
          </div>
        </div>
      </section>
      <section className="lb-sec" aria-labelledby="points-band-title">
        <div className="lb-eh">
          <div className="lb-eh-stack">
            <span className="lb-code">ポイント · POINTS</span>
            <h2 id="points-band-title">ポイント・スタンプラリー</h2>
          </div>
          <p><Phrase>読むだけでポイントがたまります。サイトを見ると1日5pt、記事の共有で1件5pt。姉妹サイト6つを回るスタンプラリーで全30個を集めると100pt。500ptたまると、デジタル教材の100%割引コードと交換できます。</Phrase></p>
          <PointsEntryLink entry="top_section" className="lb-btn-ink" href="/my/#my-points">
            ポイントと進捗を見る
            <i aria-hidden="true">→</i>
          </PointsEntryLink>
        </div>
      </section>
      </>
        }
        afterContent={
          <>
      <PrBand page="/" placement="top-band" />
      <LatestNewsBand />
      <section className="lb-sec" aria-labelledby="home-faq-title">
        <div className="lb-faq">
          <div className="lb-faq-side">
            <div className="lb-eh-stack">
              <span className="lb-code-jp">初めての方へ</span>
              <h2 id="home-faq-title">
                <span>Manapickのよくある質問</span>
              </h2>
              <p>無料動画の選び方と、学び始める順番を短くまとめました。</p>
            </div>
            <div className="lb-faq-acts">
              <a className="lb-btn-line" href="/faq/">
                FAQをすべて見る
                <i aria-hidden="true">→</i>
              </a>
              <a className="lb-btn-ink" href="/start/">
                3つの質問で今日の1本を選ぶ
                <i aria-hidden="true">→</i>
              </a>
            </div>
          </div>
          <div className="lb-qa">
            {homeFaq.map((item, index) => (
              <details key={item.name} open={index === 0}>
                <summary>
                  <em>Q.</em>
                  {item.name}
                  <i aria-hidden="true" />
                </summary>
                <p className="lb-ans">{item.acceptedAnswer.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="lb-sec">
        <PopularPages limit={24} />
      </section>
      <div className="stamp-mark-row">
        <StampMark stampId="s1" />
      </div>
          </>
        }
      />
    </>
  );
}
