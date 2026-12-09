import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "iketomo",
  genre: "ai",
  title: "いけともch特集：非エンジニアのバイブコーディング入門からClaude Code・Replit・Supabaseまで、6本を学ぶ順に並べる",
  description: "非エンジニアがAIを使いこなす側になるための実践を発信する「いけともch」の特集です。Manapickに掲載した6本（平均スコア30.3点）から、バイブコーディングの全体像、GitHubの前提、Claude CodeとReplitの実演、Supabaseのデータ基盤を順に並べました。",
  publishedAt: "2026-12-09",
  intro: "いけともchは、非エンジニアがAIを「使いこなす側」になるための、ツール選定から実務投入までの実践ガイドチャンネルです。SupabaseやReplit、Excelなど異なる領域のAI連携を、それぞれ登録・初期設定から実演デモまで一気通貫で示しています。この特集では、バイブコーディングの全体ロードマップから、GitHubの前提、Claude CodeとReplitの実演、最後にSupabaseのデータ基盤へと、中心の5本を並べました。掲載6本の合計は約345分です。",
  learnPoints: [
    "バイブコーディングの全体ロードマップと、各ツールが全体のどの位置にあるかがわかる",
    "AIエージェント時代にGitHub/Gitが必要になる理由が概念から整理できる",
    "Claude Code・Replit・Supabaseの実演で、作る場所とデータを置く場所の選択肢が見える",
  ],
  audience: "プログラミング未経験からAIコーディングを始めたい非エンジニア向けです。Supabaseの完全入門は上級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "バイブコーディングの全体像とGitHubの前提を押さえる" },
    { label: "STEP2", text: "Claude CodeとReplitでAIコーディングを実演で動かす" },
    { label: "STEP3", text: "Supabaseでデータ基盤までつなげる" },
  ],
  conclusionClosing: "中心の5本の合計は約293分です。環境構築を伴う動画が中心のため、手を動かしながら進める前提の並びです。",
  reasonTitle: "全体像→前提→実演→データ基盤の順に並べる理由",
  reasonParagraphs: [
    "このチャンネルの動画は、概念の解説と実演デモが混ざっています。最初にバイブコーディングの全体ロードマップとGitHubが必要になる理由という「前提の2本」を置くことで、後の実演で迷わない土台を作る並びにしました。",
    "実演は、ローカル環境で動かすClaude Codeと、ブラウザで完結するReplitを対比できる順に置き、最後にSupabaseをデータ基盤として回しました。「作れる」ようになった先に「データを置く場所」が来る流れです。",
  ],
  steps: [
    {
      title: "STEP1：全体像と前提を押さえる",
      videos: [
        { ytid: "hlCvp4Ivm-I", why: "バイブコーディングの全体ロードマップを示す80分。以降の各動画が全体のどの位置にあるかを理解する土台になる" },
        { ytid: "EZINHGqu2Cw", why: "AIエージェント時代にGitHub/Gitが必要になる理由を概念から整理する38分。ツール操作動画で迷わない前提を整える" },
      ]
    },
    {
      title: "STEP2：AIコーディングを動かす",
      videos: [
        { ytid: "cezk7NeCDm0", why: "Claude CodeとCoworkのインストールから初タスクまでを解説する69分。AIをローカル環境で動かす最小構成を作る" },
        { ytid: "tvC_OHujAYc", why: "Replitで環境構築なしのアプリ開発を体験する45分。クラウド側でAIツールを動かす選択肢を知る" },
      ]
    },
    {
      title: "STEP3：データ基盤までつなげる",
      videos: [
        { ytid: "f2QupJ2XFbc", why: "Supabaseをデータ基盤としてClaudeと連携させ、保存・取得・自動収集まで実践する61分。データを置く場所として最後に回す" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "Claude Codeの環境が汚れる不安",
      text: "cezk7NeCDm0ではUV設定で環境を分離する手順を扱いますが、この設定を飛ばすとPC環境を壊すリスクがあると動画内で警告されています。"
    },
    {
      label: "SupabaseのRLS（Row Level Security）設定漏れ",
      text: "f2QupJ2XFbcでセキュリティの注意点が触れられていますが、非エンジニアが初期設定をスキップすると、データを外部に公開してしまう恐れがあります。"
    },
    {
      label: "Excelでのトークン制限",
      text: "掲載動画にはClaude in Excelのトークン制限への対処を紹介するものがあり、大量データを一括処理すると途中で応答が途切れる可能性があります。"
    },
  ],
  faq: [
    {
      question: "プログラミング未経験でもこのチャンネルの内容についていけますか？",
      answer: "多くの動画が「非エンジニア向け」「超初心者向け」と明記されており、hlCvp4Ivm-IやEZINHGqu2Cwは概念の解説から入る構成です。ただしReplitやSupabaseの実演ではブラウザ操作の慣れが前提になるため、手を動かしながら進める必要があります。"
    },
    {
      question: "Claude CodeとReplitはどちらから学ぶべきですか？",
      answer: "ローカルPCでAIを動かしたい場合はcezk7NeCDm0（Claude Code入門）、ブラウザだけで完結させたい場合はtvC_OHujAYc（Replit入門）がそれぞれ入口になります。Replitは環境構築なしでアプリ開発を体験できます。"
    },
    {
      question: "Excel作業の自動化だけ知りたい場合、他の動画は飛ばして大丈夫ですか？",
      answer: "掲載動画のClaude in Excelは52分の単体完結型で、ExcelとClaudeの連携が前提です。ただしAI連携が前提のため、Claudeを使わない環境では適用外であり、集計ロジック自体をExcelで組みたい場合は別の入口が必要です。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "自動化の動画一覧", href: "/genre/ai/自動化/" },
    { label: "KEITO特集", href: "/guide/keito/" },
  ]
};

export default guide;
