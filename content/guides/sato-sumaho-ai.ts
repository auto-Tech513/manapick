import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "sato-sumaho-ai",
  genre: "ai",
  title: "佐藤辰則特集：スマホで始めるX・ChatGPT・Gemini・Google翻訳・Gammaの使い方、6本を学ぶ順に並べる",
  description: "iPhone・iPadで使えるSNSとAIアプリの使い方を短い動画で学べる「佐藤辰則 / スマホ・AI教室」の特集です。Manapickに掲載した6本（平均スコア29.5点）から、Xの基本操作と主要AIアプリの入門を順に並べました。",
  publishedAt: "2026-12-09",
  intro: "佐藤辰則 / スマホ・AI教室は、iPhone・iPadで使えるSNSとAIアプリの使い方を、初心者向けに10分前後の短い動画で学べるチャンネルです。X（旧Twitter）の基本操作から、ChatGPT・Gemini・Google翻訳・GammaといったAIアプリの実践的な使い方まで、スマホだけで始めたい人に向けた入門ガイドがそろっています。この特集では、SNSの基礎から生成AIアプリ、翻訳、スライド作成へと、中心の5本を並べました。掲載6本の合計は約61分です。",
  learnPoints: [
    "Xアプリのアカウント作成からポスト、フォローまでの基本操作が一通りわかる",
    "ChatGPTとGeminiのスマホアプリの使い方と使い分けの感覚がつかめる",
    "Google翻訳のライブ翻訳とGammaのAIスライド作成という具体的な活用場面が見える",
  ],
  audience: "スマホだけでSNSとAIアプリを始めたい初級者向けです。中心の5本はいずれも初級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "Xの基本操作とChatGPTアプリでSNSと生成AIの入口を押さえる" },
    { label: "STEP2", text: "GeminiアプリとGoogle翻訳で音声会話・連携・ライブ翻訳へ広げる" },
    { label: "STEP3", text: "GammaでAIスライド作成まで進む" },
  ],
  conclusionClosing: "中心の5本の合計は約53分です。公開時期が2023年から2026年までと幅広く、アプリの画面構成が変わっている場合がある前提で見てください。",
  reasonTitle: "SNSの基礎→生成AI→活用場面の順に並べる理由",
  reasonParagraphs: [
    "このチャンネルの動画は1本10分前後と短く、アプリごとに完結しています。最初にXの基本操作を置くのは、アカウント作成や投稿といった操作の型が、他のアプリ操作の土台にもなるためです。",
    "生成AIは、ChatGPTで基本のチャットと画像生成に慣れてから、Geminiで音声会話やGmail連携といった別の機能へ広げる順にしました。最後は翻訳とスライド作成という、具体的な活用場面で締めています。",
  ],
  steps: [
    {
      title: "STEP1：SNSと生成AIの入口を押さえる",
      videos: [
        { ytid: "Ju0w7JxgMc8", why: "X（旧Twitter）アプリの使い方を、アカウント作成からポスト、フォローまで16分で一通り確認する。SNSの基礎として最初に置く" },
        { ytid: "f0g7CDRklXM", why: "iPhoneやiPadでChatGPTアプリを使う手順を、サインアップからチャット、画像生成、音声会話まで9分で実演する" },
      ]
    },
    {
      title: "STEP2：もう一つのAIと翻訳へ広げる",
      videos: [
        { ytid: "6dtfq6v049g", why: "Geminiアプリの使い方を、Gemini Liveの音声会話や画像生成、Gmail連携まで11分で扱う。ChatGPTとの使い分けの感覚も得られる" },
        { ytid: "BBepTpzEDYw", why: "Google翻訳アプリのライブ翻訳モードで、会話をリアルタイム通訳する手順を確認する6分。具体的な場面でその場で役立つ" },
      ]
    },
    {
      title: "STEP3：スライド作成へ進む",
      videos: [
        { ytid: "blUeLIwAMBo", why: "GammaでAIプレゼンスライドを作る手順を、登録からPowerPoint出力まで11分で追う。ビジネスや学術の場面でAI活用が広がる" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "公開時期と現行画面のズレ",
      text: "動画の公開時期が2023年から2026年までと異なり、特にX（旧Twitter）やChatGPT、Gammaは画面構成や機能が変わっている可能性があります。動画の操作と実際の画面が一致しない場合に迷いやすいです。"
    },
    {
      label: "アプリごとに使える機能が異なる",
      text: "ChatGPTとGeminiはどちらも画像生成や音声会話に対応していますが、操作手順や画面の配置が異なるため、片方を覚えたからといってそのままもう片方に応用できない場面があります。"
    },
    {
      label: "単機能特化動画の範囲が限られている",
      text: "Google翻訳やGeminiの音声文字起こしの動画は特定の機能に絞っており、アプリ全体の使い方を把握したいと期待すると物足りない可能性があります。"
    },
  ],
  faq: [
    {
      question: "このチャンネルの動画はスマホだけで大丈夫ですか？",
      answer: "動画の多くはiPhone・iPadの画面に合わせて操作を解説しており、スマホやタブレットだけで始められます。ただしPCでの使い方は扱っていない動画が多いため、PCでも使いたい場合は別途調べる必要があります。"
    },
    {
      question: "公開時期が古い動画と新しい動画が混在していますが、どれを信じればよいですか？",
      answer: "各動画の公開時期はタイトルや概要欄で確認できます。アプリの画面構成や機能は更新されるため、古い動画の内容と現在の画面が異なる場合があります。基本的な考え方は参考になりますが、具体的な操作手順は実際のアプリ画面で確認しながら進めてください。"
    },
    {
      question: "ChatGPTとGemini、どちらを先に学ぶべきですか？",
      answer: "どちらが正解というわけではありませんが、動画の順番では、まずChatGPT（f0g7CDRklXM）で基本のチャットや画像生成に慣れ、次にGemini（6dtfq6v049g）で音声会話やGmail連携など別の機能を学ぶ流れになっています。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "ChatGPTの動画一覧", href: "/genre/ai/ChatGPT/" },
    { label: "Geminiの動画一覧", href: "/genre/ai/Gemini/" },
  ]
};

export default guide;
