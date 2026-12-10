"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { quizQuestions, type QuizQuestion } from "@/content/quiz-questions";
import { GENRE_SHORT_LABELS, shuffle } from "@/lib/glossary-study";
import { sendGaEvent } from "@/lib/retention";

const QUESTIONS_PER_ROUND = 5;

type Phase = "ready" | "playing" | "finished";

export default function QuizQuestions() {
  const groups = useMemo(() => {
    const byGenre = new Map<string, QuizQuestion[]>();
    for (const question of quizQuestions) {
      const list = byGenre.get(question.genre) ?? [];
      list.push(question);
      byGenre.set(question.genre, list);
    }
    const genres: { key: string; label: string; questions: QuizQuestion[] }[] = [];
    byGenre.forEach((questions, key) => {
      genres.push({ key, label: GENRE_SHORT_LABELS[key] ?? key, questions });
    });
    return [{ key: "all", label: "総合", questions: quizQuestions }, ...genres];
  }, []);
  const [groupKey, setGroupKey] = useState("all");
  const group = groups.find((item) => item.key === groupKey) ?? groups[0];
  const [phase, setPhase] = useState<Phase>("ready");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const start = (key: string) => {
    const target = groups.find((item) => item.key === key) ?? groups[0];
    setGroupKey(key);
    setQuestions(shuffle(target.questions).slice(0, Math.min(QUESTIONS_PER_ROUND, target.questions.length)));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setPhase("playing");
    sendGaEvent("authored_quiz_start", { group: key });
  };

  const current = questions[index];

  const choose = (choiceIndex: number) => {
    if (picked !== null || !current) return;
    setPicked(choiceIndex);
    if (choiceIndex === current.answerIndex) setScore((value) => value + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setPhase("finished");
      sendGaEvent("authored_quiz_complete", { group: groupKey, score, total: questions.length });
    } else {
      setIndex((value) => value + 1);
      setPicked(null);
    }
  };

  return (
    <section className="mt-6 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-6" aria-labelledby="authored-quiz-title">
      <div className="flex flex-wrap gap-2" role="group" aria-label="確認問題の分類">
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
            {item.label}（{item.questions.length}問）
          </button>
        ))}
      </div>

      {phase === "ready" ? (
        <div className="mt-6">
          <h2 id="authored-quiz-title" className="text-2xl font-black leading-tight text-ink">
            解説つきの確認問題です
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            分類を選ぶと、その場で{QUESTIONS_PER_ROUND}問が出ます。答えるとすぐに正解と解説が出ます。資格・会計資格の問題は、根拠にした法令（e-Gov）へのリンク付きです。全{quizQuestions.length}問から毎回ランダムに出ます。
          </p>
        </div>
      ) : null}

      {phase === "playing" && current ? (
        <div className="mt-6">
          <p className="text-xs font-black text-muted" aria-live="polite">
            第{index + 1}問 / {questions.length}問（{group.label}）
          </p>
          <h2 id="authored-quiz-title" className="mt-3 whitespace-pre-wrap text-xl font-black leading-relaxed text-ink">
            {current.question}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {current.choices.map((choice, choiceIndex) => {
              const isAnswer = choiceIndex === current.answerIndex;
              const isPicked = picked === choiceIndex;
              let className = "rounded-xl border border-line bg-white px-4 py-3 text-left font-black text-ink transition hover:bg-bgSoft";
              if (picked !== null && isAnswer) className = "rounded-xl border-2 border-leaf bg-bgSoft px-4 py-3 text-left font-black text-ink";
              if (picked !== null && isPicked && !isAnswer) className = "rounded-xl border-2 border-coral bg-bgSoft px-4 py-3 text-left font-black text-ink";
              if (picked !== null && !isAnswer && !isPicked) className = "rounded-xl border border-line bg-white px-4 py-3 text-left font-black text-muted";
              return (
                <button key={choice} type="button" onClick={() => choose(choiceIndex)} disabled={picked !== null} className={className}>
                  {choice}
                  {picked !== null && isAnswer ? "（正解）" : ""}
                  {picked !== null && isPicked && !isAnswer ? "（あなたの回答）" : ""}
                </button>
              );
            })}
          </div>
          {picked !== null ? (
            <div className="mt-5 rounded-xl bg-bgSoft p-4" aria-live="polite">
              <p className="font-black text-ink">
                {picked === current.answerIndex ? "正解です。" : `正解は「${current.choices[current.answerIndex]}」です。`}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted">{current.explanation}</p>
              {current.sourceUrl ? (
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  根拠：<a className="font-bold text-primary underline" href={current.sourceUrl} target="_blank" rel="noopener noreferrer">{current.sourceLabel}で条文を見る</a>
                </p>
              ) : null}
              <button type="button" onClick={next} className="mt-4 rounded-pill bg-primary px-5 py-2.5 font-black text-white">
                {index + 1 >= questions.length ? "結果を見る" : "次の問題へ"}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {phase === "finished" ? (
        <div className="mt-6">
          <h2 id="authored-quiz-title" className="text-2xl font-black leading-tight text-ink">
            {questions.length}問中 {score}問 正解でした
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            {score === questions.length
              ? "全問正解です。別の分類でも挑戦してみてください。"
              : "解説を読み直してから、もう一度挑戦してみてください。用語の意味から確認したいときは用語クイズとフラッシュカードが向いています。"}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => start(groupKey)} className="rounded-pill bg-primary px-5 py-2.5 font-black text-white">
              もう{QUESTIONS_PER_ROUND}問 解く
            </button>
            <Link href="/glossary/" className="rounded-pill bg-bgSoft px-5 py-2.5 font-black text-ink">
              用語集で復習する
            </Link>
          </div>
        </div>
      ) : null}
    </section>
  );
}
