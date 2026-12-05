import { createElement, type ReactNode } from "react";

// Renders text with <wbr> at precomputed phrase boundaries (lib/phrase-breaks.ts, build time).
// Safe in client components: it has no dependencies and simply mirrors the server output.
// One inline wrapper (`.bx`) holds the text so that a flex/grid parent sees a single item, and
// `.bx` resets every style (`all: unset`) so descendant `span` rules elsewhere cannot restyle it.
export default function BreakText({ text: raw, breaks }: { text: string; breaks?: number[] }) {
  // 閉じ括弧などの直前の空白（「【ダビンチリゾルブ19 】」）で折れると括弧が行頭に来るので、改行しない空白にする（1字→1字で位置は不変）
  // 「作れちゃう！ 〜Python」の 〜・！・？ なども同じ（空白で折れて行頭に来る）
  const text = raw.replace(/[ \u3000](?=[】」』）)〉》］\]〜～！？!?、。ー])/g, "\u00a0");
  if (!breaks?.length) return <>{text}</>;
  // 子は「文字, <wbr>, 文字, …」の1列を可変長引数で渡す（perf-1205）。以前は key 付きの Fragment で包んでいたが、
  // Fragment は HTML に何も出さない一方で RSC ペイロードには1個ずつ残るため、全ページで約4.5MBになっていた。
  // 並び（文字と wbr の順番）は同じなので HTML の出力は変わらない。配列にしないので key は要らない。
  const children: ReactNode[] = [];
  let prev = 0;
  for (const b of breaks) {
    children.push(text.slice(prev, b));
    children.push(createElement("wbr"));
    prev = b;
  }
  children.push(text.slice(prev));
  return createElement("span", { className: "bx" }, ...children);
}
