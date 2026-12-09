import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "sapu",
  genre: "prog",
  title: "サプー特集：Pythonの基礎文法からGit・SQL・データ分析・ローカルLLMまで、10本を学ぶ順に並べる",
  description:
    "VTuberのサプーがPythonを実演で解説するチャンネルの特集です。Manapickに掲載した10本（平均スコア29.6点）から、基礎文法、Git・GitHub、SQL、Pandas・scikit-learn・Flask、ローカルLLMまでを学ぶ順に並べました。",
  publishedAt: "2026-12-09",
  intro:
    "Pythonプログラミング VTuber サプーは、VTuberのサプーがPythonを実演で解説するチャンネルです。Manapickに掲載した10本を見ると、Pythonの基礎文法を長尺のチュートリアルと確認問題100問で固めるところから、Git・GitHubのコード管理、SQLの基本文法とPostgreSQL、Pandasやscikit-learnのデータ分析、FlaskのWebアプリ、LM StudioでローカルLLMを動かす応用までがそろっています。この特集では「Pythonの文法→道具（Git・SQL）→応用分野」の順に10本を並べました。合計は約587分です。",
  learnPoints: [
    "Pythonの基礎文法を、チュートリアルと100問の確認問題で固める流れがわかる",
    "Git・GitHubとSQLという、プログラミングの土台になる道具の学び順が並ぶ",
    "データ分析・Webアプリ・ローカルLLMと、Pythonの応用分野の広がりが見える"
  ],
  audience: "Pythonを基礎から順に学びたい初級者向けです。応用の2本（scikit-learnとローカルLLM）は中級向けです。",
  conclusionBullets: [
    { label: "STEP1", text: "基礎文法を通し、確認問題100問で定着を確かめる" },
    { label: "STEP2", text: "GitとGitHubでコード管理の土台を作る" },
    { label: "STEP3", text: "SQLの基本文法からPostgreSQLまで進む" },
    { label: "STEP4", text: "Pandas・機械学習・Flask・ローカルLLMの応用へ広げる" }
  ],
  conclusionClosing:
    "10本の合計は約587分です。基礎の2本だけで288分あるため、チャプターで区切って進める前提の並びです。2021〜2022年公開の動画が半数を占めるため、画面やライブラリの前提は当時のものとして見てください。",
  reasonTitle: "文法→道具→応用の順に並べる理由",
  reasonParagraphs: [
    "このチャンネルの動画は、Pythonの文法そのものを扱うものと、Git・SQLといった周辺の道具、データ分析やWebアプリといった応用分野に分かれています。文法の土台がないまま応用に入ると前提で詰まるため、学習の地図として「文法→道具→応用」の順に並べる形が向いています。",
    "もう一つの理由は、長尺動画の置き方です。基礎文法の2本は150分と138分あり、通しで見る負荷が大きい回です。最初に置き、チャプターで区切って進める使い方を前提にすると、後の短い動画が区切りごとに差し込めます。"
  ],
  steps: [
    {
      title: "STEP1：Pythonの基礎文法を固める",
      videos: [
        { ytid: "tCMl1AWfhQQ", why: "インストールとVSCodeの設定から、変数・型・条件分岐までを実演で進める150分のチュートリアル。チャプターが細かく分かれているため、通しでも拾い見でも使える基礎の入口" },
        { ytid: "v5lpFzSwKbc", why: "確認問題100問で基本文法を総点検する138分。5問ごとの章立てで、前の動画で学んだ内容の弱点探しと定着に使う" }
      ]
    },
    {
      title: "STEP2：道具（Git・GitHub）を押さえる",
      videos: [
        { ytid: "6SLMB7BPG9E", why: "Gitの考え方と基本操作を、コマンドラインとPyCharmの両方で追う32分（2021年9月公開）。コード管理の土台を作る" },
        { ytid: "Dz95iUNt-fg", why: "GitHubでのチーム開発を扱う39分（2022年10月公開）。リモートリポジトリ、ブランチ運用、コンフリクトあり・なしのマージまで、Gitの先に進む" }
      ]
    },
    {
      title: "STEP3：SQLを学ぶ",
      videos: [
        { ytid: "WSYFuq6jbzo", why: "SQLの基本文法をCREATE TABLEからDELETE文まで扱う38分の入門（2021年10月公開）。BigQueryの使い方も紹介される短めの一本" },
        { ytid: "AoGmv8ljC0Y", why: "PostgreSQLでのSQL入門（75分・2025年3月公開）。インストールからJOIN・トランザクション・集計関数、最後はPythonからの操作までつながる" }
      ]
    },
    {
      title: "STEP4：応用分野へ広げる",
      videos: [
        { ytid: "HYWQbAdsG6s", why: "PandasのDataFrame操作を扱う28分（2021年8月公開）。ExcelやCSVの読み込みから抽出・加工まで、データ分析の入口になる" },
        { ytid: "oJdG7srNDKU", why: "scikit-learnでの機械学習を扱う中級編（29分・2022年2月公開）。数学的な解釈は省き、モデル作成の流れとリークなどの注意点を扱う" },
        { ytid: "EQIAzH0HvzQ", why: "FlaskでWebアプリを作る41分（2021年8月公開）。Pythonの基礎知識が前提のため、後半に置く" },
        { ytid: "cm140jJiwwc", why: "OpenAIの公開モデルgpt-ossをLM Studioで動かす中級編（17分・2025年8月公開）。GUIとPython SDKの両方を扱い、最後の応用として置く" }
      ]
    }
  ],
  stumblingBlocks: [
    {
      label: "公開時期が古い動画がある",
      text: "Git（2021年9月）、FlaskとPandas（2021年8月）、scikit-learn（2022年2月）などは、画面やライブラリの前提が当時のものです。現行バージョンの手順は公式ドキュメントで確認が必要です。"
    },
    {
      label: "長尺を一気に見ようとして挫折する",
      text: "基礎文法の2本は150分と138分です。どちらもチャプター（確認問題は5問ごと）で区切って進める使い方ができます。"
    },
    {
      label: "前提知識が足りないまま応用に入る",
      text: "Flaskとscikit-learnの動画はPythonの基礎を前提にしており、プログラミング自体が初めての人には前提が高い内容です。STEP1の後に進んでください。"
    }
  ],
  faq: [
    {
      question: "SQLの動画が2本ありますが、どちらを見ればいいですか？",
      answer: "WSYFuq6jbzo（38分）は基本文法を短く押さえ、BigQueryの使い方も紹介される入門です。AoGmv8ljC0Y（75分）はPostgreSQLのインストールからJOIN・トランザクション・集計関数、Pythonからの操作まで進みます。手短に全体をつかむなら前者、PostgreSQLで手を動かすなら後者です。"
    },
    {
      question: "Pythonがまったく初めてです。どれから始めればいいですか？",
      answer: "tCMl1AWfhQQで環境準備から条件分岐までを学び、v5lpFzSwKbcの100問で定着を確かめる順番がおすすめです。Flaskやscikit-learnの動画は基礎を前提にしているので、その後に進んでください。"
    },
    {
      question: "gpt-ossの動画は、ほかのモデルにも使えますか？",
      answer: "cm140jJiwwcはOpenAIの公開モデルgpt-ossをLM StudioのGUIとPython SDKで実行する手順に絞った解説です。gpt-oss以外のモデルを動かしたい人には向かないとされています。"
    }
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Pythonの動画一覧", href: "/genre/prog/Python/" },
    { label: "キノコード特集", href: "/guide/kinocode/" },
    { label: "Git・GitHubガイド", href: "/guide/git-github/" }
  ]
};

export default guide;
