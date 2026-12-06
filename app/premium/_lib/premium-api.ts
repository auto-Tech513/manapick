// 購入者配信の Worker（ai リポジトリ workers/members/）の場所。本番は premium-api.manapick.app（ai の lib/premium-api.ts と同じ）。
// public/_headers の CSP connect-src に同じホストを入れてある。ローカルの確認だけ NEXT_PUBLIC_PREMIUM_API_ORIGIN で差し替える。
export const PREMIUM_API_ORIGIN = (process.env.NEXT_PUBLIC_PREMIUM_API_ORIGIN || "https://premium-api.manapick.app").replace(/\/+$/, "");

/**
 * 購入者向けの本文（Markdown の一部）を、画面の部品に分ける。HTML は解釈しない（文字として出す）。
 * ai の lib/premium-api.ts の parsePaidBody と同じ形に、本家の商品の本文で使う2つを足した：
 * - 答えと解説の折りたたみ（行だけの `<details><summary>…</summary>` 〜 `</details>`）
 * - 段落の中の改行（問題文と選択肢 A.〜D. の行を1行ずつ出す）
 */
export type PaidBlock =
  | { type: "h2" | "h3"; text: string }
  | { type: "p"; lines: string[] }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "code"; text: string }
  | { type: "details"; summary: string; blocks: PaidBlock[] };

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());

const DETAILS_OPEN = /^<details>\s*<summary>(.*)<\/summary>$/;
const DETAILS_CLOSE = /^<\/details>$/;

function parseLines(lines: string[]): PaidBlock[] {
  const blocks: PaidBlock[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ type: "p", lines: para });
    para = [];
  };
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    // HTML のコメント（取り込みの目印など）は表示しない
    if (/^<!--[\s\S]*-->$/.test(trimmed)) {
      flush();
      continue;
    }
    if (!trimmed) {
      flush();
      continue;
    }
    const open = trimmed.match(DETAILS_OPEN);
    if (open) {
      flush();
      const inner: string[] = [];
      let depth = 1;
      for (i += 1; i < lines.length; i += 1) {
        const t = lines[i].trim();
        if (DETAILS_OPEN.test(t)) depth += 1;
        if (DETAILS_CLOSE.test(t)) {
          depth -= 1;
          if (depth === 0) break;
        }
        inner.push(lines[i]);
      }
      blocks.push({ type: "details", summary: open[1].trim(), blocks: parseLines(inner) });
      continue;
    }
    if (DETAILS_CLOSE.test(trimmed)) {
      flush();
      continue;
    }
    if (trimmed.startsWith("```")) {
      flush();
      const code: string[] = [];
      for (i += 1; i < lines.length && !lines[i].trim().startsWith("```"); i += 1) code.push(lines[i]);
      blocks.push({ type: "code", text: code.join("\n") });
      continue;
    }
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flush();
      blocks.push({ type: heading[1].length <= 2 ? "h2" : "h3", text: heading[2] });
      continue;
    }
    if (trimmed.startsWith("|")) {
      flush();
      const rows: string[][] = [];
      for (; i < lines.length && lines[i].trim().startsWith("|"); i += 1) rows.push(splitRow(lines[i]));
      i -= 1;
      const [head = [], ...rest] = rows;
      const body = rest.filter((row) => !row.every((cell) => /^:?-{2,}:?$/.test(cell)));
      blocks.push({ type: "table", head, rows: body });
      continue;
    }
    const bullet = trimmed.match(/^[-*]\s+(.*)$/);
    const numbered = trimmed.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      flush();
      const type = bullet ? "ul" : "ol";
      const items: string[] = [];
      for (; i < lines.length; i += 1) {
        const t = lines[i].trim();
        const m = type === "ul" ? t.match(/^[-*]\s+(.*)$/) : t.match(/^\d+[.)]\s+(.*)$/);
        if (m) items.push(m[1]);
        else if (t && /^\s{2,}/.test(lines[i]) && items.length) items[items.length - 1] += ` ${t}`;
        else break;
      }
      i -= 1;
      blocks.push({ type, items });
      continue;
    }
    para.push(trimmed);
  }
  flush();
  return blocks;
}

export function parsePaidBody(body: string): PaidBlock[] {
  return parseLines(body.replace(/\r\n/g, "\n").split("\n"));
}
