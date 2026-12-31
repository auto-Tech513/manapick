"use client";
import { useMemo, useState } from "react";
import { parseQuiz, type QuizItem } from "../parse";
import { Bars, Chips, Linked, useSaved, type AppProps } from "./common";
import s from "../App.module.css";

type Rec = Record<string, { ok: boolean; pick: number }>;
/** 同じ回の中では並びを変えない並べ替え */
function order(id: string, n: number, round: number, mix: boolean) {
  const a = Array.from({ length: n }, (_, i) => i);
  if (!mix) return a;
  let h = round * 7919 + 17;
  for (const c of Array.from(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = n - 1; i > 0; i -= 1) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export default function QuizApp({ slug, body, trial }: AppProps) {
  const items = useMemo(() => parseQuiz(body), [body]);
  const [rec, setRec] = useSaved<Rec>(`${slug}${trial ? ":try" : ""}`, {});
  const [round, setRound] = useState(1);
  const [list, setList] = useState<string[]>(() => items.map((x) => x.id));
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [end, setEnd] = useState(false);
  const groups = useMemo(() => Array.from(new Set(items.map((x) => x.group))), [items]);
  const by = useMemo(() => new Map(items.map((x) => [x.id, x])), [items]);
  const item = by.get(list[at]) as QuizItem | undefined;
  const ok = items.filter((x) => rec[x.id]?.ok).length;
  const tried = items.filter((x) => rec[x.id]).length;
  const wrong = items.filter((x) => rec[x.id] && !rec[x.id].ok).map((x) => x.id);
  const fresh = items.filter((x) => !rec[x.id]).map((x) => x.id);
  const all = items.map((x) => x.id);
  const start = (ids: string[]) => { if (!ids.length) return; setList(ids); setAt(0); setPick(null); setEnd(false); setRound((r) => r + 1); };
  const score = groups.map((g) => {
    const t = items.filter((x) => x.group === g && rec[x.id]), good = t.filter((x) => rec[x.id].ok).length;
    return { label: g, value: t.length ? (good / t.length) * 100 : 0, note: t.length ? `${good}/${t.length}問` : "まだ", n: t.length };
  });

  if (!item) return <p className={s.empty}>問題を読み込めませんでした。ページを開き直してください。</p>;
  const ord = order(item.id, item.choices.length, round, item.mix);
  const done = pick !== null;
  const good = pick === item.answer;
  const choose = (i: number) => { if (done) return; setPick(i); setRec((p) => ({ ...p, [item.id]: { ok: i === item.answer, pick: i } })); };
  const next = () => { setPick(null); if (at + 1 < list.length) setAt(at + 1); else setEnd(true); };

  return (
    <div className={s.app}>
      <div className={s.bar}>
        <p><b>{ok}</b> / {items.length}問 正解{tried > ok ? <span>　間違い {tried - ok}問</span> : null}</p>
        {trial ? null : (
          <div className={s.barActs}>
            <label className={s.sel}><span>分野</span><select value="" onChange={(e) => start(items.filter((x) => x.group === e.target.value).map((x) => x.id))}><option value="">選んで解く</option>{groups.map((g) => <option key={g} value={g}>{g}</option>)}</select></label>
            <button type="button" className={s.btnPlain} disabled={!wrong.length} onClick={() => start(wrong)}>間違いだけ解く（{wrong.length}）</button>
            <button type="button" className={s.btnPlain} onClick={() => setEnd(!end)}>{end ? "問題に戻る" : "成績を見る"}</button>
          </div>
        )}
      </div>
      {end ? (
        <div className={s.end}>
          <h3>{tried ? `${tried}問のうち、${ok}問 正解` : "まだ解いていません"}</h3>
          <Bars rows={[...score].sort((a, b) => (a.n ? a.value : 101) - (b.n ? b.value : 101))} />
          {tried && groups.length > 1 ? <p>上にある分野ほど、解き直すと伸びやすい所です。</p> : null}
          <div className={s.row}>
            {wrong.length ? <button type="button" className={s.btn} onClick={() => start(wrong)}>間違えた{wrong.length}問を解き直す</button> : null}
            <button type="button" className={s.btnPlain} onClick={() => start(fresh.length ? fresh : all)}>{fresh.length ? `まだの${fresh.length}問を解く` : "全部もう一度"}</button>
          </div>
        </div>
      ) : (
        <div className={s.card}>
          <div className={s.dots} aria-hidden="true">{list.map((id, i) => <i key={id} data-on={i === at ? "" : undefined} data-r={i < at || (i === at && done) ? (rec[id]?.ok ? "ok" : "ng") : undefined} />)}</div>
          <p className={s.kind}>{item.id.replace("Q", "問")}　{item.group}{item.source ? `（${item.source}）` : ""}</p>
          <p className={s.q}>{item.q}</p>
          <ul className={s.choices}>
            {ord.map((i, n) => (
              <li key={i}><button type="button" disabled={done} onClick={() => choose(i)} data-r={done ? (i === item.answer ? "ok" : i === pick ? "ng" : "off") : undefined}><em>{done && i === item.answer ? "○" : done && i === pick ? "×" : n + 1}</em><span>{item.choices[i]}</span></button></li>
            ))}
          </ul>
          <div aria-live="polite">
            {done ? (
              <div className={s.exp} data-ok={good ? "" : undefined}>
                <p className={s.judge}>{good ? "正解です" : "おしい。正解は○の付いたものです"}</p>
                {item.notes.map((n, i) => (n.label === "出典" ? <details key={i}><summary>数字の出どころ</summary><p><Linked text={n.text} /></p></details> : <p key={i}>{n.label === "解説" ? null : <b>{n.label}</b>}<Linked text={n.text} /></p>))}
                <button type="button" className={s.btn} onClick={next}>{at + 1 < list.length ? "次の問題へ" : "結果を見る"}</button>
              </div>
            ) : null}
          </div>
        </div>
      )}
      {!trial && !end ? <Chips<string> label="解く順番" value="" items={[["seq", "はじめから"], ["mix", "順番をまぜる"], ["new", `まだの問題だけ（${fresh.length}）`]]} onPick={(v) => start(v === "seq" ? all : v === "new" ? fresh : order(`mix${round}`, all.length, round, true).map((i) => all[i]))} /> : null}
    </div>
  );
}
