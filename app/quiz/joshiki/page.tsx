import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import BrandLogo from "@/components/BrandLogo";
import Joshiki from "@/components/Joshiki";
import css from "@/components/Joshiki.module.css";
import Phrase from "@/components/Phrase";
import { STATIONS, TOTAL } from "@/content/joshiki";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

const title = `大人の常識チェック｜お金・仕事・法律・AIの4択クイズ全${TOTAL}問`;
const description = fitMetaDescription(
  `お金、会社、仕事、くらしの法律、政治のしくみ、AIとネット、資格と学び、言葉と数字。8つの駅を好きな順に回る、社会人の一般常識クイズです。1駅6問・1〜2分、全${TOTAL}問。`,
  ["1問ごとに答えと理由がすぐわかります。", "登録なし・無料で、何日に分けてもかまいません。", "解いた駅に灯りがつきます。"]
);
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: absoluteUrl("/quiz/joshiki/") },
  openGraph: { title, description, url: absoluteUrl("/quiz/joshiki/"), type: "website", images: [absoluteUrl("/brand/ogp-manapick.png")] },
  twitter: { card: "summary_large_image", site: "@manapick_app", title, description, images: [absoluteUrl("/brand/ogp-manapick.png")] }
};

export default function Page() {
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["ホーム", "/"], ["用語クイズ", "/quiz/"], ["大人の常識チェック", "/quiz/joshiki/"]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absoluteUrl(path) })) };
  return (
    <main className="knowledge-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs).replace(/</g, "\\u003c") }} />
      <header className="knowledge-header google-anno-skip"><Link href="/" aria-label="Manapick トップへ"><BrandLogo compact /></Link><Link className="knowledge-header-link" href="/quiz/">用語クイズ</Link></header>
      <nav className="knowledge-breadcrumb" aria-label="パンくず"><Link href="/">ホーム</Link><span aria-hidden="true">›</span><Link href="/quiz/">用語クイズ</Link><span aria-hidden="true">›</span><span>大人の常識チェック</span></nav>
      <section className="knowledge-hero">
        <h1><Phrase>大人の常識チェック</Phrase></h1>
        <p>お金、仕事、法律、AI。学校であまり習わない8つのことを、4択で確かめるクイズです。全{TOTAL}問。何日に分けても、解いた駅の灯りは残ります。</p>
      </section>
      <Joshiki />
      <AdSlot slot="1438236565" placement="joshiki-after-list" />
      <section className={`knowledge-section ${css.all}`} aria-labelledby="joshiki-all">
        <h2 id="joshiki-all">全{TOTAL}問の答えと理由</h2>
        <p>先に解きたい人は、あとで開いてください。</p>
        {STATIONS.map((s) => (
          <details key={s.key}><summary>{s.name}（{s.qs.length}問）</summary><dl>{s.qs.map((q) => <div key={q.q}><dt>{q.q}</dt><dd><b>答え：{q.c[0]}</b><br />{q.why}</dd></div>)}</dl></details>
        ))}
      </section>
    </main>
  );
}
