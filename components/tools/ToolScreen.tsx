/* 自動で配った物。正本は ops/kit/tools（直すときは正本を直して deploy.py） */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import AdSlot from "@/components/AdSlot";
import ToolRunner from "@/components/tools/ToolRunner";
import StudyTimer from "@/components/tools/StudyTimer";
import { ToolBody, ToolIndex, toolJsonLd } from "@/components/tools/ToolBody";
import { TOOLS } from "@/lib/tools/text";

const SITE = { origin: "https://manapick.app", name: "manapick", index: "勉強に使える道具" };
const LOOK = { accent: "#5b82f0", on: "#fff", tint: "#eaf0ff" };
const TODAY = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
const EXTRA = [{ href: "/study-plan/", name: "7日学習プラン", short: "無料動画を、今週の予定にする" }, { href: "/quiz/", name: "3分クイズ", short: "用語を4択でためす" }, { href: "/start/", name: "今日の1本診断", short: "3つの質問で、今日見る1本を選ぶ" }];
const find = (slug: string) => TOOLS.find((t) => t.slug === slug)!;
const meta = (title: string, description: string, path: string): Metadata => ({ title: { absolute: `${title}｜${SITE.name}` }, description, alternates: { canonical: `${SITE.origin}${path}` }, openGraph: { title, description, url: `${SITE.origin}${path}`, siteName: SITE.name, locale: "ja_JP", type: "website", images: ["https://manapick.app/brand/ogp-manapick.png"] }, twitter: { card: "summary_large_image", title, description, images: ["https://manapick.app/brand/ogp-manapick.png"] } });
/** 150字に届かない説明文に、どのページにも当てはまる短い事実を足す（160字まで。Bing の「説明文が短い」への対応、2027-01-01） */
function fillDescription(text: string, facts: string[]): string {
  if (text.length >= 150 || !text) return text;
  let best = text;
  const walk = (i: number, acc: string): boolean => {
    if (acc.length > 160) return false;
    if (acc.length > best.length) best = acc;
    if (acc.length >= 150) return true;
    return i < facts.length && (walk(i + 1, acc + facts[i]) || walk(i + 1, acc));
  };
  walk(0, /[。！？…]$/.test(text) ? text : `${text}。`);
  return best;
}
export const toolMeta = (slug: string): Metadata => { const t = find(slug); return meta(t.title, fillDescription(`${t.lead}${t.gains.map(([a, b]) => `${a}：${b}`).join("、")}。登録なし・無料で使えます。`, ["入れた内容は、どこにも送りません。", "スマホでもそのまま使えます。", "結果はその場で出ます。"]), `/tools/${slug}/`); };
export const indexMeta = (): Metadata => meta(`${SITE.index}｜${TOOLS.map((t) => t.name).slice(0, 4).join("・")}`, `登録なしで使える、勉強の道具です。入れた内容は、どこにも送りません。${TOOLS.map((t) => `${t.name}（${t.short}）`).join("、")}。`, "/tools/");

function Shell({ index, leaf, path, children }: { index: string; leaf?: string; path: string; children: ReactNode }) {
  void path;
  return <main className="study-plan-page"><nav className="knowledge-breadcrumb" aria-label="パンくず"><Link href="/">ホーム</Link><span aria-hidden="true">›</span>{leaf ? <><Link href="/tools/">{index}</Link><span aria-hidden="true">›</span><span>{leaf}</span></> : <span>{index}</span>}</nav><div className="study-plan-hero" style={{ display: "block", paddingTop: 18, paddingBottom: 60 }}>{children}</div></main>;
}
const Json = ({ data }: { data: unknown }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;

export function ToolScreen({ slug }: { slug: string }) {
  const tool = find(slug);
  return <Shell index={SITE.index} leaf={tool.name} path={`/tools/${slug}/`}><Json data={toolJsonLd(tool, SITE)} /><ToolBody tool={tool} all={TOOLS} look={LOOK} runner={slug === "timer" ? <StudyTimer /> : <ToolRunner slug={slug} today={TODAY} />} ad={<AdSlot slot="1438236565" placement="tool-after-how" />} /></Shell>;
}
export function ToolIndexScreen() {
  const data = { "@context": "https://schema.org", "@graph": [
    { "@type": "ItemList", name: SITE.index, itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `${SITE.origin}/tools/${t.slug}/` })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "トップ", item: `${SITE.origin}/` }, { "@type": "ListItem", position: 2, name: SITE.index, item: `${SITE.origin}/tools/` }] }
  ] };
  return <Shell index={SITE.index} path="/tools/"><Json data={data} /><ToolIndex tools={TOOLS} h1={SITE.index} lead="登録なしで使える、勉強の道具です。入れた内容は、どこにも送りません。" look={LOOK} extra={EXTRA} /></Shell>;
}
