const kinocodeGuide = {
  slug: "kinocode",
  genre: "prog",
  title: "キノコード特集：生成AIの概念からPython・Claude Code・Cursorまで、初級者向けの10本を学ぶ順に並べる",
  description:
    "生成AIの基礎概念を図解で整理し、Pythonの学習ロードマップとAIコーディングまでを初級者向けに扱うチャンネル、キノコードの特集です。Manapickに掲載した10本（平均スコア30.0点）から、概念の土台、プロンプト、Claude CodeとCursor、Pythonの道筋までを学ぶ順に並べました。",
  publishedAt: "2026-12-09",
  intro:
    "キノコードは、AIとプログラミングを学ぶチャンネルです。Manapickに掲載した10本を見ると、生成AIやLLMといった基礎概念を図解で整理するところから、プロンプトの技法、Claude CodeやCursorを使ったAIコーディング、Pythonの学習ロードマップと入門、Excelでのデータ分析まで、初級者向けに幅がそろっています。全10回の講座を1本にまとめた長尺の合併版が複数あるのも特徴です。この特集では、「概念の土台、プロンプト、AIで作る、Pythonの道筋と実践」の順に10本を並べました。合計は約440分です。",
  learnPoints: [
    "生成AIとLLMの関係と弱点が、図解の解説で整理できる",
    "プロンプトの基本形から、Few-shotや思考の連鎖といった技法の並びがわかる",
    "Claude CodeとCursorの入口と、Pythonの目的別の学習の道筋がわかる"
  ],
  audience: "生成AIの概念から押さえたい人、AIコーディングやPythonをこれから始める初級者向けです。",
  conclusionBullets: [
    { label: "STEP1", text: "生成AIとLLMの概念を図解で押さえる" },
    { label: "STEP2", text: "プロンプトの技法を合併版で通す" },
    { label: "STEP3", text: "Claude CodeとCursorで、AIで作る流れを体験する" },
    { label: "STEP4", text: "Pythonの目的別のロードマップで道筋を決める" },
    { label: "STEP5", text: "Python超入門とExcel分析で手を動かす" },
    { label: "STEP6", text: "Webアプリ開発のロードマップで次の進路を決める" }
  ],
  conclusionClosing:
    "10本の合計は約440分です。合併版は長尺のため、目次から必要な回だけを拾う使い方もできます。概念だけ先に知りたい人はSTEP1の2本（30分）で区切れます。",
  reasonTitle: "概念の解説から入る理由",
  reasonParagraphs: [
    "このチャンネルのAI活用の回は、Claude CodeやCursorといったツールの操作に入る前に、生成AIとLLMの関係や弱点を整理する概念の解説がそろっています。用語の混同が残ったままツールに進むと、設定や指示の意味が追えなくなります。13分と17分の図解の2本で土台を先に固める順が向いています。",
    "もう一つの理由は、長尺の合併版の置き方です。プロンプト講座は約110分、Cursorの講座は63分あり、通しで見る負荷が大きい回です。概念の土台の後に置き、必要な回だけ目次から拾って復習する使い方を前提にすると、長さが負担になりにくくなります。"
  ],
  steps: [
    {
      title: "STEP1：概念の土台を固める",
      videos: [
        { ytid: "YFtoy_tfYfc", why: "生成AIとは何か、従来のAIとどう違うのかを、定義、特徴、仕組み、種類の順に図解で整理する13分。生成AIを学び始める初級者が最初に置く一本に向く" },
        { ytid: "rK5jL-KNFi0", why: "LLMと生成AIの関係、言語モデルの仕組み、LLMの弱点とその解決策までを図解で整理する17分。用語の混同を解いて、土台を固める" }
      ]
    },
    {
      title: "STEP2：プロンプトの技法を通す",
      videos: [
        { ytid: "MNBAisqU5ZY", why: "プロンプトエンジニアリング超入門の全10回をまとめた110分の合併版で、基本形から、Few-shotや思考の連鎖など論文で示された技法までを順に扱う。通しで見る負荷が大きいため、目次から必要な回だけを拾う使い方もできる" }
      ]
    },
    {
      title: "STEP3：AIで作る流れを体験する",
      videos: [
        { ytid: "EpUWXT0Fcic", why: "Claude Codeの超入門で、インストール、CLAUDE.md、よく使うコマンド、Skillsやサブエージェント、MCP、仕事の自動化の入口までを29分でたどる。このチャンネルの掲載動画では最も高い33点。すでに実務で使っている人の課題解決には向かない位置づけ" },
        { ytid: "39NmkDQSk7c", why: "Cursorを使ったバイブコーディングの全10回をまとめた63分の合併版で、議事録作成アプリなど3つの作例を通しで追う。プログラミング経験がなくても、日本語の指示だけで業務ツールを作る流れを体験できる" }
      ]
    },
    {
      title: "STEP4：Pythonの道筋を決める",
      videos: [
        { ytid: "xoL2Q3zjn3k", why: "Pythonで自動化できること50例で効果を先に知り、学習ロードマップで次の一歩を決める21分。コードを書く前に、自分の仕事のどこに効くかを確認する材料になる" },
        { ytid: "olqOGLymDbw", why: "業務自動化、データ分析、機械学習、Webアプリ開発という目的別のルートと、学習時間の目安を示す42分。提示されるルートは一例という前提で、自分の目標に合った道筋を決める指針になる" }
      ]
    },
    {
      title: "STEP5：手を動かす",
      videos: [
        { ytid: "HCZNs3AyFM8", why: "プログラミング未経験向けのPython超入門の合併版で、Google Colabの使い方と実行方法、プログラムの3つの基本構造までを64分で手を動かして追う。超基本に絞っているため序盤で迷いにくい" },
        { ytid: "ok8-ekot_dc", why: "Excelの基本操作だけで、CSVの読み込みから基本統計量、グラフ化、仮説の検証、アプローチリストの作成まで、分析の流れを通しで学べる40分。教材データの入手先が概要欄に示されていないため、同じデータで再現はできない" }
      ]
    },
    {
      title: "STEP6：次の進路を決める",
      videos: [
        { ytid: "wROQIvFAFRI", why: "PythonでWebアプリを作るためのロードマップを示す中級向けの41分で、できること40のアイデア、学習の順番、フレームワークの選択肢を紹介する。STEP5までを済ませた後の進路決めに使う" }
      ]
    }
  ],
  stumbleTable: [
    { stumble: "合併版が長くて通しで見るのが重い", cause: "プロンプト講座は約110分、Cursorの講座は63分と、全10回を1本にまとめた構成", solution: "目次から必要な回だけを拾って見る。要点だけを短く知りたい場合は、STEP1の概念の2本で区切る" },
    { stumble: "Excel分析の回を同じデータで再現できない", cause: "教材データの入手先が概要欄に示されておらず、コメント欄でも指摘されている（2022年公開）", solution: "分析の流れを学ぶ講義として見て、手元のデータで手順をなぞる。同じデータでの再現は前提にしない" },
    { stumble: "ロードマップの回でコードが書けるようにならない", cause: "自動化50例と目的別ロードマップ、Webアプリ開発のロードマップは、学習の順序や事例を示す回で、コードを書きながら学ぶ構成ではない", solution: "道筋を決める材料と割り切り、手を動かす段階はSTEP5の超入門とExcel分析で済ませる" }
  ],
  studyPlans: [
    { label: "概念とAI活用を先に", pace: "STEP1からSTEP3まで（5本）", plan: "概念の2本（30分）、プロンプトの合併版、Claude CodeとCursorの順に進める。合併版は目次から必要な回を拾うと負担が減る" },
    { label: "Pythonの流れを先に", pace: "STEP4とSTEP5（4本）", plan: "ロードマップの2本で道筋を決めてから、Python超入門とExcel分析で手を動かす。合計は約167分" }
  ],
  stumblingBlocks: [
    { label: "「キノコードとは？」", text: "AIとプログラミングを学ぶYouTubeチャンネルです。Manapickでは、生成AIの概念解説からPythonのロードマップ、Claude CodeやCursorの入門まで10本を掲載しています" },
    { label: "「LLMとは？」", text: "大規模言語モデルのことです。この特集のSTEP1では、LLMと生成AIの関係や、LLMの弱点とその解決策を図解で整理する動画を置いています" }
  ],
  faq: [
    {
      question: "プログラミング経験がなくても大丈夫ですか？",
      answer:
        "大丈夫な構成です。Cursorの講座は、経験がなくても日本語の指示だけで業務ツールを作る流れを追える入門編で、Python超入門もプログラミング未経験者向けに、Google Colabの使い方から始めます。"
    },
    {
      question: "Claude Codeをすでに仕事で使っていても役立ちますか？",
      answer:
        "Claude Codeの回は超入門という位置づけのため、すでに実務で使っている人の課題解決には向きません。導入から設定、自動化の入口までを一通り確認したい人向けです。"
    },
    {
      question: "Pythonの環境構築は難しくないですか？",
      answer:
        "Python超入門では、Google Colabの使い方と実行方法から始め、超基本に絞っているので序盤で迷いにくい内容です。自分のパソコンへの環境構築から始める回ではありません。"
    }
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Pythonの動画一覧", href: "/genre/prog/Python/" },
    { label: "Claudeの動画一覧", href: "/genre/ai/Claude/" },
    { label: "生成AIロードマップ", href: "/guide/generative-ai/" },
    { label: "プロンプトの動画一覧", href: "/genre/ai/プロンプト/" }
  ]
} as const;

export default kinocodeGuide;
