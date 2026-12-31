import { videoPath, type videos } from "@/lib/manapick";
import Phrase from "@/components/Phrase";
import Link from "next/link";
import styles from "./GuideRoute.module.css";

/**
 * ガイドの「見る順の路線図」（2026-12-31）。STEP を駅、動画を区間に見立て、長さ（分）と終わる日の目安を掲載データだけから描く。
 */
type V = (typeof videos)[number];
type Step = { title: string; items: V[] };
const short = (t: string) => t.replace(/^STEP\s*\d+\s*[：:]\s*/i, "");
const hours = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}時間${m % 60 ? `${m % 60}分` : ""}` : `${m}分`);

export default function GuideRoute({ steps }: { steps: Step[] }) {
  const rows = steps.filter((s) => s.items.length > 0).map((s) => ({ ...s, min: s.items.reduce((a, v) => a + v.minutes, 0) }));
  if (rows.length < 2) return null;
  const total = rows.reduce((a, r) => a + r.min, 0), max = Math.max(...rows.map((r) => r.min));
  let sum = 0;
  const ends = rows.map((r) => (sum += r.min));
  const paces = [10, 20, 40].map((m) => ({ m, days: Math.ceil(total / m), at: ends.map((e) => Math.ceil(e / m)) }));
  return (
    <section className={styles.box} aria-labelledby="guide-route-title">
      <h2 id="guide-route-title">見る順の路線図</h2>
      <ol className={styles.route}>
        {rows.map((r, i) => (
          <li key={r.title} data-s={(i % 5) + 1}>
            <span className={styles.stop} aria-hidden="true">{i + 1}</span>
            <div>
              <a className={styles.name} href={`#step-${steps.indexOf(steps.find((s) => s.title === r.title)!) + 1}`}><Phrase>{short(r.title)}</Phrase></a>
              <small>{r.items.length}本・{hours(r.min)}</small>
              <div className={styles.cars} style={{ width: `${Math.round((r.min / max) * 100)}%`, minWidth: `${r.items.length * 40}px` }}>
                {r.items.map((v) => <Link key={v.ytid} href={videoPath(v.ytid)} prefetch={false} style={{ flexGrow: v.minutes }} title={`${v.title}（${v.minutes}分）`} aria-label={`${v.title}（${v.minutes}分）`}>{v.minutes}分</Link>)}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.note}>色つきの箱1つが動画1本で、長いほど時間がかかります。押すと、その動画のページが開きます。</p>
      <h3>1日に何分使える？ 終わる日の目安</h3>
      <ul className={styles.pace}>
        {paces.map((p) => (
          <li key={p.m}>
            <span>1日{p.m}分</span>
            <b>{p.days}日</b>
            <i aria-hidden="true">{rows.map((r, i) => <em key={r.title} data-s={(i % 5) + 1} style={{ width: `${(r.min / total) * 100}%` }} />)}</i>
            <small>{rows.map((r, i) => (i < rows.length - 1 ? `STEP${i + 1}は${p.at[i]}日目まで` : `全部で${p.days}日`)).join("、")}</small>
          </li>
        ))}
      </ul>
      <p className={styles.note}>合計{hours(total)}を1日の分数で割った日数です。くり返し見る時間や、手を動かす時間は入れていません。</p>
    </section>
  );
}
