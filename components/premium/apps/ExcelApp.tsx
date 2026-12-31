"use client";
import { useState } from "react";
import { Chips, Copy, useSaved, type AppProps } from "./common";
import s from "../App.module.css";

type Out = { kind: string; lead: string; rows: { name: string; value: string; say: string; first?: boolean }[]; write: string; care: string };
const num = (t?: string) => { const n = Number((t ?? "").replace(/[,，\s]/g, "").replace(/[−－]/g, "-")); return t && t.trim() && Number.isFinite(n) ? n : null; };
const f = (n: number) => (Math.abs(n) >= 1000 ? Math.round(n).toLocaleString("ja-JP") : Math.abs(n) >= 10 ? n.toFixed(1) : Number(n.toPrecision(3)).toString());
const pSay = (p: number) => (p < 0.01 ? "0.01より小さい。偶然だけでは起こりにくい結果です。" : p < 0.05 ? "0.05より小さい。よく使われる5%の基準で「差（関係）がありそう」と言えます。" : "0.05以上。この結果だけでは「差（関係）がある」とは言えません。「無い」と決まったわけでもありません。");

/** 分析ツールの出力（貼りつけた表）を読む。読める形：基本統計量・相関・回帰分析・t検定 */
export function readSheet(raw: string): Out | null {
  const rows = raw.replace(/\r/g, "").split("\n").map((l) => (l.includes("\t") ? l.split("\t") : l.trim().split(/\s{2,}|　+/)).map((c) => c.trim())).filter((r) => r.some(Boolean));
  const get = (re: RegExp) => { const r = rows.find((x) => re.test(x[0] ?? "")); return r ? r.slice(1).map(num) : null; };
  const one = (re: RegExp) => get(re)?.find((x) => x !== null) ?? null;
  const all = rows.map((r) => r.join(" ")).join("\n");
  if (/重決定|補正 ?R2|R Square/i.test(all)) {
    const r2 = one(/^重決定|^R Square/i), adj = one(/^補正|^Adjusted/i), n = one(/^観測数|^Observations/i);
    const h = rows.findIndex((r) => r.some((c) => /P-?値|P-value/i.test(c)));
    const out: Out["rows"] = [];
    if (r2 !== null) out.push({ name: "重決定 R2", value: f(r2), first: true, say: `結果のばらつきのうち、約${Math.round(r2 * 100)}%をこの式で説明できています。1に近いほど、よく当てはまっています。` });
    if (adj !== null) out.push({ name: "補正 R2", value: f(adj), say: "説明に使う項目が2つ以上あるときは、R2よりこちらを見ます。項目を増やしただけで良く見えるのを防ぎます。" });
    const names: string[] = [];
    if (h >= 0) {
      const ci = rows[h].findIndex((c) => /係数|Coefficients/i.test(c)), pi = rows[h].findIndex((c) => /P-?値|P-value/i.test(c));
      for (const r of rows.slice(h + 1)) {
        const c = num(r[ci]), p = num(r[pi]);
        if (c === null || p === null) break;
        if (/切片|Intercept/i.test(r[0])) { out.push({ name: "切片", value: f(c), say: "項目がすべて0のときの予測の値。0が現実に起こらない場合は、深読みしなくて大丈夫です。" }); continue; }
        out.push({ name: r[0] || "項目", value: `係数 ${f(c)}・P値 ${f(p)}`, first: true, say: `「${r[0]}」が1増えると、結果は${f(Math.abs(c))}${c >= 0 ? "増える" : "減る"}見込み。P値は${pSay(p)}` });
        if (p < 0.05) names.push(`「${r[0]}」が1増えると${f(Math.abs(c))}${c >= 0 ? "増える" : "減る"}傾向`);
      }
    }
    if (!out.length) return null;
    return { kind: "回帰分析", lead: "見る順番は、R2 → P値 → 係数です。", rows: out, write: `回帰分析の結果、${names.length ? `${names.join("、")}がみられた` : "5%の基準で関係がありそうな項目は確認できなかった"}（R2=${r2 === null ? "—" : f(r2)}${n ? `、n=${n}` : ""}）。`, care: "「〜が原因で増えた」とは書けません。一緒に動く、というところまでです。" };
  }
  if (/P\(T ?<= ?t\)|t 境界|ｔ ?境界/i.test(all)) {
    const m = get(/^平均|^Mean/i), n = get(/^観測数|^Observations/i), p2 = one(/P\(T ?<= ?t\) ?両側|P\(T ?<= ?t\) two/i);
    if (p2 === null || !m) return null;
    const [a, b] = m;
    return { kind: "t検定", lead: "まず「両側」のP値を見ます。次に、平均の差の大きさを見ます。", rows: [
      { name: "P(T<=t) 両側", value: f(p2), first: true, say: pSay(p2) },
      ...(a !== null && b !== null ? [{ name: "平均", value: `${f(a)} と ${f(b)}`, first: true, say: `差は${f(Math.abs(a - b))}。P値が小さくても、差がこの大きさで意味があるかは、仕事の感覚で決めます。` }] : []),
      ...(n?.[0] ? [{ name: "観測数", value: n.filter((x) => x !== null).join(" と "), say: "数が少ないと、本当は差があっても見つけにくくなります。" }] : [])
    ], write: `2つの平均（${a === null ? "—" : f(a)} と ${b === null ? "—" : f(b)}）を比べたところ、${p2 < 0.05 ? "5%の基準で差がみられた" : "5%の基準では、差があるとは言えなかった"}（両側P=${f(p2)}）。`, care: "P値は「差が無い確率」ではありません。差が無いと仮定したときに、これ以上の差が出る確率です。" };
  }
  if (/標準偏差|尖度|Standard Deviation/i.test(all)) {
    const mean = one(/^平均|^Mean/i), med = one(/^中央値|^Median/i), sd = one(/^標準偏差|^Standard Dev/i), sk = one(/^歪度|^Skew/i), lo = one(/^最小|^Minimum/i), hi = one(/^最大|^Maximum/i), n = one(/^(データの個数|標本数)|^Count/i);
    if (mean === null) return null;
    const out: Out["rows"] = [{ name: "平均", value: f(mean), first: true, say: "データの真ん中の目安です。ただし、飛び抜けた値に引っぱられます。" }];
    let gap = 0;
    if (med !== null) {
      gap = sd ? (mean - med) / sd : 0;
      out.push({ name: "中央値", value: f(med), first: true, say: Math.abs(gap) < 0.1 ? "平均とほとんど同じ。かたよりは小さそうです。" : gap > 0 ? "平均のほうが大きい。一部の大きな値が、平均を引き上げていそうです。" : "平均のほうが小さい。一部の小さな値が、平均を引き下げていそうです。" });
    }
    if (sd !== null) out.push({ name: "標準偏差", value: f(sd), first: true, say: mean !== 0 ? `ばらつきの大きさ。平均の約${Math.round(Math.abs(sd / mean) * 100)}%です。つりがね型に近いデータなら、約3分の2が ${f(mean - sd)}〜${f(mean + sd)} に入ります。` : "ばらつきの大きさです。" });
    if (lo !== null && hi !== null) out.push({ name: "最小・最大", value: `${f(lo)}〜${f(hi)}`, say: sd && (hi - mean > 3 * sd || mean - lo > 3 * sd) ? "平均から標準偏差の3倍より離れた値があります。入力ミスか、特別な事情が無いか確かめましょう。" : "平均から極端に離れた値は、なさそうです。" });
    if (sk !== null) out.push({ name: "歪度", value: f(sk), say: Math.abs(sk) < 0.5 ? "0に近く、左右のかたよりは小さめです。" : sk > 0 ? "プラス。右側（大きい値の側）に、すそが長い形です。" : "マイナス。左側（小さい値の側）に、すそが長い形です。" });
    if (n !== null) out.push({ name: "データの個数", value: f(n), say: "思っていた件数と合っているか、最初に確かめます。" });
    return { kind: "基本統計量", lead: "見る順番は、件数 → 平均と中央値のずれ → 標準偏差です。", rows: out, write: `平均は${f(mean)}${med !== null ? `、中央値は${f(med)}` : ""}${sd !== null ? `、標準偏差は${f(sd)}` : ""}${n !== null ? `（n=${f(n)}）` : ""}。${Math.abs(gap) >= 0.1 ? `平均が中央値より${gap > 0 ? "大きく、一部の大きな値" : "小さく、一部の小さな値"}の影響が考えられる。` : ""}`, care: "平均だけを書かないこと。中央値か標準偏差を、必ず並べます。" };
  }
  const head = rows[0]?.filter(Boolean) ?? [];
  const pairs: [string, string, number][] = [];
  for (const r of rows.slice(1)) for (let i = 1; i < r.length; i += 1) { const v = num(r[i]), other = head[rows[0][0] ? i : i - 1]; if (v !== null && Math.abs(v) <= 1 && other && other !== r[0]) pairs.push([other, r[0], v]); }
  if (pairs.length && rows.slice(1).every((r) => r.slice(1).every((c) => !c || Math.abs(num(c) ?? 9) <= 1.0001))) {
    pairs.sort((a, b) => Math.abs(b[2]) - Math.abs(a[2]));
    const word = (v: number) => (Math.abs(v) >= 0.7 ? "強め" : Math.abs(v) >= 0.4 ? "中くらい" : Math.abs(v) >= 0.2 ? "弱め" : "ほとんど無い");
    return { kind: "相関", lead: "1か−1に近い組から順に見ます。", rows: pairs.slice(0, 8).map(([a, b, v], i) => ({ name: `${a} × ${b}`, value: f(v), first: i === 0, say: Math.abs(v) < 0.2 ? "一緒に動く関係は、ほとんど見えません。" : `${word(v)}の関係。${v > 0 ? `「${a}」が大きいほど「${b}」も大きい` : `「${a}」が大きいほど「${b}」は小さい`}傾向です。` })), write: `「${pairs[0][0]}」と「${pairs[0][1]}」の相関係数は${f(pairs[0][2])}で、${word(pairs[0][2])}の関係がみられた。`, care: "相関があっても、どちらかが原因とは限りません。強め・弱めの区切りは、よく使われる目安です。" };
  }
  return null;
}

const SAMPLE: Record<string, string> = {
  stat: "平均\t42.6\n標準誤差\t3.1\n中央値 (メジアン)\t36\n最頻値 (モード)\t35\n標準偏差\t17.0\n分散\t289\n尖度\t2.4\n歪度\t1.6\n範囲\t78\n最小\t20\n最大\t98\n合計\t1278\nデータの個数\t30",
  reg: "回帰統計\n重相関 R\t0.82\n重決定 R2\t0.67\n補正 R2\t0.64\n標準誤差\t5.2\n観測数\t24\n\n\t係数\t標準誤差\tt\tP-値\n切片\t12.4\t4.1\t3.02\t0.0062\n広告費\t1.8\t0.31\t5.8\t0.00001\n気温\t0.12\t0.2\t0.6\t0.55",
  t: "\t実施前\t実施後\n平均\t61.2\t66.8\n分散\t102\t95\n観測数\t20\t20\nP(T<=t) 片側\t0.009\nt 境界値 片側\t1.73\nP(T<=t) 両側\t0.018\nt 境界値 両側\t2.09",
  cor: "\t来客数\t売上\t気温\n来客数\t1\n売上\t0.88\t1\n気温\t0.31\t0.22\t1"
};

export default function ExcelApp({ slug, trial }: AppProps) {
  const [raw, setRaw] = useSaved<string>(`${slug}${trial ? ":try" : ""}`, trial ? SAMPLE.stat : "");
  const [kind, setKind] = useState("");
  const out = raw.trim() ? readSheet(raw) : null;
  return (
    <div className={s.app}>
      {trial ? null : <Chips<string> label="見本を入れる" value={kind} items={[["stat", "見本：基本統計量"], ["cor", "見本：相関"], ["reg", "見本：回帰分析"], ["t", "見本：t検定"]]} onPick={(v) => { setKind(v); setRaw(SAMPLE[v]); }} />}
      <div className={s.two}>
        <div>
          <label className={s.label} htmlFor={`x-${slug}`}>Excelの表を、そのまま貼る</label>
          <textarea id={`x-${slug}`} className={s.mono} rows={14} value={raw} spellCheck={false} readOnly={false} onChange={(e) => { setKind(""); setRaw(e.target.value); }} placeholder="Excelで結果の表を選んで、コピー→ここに貼りつけ" />
          <p className={s.small}>貼った数字は、この端末の中だけで読みます。どこにも送りません。</p>
        </div>
        <div className={s.read} aria-live="polite">
          {out ? <><p className={s.kind}>{out.kind}</p><p className={s.readLead}>{out.lead}</p><dl>{out.rows.map((r) => <div key={r.name + r.value} data-first={r.first ? "" : undefined}><dt>{r.name}<b>{r.value}</b></dt><dd>{r.say}</dd></div>)}</dl><div className={s.writeBox}><b>報告に書くなら</b><p>{out.write}</p><Copy plain text={out.write} label="この文をコピー" /></div><p className={s.care}>{out.care}</p></>
            : <p className={s.empty}>{raw.trim() ? "読み取れませんでした。見出し（平均・P-値など）の列も入れて、貼り直してください。" : "左に貼ると、ここに読み方が出ます。上の見本でも試せます。"}</p>}
        </div>
      </div>
    </div>
  );
}
