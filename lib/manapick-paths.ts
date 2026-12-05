// 動画データ（content/videos.json、約1.8MB）を読まない URL 関数だけを lib/manapick.ts から分けたもの（perf-1205）。
// lib/manapick.ts は先頭で videos.json を読み込み、全件の検査も実行するため、クライアント部品がそちらを import すると
// 動画データ全体がその部品の JS に入る（/video/ の全ページが約1.5MBのチャンクを読んでいた）。
// /video/ で使うクライアント部品（VideoActions）はこちらを読む。lib/manapick.ts は同じ関数をここから再公開する。

export function videoPath(ytid: string) {
  return "/video/" + ytid + "/";
}

export function youtubeThumbnail(ytid: string) {
  return "https://i.ytimg.com/vi/" + ytid + "/hqdefault.jpg";
}
