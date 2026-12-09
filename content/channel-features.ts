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
  { guideSlug: "ai-de-saboro", channel: "AIでサボろうチャンネル", theme: "AI自動化・効率化" },
  { guideSlug: "sapu", channel: "Pythonプログラミング VTuber サプー", theme: "Python・プログラミング" },
  { guideSlug: "douga-henshu-no-nakanohito", channel: "動画編集の中の人", theme: "AI映像制作" },
  { guideSlug: "youthful", channel: "ユースフル / 実務変革のプロ", theme: "Excel・Power BI・Copilot" },
  { guideSlug: "hayatasu", channel: "はやたす【データ分析・データサイエンス】", theme: "Python・データサイエンス" },
  { guideSlug: "sakurada", channel: "【簿記･FP】独学ちゃんねる  桜田", theme: "簿記・FP" },
  { guideSlug: "kozarie-takken", channel: "こざりえの裏技宅建合格チャンネル", theme: "宅建" },
  { guideSlug: "hikari-ai", channel: "ひかりのAI大学", theme: "AI活用・Office業務" },
  { guideSlug: "tanada-takken", channel: "棚田行政書士の不動産大学【公式チャンネル・宅建】", theme: "宅建" },
  { guideSlug: "ai-daigaku", channel: "AI大学【AI&ChatGPT最新情報】", theme: "生成AI・動画生成" },
  { guideSlug: "keito", channel: "KEITO【AI&WEB ch】", theme: "AIツール総合" },
  { guideSlug: "iketomo", channel: "いけともch", theme: "AIコーディング・自動化" },
  { guideSlug: "sato-sumaho-ai", channel: "佐藤辰則 / スマホ・AI教室", theme: "スマホ・AIアプリ入門" },
  { guideSlug: "saki-insta", channel: "さき-インスタの大学", theme: "Instagram運用" },
  { guideSlug: "ryogakucho", channel: "両学長 リベラルアーツ大学", theme: "お金・投資・家計" },
  { guideSlug: "honda-fp", channel: "ほんださん / 東大式FPチャンネル", theme: "FP" },
  { guideSlug: "susan-kihon", channel: "【基本情報技術者試験YouTuber】すーさん", theme: "基本情報技術者" },
  { guideSlug: "programming-tutorial", channel: "プログラミングチュートリアル", theme: "Web開発・AI駆動開発" },
  { guideSlug: "agaroot-gyosei", channel: "【行政書士試験】アガルートの最短ルートTV", theme: "行政書士" },
  { guideSlug: "ako-takken", channel: "あこ課長の宅建講座", theme: "宅建" },
  { guideSlug: "takeda-sharoshi", channel: "たけださん / 社労士プラスch.〈シャロたす〉", theme: "社労士" },
  { guideSlug: "agaroot-sharoshi", channel: "【社労士資格】アガルートの最短ルートTV", theme: "社労士" },
  { guideSlug: "kikenbutsu", channel: "シン・超速！危険物ちゃんねる", theme: "危険物取扱者" },
  { guideSlug: "seito-siid", channel: "セイト先生 by AIプログラミングスクールSiiD", theme: "プログラミング入門" },
  { guideSlug: "sekachan", channel: "せかチャン - 世界一わかりやすい情報科チャンネル", theme: "情報・プログラミング入門" },
  { guideSlug: "web-no-kamisama", channel: "Webの神様", theme: "JavaScript・Web制作" },
  { guideSlug: "saki-ai", channel: "【さき】のAIでええやん。", theme: "AI活用・プロンプト" },
  { guideSlug: "zero-pc", channel: "ゼロからパソコン", theme: "パソコン・Office入門" },
  { guideSlug: "koala-jiji", channel: "コアラ先生の時事ネタ祭り", theme: "NISA・iDeCo" },
  { guideSlug: "mameda-fp", channel: "1発合格! まめだいのFP道場", theme: "FP" },
  { guideSlug: "manetoku-boki", channel: "【簿記】マネトク（独学応援ちゃんねる！）", theme: "簿記" },
  { guideSlug: "kon-boki", channel: "こん@簿記コーチ", theme: "簿記" },
  { guideSlug: "mieruka", channel: "SEO・AI検索対策ならミエルカチャンネル", theme: "SEO・アクセス解析" },
  { guideSlug: "ai-taro", channel: "AI たろう", theme: "生成AI・画像生成" },
  { guideSlug: "purumeria", channel: "登録販売者　プルメリア", theme: "登録販売者" },
  { guideSlug: "katsudon", channel: "日経新聞要約解説　診断士かつ丼【非公式】", theme: "G検定" },
  { guideSlug: "g-kentei-taisaku", channel: "G検定対策チャンネル【AI資格ガイド】", theme: "G検定" },
  { guideSlug: "dassen-ojisan", channel: "【資格100個合格廃人】脱線おじさんの独学記", theme: "資格・勉強法" },
  { guideSlug: "rekuo-takken", channel: "宅建一発合格@れくお", theme: "宅建" },
  { guideSlug: "tecchan-kaigo", channel: "てっちゃん先生☆の介護福祉士一発合格チャンネル", theme: "介護福祉士" }
];
