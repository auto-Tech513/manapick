import Link from "next/link";
import { STATIONS, TOTAL } from "@/content/joshiki";
import css from "./JoshikiBand.module.css";

const AT: [number, number][] = [[150, 72], [360, 72], [570, 72], [650, 200], [570, 328], [360, 328], [150, 328], [70, 200]];
/** トップの「大人の常識チェック」への入口。8つの駅の路線図を見せる */
export default function JoshikiBand() {
  return (
    <section className={css.band} aria-labelledby="joshiki-band">
      <div>
        <h2 id="joshiki-band">大人の常識、いくつわかる？</h2>
        <p>お金、仕事、法律、AI。8つの駅を好きな順に回る4択クイズです。1駅6問、1〜2分。解いた駅に灯りがつきます。</p>
        <Link className={css.go} href="/quiz/joshiki/">全{TOTAL}問に挑戦する</Link>
      </div>
      <svg viewBox="-14 0 748 400" aria-hidden="true">
        <path d="M150 72H570Q650 72 650 152V248Q650 328 570 328H150Q70 328 70 248V152Q70 72 150 72Z" fill="none" stroke="#15171d" strokeWidth="12" />
        {STATIONS.map((s, i) => {
          const [x, y] = AT[i], side = i === 3 || i === 7;
          return <g key={s.key}><circle cx={x} cy={y} r="30" fill={s.color} stroke="#15171d" strokeWidth="5" /><text x={x} y={side ? y + 58 : y < 200 ? y - 42 : y + 60} textAnchor="middle" fontSize="25" stroke="#fff" strokeWidth="6" paintOrder="stroke">{s.name}</text></g>;
        })}
        <text x="360" y="222" textAnchor="middle" fontSize="70" style={{ fontWeight: 900 }}>{TOTAL}<tspan fontSize="32" dx="4">問</tspan></text>
      </svg>
    </section>
  );
}
