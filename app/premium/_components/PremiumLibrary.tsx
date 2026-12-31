"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { PremiumReader, readable } from "@/components/premium/PremiumApp";
import { PREMIUM_API_ORIGIN, parsePaidBody, type PaidBlock } from "../_lib/premium-api";

// 購入者ページの中身（/premium/library/）。ai の components/PremiumLibrary.tsx と同じ動き（rev2-1206 段階3）。
// 静的な器だけを配信し、本文は購入者配信の Worker（premium-api.manapick.app）から Cookie つきで取る。
// 有料本文はビルド出力・HTML・RSC に入らない（この部品は表示の型だけを持つ）。広告は置かない（ページ側で AdFreeScreen）。
// 見た目は本家の既存の部品（PolicyPage・/business/ のカード・ニュースレターの入力欄・ガイドの表）のクラスだけで作る。

type Library = { email: string; products: { product: string; purchasedAt: string }[]; refunded: string[]; items: { slug: string; product: string; title: string; updatedAt: string }[] };
type Item = { slug: string; product: string; title: string; body: string; updatedAt: string };
type Phase = "loading" | "login" | "library" | "error";

const CARD = "min-w-0 rounded-lg border border-ink/10 bg-white p-5 shadow-card";
const LINK = "font-black text-primary";

const NOTICES: Record<string, { title: string; text: string }> = {
  purchased: { title: "購入が完了しました。", text: "この端末では、このまま購入者ページを開けます。別の端末では、購入時のメールのリンクか、このページのログインから開けます。" },
  pending: { title: "決済の確認がまだ取れていません。", text: "決済が終わっていれば、購入時のメールアドレスにログイン用のリンクが届きます。数分たっても届かないときは、下のフォームから送り直してください。" },
  "link-expired": { title: "このリンクは使えません。", text: "有効期限が切れたか、使える回数を超えました。購入時のメールアドレスを入れて、ログイン用のリンクを送り直してください。" },
  refunded: { title: "返金済みの購入です。", text: "返金した購入は閲覧できません。ほかに購入済みの商品があれば、下からログインして開けます。" },
  "return-error": { title: "購入の確認ができませんでした。", text: "購入時のメールのリンクから開くか、下のフォームからログイン用のリンクを送ってください。" }
};

const ERRORS: Record<string, string> = {
  refunded: "この商品は返金済みのため、閲覧できません。",
  not_purchased: "この商品は購入していないため、閲覧できません。",
  not_found: "この本文は見つかりませんでした。一覧から選び直してください。",
  network: "一時的に表示できません。時間をおいて、もう一度開いてください。"
};

/** 購入日（D1 は UTC の ISO 形式）を日本時間の日付にする */
function jstDate(iso: string) {
  const time = Date.parse(iso);
  return Number.isNaN(time) ? iso.slice(0, 10) : new Date(time + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function api(path: string, init: RequestInit = {}) {
  return fetch(`${PREMIUM_API_ORIGIN}${path}`, { ...init, credentials: "include", cache: "no-store" });
}

function readQuery(search: string) {
  const params = new URLSearchParams(search);
  const item = params.get("item") || "";
  return { state: params.get("state") || "", item: /^[a-z0-9][a-z0-9-]{0,79}$/.test(item) ? item : "" };
}

// URL の ?state=・?item= を状態として読む（戻る・進むと、このページの中の移動に合わせる）
const QUERY_EVENT = "manapick-premium-query";
function subscribeQuery(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(QUERY_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(QUERY_EVENT, onChange);
  };
}
function navigate(url: string, replace = false) {
  if (replace) window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);
  window.dispatchEvent(new Event(QUERY_EVENT));
}

/** 行内：**強調**・`コード`・[文字](https の URL)・本文中の https の URL だけを扱う（http の URL は文字のまま）。HTML は文字として出す */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\((https:\/\/[^)\s]+)\)|(https:\/\/[\x21-\x7e]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(text)) !== null) {
    let end = m.index + m[0].length;
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else if (m[2]) out.push(<code key={m.index}>{m[2]}</code>);
    else if (m[3]) out.push(<a key={m.index} className={LINK} href={m[4]} target="_blank" rel="noopener noreferrer">{m[3]} ↗</a>);
    else {
      // URL の後ろに付いた ASCII の句読点・閉じ括弧は URL に含めない
      const url = m[5].replace(/[.,;:!?)\]'"]+$/, "");
      end = m.index + url.length;
      out.push(<a key={m.index} className={LINK} style={{ overflowWrap: "anywhere" }} href={url} target="_blank" rel="noopener noreferrer">{url}</a>);
    }
    last = end;
    pattern.lastIndex = end;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function PaidBody({ blocks }: { blocks: PaidBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "h2") return <h2 className="mt-10 text-2xl font-black" key={index}>{inline(block.text)}</h2>;
        if (block.type === "h3") return <h3 className="mt-8 text-xl font-black" key={index}>{inline(block.text)}</h3>;
        if (block.type === "p")
          return (
            <p className="mt-3 leading-8" key={index}>
              {block.lines.map((line, i) => (
                <span key={i}>
                  {i ? <br /> : null}
                  {inline(line)}
                </span>
              ))}
            </p>
          );
        if (block.type === "ul" || block.type === "ol") {
          const List = block.type;
          return (
            <List className="mt-3 grid gap-2 leading-8" key={index}>
              {block.items.map((item, i) => (
                <li className="flex gap-2" key={i}>
                  <span className="shrink-0" aria-hidden="true">{block.type === "ol" ? `${i + 1}.` : "・"}</span>
                  <span className="min-w-0">{inline(item)}</span>
                </li>
              ))}
            </List>
          );
        }
        if (block.type === "table")
          return (
            <div className="guide-table-wrap" key={index}>
              <table className="guide-table">
                <thead><tr>{block.head.map((cell, i) => <th scope="col" key={i}>{inline(cell)}</th>)}</tr></thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r}>{row.map((cell, c) => <td key={c}>{inline(cell)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        if (block.type === "code")
          return (
            <div className="guide-table-wrap" key={index}>
              <pre className="rounded-lg border border-line bg-bgSoft p-4 text-sm leading-6">{block.text}</pre>
            </div>
          );
        if (block.type === "details")
          return (
            <details className="mt-3 rounded-lg border border-line bg-white px-4" key={index}>
              <summary className="py-3 font-black text-primary" style={{ cursor: "pointer" }}>{block.summary}</summary>
              <div className="mb-3">
                <PaidBody blocks={block.blocks} />
              </div>
            </details>
          );
        return null;
      })}
    </>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await api("/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email }) });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="mt-4" role="status">
        <p className="font-black">受け付けました。</p>
        <p className="mt-2 leading-8">購入記録のあるメールアドレスなら、ログイン用のリンクを送りました（有効期限は30分）。届かないときは迷惑メールフォルダを確かめ、購入時のメールアドレスで送り直してください。</p>
      </div>
    );
  }
  return (
    <form className="mt-4" onSubmit={submit}>
      <div className="newsletter-signup-row">
        <input type="email" required inputMode="email" autoComplete="email" placeholder="you@example.com" aria-label="購入時のメールアドレス" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" disabled={status === "sending"}>{status === "sending" ? "送信中…" : "ログイン用のリンクを送る"}</button>
      </div>
      {status === "error" ? <p className="mt-3 leading-8" role="alert">送信できませんでした。メールアドレスを確かめて、もう一度お試しください。</p> : null}
    </form>
  );
}

export default function PremiumLibrary({ names }: { names: Record<string, string> }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const [dismissed, setDismissed] = useState(false);
  const [library, setLibrary] = useState<Library | null>(null);
  // 本文は slug ごとに持つ（表示中の slug と違うものは使わない）
  const [loaded, setLoaded] = useState<{ slug: string; item?: Item; error?: string } | null>(null);
  const query = useSyncExternalStore(subscribeQuery, () => window.location.search, () => "");
  const { state, item: itemSlug } = readQuery(query);
  // 自分のキーだけを引く（?state=constructor・__proto__ などで空の枠を出さない）
  const notice = !dismissed && Object.hasOwn(NOTICES, state) ? NOTICES[state] : null;
  const current = loaded && loaded.slug === itemSlug ? loaded : null;
  const nameOf = useCallback((slug: string) => (Object.hasOwn(names, slug) ? names[slug] : slug), [names]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await api("/v1/library");
        if (!alive) return;
        if (res.status === 401) return setPhase("login");
        if (!res.ok) return setPhase("error");
        const data = (await res.json()) as Library;
        if (!alive) return;
        setLibrary(data);
        setPhase("library");
      } catch {
        if (alive) setPhase("error");
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (phase !== "library" || !itemSlug) return;
    let alive = true;
    (async () => {
      try {
        const res = await api(`/v1/item/${itemSlug}`);
        const data = (await res.json().catch(() => ({}))) as { item?: Item; error?: string };
        if (!alive) return;
        if (res.status === 401) return setPhase("login");
        if (res.ok && data.item) setLoaded({ slug: itemSlug, item: data.item });
        else {
          const code = typeof data.error === "string" && Object.hasOwn(ERRORS, data.error) ? data.error : "network";
          setLoaded({ slug: itemSlug, error: ERRORS[code] });
        }
      } catch {
        if (alive) setLoaded({ slug: itemSlug, error: ERRORS.network });
      }
    })();
    return () => {
      alive = false;
    };
  }, [phase, itemSlug]);

  function open(slug: string) {
    navigate(slug ? `?item=${slug}` : window.location.pathname);
    window.scrollTo({ top: 0 });
  }

  async function logout() {
    try {
      await api("/logout", { method: "POST" });
    } finally {
      setLibrary(null);
      setDismissed(true);
      navigate(window.location.pathname, true);
      setPhase("login");
    }
  }

  const item = current?.item ?? null;
  const itemError = current?.error ?? "";

  // grid の子は min-w-0（表の min-width 560px が grid の列を広げて画面からはみ出さないように）
  return (
    <div className="grid gap-6">
      {notice ? (
        <section className={CARD} aria-label="お知らせ" role="status">
          <p className="font-black">{notice.title}</p>
          <p className="mt-2 leading-8">{notice.text}</p>
        </section>
      ) : null}
      {phase === "loading" ? <section className="min-w-0" aria-label="読み込み中"><p role="status">読み込み中…</p></section> : null}
      {phase === "error" ? (
        <section className={CARD} aria-label="表示できません" role="alert">
          <p className="font-black">一時的に表示できません。</p>
          <p className="mt-2 leading-8">時間をおいて、このページを開き直してください。</p>
        </section>
      ) : null}
      {phase === "login" ? (
        <section className={CARD} aria-labelledby="premium-login-heading">
          <h2 id="premium-login-heading" className="text-xl font-black">メールのリンクで開く</h2>
          <p className="mt-3 leading-8">購入時のメールアドレスにログイン用のリンクを送ります。リンクを開いた端末で、購入者ページが開けるようになります（30日間）。</p>
          <LoginForm />
        </section>
      ) : null}
      {phase === "library" && library ? (
        <>
          {itemSlug ? null : (
          <section className={CARD} aria-label="ログイン中のアカウント">
            <p className="font-black">ログイン中</p>
            <p className="mt-2 leading-8" style={{ overflowWrap: "anywhere" }}>{library.email}</p>
            <p className="mt-3 leading-8">共有の端末では、使い終わったらログアウトしてください。</p>
            <button
              type="button"
              className="mt-3 inline-flex h-11 items-center justify-center rounded-md border border-line bg-white px-5 text-sm font-black text-primary"
              onClick={logout}
            >
              ログアウト
            </button>
          </section>
          )}
          {itemSlug ? (
            <section className="min-w-0" aria-labelledby="premium-item-heading">
              <p>
                <Link className={`${LINK} inline-flex min-h-11 items-center`} href="/premium/library/" prefetch={false} onClick={(e) => { e.preventDefault(); open(""); }}>← 購入者ページの一覧に戻る</Link>
              </p>
              {item ? (
                <article className="mt-4">
                  <p className="text-sm font-bold text-primaryInk">{nameOf(item.product)}</p>
                  <p className="mt-1 text-sm">更新 {item.updatedAt}</p>
                  <h2 id="premium-item-heading" className="mt-3 text-2xl font-black">{item.title}</h2>
                  <PremiumReader product={item.product} body={item.body}><PaidBody blocks={parsePaidBody(readable(item.body))} /></PremiumReader>
                </article>
              ) : itemError ? (
                <div className={`${CARD} mt-4`} role="alert" id="premium-item-heading"><p className="font-black">{itemError}</p></div>
              ) : (
                <p className="mt-4" role="status" id="premium-item-heading">読み込み中…</p>
              )}
            </section>
          ) : (
            <section className="min-w-0" aria-labelledby="premium-owned-heading">
              <h2 id="premium-owned-heading" className="text-xl font-black">購入済みの商品</h2>
              {library.products.length ? (
                <div className="mt-4 grid gap-4">
                  {library.products.map(({ product, purchasedAt }) => {
                    const entries = library.items.filter((entry) => entry.product === product);
                    return (
                      <article className={CARD} key={product}>
                        <p className="text-sm font-bold text-primaryInk">購入日 {jstDate(purchasedAt)}</p>
                        <h3 className="mt-2 text-xl font-black">{nameOf(product)}</h3>
                        {entries.length ? (
                          <ul className="mt-3 grid gap-2">
                            {entries.map((entry) => (
                              <li key={entry.slug}>
                                <a className={`${LINK} inline-flex min-h-11 items-center`} href={`?item=${entry.slug}`} onClick={(e) => { e.preventDefault(); open(entry.slug); }}>{entry.title}</a>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-3 leading-8">本文は準備中です。公開したら、このページに表示されます。</p>
                        )}
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className={`${CARD} mt-4`}>
                  <p className="font-black">閲覧できる商品がありません。</p>
                  <p className="mt-2 leading-8">{library.refunded.length ? "返金済みの購入は閲覧できません。" : "購入した後に、購入時のメールのリンクから開いてください。"}</p>
                </div>
              )}
            </section>
          )}
        </>
      ) : null}
    </div>
  );
}
