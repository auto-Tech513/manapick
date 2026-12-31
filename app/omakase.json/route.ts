import { guidePath, guides } from "@/lib/guides";
import { newsItems, newsPath } from "@/lib/news";

// 記事の終わりの「おまかせ3本」（components/Omakase.tsx）が、押されたときだけ読む題名の一覧。ニュースは新しい120本まで
export const dynamic = "force-static";

export function GET() {
  const news = newsItems.slice(0, 120).map((item) => [newsPath(item.id), item.headline, "ニュース"]);
  const rest = guides.map((guide) => [guidePath(guide.slug), guide.title, "学習ロードマップ"]);
  return Response.json([...news, ...rest], { headers: { "Cache-Control": "public, max-age=3600" } });
}
