import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/manapick";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /api/ は「いいね」の数を返すだけで中身のページではない。Googlebot の巡回の約1割5分がここに使われ、
      // 未登録のページに回っていなかったため止める（Search Console 2026-12-26 時点の実測。ページは引き続きすべて許可）
      disallow: ["/my/", "/api/"]
    },
    sitemap: absoluteUrl("/sitemap.xml")
  };
}
