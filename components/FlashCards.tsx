"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { glossaryGroups, shuffle } from "@/lib/glossary-study";
import { sendGaEvent } from "@/lib/retention";

const KNOWN_KEY = "manapick:glossary-known:v1";
const KNOWN_EVENT = "manapick:glossary-known-change";

function subscribeKnown(callback: () => void) {
  window.addEventListener(KNOWN_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(KNOWN_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readKnownSnapshot(): string {
  try {
    return window.localStorage.getItem(KNOWN_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parseKnown(json: string): string[] {
  try {
    const list: unknown = JSON.parse(json);
    return Array.isArray(list) ? list.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function saveKnown(list: string[]) {
  try {
    window.localStorage.setItem(KNOWN_KEY, JSON.stringify(list));
  } catch {
    // 保存できない環境では画面上の記録だけで続ける
  }
  window.dispatchEvent(new Event(KNOWN_EVENT));
}

export default function FlashCards() {
  const groups = useMemo(() => glossaryGroups(10), []);
  const [groupKey, setGroupKey] = useState("all");
  const group = groups.find((item) => item.key === groupKey) ?? groups[0];
  const knownJson = useSyncExternalStore(subscribeKnown, readKnownSnapshot, () => "[]");
  const known = useMemo(() => parseKnown(knownJson), [knownJson]);
  const [excludeKnown, setExcludeKnown] = useState(false);
  const [deck, setDeck] = useState(() => shuffle(groups[0].terms));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const rebuild = (key: string, exclude: boolean, knownList: string[]) => {
    const target = groups.find((item) => item.key === key) ?? groups[0];
    const pool = exclude ? target.terms.filter((term) => !knownList.includes(term.term)) : target.terms;
    setDeck(shuffle(pool.length > 0 ? pool : target.terms));
    setIndex(0);
    setFlipped(false);
  };

  const selectGroup = (key: string) => {
    setGroupKey(key);
    rebuild(key, excludeKnown, known);
  };

  const toggleExclude = (checked: boolean) => {
    setExcludeKnown(checked);
    rebuild(groupKey, checked, known);
  };

  const current = deck[Math.min(index, Math.max(deck.length - 1, 0))];
  const knownInGroup = group.terms.filter((term) => known.includes(term.term)).length;

  const mark = (remembered: boolean) => {
    if (!current) return;
    if (remembered && !known.includes(current.term)) {
      saveKnown([...known, current.term]);
    }
    sendGaEvent("glossary_card_mark", { remembered, group: groupKey });
    setFlipped(false);
    setIndex((value) => value + 1);
  };

  const resetKnown = () => {
    try {
      window.localStorage.removeItem(KNOWN_KEY);
    } catch {
      // 保存できない環境では何もしない
    }
    window.dispatchEvent(new Event(KNOWN_EVENT));
    rebuild(groupKey, false, []);
    setExcludeKnown(false);
  };

  return (
    <section className="mt-6 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-6" aria-labelledby="flashcards-title">
      <div className="flex flex-wrap gap-2" role="group" aria-label="カードの分類">
        {groups.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => selectGroup(item.key)}
            className={
              item.key === groupKey
                ? "rounded-pill bg-primary px-4 py-2 text-sm font-black text-white"
                : "rounded-pill bg-bgSoft px-4 py-2 text-sm font-black text-ink"
            }
          >
            {item.label}（{item.terms.length}語）
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm font-bold text-muted" aria-live="polite">
        {group.label}：覚えた {knownInGroup} / {group.terms.length}語
        {deck.length > 0 ? `　・　カード ${Math.min(index + 1, deck.length)} / ${deck.length}` : ""}
      </p>
      <label className="mt-2 flex items-center gap-2 text-sm font-bold text-ink">
        <input type="checkbox" checked={excludeKnown} onChange={(event) => toggleExclude(event.target.checked)} />
        覚えた用語を除いて出題する
      </label>

      {current && index < deck.length ? (
        <div className="mt-5">
          <div className="[perspective:1200px]">
            <div
              className={`grid transition-transform duration-300 [transform-style:preserve-3d] motion-reduce:transition-none ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
            >
              <div className="col-start-1 row-start-1 flex min-h-56 flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-bgSoft p-6 [backface-visibility:hidden]">
                <p className="text-xs font-black uppercase tracking-[0.08em] text-muted">用語</p>
                <p className="text-center text-3xl font-black leading-tight text-ink">{current.term}</p>
                <p className="text-sm font-bold text-muted">下のボタンで意味を表示</p>
              </div>
              <div className="col-start-1 row-start-1 flex min-h-56 flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-white p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <p className="text-xs font-black uppercase tracking-[0.08em] text-muted">{current.term}</p>
                <p className="text-center leading-relaxed text-ink">{current.body}</p>
                <Link className="font-bold text-primary underline" href={current.href}>
                  関連ページ：{current.label}
                </Link>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFlipped((value) => !value)}
            className="mt-4 w-full rounded-pill bg-bgSoft px-5 py-3 font-black text-ink"
            aria-expanded={flipped}
          >
            {flipped ? "用語に戻す" : "意味を見る"}
          </button>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => mark(false)} className="rounded-pill border border-line bg-white px-5 py-3 font-black text-ink">
              まだ（次のカードへ）
            </button>
            <button type="button" onClick={() => mark(true)} className="rounded-pill bg-primary px-5 py-3 font-black text-white">
              覚えた（次のカードへ）
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl bg-bgSoft p-5">
          <h2 id="flashcards-title" className="text-xl font-black text-ink">この分類のカードを一周しました</h2>
          <p className="mt-2 leading-relaxed text-muted">
            覚えた用語は {knownInGroup} / {group.terms.length}語です。「覚えた用語を除く」をオンにすると、残りだけを繰り返せます。
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => rebuild(groupKey, excludeKnown, known)} className="rounded-pill bg-primary px-5 py-2.5 font-black text-white">
              もう一周する
            </button>
            <Link href="/quiz/" className="rounded-pill bg-white px-5 py-2.5 font-black text-ink">
              用語クイズで確認する
            </Link>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => rebuild(groupKey, excludeKnown, known)} className="rounded-pill bg-bgSoft px-4 py-2 text-sm font-black text-ink">
          シャッフルし直す
        </button>
        <button type="button" onClick={resetKnown} className="rounded-pill bg-bgSoft px-4 py-2 text-sm font-black text-ink">
          「覚えた」の記録をリセット
        </button>
      </div>
    </section>
  );
}
