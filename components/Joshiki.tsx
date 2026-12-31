"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { choicesOf, STATIONS, TOTAL } from "@/content/joshiki";
import css from "./Joshiki.module.css";

const KEY = "manapick-joshiki-v1";
type Done = Record<string, number>;
// 環状線の上の8つの駅（viewBox 720×400）
const AT: [number, number][] = [[150, 72], [360, 72], [570, 72], [650, 200], [570, 328], [360, 328], [150, 328], [70, 200]];
const track = (name: string, params: Record<string, string | number>) => { const w = window as unknown as { gtag?: (...a: unknown[]) => void }; w.gtag?.("event", name, params); };

/** 大人の常識チェック。8つの駅を好きな順に解き、解いた駅に灯りがつく。結果はこの端末にだけ残す */
export default function Joshiki() {
  const [done, setDone] = useState<Done>({});
  const [open, setOpen] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const play = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "{}"); if (v && typeof v === "object") setDone(v); } catch { /* 保存がなくても使える */ } });
    return () => cancelAnimationFrame(frame);
  }, []);
  const store = (v: Done) => { setDone(v); try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* 保存できない端末 */ } };
  const lit = STATIONS.filter((s) => typeof done[s.key] === "number"), sum = lit.reduce((n, s) => n + done[s.key], 0), asked = lit.reduce((n, s) => n + s.qs.length, 0);
  const best = [...lit].sort((a, b) => done[b.key] - done[a.key])[0], weak = [...lit].sort((a, b) => done[a.key] - done[b.key])[0];
  const start = (i: number) => { setOpen(i); setMarks([]); setPicked(null); track("joshiki_start", { station: STATIONS[i].key }); requestAnimationFrame(() => play.current?.scrollIntoView({ block: "start", behavior: "smooth" })); };
  const s = open === null ? null : STATIONS[open], n = picked === null ? marks.length : marks.length - 1, q = s?.qs[n];
  const answer = (c: string) => {
    if (!s || !q || picked !== null) return;
    const next = [...marks, c === q.c[0]];
    setPicked(c); setMarks(next);
    if (next.length === s.qs.length) { const score = next.filter(Boolean).length; store({ ...done, [s.key]: Math.max(score, done[s.key] ?? 0) }); track("joshiki_finish", { station: s.key, score }); }
  };
  const nextStation = STATIONS.findIndex((x) => typeof done[x.key] !== "number");
  const share = async () => {
    const text = `大人の常識チェック、${asked}問中${sum}問正解でした。${best ? `いちばん強いのは「${best.name}」。` : ""}`, url = "https://manapick.app/quiz/joshiki/";
    try { if (navigator.share) await navigator.share({ text, url }); else { await navigator.clipboard.writeText(`${text} ${url}`); setCopied(true); } } catch { /* やめたとき */ }
  };
  return (
    <div className={css.root}>
      <div className={css.map}>
        <svg viewBox="-14 0 748 400" role="img" aria-label={`8つの駅のうち${lit.length}駅を通過。${asked}問中${sum}問正解`}>
          <path d="M150 72H570Q650 72 650 152V248Q650 328 570 328H150Q70 328 70 248V152Q70 72 150 72Z" fill="none" stroke="#15171d" strokeWidth="12" />
          {STATIONS.map((x, i) => {
            const [cx, cy] = AT[i], on = typeof done[x.key] === "number", side = i === 3 || i === 7, y = side ? cy + 56 : cy < 200 ? cy - 40 : cy + 58;
            return (
              <g key={x.key}>
                <circle cx={cx} cy={cy} r="29" fill={on ? x.color : "#fff"} stroke={on ? "#15171d" : x.color} strokeWidth={on ? 5 : 9} />
                <text x={cx} y={cy + 9} textAnchor="middle" fontSize="25" style={{ fill: on ? x.on : "#8a90a0" }}>{on ? done[x.key] : i + 1}</text>
                <text x={cx} y={y} textAnchor="middle" fontSize="23" stroke="#fff" strokeWidth="6" paintOrder="stroke">{x.name}</text>
              </g>
            );
          })}
          <text x="360" y="212" textAnchor="middle" fontSize="78" style={{ fontWeight: 900 }}>{sum}<tspan fontSize="30" dx="6">/ {TOTAL}問</tspan></text>
          <text x="360" y="250" textAnchor="middle" fontSize="22" style={{ fill: "#4a4e5a" }}>{lit.length === 8 ? "全駅制覇！" : `灯りがついた駅 ${lit.length} / 8`}</text>
        </svg>
        <p className={css.say} aria-live="polite">
          {best ? <>あなたは<b>{done[best.key] >= 4 ? best.strong : "のびざかりの人"}</b>{lit.length > 1 && weak && weak.key !== best.key && done[weak.key] < done[best.key] ? `のびしろは「${weak.name}」です。` : ""}</> : "気になる駅から、どうぞ。1駅6問、1〜2分です。"}
        </p>
      </div>

      {s ? (
        <div className={css.play} ref={play} style={{ "--c": s.color } as CSSProperties}>
          <p className={css.playHead} style={{ margin: 0 }}><span><i />{s.name}</span><span>{Math.min(n + 1, s.qs.length)} / {s.qs.length}問</span></p>
          <div className={css.steps} aria-hidden="true">{s.qs.map((_, i) => <i key={i} data-s={i < marks.length ? (marks[i] ? "ok" : "ng") : i === marks.length ? "now" : undefined} />)}</div>
          {q ? (
            <>
              <h2>{q.q}</h2>
              <div className={css.choices}>
                {choicesOf(open!, n).map((c) => {
                  const r = picked === null ? undefined : c === q.c[0] ? "ok" : c === picked ? "ng" : undefined;
                  return <button key={c} type="button" disabled={picked !== null} data-r={r} onClick={() => answer(c)}>{c}{r ? <span>{r === "ok" ? "正解" : "あなたの答え"}</span> : null}</button>;
                })}
              </div>
              {picked !== null ? (
                <>
                  <p className={css.why} aria-live="polite"><b>{picked === q.c[0] ? "正解！" : "おしい！"}</b>{q.why}</p>
                  <div className={css.acts}><button type="button" className={css.main} onClick={() => { setPicked(null); requestAnimationFrame(() => play.current?.scrollIntoView({ block: "start" })); }}>{marks.length === s.qs.length ? "結果を見る" : "次の問題へ"}</button></div>
                </>
              ) : null}
            </>
          ) : (
            <>
              <p className={css.score}>「{s.name}」は<b> {marks.filter(Boolean).length}</b> / {s.qs.length}問 正解</p>
              <ul className={css.next}>{s.links.map(([t, href]) => <li key={href}><a href={href}>{t}</a></li>)}</ul>
              <div className={css.acts}>
                {nextStation >= 0 ? <button type="button" className={css.main} onClick={() => start(nextStation)}>次の駅「{STATIONS[nextStation].name}」へ</button> : null}
                <button type="button" onClick={() => start(open!)}>もう一度</button>
                <button type="button" onClick={share}>{copied ? "コピーしました" : "結果を共有する"}</button>
              </div>
            </>
          )}
        </div>
      ) : null}

      <ul className={css.list}>
        {STATIONS.map((x, i) => {
          const on = typeof done[x.key] === "number";
          return (
            <li key={x.key} style={{ "--c": x.color, "--on": x.on } as CSSProperties}>
              <button type="button" onClick={() => start(i)}><span className={css.dot} data-on={on ? "" : undefined}>{on ? done[x.key] : i + 1}</span><span><strong>{x.name}</strong><small>{x.ask}</small></span><span className={css.go}>{on ? "もう一度" : "はじめる"}</span></button>
            </li>
          );
        })}
      </ul>
      <p className={css.small}>楽しみながら学ぶためのクイズです。能力の検査ではありません。答えと結果は、この端末の中にだけ残ります。{lit.length ? <button type="button" onClick={() => { store({}); setOpen(null); }}>記録を消す</button> : null}</p>
    </div>
  );
}
