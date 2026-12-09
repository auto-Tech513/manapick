import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "seito-siid",
  genre: "prog",
  title: "セイト先生特集：PythonとJavaScriptの長尺入門講座から、Git・GitHub、Reactまで、5本を学ぶ順に並べる",
  description: "プログラミング初心者向けの体系的な入門講座を発信する「セイト先生 by AIプログラミングスクールSiiD」の特集です。Manapickに掲載した5本（平均スコア29.0点）から、PythonとJavaScriptの入門講座、Git・GitHub、React入門を順に並べました。",
  publishedAt: "2026-12-09",
  intro: "セイト先生 by AIプログラミングスクールSiiDは、プログラミング初心者が「まず1言語を固める → 開発管理を覚える → フレームワークに進む」という流れで学べる、体系的な入門動画のチャンネルです。JavaScript・Python・Git/GitHubと、Web開発の土台になる技術を長尺講座で一通りカバーしており、環境構築から実践的なアプリ制作までを一本ずつ追える点が特徴です。この特集では、その流れに沿って5本を並べました。合計は約723分です。",
  learnPoints: [
    "Pythonのインストールから全基礎文法までを通しで学ぶ講座の進め方がわかる",
    "JavaScriptの基礎文法を、入門講座と実践の完全版コースで定着させる流れが見える",
    "Git・GitHubの開発管理からReactのフレームワークへ進む段階がわかる",
  ],
  audience: "プログラミング初心者向けです。5本はいずれも初級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "PythonとJavaScriptの入門講座で1言語ずつ基礎文法を固める" },
    { label: "STEP2", text: "JavaScriptの完全版コースで手を動かして定着させる" },
    { label: "STEP3", text: "Git・GitHubの開発管理とReact入門へ進む" },
  ],
  conclusionClosing: "5本の合計は約723分です。146分〜199分の長尺講座は、章立てやパート単位で区切って進める前提の並びです。",
  reasonTitle: "言語→実践→道具→フレームワークの順に並べる理由",
  reasonParagraphs: [
    "このチャンネルの講座は、言語の基礎文法を長尺で固める設計です。PythonとJavaScriptの入門講座で文法の土台を作り、JavaScriptの完全版コースでアプリ制作の実践に移す順序にしました。",
    "Git・GitHubは、複数人での開発やバージョン管理が必要になる前のタイミングで学ぶ位置づけです。React入門はJavaScriptの基礎知識が前提のため、最後に回しています。",
  ],
  steps: [
    {
      title: "STEP1：1言語ずつ基礎を固める",
      videos: [
        { ytid: "iqNBNzlO_-4", why: "Pythonのインストールから全基礎文法までを127分で扱う入門講座。環境構築でつまずきにくい配慮があり、全体の流れに慣れる最初の1本" },
        { ytid: "ZE484EEuQ8k", why: "JavaScriptの環境構築から変数・配列・ループ・関数までを146分で解説する入門講座。Web開発の第二言語として基礎を固める" },
      ]
    },
    {
      title: "STEP2：実践で定着させる",
      videos: [
        { ytid: "ig3GosWuKF0", why: "JavaScriptの基礎文法を復習しながら、Webクイズゲームの制作やクラスまで実践する完全版コース（199分）。手を動かして定着させる" },
      ]
    },
    {
      title: "STEP3：道具とフレームワークへ進む",
      videos: [
        { ytid: "kxba5sd-oWc", why: "GitとGitHubの使い方を84分で解説する入門講座。開発管理の基礎を固める" },
        { ytid: "TgU-FT2WdS4", why: "JavaScriptの基礎知識を前提に、クイズアプリを作りながらReactを167分で学ぶ入門講座。フレームワークへの第一歩として最後に回す" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "環境構築での詰まり",
      text: "Python（iqNBNzlO_-4）やJavaScript（ZE484EEuQ8k）の入門では、インストールやVS CodeのセットアップがOSごとに異なり、序盤で止まりやすいです。"
    },
    {
      label: "長尺講座を一気に進めることによる理解の薄れ",
      text: "146分〜199分の講座を区切らずに見ると、後半のコンテンツで前半の文法を思い出せなくなり、全体についていけなくなることがあります。"
    },
    {
      label: "JavaScriptの基礎不足のままReactに進むこと",
      text: "React入門講座（TgU-FT2WdS4）はJavaScriptの基礎知識が前提のため、JSの変数・関数・配列が曖昧なまま見ると、PropsやuseStateの解説で混乱します。"
    },
  ],
  faq: [
    {
      question: "このチャンネルの動画は初心者でも見られますか？",
      answer: "すべて初級レベルと明記されており、プログラミング初心者向けに構成されています。特にiqNBNzlO_-4（Python入門）は専門用語を抑えたやさしい構成で、環境構築で止まりにくい作りになっています。"
    },
    {
      question: "動画の長さが200分近くありますが、一気に見る必要はありますか？",
      answer: "必ずしも一気に通す必要はありません。特にig3GosWuKF0（199分）やZE484EEuQ8k（146分）は長尺ですが、章立てやパート単位で区切って分けて視聴することもできます。"
    },
    {
      question: "Reactの講座を見る前に、どの動画を先に見るべきですか？",
      answer: "TgU-FT2WdS4（React入門）はJavaScriptの基礎知識が前提とされているため、ZE484EEuQ8k（JavaScript入門）で変数・配列・ループ・関数を先に学んでから臨むのがおすすめです。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Pythonの動画一覧", href: "/genre/prog/Python/" },
    { label: "JavaScriptの動画一覧", href: "/genre/prog/JavaScript/" },
    { label: "サプー特集", href: "/guide/sapu/" },
  ]
};

export default guide;
