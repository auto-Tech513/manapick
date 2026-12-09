import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "ai-daigaku",
  genre: "ai",
  title: "AI大学特集：Gemini完全ガイドから動画生成AIの比較、Claude CodeとGitHubの入口まで、7本を学ぶ順に並べる",
  description: "AI・ChatGPT関連の最新ツールを初級者向けに短時間で紹介する「AI大学【AI&ChatGPT最新情報】」の特集です。Manapickに掲載した7本（平均スコア29.9点）から、Geminiの全体像、動画生成AIの比較、開発ツールの入口を順に並べました。",
  publishedAt: "2026-12-09",
  intro: "AI大学【AI&ChatGPT最新情報】は、AI・ChatGPT関連の最新ツールを初級者向けに短時間で全体像をつかめる形で紹介するチャンネルです。Manapickに掲載した7本を見ると、動画生成AI（Hailuo AI、PixVerse、Grok Imagine、Veo 3.1）とGoogle系AI（Gemini、Gemma 4）、開発ツール（Claude Code × GitHub）とジャンルを横断しながら、「まず無料で試す入口」に絞った解説がそろっています。この特集では、Geminiの全体像から動画生成AIの比較、開発ツールの入口へと、中心の5本を並べました。掲載7本の合計は約109分です。",
  learnPoints: [
    "Geminiの全体像と、画像・動画生成やスライド作成まで含む守備範囲がわかる",
    "Veo 3.1・Hailuo AI・Grok Imagineという動画生成AIの選択肢を比べる材料がそろう",
    "Claude CodeとGitHubを組み合わせる入口の手順が見える",
  ],
  audience: "まだ触れていないAIツールを1本で把握したい初級者向けです。中心の5本はいずれも初級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "Gemini完全ガイドでGoogle系AIの全体像を把握する" },
    { label: "STEP2", text: "Veo 3.1・Hailuo AI・Grok Imagineで動画生成AIを比べる" },
    { label: "STEP3", text: "Claude CodeとGitHubの入口で開発ツールへ進む" },
  ],
  conclusionClosing: "中心の5本の合計は約85分です。公開時期が離れた動画が混在するため、画面や機能のバージョンは現在のものと異なる場合がある前提で見てください。",
  reasonTitle: "全体像→動画生成の比較→開発ツールの順に並べる理由",
  reasonParagraphs: [
    "最初に置くGemini完全ガイドは、画像・動画生成（Veo、Nano Banana Pro）やスライド作成まで含む幅広い入口で、後の動画生成AIの比較を読む土台になります。Google系の全体像を先に押さえる並びです。",
    "動画生成AIは、Veo 3.1（Google公式のFlowとの組み合わせ）、Hailuo AI、Grok Imagineと系統の違う3本を続けて比べられる形にし、最後にClaude Code × GitHubでAIツールから開発ツールへの転換点を作りました。",
  ],
  steps: [
    {
      title: "STEP1：Geminiで全体像をつかむ",
      videos: [
        { ytid: "T5ry8nlFAkg", why: "Google Gemini完全ガイド（2025年12月最新版）。画像・動画生成やスライド作成まで含む幅広い入口として、まず全体像を把握する18分" },
      ]
    },
    {
      title: "STEP2：動画生成AIを比べる",
      videos: [
        { ytid: "EMhYorxAjso", why: "Googleの動画生成AI「Veo 3.1」の完全ガイド。公式ツール「Flow」との組み合わせで具体的に確認する15分" },
        { ytid: "TW21cCPs1T0", why: "Hailuo AI完全ガイド。Gemini・Veoとは別系統の動画生成AIで、Nano Banana Proも使う点で前の2本と接続する18分" },
        { ytid: "0cYPwxg8le8", why: "xAIの動画生成AI「Grok Imagine」の解説。Grokとfalの二経路を示し、無料で使える選択肢として比べる11分" },
      ]
    },
    {
      title: "STEP3：開発ツールの入口へ進む",
      videos: [
        { ytid: "a_ETr9zrkQg", why: "Claude CodeとGitHubを組み合わせる入門。GitとGitHubの接続やブランチ操作まで含み、非エンジニアでも開発ツールを組み込む入口になる23分" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "動画生成AIの無料範囲がツールごとに異なる",
      text: "Veo 3.1、PixVerse、Grok Imagineはいずれも「無料で使える」とされますが、無料の範囲や制限がそれぞれ異なり、実際に試すと期待した出力が得られないことがあります。"
    },
    {
      label: "公開時期が離れた動画が混在している",
      text: "PixVerseの動画は2025年3月公開、Gemma 4の動画は2026年4月公開と約1年の差があります。画面や機能のバージョンが現在のものと異なる可能性があります。"
    },
    {
      label: "「性能ランキング世界1位」などの主張に根拠がない",
      text: "Grok Imagineの動画タイトルにあるランキング表記は概要欄に出典がなく、鵜呑みにすると判断を誤る恐れがあります。"
    },
  ],
  faq: [
    {
      question: "このチャンネルの動画はすべて初級者向けですか？",
      answer: "材料にある7本すべてが「初級」タグ付きで、各動画は基本操作や全体像の把握を想定した構成になっています。すでに各ツールを日常的に使っている上級者には、応用編の情報が足りない可能性があります。"
    },
    {
      question: "動画生成AIを1つだけ選ぶなら、どの動画から見るべきですか？",
      answer: "無料で試す入口として、Veo 3.1の動画（EMhYorxAjso）はGoogle公式の「Flow」との組み合わせまで三章構成で示しており、作れる動画の種類と苦手分野まで確認できます。Geminiとの連携も意識するなら、まずT5ry8nlFAkgの完全ガイドから入る流れもあります。"
    },
    {
      question: "このチャンネルでClaude Codeの使い方を学べますか？",
      answer: "Claude Codeそのものの解説動画ではなく、Claude Codeと組み合わせてGitHubを使う手順を解説する動画（a_ETr9zrkQg）があります。GitとGitHubの接続やブランチ操作まで含みますが、Claude Code自体の操作を基礎から学ぶ内容ではありません。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Geminiの動画一覧", href: "/genre/ai/Gemini/" },
    { label: "ひかりのAI大学特集", href: "/guide/hikari-ai/" },
  ]
};

export default guide;
