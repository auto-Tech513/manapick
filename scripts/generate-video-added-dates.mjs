// 動画ページの lastmod 補完用：各動画を content/videos.json へ追加した日を
// リポジトリ履歴から実測し、content/video-added-dates.json を生成する。
// scoreConfirmedAt が無い旧来分の動画ページにだけ sitemap.ts が使う。
// 実行は履歴が全部ある手元環境でのみ（CI/Cloudflare では実行しない）。
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const log = execFileSync(
  "git",
  ["log", "--format=COMMIT %cs", "-p", "--", "content/videos.json"],
  { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 }
);
const added = {};
let current = null;
for (const line of log.split("\n")) {
  if (line.startsWith("COMMIT ")) current = line.slice(7).trim();
  else if (line.startsWith("+") && !line.startsWith("+++")) {
    const m = line.match(/"ytid":\s*"([^"]+)"/);
    if (m) added[m[1]] = current; // 新しい順に読むので、最後に残った値が最古＝追加日
  }
}
const videos = JSON.parse(readFileSync("content/videos.json", "utf8"));
const out = {};
for (const video of videos) {
  if (added[video.ytid]) out[video.ytid] = added[video.ytid];
}
writeFileSync("content/video-added-dates.json", JSON.stringify(out, null, 1) + "\n");
console.log(`video-added-dates: ${Object.keys(out).length} entries`);
