import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "ai-taro",
  genre: "ai",
  title: "AIたろう特集：ChatGPT画像生成とMidjourneyの完全ガイドから、Sunoの音楽生成、Runwayの動画生成まで、5本を学ぶ順に並べる",
  description: "主要な生成AIツールを「始め方から応用まで」通しで解説する「AI たろう」の特集です。Manapickに掲載した5本（平均スコア29.8点）から、画像生成、音楽生成、動画生成の各ツールの完全ガイドを順に並べました。",
  publishedAt: "2026-12-09",
  intro: "AI たろうは、画像生成AI（ChatGPT・Midjourney）と音楽生成AI（Suno）、動画生成AI（Runway）といった主要なAIツールを、それぞれ「始め方から応用まで」通しで解説する初級者向けガイド集のチャンネルです。ツールごとに30〜50分の長編動画で構成されており、各ツールの全体像を一度に把握したい人向けに、ツール別の索引として活用しやすい構成になっています。この特集では、画像→音楽→動画の順に5本を並べました。合計は約204分です。",
  learnPoints: [
    "ChatGPT画像生成の基本から応用までと、Midjourneyの始め方から動画生成までの全体像がわかる",
    "Midjourney V7アップデートの新機能を、基本を学んだ後に効率的に拾う流れが見える",
    "Sunoの音楽生成とRunwayの動画生成という、画像以外の生成AIの全体像がつかめる",
  ],
  audience: "生成AIツールをこれから始める初級者向けです。5本はいずれも初級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "ChatGPT画像生成で基本を掴み、Midjourneyの完全ガイドへ進む" },
    { label: "STEP2", text: "Midjourney V7の新機能を拾い見する" },
    { label: "STEP3", text: "Sunoの音楽生成とRunwayの動画生成へ広げる" },
  ],
  conclusionClosing: "5本の合計は約204分です。Runwayの動画は2024年9月公開でGen-3時点の内容のため、現在のモデル世代や料金体系と異なる場合がある前提で見てください。",
  reasonTitle: "画像→音楽→動画の順に並べる理由",
  reasonParagraphs: [
    "生成AIの入口として最も手軽なのは画像生成です。ChatGPTの画像生成で基本を掴み、より高品質な画像生成を求める段階でMidjourneyへ進む順序が、ツールの難易度の階段として自然です。",
    "MidjourneyのV7解説は、基本を学んだ後に新機能だけを効率的に拾い見する位置づけです。最後にSunoとRunwayで、音楽と動画という別領域の全体像をつかむ構成にしました。",
  ],
  steps: [
    {
      title: "STEP1：画像生成の基本と応用",
      videos: [
        { ytid: "lcsyDhU_ETI", why: "ChatGPT画像生成の完全ガイド（36分）。最も手軽に始められる画像生成AIとして、GPT Image 2.0で基本を掴む" },
        { ytid: "n2FndBpH3rQ", why: "Midjourney完全ガイド（56分）。Web版の始め方から動画生成まで14章で網羅しており、より高品質な画像生成を求める場合の応用先" },
      ]
    },
    {
      title: "STEP2：新機能を拾い見する",
      videos: [
        { ytid: "wFHlG7wcRUQ", why: "Midjourney V7アップデートの解説（37分）。ドラフトモード・日本語音声入力などの新機能を、基本を学んだ後に効率的に拾い見する" },
      ]
    },
    {
      title: "STEP3：音楽と動画へ広げる",
      videos: [
        { ytid: "FIT36wCElC8", why: "Sunoの使い方の完全ガイド（42分）。画像生成から音楽生成AIに広げ、曲作りの全体像を押さえる" },
        { ytid: "66lepdjDHFA", why: "Runway Gen-3の使い方の完全ガイド（33分）。テキストから動画、イラストから動画という別領域の全体像をつかむ" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "情報の鮮度差に注意が必要",
      text: "Runwayの動画は2024年9月公開でGen-3時点の内容、MidjourneyのV7解説は2025年4月時点の内容であり、現在のモデル世代や料金体系と異なる場合があります。"
    },
    {
      label: "概要欄の商用誘導が多い",
      text: "どの動画も概要欄に公式LINE特典やオンラインスクール、有料コミュニティへの案内が含まれており、動画本編の情報と有料サービスの内容を混同しないよう区別が必要です。"
    },
    {
      label: "動画の長さに対して全体を一度に見る負荷が高い",
      text: "56分のMidjourney完全ガイドや42分のSuno完全ガイドなど長尺のため、最初から通しで見るより、タイムスタンプや章立てを使って自分の関心のある部分から入る進め方が現実的です。"
    },
  ],
  faq: [
    {
      question: "このチャンネルの動画はすべて初級者向けですか？",
      answer: "材料にある5本はいずれも「初級」レベルと分類されており、各ツールの料金プラン確認や基本の使い方から解説が始まる構成です。ただしMidjourney完全ガイド（56分）のように高度な機能（パーソナライズ、ムードボード、動画生成など）も扱うため、中級者以上の索引としても使えます。"
    },
    {
      question: "画像生成AIはChatGPTとMidjourneyのどちらから学ぶべきですか？",
      answer: "ChatGPTの画像生成（GPT Image 2.0）は無料で始めやすく、サムネイルやポスター、メニュー、図解など具体例が豊富です。Midjourneyはより高品質な画像生成や動画生成まで対応しており、14章・56分の完全ガイドで機能を一通り確認できます。まずはChatGPTで基本を掴み、応用段階でMidjourneyに進む順番が取りやすい組み合わせです。"
    },
    {
      question: "Runwayの動画は今のバージョンにも合っていますか？",
      answer: "Runwayの解説動画は2024年9月公開で、Gen-3時点の内容です。現在のモデル世代や料金とは異なる場合があるため、テキストから動画・イラストから動画という基本の流れの把握として使い、最新の仕様は公式情報で確認してください。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Midjourneyの動画一覧", href: "/genre/ai/Midjourney/" },
    { label: "Sunoの動画一覧", href: "/genre/ai/Suno/" },
    { label: "Sunoガイド", href: "/guide/suno/" },
  ]
};

export default guide;
