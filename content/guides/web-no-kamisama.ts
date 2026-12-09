import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "web-no-kamisama",
  genre: "prog",
  title: "Webの神様特集：JavaScriptの超入門からDOM操作、タイピングゲーム制作まで、5本を学ぶ順に並べる",
  description: "JavaScriptの基礎から実践までを体系的に扱う「Webの神様」の特集です。Manapickに掲載した5本（平均スコア29.4点）から、JavaScriptの超入門、データの基礎、DOM操作、ゲーム制作の実践と、Claude入門を順に並べました。",
  publishedAt: "2026-12-09",
  intro: "Webの神様は、JavaScriptの基礎文法からDOM操作、実践的なゲーム制作までを体系的に扱うプログラミング入門に強みを持つチャンネルです。さらにAIツールClaudeの概要解説も手がけ、Web制作とAI活用の両方をカバーする構成が特徴です。いずれも初級者向けに全体像をつかむことを目的とした長めの解説動画が中心で、基礎から実践への橋渡しとして機能します。この特集では、JavaScriptの基礎→データ→DOM操作→ゲーム制作の順に5本を並べました。合計は約224分です。",
  learnPoints: [
    "JavaScriptとは何かという入口から、メソッドや条件式までを順に追う超入門の流れがわかる",
    "データ型・変数・配列という「データに関する基礎」と、DOM操作・クリックイベントの実践が見える",
    "タイピングゲーム制作で、学んだ要素を一つのプログラムに統合する実践の形がわかる",
  ],
  audience: "JavaScriptをこれから学ぶ初級者向けです。5本はいずれも初級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "超入門とデータの基礎でJavaScriptの土台を固める" },
    { label: "STEP2", text: "DOM操作でWebサイト制作の実践へ進む" },
    { label: "STEP3", text: "タイピングゲーム制作で統合し、Claude入門でAI活用の視点を加える" },
  ],
  conclusionClosing: "5本の合計は約224分です。JavaScriptの3本は2021年公開で、現在の開発環境や現行の書き方とは一部異なる点がある前提で見てください。",
  reasonTitle: "基礎文法→データ→操作→制作の順に並べる理由",
  reasonParagraphs: [
    "JavaScriptの学習は、全体像→データの扱い→画面の操作→制作という段階が自然です。超入門で入口を固め、データに関する基礎の前編で深め、DOM操作で実践的なWebサイト制作の文脈に落とし込む順序にしました。",
    "最後のタイピングゲーム制作は、学んだ要素を一つのプログラムに統合する実践編です。Claude入門は、プログラミング基礎とは別のAI活用の視点を加える補足として末尾に置いています。",
  ],
  steps: [
    {
      title: "STEP1：JavaScriptの土台を固める",
      videos: [
        { ytid: "acSw8M7jQ2o", why: "JavaScriptとは何かという入口から、ファイルの読み込み方、メソッドや条件式までを順に追う超入門（25分）。他のJavaScript動画の前提知識を最初に固める" },
        { ytid: "7wEuRdsnBs4", why: "データ型・変数・配列など「データに関する基礎」に特化した前編（38分）。超入門でつかんだ全体像をデータ処理の観点から深める" },
      ]
    },
    {
      title: "STEP2：DOM操作の実践へ進む",
      videos: [
        { ytid: "6L7RmLIlkjs", why: "DOM操作とクリックイベントを扱う52分。要素の取得、addEventListenerによるイベント設定、クラス名のつけ外しなどを、実践的なWebサイト制作の文脈に落とし込む" },
      ]
    },
    {
      title: "STEP3：制作で統合し、AI活用の視点を加える",
      videos: [
        { ytid: "nE_ZIGhTlrQ", why: "タイピングゲーム制作を通じて基礎文法を実践に落とし込む77分の講座。学んだ要素を一つのプログラムに統合する実践編" },
        { ytid: "umTYQ1LKvVI", why: "Claudeの概要とChatGPTとの違いを解説する入門（32分）。プログラミング基礎とは別のAI活用の視点を加える補足" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "2021年公開のJavaScript動画の古さ",
      text: "2021年公開のJavaScript動画（acSw8M7jQ2o、7wEuRdsnBs4、6L7RmLIlkjs）は公開時期が古く、現在の開発環境や現行の書き方とは一部異なる点があるため、最新環境で手を動かしたい人には物足りなさを感じる可能性があります。"
    },
    {
      label: "前編のみで完結しない構成",
      text: "7wEuRdsnBs4は前編のみの構成で、処理に関する基礎を学ぶには後編が必要ですが、この特集に後編は含まれていません。データ編だけで全体像を完成させようとすると物足りなさが生じ得ます。"
    },
    {
      label: "出典提示まで確認できない部分がある",
      text: "umTYQ1LKvVI（Claude入門）は根拠の出典提示まで確認できない部分があるため、情報の裏取りを重視する立場の人は、内容の信頼感でつまずきを感じる可能性があります。"
    },
  ],
  faq: [
    {
      question: "JavaScriptの基礎を学ぶのに、まず見るべき動画はどれですか？",
      answer: "acSw8M7jQ2o（JavaScript超入門）を最初に見るのがおすすめです。JavaScriptとは何かという入口からファイルの読み込み方、console.log()やalert()といったメソッドの紹介までを目次順に追う25分の構成で、Webデザインやプログラミングを始めたばかりの人の第一歩として基礎の全体像をつかめます。"
    },
    {
      question: "DOM操作やクリックイベントの実践を学びたい場合はどの動画を見ればよいですか？",
      answer: "6L7RmLIlkjsが向いています。オブジェクトとプロパティ、メソッドの関係を前提として、要素の取得、addEventListenerによるイベント設定、クラス名の追加とつけ外し、複数要素への設定までを扱います。"
    },
    {
      question: "ClaudeとChatGPTの違いや使い分けを知りたいのですが、このチャンネルで学べますか？",
      answer: "umTYQ1LKvVIで学べます。この動画はClaudeの基本機能からClaude Code、Claude Coworkまでを体系的に解説しており、ChatGPTとの違いにも触れつつ、用途による使い分けの材料になります。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "JavaScriptの動画一覧", href: "/genre/prog/JavaScript/" },
    { label: "Claudeの動画一覧", href: "/genre/ai/Claude/" },
    { label: "セイト先生特集", href: "/guide/seito-siid/" },
  ]
};

export default guide;
