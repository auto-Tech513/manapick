import prBandsData from "@/content/pr-bands.json";
import prLinksData from "@/content/pr-links.json";
import type { GuidePrLink } from "@/lib/pr-links";

// 一覧・ハブページの PR 帯（設計依頼7、2026-12-03）。載せる教材と出し分けは content/pr-bands.json で本家が持つ。
// 書き方：
// {
//   "pages": {
//     "/guide/": {
//       "items": [
//         { "genre": "prog", "label": "スッキリわかるPython入門 第2版" },
//         { "genre": "shikaku", "url": "https://a.r10.to/xxxxxx" }
//       ],
//       "title": "（任意。省略時は「あわせて使いたい教材・講座(PR)」）",
//       "lead": "（任意。省略時は出さない）"
//     }
//   }
// }
// - キーはページのパス（末尾の / まで）。対象：/guide/ /ranking/ /news/ /learn/ /all/ /new/ /youtube-learning/ /study-plan/ /start/ /glossary/ /network/
// - items は content/pr-links.json の教材を、ジャンルのキー（genre）と label または url で指す。並びの順に表示する。
// - 設定の無いページ、items が空のページ、参照がすべて見つからないページでは何も出さない（見つからない参照はビルド時に警告だけ出す）。

export type PrBandRef = { genre: string; label?: string; url?: string };
export type PrBandConfig = { title?: string; lead?: string; items?: PrBandRef[] };
export type PrBandEntry = { genre: string; item: GuidePrLink };

const prLinks = prLinksData as Record<string, GuidePrLink[]>;
const prBands = ((prBandsData as unknown as { pages?: Record<string, PrBandConfig> }).pages ?? {}) as Record<string, PrBandConfig>;

export function resolvePrBand(page: string): { title?: string; lead?: string; entries: PrBandEntry[] } | null {
  const config = prBands[page];
  if (!config?.items?.length) return null;
  const entries: PrBandEntry[] = [];
  for (const ref of config.items) {
    const item = (prLinks[ref.genre] ?? []).find((candidate) => (ref.url ? candidate.url === ref.url : candidate.label === ref.label));
    if (item) entries.push({ genre: ref.genre, item });
    else console.warn(`[pr-bands] ${page}: pr-links.json に見つからない参照 ${JSON.stringify(ref)}`);
  }
  return entries.length > 0 ? { title: config.title, lead: config.lead, entries } : null;
}
