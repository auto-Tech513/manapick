// チャンネル特集の登録表。特集ガイド（content/guides/）と掲載チャンネルを対応づける。
// 掲載本数と平均スコアは videos.json から算出するので、ここには対応関係とテーマだけを持つ。
export type ChannelFeature = {
  guideSlug: string;
  channel: string;
  theme: string;
};

export const channelFeatures: ChannelFeature[] = [
  { guideSlug: "mappy-photo", channel: "Mappy Photo", theme: "写真・動画編集" },
  { guideSlug: "mikimiki-web-school", channel: "mikimiki web スクール", theme: "AIツール・デザイン・SNS" },
  { guideSlug: "kinocode", channel: "キノコード / AI・プログラミング学習チャンネル", theme: "生成AI・プログラミング" },
  { guideSlug: "pivot", channel: "PIVOT 公式チャンネル", theme: "ビジネススキル" },
  { guideSlug: "ai-de-saboro", channel: "AIでサボろうチャンネル", theme: "AI自動化・効率化" }
];
