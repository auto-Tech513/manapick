// 用語集（content/glossary.ts）を使った学習機能（クイズ／フラッシュカード）用の
// 分類と出題ロジック。動画データを読まない軽量モジュール（クライアント部品から使う）。
import { glossaryTerms, type GlossaryTerm } from "@/content/glossary";

export const GENRE_SHORT_LABELS: Record<string, string> = {
  ai: "生成AI",
  prog: "プログラミング",
  video: "動画編集",
  english: "英語",
  data: "データ分析",
  marke: "Webマーケ",
  biz: "Office・資料",
  shikaku: "資格",
  kaikei: "会計資格",
  money: "お金・投資"
};

// 用語の関連リンク（href）が /genre/<key>/ を指す場合はそのジャンル、それ以外は "other"。
export function glossaryGroupKey(term: GlossaryTerm): string {
  const match = term.href.match(/^\/genre\/([a-z]+)\//);
  return match ? match[1] : "other";
}

export type GlossaryGroup = {
  key: string;
  label: string;
  terms: GlossaryTerm[];
};

// クイズ／カードで選べる分類（用語数が足りるジャンル＋総合）。
// "other" は単独の分類にはせず、総合（all）にだけ含める。
export function glossaryGroups(minTerms = 10): GlossaryGroup[] {
  const byKey = new Map<string, GlossaryTerm[]>();
  for (const term of glossaryTerms) {
    const key = glossaryGroupKey(term);
    const list = byKey.get(key) ?? [];
    list.push(term);
    byKey.set(key, list);
  }
  const groups: GlossaryGroup[] = [{ key: "all", label: "総合（全ジャンル）", terms: [...glossaryTerms] }];
  byKey.forEach((terms, key) => {
    if (key === "other" || terms.length < minTerms) return;
    groups.push({ key, label: GENRE_SHORT_LABELS[key] ?? key, terms });
  });
  return groups;
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export type QuizQuestion = {
  answer: GlossaryTerm;
  choices: GlossaryTerm[];
};

// 定義（body）を見て用語を当てる4択を組む。選択肢は同じ分類から優先して拾い、
// 足りなければ全用語から補う。
export function buildQuestions(group: GlossaryGroup, count: number): QuizQuestion[] {
  const picked = shuffle(group.terms).slice(0, Math.min(count, group.terms.length));
  return picked.map((answer) => {
    const sameGroup = group.terms.filter((term) => term.term !== answer.term);
    const distractors = shuffle(sameGroup).slice(0, 3);
    if (distractors.length < 3) {
      const extra = shuffle(glossaryTerms.filter((term) => term.term !== answer.term && !distractors.includes(term)));
      distractors.push(...extra.slice(0, 3 - distractors.length));
    }
    return { answer, choices: shuffle([answer, ...distractors]) };
  });
}
