"use client";
/* 学習タイマー（本家）。記録はこの端末のブラウザの中だけに残す。正本は ops/kit/tools */
import { useCallback, useEffect, useId, useRef, useState } from "react";
import css from "./Tools.module.css";

const SETS: [string, number, number][] = [["25分＋休み5分", 25, 5], ["15分＋休み3分", 15, 3], ["50分＋休み10分", 50, 10], ["5分だけ", 5, 1]];
const KEY = "manapick-study-log", W = "日月火水木金土";
type Log = Record<string, number>;
const day = (back = 0) => new Date(Date.now() + 9 * 36e5 - back * 864e5).toISOString().slice(0, 10);
const read = (): Log => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
const setDocTitle = (t: string) => { document.title = t; };
const streak = (log: Log) => { let k = log[day()] ? 0 : 1, c = 0; while (log[day(k)]) { c++; k++; } return c; };

export default function StudyTimer() {
  const id = useId(), [set, setSet] = useState(0), [rest, setRest] = useState(false), [left, setLeft] = useState(25 * 60), [run, setRun] = useState(false), [log, setLog] = useState<Log>({}), [today, setToday] = useState(""), [sound, setSound] = useState(true), [what, setWhat] = useState("");
  const end = useRef(0), audio = useRef<AudioContext | null>(null), title = useRef("");
  const full = SETS[set][rest ? 2 : 1] * 60;
  useEffect(() => { const f = requestAnimationFrame(() => { setLog(read()); setToday(day()); }); title.current = document.title; return () => { cancelAnimationFrame(f); document.title = title.current; }; }, []);
  const ring = useCallback(() => { const a = audio.current; if (!sound || !a) return; [0, .28, .56].forEach((t, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = [660, 784, 988][i]; g.gain.setValueAtTime(.0001, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.22, a.currentTime + t + .03); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + t + .5); o.connect(g).connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + .55); }); }, [sound]);
  const add = useCallback((min: number) => { if (min <= 0) return; const l = read(); l[day()] = Math.round(((l[day()] || 0) + min) * 10) / 10; try { localStorage.setItem(KEY, JSON.stringify(l)); } catch { /* 保存できない環境では、この画面を開いている間だけ数える */ } setLog({ ...l }); }, []);
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((end.current - Date.now()) / 1000)); setLeft(s); document.title = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} ${rest ? "休み" : "勉強中"}`;
      if (s === 0) { ring(); if (!rest) add(SETS[set][1]); const next = !rest; setRest(next); const sec = SETS[set][next ? 2 : 1] * 60; setLeft(sec); end.current = Date.now() + sec * 1000; }
    }, 250);
    return () => clearInterval(t);
  }, [run, rest, set, ring, add]);
  const start = () => { try { if (!audio.current) audio.current = new AudioContext(); void audio.current.resume(); } catch { /* 音が出せない環境では、画面だけで知らせる */ } end.current = Date.now() + left * 1000; setRun(true); };
  const pause = () => { setRun(false); setDocTitle(title.current); };
  const reset = (k = set) => { pause(); if (!rest && left < full - 59) add(Math.floor((full - left) / 60)); setSet(k); setRest(false); setLeft(SETS[k][1] * 60); };
  const week = today ? Array.from({ length: 7 }, (_, i) => day(6 - i)) : [], top = Math.max(30, ...week.map((d) => log[d] || 0)), sum = week.reduce((a, d) => a + (log[d] || 0), 0), R = 46, C = 2 * Math.PI * R;
  return (
    <div className={css.tool}>
      <section className={css.form} aria-label="タイマー">
        <fieldset className={css.field}><legend>1回の長さ</legend><div className={css.picks}>{SETS.map(([l], i) => <label key={l} className={css.pick}><input type="radio" name={`${id}s`} checked={set === i} onChange={() => reset(i)} /><span>{l}</span></label>)}</div></fieldset>
        <div className={css.clock}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r={R} fill="none" stroke="#e4e5ea" strokeWidth="6" /><circle cx="50" cy="50" r={R} fill="none" stroke={rest ? "#63b58b" : "var(--ta)"} strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - left / full)} /></svg>
          <div><strong role="timer">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</strong><span>{rest ? "休み" : "勉強"}</span></div>
        </div>
        <div className={css.acts} style={{ justifyContent: "center", paddingTop: 0 }}>
          <button type="button" onClick={run ? pause : start}>{run ? "一時停止" : left < full ? "続ける" : "始める"}</button>
          <button type="button" className={css.plain} onClick={() => reset()}>終える</button>
          <button type="button" className={css.plain} aria-pressed={sound} onClick={() => setSound(!sound)}>音 {sound ? "あり" : "なし"}</button>
        </div>
        <div className={css.field}><label htmlFor={`${id}w`}>いま、なにをする？</label><div className={css.input}><input id={`${id}w`} type="text" maxLength={40} placeholder="例：簿記3級の仕訳を10問" value={what} onChange={(e) => setWhat(e.target.value)} /></div><p className={css.help}>小さく決めるほど、始めやすくなります</p></div>
      </section>
      <section className={css.result} aria-label="勉強の記録">
        <p className={css.label}>きょうの勉強</p><p className={css.main}>{Math.floor((log[today] || 0) / 60) ? `${Math.floor((log[today] || 0) / 60)}時間` : ""}{Math.round((log[today] || 0) % 60)}分</p>
        <p className={css.sub}>{streak(log) ? `${streak(log)}日続いています` : "最初の1回を始めましょう"}</p>
        <div className={css.bars}><h3>この7日間</h3><div className={css.week} role="img" aria-label={week.map((d) => `${+d.slice(5, 7)}月${+d.slice(8)}日 ${Math.round(log[d] || 0)}分`).join("、")}>{week.map((d) => <div key={d}><span>{log[d] ? Math.round(log[d]) : ""}</span><i style={{ height: `${((log[d] || 0) / top) * 74}%` }} /><span>{W[new Date(`${d}T00:00:00Z`).getUTCDay()]}</span></div>)}</div></div>
        <dl className={css.rows}><div><dt>7日間の合計</dt><dd>{Math.floor(sum / 60)}時間{Math.round(sum % 60)}分</dd></div><div><dt>このペースなら、1か月で</dt><dd>約{Math.round((sum / 7) * 30 / 60)}時間</dd></div></dl>
        <p className={css.warn}>記録は、この端末のブラウザの中だけに残ります。画面を閉じるとタイマーは止まります。</p>
        <div className={css.acts}><button type="button" className={css.plain} onClick={() => { if (confirm("記録をすべて消しますか？")) { try { localStorage.removeItem(KEY); } catch { /* 何もしない */ } setLog({}); } }}>記録を消す</button></div>
      </section>
    </div>
  );
}
