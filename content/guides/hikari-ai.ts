import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "hikari-ai",
  genre: "ai",
  title: "ひかりのAI大学特集：Claude・Gemini・Copilotの入口からExcel・スプレッドシートの実務活用まで、7本を学ぶ順に並べる",
  description: "日常のOffice業務にAIを組み込む流れをツールごとに整理する「ひかりのAI大学」の特集です。Manapickに掲載した7本（平均スコア29.7点）から、主要AIの入口解説と、Excelやスプレッドシートへの実演導入を順に並べました。",
  publishedAt: "2026-12-09",
  intro: "ひかりのAI大学は、Excel・スプレッドシート・スライド資料など日常のOffice業務にAIを組み込む流れを、初級者向けにツールごとに整理してたどれるチャンネルです。Manapickに掲載した7本を見ると、Claude・Gemini・Copilotという主要AIの入口解説と、Claude in ExcelやGemini×スプレッドシートといった業務への実演導入がそろっています。この特集では「まずどれから触るか」から「実務でどう使うか」までを、中心の5本で並べました。掲載7本の合計は約113分です。",
  learnPoints: [
    "Claude・Gemini・Copilotという主要AIの入口と使い分けの材料がそろう",
    "Copilot活用法10選で、Excel・メール・タスク管理など業務場面ごとのAI活用像がつかめる",
    "Claude in ExcelとGemini×スプレッドシートで、表計算への実演導入の手順が見える",
  ],
  audience: "生成AIをこれから業務に取り入れたい初級者向けです。全5本が初級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "ClaudeとGeminiの入口解説で主要AIの全体像を押さえる" },
    { label: "STEP2", text: "Copilot・Claude in Excel・スプレッドシート連携で実務への導入を実演で確認する" },
  ],
  conclusionClosing: "中心の5本の合計は約76分です。基本解説と実演導入の間に解像度の差があるため、基本の2本を飛ばさずに進める前提の並びです。",
  reasonTitle: "入口解説→実演導入の順に並べる理由",
  reasonParagraphs: [
    "このチャンネルの動画は、ツールごとの入口解説と、業務への実演導入に分かれています。どのAIが何に強いかを知らないまま実演に入ると手順の意味が追えないため、まずClaudeとGeminiの全体像を押さえ、それからCopilotやExcel連携の実演へ進む順にしました。",
    "実演側は、Microsoft 365 Copilotの活用法10選で業務場面の像をつかみ、Claude in Excelの導入手順、Geminiとスプレッドシートの自動化へと、使う表計算の環境ごとにたどれる並びにしています。",
  ],
  steps: [
    {
      title: "STEP1：主要AIの入口を押さえる",
      videos: [
        { ytid: "TGnJwnYUi1o", why: "生成AIの全体像をつかむ入口として、Claudeの基本仕様とChatGPTとの違いを整理する13分" },
        { ytid: "Z8EJrh5g7eU", why: "もう一つの主要AI「Gemini 3」の機能全体像を把握し、Claudeとの使い分けの材料を追加する18分" },
      ]
    },
    {
      title: "STEP2：業務への実演導入を確認する",
      videos: [
        { ytid: "NmSUp4Gezc8", why: "Microsoft 365 Copilotの活用法10選を実演で確認する21分。Excel・メール・タスク管理など業務場面ごとの活用像をつかむ" },
        { ytid: "cZZ7HNg1QW0", why: "ClaudeをExcelに統合する「Claude in Excel」の手順を、インストールから実務活用まで通しで確認する14分" },
        { ytid: "zMDc4TtHp6A", why: "GeminiとGoogleスプレッドシートの連携による業務自動化TOP5を紹介する10分。無料AI活用の実務ステップで締める" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "ツール名と提供元の混同",
      text: "Claude（Anthropic）、Gemini（Google）、Copilot（Microsoft）はそれぞれ別ベンダーの製品で、動画ごとに使うツールが異なるため、操作手順を混同しやすいです。"
    },
    {
      label: "無料版と有料版の機能差",
      text: "Copilotの活用法10選は料金プランの話に寄らず機能紹介に留めているため、自分の環境で使えるプランかを確認せずに試すと、使えない機能にあたることがあります。"
    },
    {
      label: "初級向けと実務応用のギャップ",
      text: "基本解説の動画（Claude超基本、Gemini 3機能紹介）と実演導入の動画（Copilot 10選、Claude in Excel）の間に解像度の差があり、基本だけ見て実演に飛ぶと理解が追いつかないことがあります。"
    },
  ],
  faq: [
    {
      question: "この特集で扱うAIツールは、それぞれどちらの会社の製品ですか？",
      answer: "ClaudeはAnthropic、GeminiはGoogle、CopilotはMicrosoftの製品です。動画ごとに使うツールが異なるため、操作手順を混同しないよう、各動画でベンダー名を確認しながら進めてください。"
    },
    {
      question: "Excel業務へのAI導入は、どの動画から始めればよいですか？",
      answer: "まずTGnJwnYUi1oでClaudeの基本を押さえ、cZZ7HNg1QW0で「Claude in Excel」のインストール手順を確認する流れです。Copilotを使う場合はNmSUp4Gezc8の活用法10選が実演ベースで参考になります。"
    },
    {
      question: "費用をかけずにAI活用の練習はできますか？",
      answer: "Geminiは無料AIとして扱える動画が含まれ、zMDc4TtHp6AではGemini×Googleスプレッドシートで無料で業務自動化する使い方が紹介されています。ただしCopilotの動画には料金プランに依存する機能があるため、利用環境の確認が必要です。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Claudeの動画一覧", href: "/genre/ai/Claude/" },
    { label: "Geminiの動画一覧", href: "/genre/ai/Gemini/" },
    { label: "Copilotの動画一覧", href: "/genre/ai/Copilot/" },
  ]
};

export default guide;
