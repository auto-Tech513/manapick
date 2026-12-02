import GuidePrCard from "@/components/GuidePrCard";
import Phrase from "@/components/Phrase";
import { resolvePrBand } from "@/lib/pr-bands";

// 一覧・ハブページの PR 帯（設計依頼7）。中身は content/pr-bands.json（書き方は lib/pr-bands.ts）。設定が空のページでは何も出さない。
export default function PrBand({ page, placement }: { page: string; placement: string }) {
  const band = resolvePrBand(page);
  if (!band) return null;

  return (
    <section className="pr-band guide-pr-section" aria-labelledby="pr-band-title">
      <div className="guide-pr-heading">
        <div>
          <p className="section-eyebrow">【PR】広告</p>
          <h2 id="pr-band-title"><Phrase>{band.title ?? "あわせて使いたい教材・講座(PR)"}</Phrase></h2>
          <p className="guide-pr-disclosure">本ページにはアフィリエイト広告（PR）を含みます。</p>
          {band.lead ? <p className="guide-pr-lead">{band.lead}</p> : null}
        </div>
        <span className="guide-pr-badge">PR</span>
      </div>
      <div className="guide-pr-grid">
        {band.entries.map(({ genre, item }) => (
          <GuidePrCard key={genre + item.url} genre={genre} item={item} placement={placement} phrase />
        ))}
      </div>
      {band.entries.some(({ genre }) => genre === "money") ? (
        <p className="guide-pr-note">※教材・講座の紹介です。特定の金融商品の推奨ではありません。</p>
      ) : null}
    </section>
  );
}
