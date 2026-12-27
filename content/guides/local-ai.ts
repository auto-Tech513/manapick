import type { Guide } from "@/lib/guides";

export const localAiGuide: Guide = {
  slug: "local-ai",
  genre: "ai",
  title: "機密情報をクラウドに送らずAIを使う方法。Gemma 4とDeepSeekをローカルで動かす動画ロードマップ",
  description:
    "ローカルAI（オフラインで動くAI）を、Gemma 4の特徴の把握、LM Studioでの導入、Ollamaを使ったDeepSeekの実行の順に動画で学ぶロードマップです。クラウドAIとの使い分けや、機密情報を扱う際の考え方もあわせて整理します。",
  publishedAt: "2026-12-28",
  intro:
    "ローカルAIは、AIのモデルを自分のPCの中で動かして使う方法です。モデルを事前に取得しておけばオフラインでも使えるツール（LM Studioなど）があり、機密情報を扱う仕事で関心が高まっています。ただし通信が発生するかどうかは、使うツールや機能（クラウド実行やAPI連携など）によって変わります。このロードマップでは、Gemma 4の特徴、LM Studioでの導入、Ollamaを使ったDeepSeekの実行の順に動画を並べ、ローカルAIを試す流れを整理します。",
  learnPoints: [
    "ローカルAIとクラウドAIの違いと、使い分けの考え方がわかる",
    "Gemma 4の特徴と、評価の見方がわかる",
    "LM Studioでモデルを導入して動かす流れがわかる",
    "Ollamaを使ってDeepSeekをローカルで動かす流れがわかる"
  ],
  audience:
    "顧客情報など機密性の高いデータを扱う人、クラウドAIに情報を渡しにくい人、AIをオフラインや無料で試したい人を想定しています。",
  conclusionBullets: [
    {
      label: "違いを先に知る",
      text: "ローカルAIとクラウドAIでは、情報の扱いと使える性能が異なります。選ぶ基準を先に持つと、導入の目的がぶれません"
    },
    {
      label: "まず1つ動かす",
      text: "LM StudioやOllamaなどの道具で、1つのモデルを動かすところまでを目標にします"
    },
    {
      label: "用途で使い分ける",
      text: "機密情報を扱う作業は、ダウンロード済みモデルをローカルで推論する形にし、それ以外はクラウドのように使い分けます。ローカルのアプリでもクラウド処理やWeb検索などの機能は設定で別に扱われるため、使う機能ごとに確認してください"
    }
  ],
  conclusionClosing:
    "ローカルAIは、道具の選び方と作業の分け方で使いやすさが変わります。まず小さな作業で試し、手元のPCで動く範囲を確かめてください。",
  reasonTitle: "なぜこの順番で学ぶのか",
  reasonParagraphs: [
    "ローカルAIは、導入の手順から入ると、何のために使うのかが曖昧なまま道具だけが増えがちです。先にモデルの特徴と評価の見方を知り、使う目的を決めてから導入に進むほうが、迷いにくくなります。",
    "このガイドでは、最初にGemma 4の特徴を押さえ、次にLM Studioでの導入と実演を見て、最後にOllamaを使うDeepSeekの例へ進む順にしています。AIモデルは更新が早いため、動画で紹介されるモデルの世代と、手元で使えるモデルが異なる場合があります。"
  ],
  steps: [
    {
      title: "STEP1 Gemma 4の特徴と評価を知る",
      videos: [
        {
          ytid: "Ll43s_xTJH8",
          why: "動画公開時点（2026年4月）の説明によるGemma 4のモデルの種類とベンチマークを押さえ、Google AI Studio、LM Studio、Google AI Edge Galleryでの使い方を9分で紹介する動画です。全体像をつかむ入口になります。現在のGoogle DeepMindの公式ページでは、E2B、E4B、12B、26B A4B、31Bのサイズが掲載されており、動画の内容と異なる点があります"
        },
        {
          ytid: "KJPmqpCwmZk",
          why: "Gemma 4について、パラメーター数やLM Arenaでの評価を取り上げ、スペックと世間の評価を順に読み解く14分の解説です。モデルの選び方を考える材料になります"
        }
      ]
    },
    {
      title: "STEP2 LM Studioで導入して動かす",
      videos: [
        {
          ytid: "iVefoFsilsQ",
          why: "クラウドAIとの使い分け、LM Studioのインストールとモデルのダウンロード、ネットを切断した状態での実演、顧客メールを表に整形する実演までを扱う26分の動画です。推奨スペックの目安として、メモリ16GBが示されています"
        }
      ]
    },
    {
      title: "STEP3 Ollamaを使ってDeepSeekを動かす",
      videos: [
        {
          ytid: "Zpv3CyLGehM",
          why: "DeepSeek R1をローカルで使う方法を、Ollamaの導入からWebUI、日本語ファインチューニング版の取得まで順に実演する動画です。モデルの世代はR1時点のもので、手順の流れを知る目的で見ます"
        }
      ]
    }
  ],
  stumbleTable: [
    {
      stumble: "どのモデルを選べばよいか分からない",
      cause: "モデルの種類や性能の評価の見方を知らないまま、導入を始めているため",
      solution: "STEP1の動画で、モデルの種類とベンチマーク、評価の見方を確認してから選びます"
    },
    {
      stumble: "導入したが動作が重い",
      cause: "モデルの大きさに対して、PCのメモリなどの性能が足りていない可能性があるため",
      solution: "STEP2の動画にある推奨スペックの目安を確認し、小さいモデルから試します"
    },
    {
      stumble: "クラウドAIとどちらを使えばよいか迷う",
      cause: "扱う情報の機密性や、必要な性能を基準にしていないため",
      solution: "機密情報を扱う作業は、ダウンロード済みモデルのローカル推論に限る方針を基準にし、クラウド機能やAPI連携は使う機能ごとに送信範囲を確認します"
    }
  ],
  studyPlans: [
    {
      label: "全体像だけ知りたい人",
      pace: "STEP1だけを見る",
      plan: "モデルの特徴と評価の見方を確認し、自分の用途に合うか考える"
    },
    {
      label: "すぐ試したい人",
      pace: "STEP1の1本目とSTEP2を見る",
      plan: "LM Studioでモデルを導入し、機密性のない文章で動作を確かめる"
    },
    {
      label: "技術的に掘り下げたい人",
      pace: "STEP1からSTEP3まで順に進める",
      plan: "LM StudioとOllamaの両方を試し、使いやすさと性能を比べる"
    }
  ],
  stumblingBlocks: [
    {
      label: "モデルや画面が動画と違うとき",
      text: "AIモデルやツールは更新が早く、動画の公開時期によって画面や手順が異なります。違いがある場合は、各ツールの公式の表示を優先してください"
    },
    {
      label: "機密情報を扱うとき",
      text: "ローカルで動かしても、扱う情報の管理は自分の責任です。会社の情報を扱う場合は、社内の規則を先に確認してください"
    },
    {
      label: "次の一歩",
      text: "クラウド型の生成AIはGeminiやChatGPTのガイド、AIの自動化はn8nのガイドへ進めます"
    }
  ],
  faq: [
    {
      question: "ローカルAIとは何ですか？",
      answer:
        "自分のPC上でAIのモデルを動かす使い方です。ローカルで推論する構成ではモデルの処理をPC上で行えますが、通信の有無は使うツール・機能によります。STEP2の動画では、ネットを切断した状態でもGemma 4が動く実演が紹介されています。"
    },
    {
      question: "ローカルAIにはどれくらいのPC性能が必要ですか？",
      answer:
        "モデルの大きさによって異なります。STEP2の動画では、推奨スペックの目安としてメモリ16GBが示されています。導入前に各ツールとモデルの説明で動作条件を確認してください。"
    },
    {
      question: "DeepSeekとGemma 4はどう違いますか？",
      answer:
        "このガイドでは、Gemma 4をLM Studioで、DeepSeekをOllamaで動かす例を扱います。動画で紹介されるDeepSeekはR1の世代のものです。モデルの性能や特徴は、STEP1の評価の見方をもとに比べてください。"
    }
  ],
  relatedLinks: [
    { label: "Geminiのロードマップ", href: "/guide/gemini/" },
    { label: "ChatGPTのロードマップ", href: "/guide/chatgpt/" },
    { label: "n8nのロードマップ", href: "/guide/n8n/" }
  ]
};

export default localAiGuide;
