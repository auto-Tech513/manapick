import type { Guide } from "@/lib/guides";

export const stableDiffusionGuide: Guide = {
  slug: "stable-diffusion",
  genre: "ai",
  title: "Stable Diffusionを自分のPCで動かす。ComfyUIの導入からControlNetまでの動画ロードマップ",
  description:
    "Stable Diffusionの画像生成を、ComfyUIの導入、プロンプトの仕組み、ControlNetによる構図の指定、LoRA学習やフルコースの順に動画で学ぶロードマップです。古い動画と現行の動画の見分け方も整理します。",
  publishedAt: "2026-12-28",
  intro:
    "Stable Diffusionは、自分のPCで画像を生成できる画像生成AIです。ノードをつないで組み立てるComfyUIは、公式リポジトリでこの方式の画像生成ツールとして紹介されています。このロードマップでは、ComfyUIの導入、プロンプトの仕組み、ControlNetで構図を指定する方法、さらにLoRA学習とフルコースの順に動画を並べ、ローカル環境で画像生成を始める流れを整理します。",
  learnPoints: [
    "ComfyUIの導入手順と、導入で止まりやすい点がわかる",
    "プロンプトの仕組みと構文の基礎がわかる",
    "ControlNetで構図やポーズを指定するワークフローの考え方がわかる",
    "LoRA学習やフルコースで、次に進む先がわかる"
  ],
  audience:
    "クラウドの画像生成サービスから一歩進んで、自分のPCで画像生成を試したい人、Stable Diffusionの導入で挫折した人、構図やキャラクターをより細かく指定したい人を想定しています。",
  conclusionBullets: [
    {
      label: "導入から始める",
      text: "まずComfyUIを動かすところまでを目標にします。導入が済めば、以降はモデルとワークフローを入れ替えて試せます"
    },
    {
      label: "プロンプトは仕組みから",
      text: "なんとなく書くより、プロンプトがどう働くかを知ると、狙った絵柄に近づけやすくなります"
    },
    {
      label: "古い動画は用途を絞る",
      text: "2023年の動画はAUTOMATIC1111やsd-scriptsが前提です。現行のComfyUIとは操作が異なるため、仕組みの理解用として使います"
    }
  ],
  conclusionClosing:
    "ローカルの画像生成は、導入、プロンプト、構図の指定の順に進めると整理しやすくなります。まずは1枚生成するところまでを目標に始めてください。",
  reasonTitle: "なぜこの順番で学ぶのか",
  reasonParagraphs: [
    "画像生成は、設定や機能から入ると、何のための操作なのか分からなくなりがちです。先に動く環境を作り、1枚生成してから機能を足すと、操作の意味がつかみやすくなります。",
    "このガイドでは、最初にComfyUIの導入、次にプロンプトの仕組み、続いてControlNet、最後にLoRA学習とフルコースの順にしています。公開時期の古い動画は、現行のComfyUIとは画面や手順が異なる部分があるため、仕組みを知るための補助として最後に置いています。"
  ],
  steps: [
    {
      title: "STEP1 ComfyUIを導入する",
      videos: [
        {
          ytid: "-ErJ0U9PCxw",
          why: "ComfyUIの導入方法を、2026年版として超初心者向けに解説する15分の動画です。必要なページへのリンクが概要欄にそろっており、導入で挫折した人が再挑戦する際の手順確認に向きます"
        }
      ]
    },
    {
      title: "STEP2 プロンプトの仕組みを知る",
      videos: [
        {
          ytid: "mLXa1vY04Hg",
          why: "プロンプトが画像生成でどう機能するかという原理から、構文の組み立て方までを段階的に説明する11分の動画です。2023年9月公開のため、最新のモデルの記法ではなく基礎の理解用として使います"
        }
      ]
    },
    {
      title: "STEP3 ControlNetで構図を指定する",
      videos: [
        {
          ytid: "k1DFCqWg3fU",
          why: "ComfyUIでSDXLとFluxのControlNet Unionモデルを使うワークフローを組む英語の動画です。Depth・Canny・Poseの適用例があります。ノード接続を前提とした中級向けの内容です"
        }
      ]
    },
    {
      title: "STEP4 フルコースとLoRA学習で広げる",
      videos: [
        {
          ytid: "HkoRkNLWQzY",
          why: "ComfyUIをゼロから学ぶ約5時間の英語のフルコースです。インストール、ノードのワークフロー、LoRAとControlNetの基礎、エラー対処までを23章で扱います。必要な章を選んで見ます"
        },
        {
          ytid: "N1tXVR9lplM",
          why: "sd-scriptsの導入からLoRA学習の実行までを全手順で解説する動画です。2023年4月時点の仕様にもとづく上級者向けの内容のため、学習の流れを知る目的で見ます"
        }
      ]
    }
  ],
  stumbleTable: [
    {
      stumble: "導入の途中でエラーが出て先に進めない",
      cause: "PythonやGitなど、必要なソフトの準備が足りないか、手順の途中で止まっているため",
      solution: "STEP1の動画の概要欄にあるリンクから必要なページを確認し、手順を最初から1つずつ確かめ直します"
    },
    {
      stumble: "プロンプトを書いても狙った絵柄にならない",
      cause: "プロンプトが画像生成にどう働くかを知らないまま、言葉を足し引きしているため",
      solution: "STEP2の動画で仕組みと構文の基礎を確認し、1回に変える言葉を1つに絞って試します"
    },
    {
      stumble: "古い動画の画面と手元の画面が合わない",
      cause: "2023年のAUTOMATIC1111やsd-scriptsの動画は、現行のComfyUIとは操作が異なるため",
      solution: "古い動画は仕組みを知る目的で見て、操作はSTEP1・STEP3の動画に合わせて進めます"
    }
  ],
  studyPlans: [
    {
      label: "まず1枚生成したい人",
      pace: "STEP1だけを見る",
      plan: "ComfyUIを導入し、初期のワークフローで1枚生成して動作を確認する"
    },
    {
      label: "思い通りの絵に近づけたい人",
      pace: "STEP1からSTEP3まで順に進める",
      plan: "導入のあと、プロンプトの仕組みを確認し、ControlNetで構図やポーズを指定してみる"
    },
    {
      label: "体系的に学びたい人",
      pace: "STEP1の後、STEP4のフルコースを章ごとに進める",
      plan: "英語の動画のため、必要な章だけを選び、日本語の動画で補いながら進める"
    }
  ],
  stumblingBlocks: [
    {
      label: "動画が英語でつらいとき",
      text: "STEP3とSTEP4の一部は英語の動画です。まずSTEP1とSTEP2の日本語の動画で土台を作り、英語の動画は必要な章だけを選んで見ます"
    },
    {
      label: "PCの性能が不安なとき",
      text: "必要な性能はモデルによって異なります。導入の前に、各動画の概要欄や使うモデルの説明で動作条件を確認してください"
    },
    {
      label: "無料か有料か迷うとき",
      text: "公式のライセンスページ（stability.ai/license、2026年12月28日確認）では、年間収益が100万米ドル未満の研究者・開発者・小規模事業者・クリエイターはCommunity Licenseの対象、年間収益が100万米ドルを超える企業などはEnterprise License（個別見積もり）とされています。ちょうど100万米ドルの場合はページに明記がないため、Stability AIへ確認してください。一方、同社の公式Membership発表（stability.ai/news-updates/introducing-stability-ai-membership、同日確認）には、個人・研究向けの無償枠、月額20米ドルのProfessional（セルフホストでの商用利用を含む）、大企業向けEnterpriseの3区分が載っており、収益の基準は書かれていません。ライセンスページの「100万米ドル未満は無償で商用利用できる」という説明とは食い違って見えるため、どちらの条件が自分に当てはまるかは、使う時点で両ページとStability AIの案内を確認してください。Core Modelsに含まれないモデルや、他社が追加学習したモデルは、それぞれのライセンスに従います。商用で使う前に、使うモデルごとに配布ページの条件を確認してください。"
    },
    {
      label: "次の一歩",
      text: "文章や仕事で使う生成AIは、ChatGPTやClaudeのガイドへ進めます。Midjourneyなどクラウド型の画像生成も、あわせて比べられます"
    }
  ],
  faq: [
    {
      question: "Stable Diffusionは自分のPCで使えますか？",
      answer:
        "STEP1の動画では、ComfyUIをローカル環境に導入して画像や動画の生成に使う手順を解説しています。必要な性能は使うモデルによって異なるため、導入前に動画の概要欄や各モデルの説明で確認してください。"
    },
    {
      question: "ComfyUIとAUTOMATIC1111はどちらから始めるべきですか？",
      answer:
        "このガイドはComfyUIから始める順にしています。フルコースの動画でも、AUTOMATIC1111系ではなく、ComfyUIへの移行として見ることが勧められています。古い時期に公開された動画は、画面や手順が現行と異なる部分があります。"
    },
    {
      question: "ControlNetとLoRAは何が違いますか？",
      answer:
        "STEP3のControlNetは、Depth・Canny・Poseなどで構図やポーズを指定するための仕組みとして動画で扱われます。STEP4のLoRAは、特定のキャラクターなどを学習させる方法として扱われます。詳しい手順は各動画で確認してください。"
    }
  ],
  relatedLinks: [
    { label: "Midjourneyのロードマップ", href: "/guide/midjourney/" },
    { label: "プロンプトエンジニアリングのロードマップ", href: "/guide/prompt-engineering/" },
    { label: "生成AIのロードマップ", href: "/guide/generative-ai/" }
  ]
};

export default stableDiffusionGuide;
