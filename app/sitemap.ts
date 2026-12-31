import type { MetadataRoute } from "next";
import { guidePath, guides } from "@/lib/guides";
import {
  learningIntentPath,
  learningIntents,
  learningIntentVideos
} from "@/lib/learning-intents";
import { absoluteUrl, publishedGenreKeys, videoPath, videos, type Video } from "@/lib/manapick";
import { newsItems, newsModifiedAt, newsPath } from "@/lib/news";
import videoAddedDates from "@/content/video-added-dates.json";
import { eligibleSubPagePath, eligibleSubPages } from "@/lib/sub-pages";

export const dynamic = "force-static";

const staticRoutes = [
  "/",
  "/youtube-learning/",
  "/learn/",
  "/guide/",
  "/guide/channels/",
  "/all/",
  "/start/",
  "/study-plan/",
  "/tools/kyotsu-score/",
  "/tools/",
  "/tools/timer/",
  "/network/",
  "/ranking/",
  "/new/",
  "/news/",
  "/research/youtube-learning-data/",
  "/faq/",
  "/glossary/",
  "/glossary/cards/",
  "/quiz/",
  "/quiz/joshiki/",
  "/about-score/",
  "/operator/",
  "/affiliate/",
  "/shop/",
  "/privacy/",
  "/disclaimer/",
  "/contact/",
  "/business/",
  "/premium/",
  "/premium/honke-g-kentei-check/",
  "/premium/honke-excel-analysis-toolpak/",
  "/premium/license-gyosei-kijutsu/"
];

// 事務・法務ページ：必要だが集客価値がなく、1ページ目を占有しつつCTR0%。
// クロール予算を集客ページへ回すため優先度を下げる（noindexはしない）。
const lowPriorityRoutes = new Set<string>([
  "/faq/",
  "/operator/",
  "/contact/",
  "/about-score/",
  "/affiliate/",
  "/privacy/",
  "/disclaimer/"
]);

function staticPriority(route: string): number {
  if (route === "/") return 1;
  if (lowPriorityRoutes.has(route)) return 0.3;
  return 0.6;
}

const PAGE_REVIEW_DATES = new Map<string, string>([
  // 調査ページは画面の「最終集計日」・Article/Dataset の dateModified（REVIEWED_AT）と同じ日にする（seo-1205 仕様 1）。
  ["/research/youtube-learning-data/", "2026-11-22"],
  // ここから下はデータ由来で日付を出せない静かなページ。値はそのページ（または
  // 主なデータ）が実際に最後に変わった日で、2026-12-12 にリポジトリ履歴から実測した。
  // ページの内容を変えたら、この日付もその日に更新すること（オーナー指示 2026-12-12：
  // 全URLに実際の更新日を出す。更新していないページの日付は動かさない）。
  ["/study-plan/", "2026-12-05"],
  ["/tools/kyotsu-score/", "2027-01-01"],
  ["/tools/", "2026-12-31"],
  ["/tools/timer/", "2026-12-31"],
  ["/start/", "2026-12-05"],
  ["/faq/", "2026-12-05"],
  ["/about-score/", "2026-12-05"],
  ["/operator/", "2026-12-05"],
  ["/affiliate/", "2026-12-05"],
  ["/privacy/", "2026-12-05"],
  ["/disclaimer/", "2026-12-05"],
  ["/contact/", "2026-12-06"],
  ["/business/", "2026-12-06"],
  ["/shop/", "2026-12-05"],
  ["/glossary/", "2026-12-11"],
  ["/glossary/cards/", "2026-12-11"],
  ["/quiz/", "2026-12-31"],
  ["/quiz/joshiki/", "2026-12-31"],
  ["/network/", "2026-12-11"]
]);

function safeDate(value: string | undefined) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

// lastmod は全URLに出す（オーナー指示 2026-12-12）。動画は「運営が内容を確認した日」
// （scoreConfirmedAt）を優先し、無い旧来分は掲載を追加した日（リポジトリ履歴から
// 実測した content/video-added-dates.json、生成は scripts/generate-video-added-dates.mjs）
// を使う。YouTube 公開日はページの更新日ではないため使わない
// （SEO専門家レビュー 2026-11-04 の懸念はこの形で回避する）。
function videoModifiedAt(video: Video) {
  const own = safeDate(video.scoreConfirmedAt) ?? safeDate((videoAddedDates as Record<string, string>)[video.ytid]);
  // 動画ページに「ひと目で分かる」（図・質問と答え）を足した日。中身が変わったので、最終更新日もそれより前にはしない
  const added = safeDate("2026-12-31");
  return own && added && own > added ? own : added ?? own;
}

function latestVideoDate(items: readonly Video[]) {
  const timestamps = items
    .map(videoModifiedAt)
    .filter((date): date is Date => date !== null)
    .map((date) => date.getTime());
  return timestamps.length ? new Date(Math.max(...timestamps)) : null;
}

function latestDate(values: readonly (string | undefined)[]) {
  const timestamps = values
    .map(safeDate)
    .filter((date): date is Date => date !== null)
    .map((date) => date.getTime());
  return timestamps.length ? new Date(Math.max(...timestamps)) : null;
}

// 一覧ページは、載せている記事の日付の最新を lastmod にする（記事ページの lastmod と同じ値から作る）。
function maxDate(dates: readonly (Date | null)[]) {
  const timestamps = dates
    .filter((date): date is Date => date !== null)
    .map((date) => date.getTime());
  return timestamps.length ? new Date(Math.max(...timestamps)) : null;
}

const latestGuideDate = latestDate(guides.map((guide) => guide.updatedAt ?? guide.publishedAt));
const latestNewsDate = latestDate(newsItems.map((item) => item.lastChecked));
const latestVideoAllDate = latestVideoDate(videos);

const HUB_DATES = new Map<string, Date | null>([
  ["/guide/", latestGuideDate],
  ["/news/", latestNewsDate],
  // トップは載せているニュース・ガイド・動画の最新日（毎日の鮮度更新がそのまま伝わる）。
  ["/", maxDate([latestNewsDate, latestGuideDate, latestVideoAllDate])],
  ["/learn/", maxDate([latestGuideDate, latestVideoAllDate])],
  // 動画の一覧・特集ページは、載せている動画の最新日。
  ["/youtube-learning/", latestVideoAllDate],
  ["/all/", latestVideoAllDate],
  ["/new/", latestVideoAllDate],
  ["/ranking/", latestVideoAllDate],
  ["/guide/channels/", latestVideoAllDate]
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => {
      // 確認日が登録されていない静的ページは lastmod を付けない。
      // 無関係な最新日にフォールバックすると全ページが同日に見える。
      const reviewedAt = safeDate(PAGE_REVIEW_DATES.get(route)) ?? HUB_DATES.get(route) ?? null;
      return {
        url: absoluteUrl(route),
        ...(reviewedAt ? { lastModified: reviewedAt } : {}),
        changeFrequency: route === "/" ? "weekly" as const : "monthly" as const,
        priority: staticPriority(route)
      };
    }),
    ...videos.map((video) => ({
      url: absoluteUrl(videoPath(video.ytid)),
      ...(videoModifiedAt(video) ? { lastModified: videoModifiedAt(video)! } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.5
    })),
    ...publishedGenreKeys.map((key) => {
      const modifiedAt = latestVideoDate(videos.filter((video) => video.genre === key));
      return {
        url: absoluteUrl(`/genre/${key}/`),
        ...(modifiedAt ? { lastModified: modifiedAt } : {}),
        changeFrequency: "weekly" as const,
        priority: 0.9
      };
    }),
    ...eligibleSubPages().map((item) => {
      const modifiedAt = latestVideoDate(
        videos.filter((video) => video.genre === item.key && video.sub === item.sub)
      );
      return {
        url: absoluteUrl(eligibleSubPagePath(item)),
        ...(modifiedAt ? { lastModified: modifiedAt } : {}),
        changeFrequency: "weekly" as const,
        priority: 0.9
      };
    }),
    ...guides.map((guide) => ({
      url: absoluteUrl(guidePath(guide.slug)),
      lastModified: new Date(guide.updatedAt ?? guide.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9
    })),
    ...learningIntents.map((intent) => {
      const modifiedAt = safeDate(intent.lastReviewed) ?? latestVideoDate(learningIntentVideos(intent));
      return {
        url: absoluteUrl(learningIntentPath(intent.slug)),
        ...(modifiedAt ? { lastModified: modifiedAt } : {}),
        changeFrequency: "weekly" as const,
        priority: 0.82
      };
    }),
    ...newsItems.map((item) => ({
      url: absoluteUrl(newsPath(item.id)),
      // 記事の dateModified・画面の「最終確認」と同じ値（lib/news.ts の newsModifiedAt）。
      lastModified: new Date(newsModifiedAt(item)),
      changeFrequency: "monthly" as const,
      priority: 0.78
    }))
  ];
}
