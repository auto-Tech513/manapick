"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buildQuestions, glossaryGroups, type QuizQuestion } from "@/lib/glossary-study";
import { sendGaEvent } from "@/lib/retention";
import StampMark from "@/components/StampMark";

const QUESTIONS_PER_ROUND = 5;

type Phase = "ready" | "playing" | "finished";

export default function GlossaryQuiz() {
  const groups = useMemo(() => glossaryGroups(10), []);
  const [groupKey, setGroupKey] = useState("all");
  const group = groups.find((item) => item.key === groupKey) ?? groups[0];
  const [phase, setPhase] = useState<Phase>("ready");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const start = (key: string) => {
    const target = groups.find((item) => item.key === key) ?? groups[0];
    setGroupKey(key);
    setQuestions(buildQuestions(target, QUESTIONS_PER_ROUND));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setPhase("playing");
    sendGaEvent("glossary_quiz_start", { group: key });
  };

  const current = questions[index];

  const choose = (term: string) => {
    if (picked || !current) return;
    setPicked(term);
    if (term === current.answer.term) setScore((value) => value + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setPhase("finished");
      sendGaEvent("glossary_quiz_complete", { group: groupKey, score, total: questions.length });
    } else {
      setIndex((value) => value + 1);
      setPicked(null);
    }
  };

  return (
    <section className="mt-6 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-6" aria-labelledby="glossary-quiz-title">
      <div className="flex flex-wrap gap-2" role="group" aria-label="クイズの分類">
        {groups.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => start(item.key)}
            className={
              item.key === groupKey && phase !== "ready"
                ? "rounded-pill bg-primary px-4 py-2 text-sm font-black text-white"
                : "rounded-pill bg-bgSoft px-4 py-2 text-sm font-black text-ink"
            }
          >
            {item.label}（{item.terms.length}語）
          </button>
        ))}
      </div>

      {phase === "ready" ? (
        <div className="mt-6">
          <h2 id="glossary-quiz-title" className="text-2xl font-black leading-tight text-ink">
            定義を読んで、用語を当てるクイズです
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            分類を選ぶと、その場で{QUESTIONS_PER_ROUND}問が出ます。出題は用語集（全{groups[0].terms.length}語）から毎回ランダムです。分類ボタンを押すとすぐに始まります。
          </p>
          <div className="stamp-mark-row">
            <StampMark stampId="s4" />
          </div>
        </div>
      ) : null}

      {phase === "playing" && current ? (
        <div className="mt-6">
          <p className="text-xs font-black text-muted" aria-live="polite">
            第{index + 1}問 / {questions.length}問（{group.label}）
          </p>
          <h2 id="glossary-quiz-title" className="mt-3 text-xl font-black leading-relaxed text-ink">
            {current.answer.body}
          </h2>
          <p className="mt-2 text-sm font-bold text-muted">この説明に合う用語はどれでしょう。</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {current.choices.map((choice) => {
              const isAnswer = choice.term === current.answer.term;
              const isPicked = picked === choice.term;
              let className = "rounded-xl border border-line bg-white px-4 py-3 text-left font-black text-ink transition hover:bg-bgSoft";
              if (picked && isAnswer) className = "rounded-xl border-2 border-leaf bg-bgSoft px-4 py-3 text-left font-black text-ink";
              if (picked && isPicked && !isAnswer) className = "rounded-xl border-2 border-coral bg-bgSoft px-4 py-3 text-left font-black text-ink";
              if (picked && !isAnswer && !isPicked) className = "rounded-xl border border-line bg-white px-4 py-3 text-left font-black text-muted";
              return (
                <button key={choice.term} type="button" onClick={() => choose(choice.term)} disabled={picked !== null} className={className}>
                  {choice.term}
                  {picked && isAnswer ? "（正解）" : ""}
                  {picked && isPicked && !isAnswer ? "（あなたの回答）" : ""}
                </button>
              );
            })}
          </div>
          {picked ? (
            <div className="mt-5 rounded-xl bg-bgSoft p-4" aria-live="polite">
              <p className="font-black text-ink">
                {picked === current.answer.term ? "正解です。" : `正解は「${current.answer.term}」です。`}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                関連ページ：<Link className="font-bold text-primary underline" href={current.answer.href}>{current.answer.label}</Link>
                ／<Link className="font-bold text-primary underline" href={`/glossary/#${encodeURIComponent(current.answer.term)}`}>用語集で見る</Link>
              </p>
              <button type="button" onClick={next} className="mt-4 rounded-pill bg-primary px-5 py-2.5 font-black text-white">
                {index + 1 >= questions.length ? "結果を見る" : "次の問題へ"}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {phase === "finished" ? (
        <div className="mt-6">
          <h2 id="glossary-quiz-title" className="text-2xl font-black leading-tight text-ink">
            {questions.length}問中 {score}問 正解でした
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            {score === questions.length
              ? "全問正解です。別の分類でも挑戦してみてください。"
              : score >= 3
                ? "あと少しです。間違えた用語は用語集とフラッシュカードで復習できます。"
                : "まずはフラッシュカードで用語に慣れてから、もう一度挑戦してみてください。"}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => start(groupKey)} className="rounded-pill bg-primary px-5 py-2.5 font-black text-white">
              もう{QUESTIONS_PER_ROUND}問 解く
            </button>
            <Link href="/glossary/cards/" className="rounded-pill bg-bgSoft px-5 py-2.5 font-black text-ink">
              フラッシュカードで覚える
            </Link>
            <Link href="/glossary/" className="rounded-pill bg-bgSoft px-5 py-2.5 font-black text-ink">
              用語集で復習する
            </Link>
          </div>
        </div>
      ) : null}
    </section>
  );
}
