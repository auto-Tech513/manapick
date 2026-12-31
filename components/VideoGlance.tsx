import { genreDisplayName, videos } from "@/lib/manapick";
import { genrePosition } from "@/lib/site-stats";
import styles from "./VideoGlance.module.css";

/**
 * 動画ページの「ひと目で分かる」（2026-12-31）。
 * 7軸のレーダー（同じジャンルの平均と重ねる）・かかる時間の棒・短い質問と答え。数字は掲載データだけから作る。
 */
type V = (typeof videos)[number];
const averages = new Map<string, Map<string, number>>();
function genreAverage(genre: string) {
  const hit = averages.get(genre);
  if (hit) return hit;
  const sum = new Map<string, [number, number]>();
  for (const v of videos) {
    if (v.genre !== genre || v.axisScores.length !== 7) continue;
    for (const a of v.axisScores) {
      const s = sum.get(a.axis) ?? [0, 0];
      sum.set(a.axis, [s[0] + a.score, s[1] + 1]);
    }
  }
  const out = new Map<string, number>();
  sum.forEach(([total, n], axis) => out.set(axis, total / n));
  averages.set(genre, out);
  return out;
}
const CX = 170, CY = 138, R = 88;
const point = (i: number, value: number) => {
  const t = (Math.PI * 2 * i) / 7 - Math.PI / 2;
  return [CX + Math.cos(t) * R * (value / 5), CY + Math.sin(t) * R * (value / 5)] as const;
};
const poly = (values: number[]) => values.map((v, i) => point(i, v).map((n) => n.toFixed(1)).join(",")).join(" ");

export default function VideoGlance({ video, stage }: { video: V; stage: string | null }) {
  const genre = genreDisplayName(video.genre), pos = genrePosition(video);
  const axes = video.axisScores.length === 7 ? video.axisScores : null;
  const avg = genreAverage(video.genre), base = axes ? axes.map((a) => avg.get(a.axis) ?? a.score) : [];
  const diff = axes ? axes.map((a, i) => ({ axis: a.axis, score: a.score, d: a.score - base[i] })).sort((a, b) => b.d - a.d || b.score - a.score) : [];
  const strong = diff.filter((x) => x.d >= 0.25 && x.score >= 4).slice(0, 2);
  const say = strong.length
    ? `「${strong.map((x) => x.axis).join("」と「")}」が、${genre}の動画の平均より高い1本です。`
    : axes ? `${genre}の動画の平均に近い、かたよりの少ない1本です。` : "";
  const speeds: [string, number][] = [["そのまま", video.minutes], ["1.5倍速", Math.ceil(video.minutes / 1.5)], ["2倍速", Math.ceil(video.minutes / 2)]];
  const midMin = pos?.medianMinutes ?? null;
  const length = midMin === null ? "" : video.minutes <= midMin * 0.7 ? `${genre}の動画の真ん中（${midMin}分）より短めです。` : video.minutes >= midMin * 1.4 ? `${genre}の動画の真ん中（${midMin}分）より長めなので、章ごとに分けて見るのがおすすめです。` : `${genre}の動画の真ん中（${midMin}分）と同じくらいです。`;
  const level = video.level === "初級" ? "はい。はじめての人向けの「初級」です。" : video.level === "中級" ? "基本の言葉を知っている人向けの「中級」です。はじめてなら、先に初級の動画を1本見ると楽です。" : `「${video.level}」の動画です。先に初級・中級を見てから進むと分かりやすくなります。`;
  return (
    <section className={styles.box} aria-label="ひと目で分かる">
      <h2 className={styles.title}>ひと目で分かる、この動画</h2>
      <div className={styles.grid}>
        {axes ? (
          <figure className={styles.card}>
            <figcaption>どこが強い？</figcaption>
            <svg viewBox="-14 14 394 238" role="img" aria-label={`7軸の点数。${axes.map((a) => `${a.axis}${a.score}`).join("、")}（各5点満点）`}>
              {[1, 2, 3, 4, 5].map((n) => <polygon key={n} className={styles.web} points={poly(Array(7).fill(n))} />)}
              <polygon className={styles.avg} points={poly(base)} />
              <polygon className={styles.me} points={poly(axes.map((a) => a.score))} />
              {axes.map((a, i) => {
                const [x, y] = point(i, 5.9);
                return <text key={a.axis} x={x.toFixed(1)} y={(y + 3).toFixed(1)} textAnchor={x > CX + 12 ? "start" : x < CX - 12 ? "end" : "middle"} className={styles.label}>{a.axis.length > 6 ? a.axis.replace("・鮮度", "") : a.axis} <tspan className={styles.num}>{a.score}</tspan></text>;
              })}
            </svg>
            <p className={styles.key}><span className={styles.k1}>この動画</span><span className={styles.k2}>{genre}の平均</span></p>
            <p>{say}</p>
          </figure>
        ) : null}
        <figure className={styles.card}>
          <figcaption>見終わるまで何分？</figcaption>
          <ul className={styles.bars}>
            {speeds.map(([name, min], i) => (
              <li key={name}><span>{name}</span><i style={{ width: `${Math.round((min / Math.max(1, video.minutes)) * 100)}%` }} className={i === 0 ? styles.b1 : styles.b2} /><b>{min}分</b></li>
            ))}
          </ul>
          <p>{length}</p>
          <dl className={styles.qa}>
            <div><dt>はじめてでも分かる？</dt><dd>{level}{stage ? `学ぶ順番では「${stage}」の段階に入れています。` : ""}</dd></div>
            <div><dt>お金はかかる？</dt><dd>YouTubeで公開されている動画なので、無料で見られます。</dd></div>
          </dl>
        </figure>
      </div>
    </section>
  );
}
