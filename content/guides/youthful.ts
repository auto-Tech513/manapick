import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "youthful",
  genre: "data",
  title: "ユースフル特集：Excelの土台からPower BI、CopilotのAI活用まで、8本を学ぶ順に並べる",
  description:
    "Microsoft 365製品（Excel・Power BI・Copilot）を軸に、データ活用の基礎から実務への応用までを扱うユースフル / 実務変革のプロの特集です。Manapickに掲載した8本（平均スコア29.8点）から、Excel操作の土台、ダッシュボード制作、Power BIへの拡張、CopilotによるAI活用の順に並べました。",
  publishedAt: "2026-12-09",
  intro:
    "ユースフル / 実務変革のプロは、Microsoft 365製品を軸に、データ活用を体系的に扱うチャンネルです。Manapickに掲載した8本を見ると、Excelの基本操作とデータ分析の進め方、Excelでのダッシュボード制作、Power BIの基本操作とデータ整形・モデリング、Microsoft 365 Copilotの活用テクニックとPowerPointでの資料作成までがそろっています。この特集では「Excel操作の土台→ダッシュボード制作→Power BIへの拡張→CopilotによるAI活用」の順に8本を並べました。合計は約168分です。",
  learnPoints: [
    "Excelの基本操作から、データ分析の進め方の全体像までが並ぶ",
    "ExcelとPower BI、両方でダッシュボードを作る流れの違いが見える",
    "Power BIではビジュアル化よりデータ整形とモデリングが重要という、上流工程の考え方がわかる"
  ],
  audience: "ExcelやPower BIで業務のデータ活用を進めたい人向けです。Power BIの上流工程の1本だけが上級向けです。",
  conclusionBullets: [
    { label: "STEP1", text: "Excelの基本操作と、データ分析の進め方の全体像を押さえる" },
    { label: "STEP2", text: "Excelでダッシュボードを作り、視覚化の勘をつかむ" },
    { label: "STEP3", text: "Power BIの基本操作から、データ整形とモデリングの上流工程へ進む" },
    { label: "STEP4", text: "Copilotの活用テクニックと、PowerPointでの資料作成に広げる" }
  ],
  conclusionClosing:
    "8本の合計は約168分です。Excel関連は2023〜2025年公開、Copilot関連は2026年公開と時期に開きがあり、画面や機能名が現行と異なる箇所があります。Copilotの動画はMicrosoft 365 Copilot（法人向け）の内容です。",
  reasonTitle: "Excelから積み上げる理由",
  reasonParagraphs: [
    "このチャンネルの動画は、以降の内容がExcel操作を前提にしています。Power BIの入門も「Excelで培った知識を活かしながら」進む構成のため、Excelの土台を先に固める順が、チャンネルの設計に沿っています。",
    "もう一つの理由は、ダッシュボード制作が両ツールにまたがることです。先にExcelで作って視覚化の勘をつかんでからPower BIに進むと、ツールの違いが体感で分かります。Power BIではデータの取り込み・整形・モデリングという上流工程の概念も必要になるためです。"
  ],
  steps: [
    {
      title: "STEP1：Excelの土台を固める",
      videos: [
        { ytid: "H6UK3gM2RgE", why: "Excelの基本操作・基礎関数・エラー対処・ショートカットまでを一通り固める37分の超入門（2023年5月公開）。以降のすべての動画がExcel操作を前提にしているため、ここが土台になる" },
        { ytid: "42N3FI3SNGQ", why: "Excelでのデータ分析の「全体プロセス」を9分で把握する回。操作は覚えたが何から手をつければいいかが曖昧な段階で、次に学ぶ道筋を決める" }
      ]
    },
    {
      title: "STEP2：Excelでダッシュボードを作る",
      videos: [
        { ytid: "84iHq8eUekY", why: "Excel上でのダッシュボード制作を約20分の作業で実演する23分（2023年5月公開）。分析プロセスを理解した直後に、視覚化の基礎をExcelで体感できる。データの集計や分析そのものは扱わない" }
      ]
    },
    {
      title: "STEP3：Power BIへ拡張する",
      videos: [
        { ytid: "pzkyp1nsDTo", why: "Power BIの基本操作からレポート作成までを扱う37分の入門。Excelの延長として入り、Excelで培った知識を活かしながらBIツールの土台を築く" },
        { ytid: "sciRUiUaEZw", why: "Power BIの全体像を、インストール・取り込みと整形・モデリング・ビジュアル化の3ステップで整理する24分（2026年5月公開）。操作感をつかんだあとに全体像を補完する位置づけ" },
        { ytid: "nFIFErYcgB0", why: "ビジュアル化より上流の、Power Queryでのデータ整形とスタースキーマなどのモデリングを扱う上級向けの12分（2026年9月公開）。基本操作を身につけた後に、設計の質を上げるために置く" }
      ]
    },
    {
      title: "STEP4：Copilotで加速させる",
      videos: [
        { ytid: "l9rtp8i3Flw", why: "Microsoft 365 Copilotの最新活用テクニック総まとめ（12分・2026年5月公開）。Copilot Chat、リサーチエージェント、Excelの自動編集、Outlookの返信作成まで、Office業務全体のAI活用に広げる。法人向けCopilotの内容" },
        { ytid: "zjIsJ8LvCq0", why: "Copilot×PowerPointで資料作成を実践する14分（2026年7月公開）。スライドマスターの準備、構成案とデザイン仕様の言語化という準備から、生成・編集までを実務の流れに組み込む最終段" }
      ]
    }
  ],
  stumblingBlocks: [
    {
      label: "ExcelとPower BIの境界が曖昧になる",
      text: "両方ともダッシュボードを作れるため、どのツールで何をするのかの判断基準が持てなくなります。Power BIの3ステップ整理と上流工程の解説で補えますが、順序を飛ばすと混乱しやすい構成です。"
    },
    {
      label: "Copilotの前提条件が見えない",
      text: "PowerPointの回はスライドマスターの整備が前提です。準備なしに「一瞬で量産」という見出しに惹かれて見ると、生成後の手直しに戸惑う可能性があります。"
    },
    {
      label: "公開時期の差が画面に反映される",
      text: "Excel関連は2023年公開、Copilot関連は2026年公開で、画面構成や機能名が現行と異なる箇所があります。特にExcel超入門（2023年版）は画面が古い前提で見てください。"
    }
  ],
  faq: [
    {
      question: "ExcelのダッシュボードとPower BIのダッシュボードは、どちらから学ぶべきですか？",
      answer: "Excelの基本操作が固まっていない場合は、まずExcelでダッシュボードを作ってみることをおすすめします。84iHq8eUekYで視覚化の勘をつかんでからpzkyp1nsDTo（Power BI入門）に進むと、ツールの違いが体感で分かります。Power BIはデータの取り込み・整形・モデリングという上流工程の概念も必要になるため、Excelでの経験が活きます。"
    },
    {
      question: "Copilotを使い始めるのに、Power BIやExcelの知識は必要ですか？",
      answer: "Copilotの動画はOffice業務の文脈で機能を解説しており、Power BIの専門知識は直接の前提にはなっていません。ただし、Copilotが生成した結果を検証・編集する場面ではExcelやPowerPointの基本操作が求められるため、基礎を飛ばすと生成物を使いこなせない状態になりやすいです。"
    },
    {
      question: "Power BIを学ぶとき、ビジュアルの作り方から始めるべきですか？",
      answer: "nFIFErYcgB0が示すように、Power BIではビジュアル化よりもデータ整形とモデリングが重要とされています。基本操作で操作感をつかんだ後は、Power Queryでのデータ整形やスタースキーマの考え方を先に押さえると、後からビジュアルを組んだときの設計の質が上がります。"
    }
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Excelの動画一覧", href: "/genre/data/Excel/" },
    { label: "Copilotの動画一覧", href: "/genre/ai/Copilot/" },
    { label: "Excel分析ガイド", href: "/guide/excel-data/" }
  ]
};

export default guide;
