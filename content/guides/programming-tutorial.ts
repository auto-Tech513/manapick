import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "programming-tutorial",
  genre: "prog",
  title: "プログラミングチュートリアル特集：Node.jsとGitHubの開発基盤から、Cursor・Bolt.newのAI駆動開発、Claude Codeの効率化まで、7本を学ぶ順に並べる",
  description: "WebアプリやAIツールの開発を段階的に学べる「プログラミングチュートリアル」の特集です。Manapickに掲載した7本（平均スコア28.9点）から、開発基盤の入門、AIエディタとAI SaaSの実践、Claude Codeの上級者向けTipsを順に並べました。",
  publishedAt: "2026-12-09",
  intro: "プログラミングチュートリアルは、WebアプリやAIツールの開発を、基礎固めから実務効率化まで一気通貫で追えるチャンネルです。Node.jsやGitHubといった開発基盤の入門から、CursorやBolt.newといったAIエディタ・SaaSでの実践、さらにClaude Codeの上級者向けTipsまで、開発スタイルの進化を段階的に学べる構成が特徴です。この特集では、基盤→AI駆動開発→効率化の順に、中心の5本を並べました。掲載7本の合計は約310分です。",
  learnPoints: [
    "Node.jsの環境構築からWebサーバー作成まで、バックエンド開発の全体像がわかる",
    "Todoアプリを作りながらのGitHub開発フローで、バージョン管理の実務的な流れが見える",
    "Cursor・Bolt.new・Claude CodeというAI開発ツールの形態の違いと進み方がわかる",
  ],
  audience: "Web開発の基礎からAI駆動開発へ進みたい初級者向けです。Claude CodeのTipsは上級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "Node.jsとGitHubで開発基盤の入門を固める" },
    { label: "STEP2", text: "CursorとBolt.newでAI駆動開発を実践する" },
    { label: "STEP3", text: "Claude Codeの上級者向けTipsで効率化へ進む" },
  ],
  conclusionClosing: "中心の5本の合計は約235分です。Node.js（2021年）とGitHub（2022年）の動画は、現行バージョンの手順や画面と異なる場合がある前提で見てください。",
  reasonTitle: "基盤→AI駆動開発→効率化の順に並べる理由",
  reasonParagraphs: [
    "AIツールを使った開発は、土台の開発基盤が分からないと「何が自動化されているのか」が見えません。Node.jsとGitHubという基盤の入門を先に置き、その上にAIエディタとAI SaaSの実践を重ねる順序にしました。",
    "実践側は、インストールして使うAIエディタ（Cursor）と、ブラウザで完結するAI SaaS（Bolt.new）を対比できる並びにし、最後にClaude Codeの効率化Tipsで、すでに使う人の段階へつなげています。",
  ],
  steps: [
    {
      title: "STEP1：開発基盤の入門を固める",
      videos: [
        { ytid: "nSXnif14lVo", why: "Node.jsの環境構築からWebサーバー作成までを扱う22分。バックエンド開発の全体像を把握する入口" },
        { ytid: "cOTBf8bHsXo", why: "Todoアプリを作りながらGitHubの開発フローを習得する39分。バージョン管理の実務的な流れを身につける" },
      ]
    },
    {
      title: "STEP2：AI駆動開発を実践する",
      videos: [
        { ytid: "rAsovLKXCXo", why: "AIエディタCursorのインストールからComposer実演・Agent機能までを扱う64分。AI駆動開発の全体像を体験する" },
        { ytid: "FwDnhTSNuQA", why: "Bolt.newで生成AI SaaSを1から作る完全ガイド（59分）。AIツールを使ったフルスタック開発の流れを整理する" },
      ]
    },
    {
      title: "STEP3：効率化へ進む",
      videos: [
        { ytid: "4AMjoQsOLOg", why: "Claude Codeの開発効率を引き上げる7つの上級者向けTips（51分）。MCP・Hooks・サブエージェントなど効率化の手法を深掘りする" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "公開年による情報の古さ",
      text: "Node.js（2021年公開）やGitHub（2022年公開）の動画は、現行バージョンの手順や画面と異なる可能性があるため、公式ドキュメントで最新情報を確認する必要があります。"
    },
    {
      label: "AIツールの仕様変化",
      text: "CursorやBolt.newは仕様が変わりやすく、動画内の操作手順が現在のバージョンと合わない場合は、公式の仕様確認を前提に進める必要があります。"
    },
    {
      label: "前提知識のギャップ",
      text: "Claude Codeの上級者向けTips（4AMjoQsOLOg）は導入ではなく効率化が主題のため、基本操作を飛ばして見ると内容が追いつかない可能性があります。"
    },
  ],
  faq: [
    {
      question: "このチャンネルはAIツールなしの通常のコーディングも学べますか？",
      answer: "Node.jsの入門（nSXnif14lVo）やGitHubの開発フロー（cOTBf8bHsXo）はAIツールに頼らない基礎固めの動画です。一方、CursorやBolt.newの動画はAI駆動開発を扱うため、通常のコーディング手法だけを目的にする場合は向きません。"
    },
    {
      question: "Claude Codeの動画は初級者でも見られますか？",
      answer: "4AMjoQsOLOgは上級者向けの効率化Tipsで、Claude Codeの基本操作から学びたい人には向きません。基本操作の入門は、この特集の材料には含まれていません。"
    },
    {
      question: "AIエディタとAI SaaSの違いはどの動画でわかりますか？",
      answer: "rAsovLKXCXoはAIエディタCursorをインストールして使う流れを扱い、FwDnhTSNuQAはブラウザ上で完結するAI SaaS・Bolt.newの使い方を扱います。どちらもAIを使った開発ですが、ツールの形態と使い方が異なる点に注意してください。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Web開発の動画一覧", href: "/genre/prog/Web開発/" },
    { label: "Git・GitHubガイド", href: "/guide/git-github/" },
  ]
};

export default guide;
