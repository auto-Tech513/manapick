"use client";

import { useMemo, useState } from "react";

export default function GlossarySearch({ terms }: { terms: string[] }) {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  const candidates = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return terms.filter((term) => term.includes(q)).slice(0, 8);
  }, [query, terms]);

  const jump = (term: string) => {
    window.location.hash = encodeURIComponent(term);
    setMessage(`「${term}」へ移動しました。`);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    if (terms.includes(q)) {
      jump(q);
      return;
    }
    if (candidates.length === 1) {
      jump(candidates[0]);
      return;
    }
    if (candidates.length > 1) {
      setMessage(`「${q}」に一致する用語が${candidates.length}件あります。下の候補から選んでください。`);
      return;
    }
    setMessage(`「${q}」は用語集にありませんでした。表記を変えて試してみてください。`);
  };

  return (
    <div className="mb-5 rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5">
      <form onSubmit={submit} role="search" aria-label="用語集の検索">
        <label htmlFor="glossary-search-input" className="text-sm font-black text-ink">
          用語を探す（全{terms.length}語）
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="glossary-search-input"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setMessage("");
            }}
            placeholder="例：複利、RAG、現在完了"
            className="min-w-0 flex-1 rounded-xl border border-line bg-white px-4 py-3 text-base text-ink"
            autoComplete="off"
          />
          <button type="submit" className="rounded-pill bg-primary px-5 py-3 font-black text-white">
            探す
          </button>
        </div>
      </form>
      {candidates.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2" aria-label="候補の用語">
          {candidates.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => jump(term)}
              className="rounded-pill bg-bgSoft px-4 py-2 text-sm font-black text-ink"
            >
              {term}
            </button>
          ))}
        </div>
      ) : null}
      {message ? (
        <p className="mt-3 text-sm font-bold text-muted" aria-live="polite">
          {message}
        </p>
      ) : null}
    </div>
  );
}
