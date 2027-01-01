import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/manapick";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{
      userAgent: ["Googlebot", "bingbot"],
      allow: "/",
      // Googlebot だけに向けた指定（2026-12-30）。画面の検索や並べ替えが使うデータで、中身はHTMLにもある。Search Console の実測で
      // 巡回の約15%がこの種のファイルに使われ、約1万ページが「検出 - インデックス未登録」のまま待っていたため、ページの巡回へ回す。AIのクローラーは止めない
      disallow: ["/my/", "/api/", "/*?_rsc=", "/*search-index*.json"]
    }, {
      userAgent: "*",
      allow: "/",
      // /api/ は「いいね」の数を返すだけで中身のページではない。Googlebot の巡回の約1割5分がここに使われ、
      // 未登録のページに回っていなかったため止める（Search Console 2026-12-26 時点の実測。ページは引き続きすべて許可）
      disallow: ["/my/", "/api/"]
    }],
    sitemap: [absoluteUrl("/sitemap.xml"), absoluteUrl("/news-feed.xml")]
  };
}
