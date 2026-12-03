import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Freshness guard for the daily news workflow: "no qualifying update" is a
// successful run by design, so a stalled pipeline used to be invisible until
// someone checked the newest article date by hand (2026-11-30..12-02: three
// zero days in a row). This script exits 1 when the newest publishedAt in
// content/news.json is two or more days old (JST), so the workflow can open
// an alert issue. One zero day is legitimate and stays quiet.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const newsPath = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(repoRoot, "content/news.json");

const items = JSON.parse(await readFile(newsPath, "utf8"));
const newest = items.map((item) => item.publishedAt).sort().at(-1);
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(new Date());
const ageDays = Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${newest}T00:00:00Z`)) / 86400000);
console.log(`news freshness: newest article ${newest}; today (JST) ${today}; age ${ageDays} day(s)`);
if (ageDays >= 2) {
  console.error(`news freshness: STALE — no article published for ${ageDays} days`);
  process.exit(1);
}
