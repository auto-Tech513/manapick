import Link from "next/link";
import { videoPath, type videos } from "@/lib/manapick";
import styles from "./TopicMap.module.css";

/**
 * 一覧ページの「図で選ぶ」（2026-12-31）。長さと点数の散らばり、1日に使える時間ごとの日数を、掲載データだけから描く。
 */
type V = (typeof videos)[number];
const LEVELS = ["初級", "中級", "上級"] as const;

export default function TopicMap({ list, name, firstId }: { list: V[]; name: string; firstId?: string }) {
  const scored = list.filter((v): v is V & { score: number } => typeof v.score === "number" && v.minutes > 0);
  if (scored.length < 3) return null;
  const total = list.reduce((sum, v) => sum + v.minutes, 0);
  const sorted = scored.map((v) => v.minutes).sort((a, b) => a - b), cap = Math.max(20, sorted[Math.floor((sorted.length - 1) * 0.92)]);
  const lo = Math.min(...scored.map((v) => v.score)), hi = Math.max(...scored.map((v) => v.score)), span = Math.max(3, hi - lo);
  const x = (m: number) => 40 + (Math.min(m, cap) / cap) * 288, y = (s: number) => 178 - ((s - lo) / span) * 142;
  const best = [...scored].sort((a, b) => b.score - a.score || a.minutes - b.minutes)[0];
  const quick = [...scored].filter((v) => v.minutes <= 15).sort((a, b) => b.score - a.score || a.minutes - b.minutes)[0];
  const first = scored.find((v) => v.ytid === firstId);
  const tick = cap <= 45 ? 10 : cap <= 70 ? 20 : cap <= 150 ? 40 : cap <= 300 ? 100 : 200;
  const ticks = Array.from({ length: Math.floor(cap / tick) + 1 }, (_, i) => i * tick);
  const days = [10, 20, 40].map((m) => ({ m, d: Math.ceil(total / m) }));
  const counts = LEVELS.map((l) => ({ l, n: list.filter((v) => v.level === l).length })).filter((c) => c.n > 0);
  const pick = [first && { k: "最初の1本", v: first }, quick && quick !== first && { k: "短くて高得点", v: quick }, best !== first && best !== quick && { k: "いちばん高得点", v: best }].filter(Boolean) as { k: string; v: V }[];
  return (
    <section className={styles.box} aria-labelledby="topic-map-title">
      <h2 id="topic-map-title">図で選ぶ、{name}の動画{list.length}本</h2>
      <div className={styles.grid}>
        <figure className={styles.card}>
          <figcaption>長さと点数の地図</figcaption>
          <svg viewBox="0 0 340 216" role="img" aria-label={`${name}の動画${scored.length}本の長さと点数。いちばん高い点は${hi}点、低い点は${lo}点です`}>
            <path className={styles.axis} d="M34 26V186H334" />
            <text x="34" y="16" className={styles.t}>点数が高い</text>
            {ticks.map((t) => <text key={t} x={x(t)} y="204" textAnchor="middle" className={styles.t}>{t}分</text>)}
            <text x="28" y={y(hi) + 4} textAnchor="end" className={styles.t}>{hi}</text>
            <text x="28" y={y(lo) + 4} textAnchor="end" className={styles.t}>{lo}</text>
            {scored.map((v) => <circle key={v.ytid} cx={x(v.minutes).toFixed(1)} cy={y(v.score).toFixed(1)} r="5" className={v.level === "初級" ? styles.l1 : v.level === "中級" ? styles.l2 : styles.l3} />)}
            {pick.map(({ v }, i) => (
              <g key={v.ytid}>
                <circle cx={x(v.minutes)} cy={y(v.score ?? lo)} r="10" className={styles.ring} />
                <text x={x(v.minutes)} y={y(v.score ?? lo) + 4.5} textAnchor="middle" className={styles.no}>{i + 1}</text>
              </g>
            ))}
          </svg>
          <p className={styles.key}>{counts.map((c) => <span key={c.l} className={c.l === "初級" ? styles.k1 : c.l === "中級" ? styles.k2 : styles.k3}>{c.l} {c.n}本</span>)}</p>
          <ol className={styles.pick}>
            {pick.map(({ k, v }) => <li key={k}><Link href={videoPath(v.ytid)}><b>{k}</b><span>{v.title}</span><small>{v.score}点・{v.minutes}分</small></Link></li>)}
          </ol>
        </figure>
        <figure className={styles.card}>
          <figcaption>全部見ると、何日かかる？</figcaption>
          <ul className={styles.days}>
            {days.map(({ m, d }) => <li key={m}><span>1日{m}分</span><i style={{ width: `${Math.max(16, Math.round((d / days[0].d) * 100))}%` }} /><b>{d}日</b></li>)}
          </ul>
          <p>合計は{total >= 60 ? `${Math.floor(total / 60)}時間${total % 60 ? `${total % 60}分` : ""}` : `${total}分`}です。{list.length > 6 ? "全部を見る必要はありません。下の「見る順」のとおりに、気になる段階から始めれば十分です。" : "1.5倍速で見ると、日数は3分の2ほどになります。"}</p>
        </figure>
      </div>
    </section>
  );
}
