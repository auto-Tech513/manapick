/* 本家の計算（正本は ops/kit/tools）。共通テストの配点は令和9年度 受験案内、平均点は令和8年度の実施結果の概要（どちらも大学入試センター） */
import { n, type Calc, type Vals } from "./base";

/** 令和8年度（2026年1月）本試験の平均点（最終）。[名前, 満点, 平均, 受験した人] */
export const AVG: Record<string, [string, number, number, number]> = {
  koku: ["国語", 200, 116.37, 438156], m1: ["数学Ⅰ・A", 100, 47.2, 343000], m2: ["数学Ⅱ・B・C", 100, 54.52, 317586], er: ["英語リーディング", 100, 62.81, 455114], el: ["英語リスニング", 100, 54.65, 453425], info: ["情報Ⅰ", 100, 56.59, 305202],
  chiri: ["地理総合・地理探究", 100, 61.87, 143237], nihon: ["歴史総合・日本史探究", 100, 62.29, 124431], sekai: ["歴史総合・世界史探究", 100, 60.88, 78710], rinri: ["公共・倫理", 100, 64.24, 30965], seikei: ["公共・政治経済", 100, 63.59, 143238], sogo: ["地理総合／歴史総合／公共", 100, 51.73, 8166],
  buturi: ["物理", 100, 45.55, 145203], kagaku: ["化学", 100, 56.86, 181584], seibutu: ["生物", 100, 55.01, 56314], chigaku: ["地学", 100, 44.29, 2701], kiso: ["理科の基礎2つ", 100, 64.48, 135176]
};
const opt = (ks: string[]) => ks.map((k) => [k, AVG[k][0]] as [string, string]);
const SHA = opt(["seikei", "chiri", "nihon", "sekai", "rinri", "sogo"]), RIKA = opt(["kagaku", "buturi", "seibutu", "chigaku", "kiso"]);
const num = (id: string, label: string, def: string, max: number, show?: (v: Vals) => boolean) => ({ id, label, kind: "num" as const, unit: `／${max}点`, def, min: 0, max, show, half: !/社会|理科/.test(label) });
const two = (v: Vals) => v.t === "b", sci = (v: Vals) => v.t === "r";
const score: Calc = {
  fields: [
    { id: "t", label: "受けた型", kind: "pick", def: "r", options: [["r", "理系（理科2つ・社会1つ）"], ["b", "文系（社会2つ・理科1つ）"]], help: "国公立大学でよく使われる、6教科8科目・1,000点の型です" },
    num("koku", "国語", "116", 200), num("er", "英語リーディング", "63", 100), num("el", "英語リスニング", "55", 100), num("m1", "数学Ⅰ・A", "47", 100), num("m2", "数学Ⅱ・B・C", "55", 100), num("info", "情報Ⅰ", "57", 100),
    { id: "s1k", label: "社会（地理歴史・公民）の科目", kind: "select", def: "seikei", options: SHA }, num("s1", "社会の点", "64", 100),
    { id: "s2k", label: "社会の2つ目の科目", kind: "select", def: "nihon", options: SHA, show: two }, num("s2", "社会の2つ目の点", "62", 100, two),
    { id: "r1k", label: "理科の科目", kind: "select", def: "kagaku", options: RIKA }, num("r1", "理科の点", "57", 100),
    { id: "r2k", label: "理科の2つ目の科目", kind: "select", def: "buturi", options: RIKA.filter(([k]) => k !== "kiso"), show: sci }, num("r2", "理科の2つ目の点", "46", 100, sci)
  ],
  compute(v) {
    const L: [string, string][] = [["koku", v.koku], ["er", v.er], ["el", v.el], ["m1", v.m1], ["m2", v.m2], ["info", v.info], [v.s1k, v.s1], ...(two(v) ? [[v.s2k, v.s2] as [string, string]] : []), [v.r1k, v.r1], ...(sci(v) ? [[v.r2k, v.r2] as [string, string]] : [])];
    const P = L.map(([k, x]) => { const [name, full, avg] = AVG[k] ?? AVG.koku; return { k, name, full, avg, got: Math.min(full, Math.max(0, n(x))) }; });
    const sum = P.reduce((a, p) => a + p.got, 0), avg = P.reduce((a, p) => a + p.avg, 0), of = (ks: string[]) => P.filter((p) => ks.includes(p.k)).reduce((a, p) => a + p.got, 0), d = sum - avg;
    const best = [...P].sort((a, b) => (b.got - b.avg) / b.full - (a.got - a.avg) / a.full), same = (two(v) && v.s1k === v.s2k) || (sci(v) && v.r1k === v.r2k), over = L.some(([k, x]) => n(x) > (AVG[k]?.[1] ?? 100));
    const need = Math.ceil(700 - sum);
    return {
      label: "合計（1,000点満点）", main: `${sum.toLocaleString("ja-JP")}点`, sub: `得点率 ${(sum / 10).toFixed(1)}%。去年の平均点を同じ科目で足すと${avg.toFixed(0)}点で、${d >= 0 ? `+${d.toFixed(0)}` : `−${Math.abs(d).toFixed(0)}`}点`,
      barsTitle: "科目ごとの得点率と、去年の平均との差", bars: P.map((p) => ({ label: p.name, value: (p.got / p.full) * 100, text: `${p.got}点（${p.got - p.avg >= 0 ? "+" : "−"}${Math.abs(p.got - p.avg).toFixed(1)}）`, tone: p.got >= p.avg ? 1 as const : 3 as const })),
      rows: [["情報Ⅰを除いた900点満点", `${(sum - of(["info"])).toLocaleString("ja-JP")}点（${((sum - of(["info"])) / 9).toFixed(1)}%）`], ["国語・数学・英語だけ（600点満点）", `${of(["koku", "m1", "m2", "er", "el"])}点（${(of(["koku", "m1", "m2", "er", "el"]) / 6).toFixed(1)}%）`], ["英語（200点満点）", `${of(["er", "el"])}点`], ["7割（700点）まで", need > 0 ? `あと${need}点` : "とどいています"], ["平均よりいちばん良い科目", best[0].name], ["平均からいちばん離れた科目", best[best.length - 1].name]],
      warn: [same ? "同じ科目を2回選んでいます。" : "", over ? "満点より大きい数が入っているため、満点として計算しています。" : "", "大学によって、使う科目と配点（傾斜配点）がちがいます。出願の判断は、志望校の募集要項の配点で計算し直してください。"].filter(Boolean).join(" ")
    };
  }
};
export const CALC: Record<string, Calc> = { "kyotsu-score": score };
