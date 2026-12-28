// Cloudflare はページ中のメールアドレスを「[email protected]」という伏せ字に書き換える。
// 検索エンジンや AI に連絡先が伝わらず、React の表示とも食い違うため、アドレスを本文に含む
// ページだけに、Cloudflare 公式の除外の印（画面に出ない HTML コメント）を付ける。
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
// 「n8n@2.38.1」のようなバージョン表記も伏せ字にされるため、末尾は英字に限らない
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/;
let marked = 0;

for (const entry of await readdir(OUT, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
  const file = path.join(entry.parentPath ?? entry.path, entry.name);
  const html = await readFile(file, "utf8");
  if (!html.includes("@") || html.includes("<!--email_off-->")) continue;
  // 本文の文字だけを見る（script・style・属性は Cloudflare も書き換えない。mailto: のリンクは対象）
  const visible = html.replace(/<(script|style|template)\b[\s\S]*?<\/\1>/g, "");
  if (!/href="mailto:/.test(visible) && !EMAIL.test(visible.replace(/<[^>]*>/g, "\n"))) continue;
  const open = html.match(/<body\b[^>]*>/);
  const end = html.lastIndexOf("</body>");
  if (!open || end < 0) throw new Error(`body が見つからない: ${file}`);
  const start = open.index + open[0].length;
  await writeFile(file, `${html.slice(0, start)}<!--email_off-->${html.slice(start, end)}<!--/email_off-->${html.slice(end)}`);
  marked += 1;
}
console.log(`email-off: ${marked} ページに除外の印を付けた`);
