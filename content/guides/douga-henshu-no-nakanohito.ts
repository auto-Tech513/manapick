import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "douga-henshu-no-nakanohito",
  genre: "ai",
  title: "動画編集の中の人特集：動画生成AIの比較から、Runway・Flow・アバター・音楽生成まで9本を学ぶ順に並べる",
  description:
    "動画生成AI・音声AI・音楽生成AI・AIアバターを、ツール比較と活用法の実演で紹介するチャンネル、動画編集の中の人の特集です。Manapickに掲載した9本（平均スコア29.3点）から、比較で道具を選び、個別ツールの活用法へ進む順に並べました。",
  publishedAt: "2026-12-09",
  intro:
    "動画編集の中の人は、動画生成AI・音声AI・音楽生成AI・AIアバターを、ツール比較と「活用法◯選」形式の実演で紹介するチャンネルです。Manapickに掲載した9本を見ると、動画生成AIのおすすめ比較から入り、音声AIの読み比べ、RunwayとFlowの活用法、AIアバターとAIアニメの比較、Sunoの音楽づくりまでがそろっています。掲載動画はいずれも2025年12月から2026年5月の公開で、新しい代わりにツールのバージョンが移り変わる途中の記録でもあります。この特集では「まず比較で道具を選び、次に個別ツールの活用法に進む」順に9本を並べました。合計は約269分です。",
  learnPoints: [
    "動画生成AIの顔ぶれと、活用別の向き不向きの比べ方がわかる",
    "音声AIを同じセリフの読み比べで選ぶ、比較の進め方が見える",
    "Runway・Flowといった個別ツールの活用法の広がりが並ぶ"
  ],
  audience: "AIで映像制作を始めたい人、どの動画生成AIから触るか迷っている初級者向けです。",
  conclusionBullets: [
    { label: "STEP1", text: "動画生成AIの比較2本で、全体像と時点の新しい選択を確認する" },
    { label: "STEP2", text: "音声AIの読み比べで、声の選び方を押さえる" },
    { label: "STEP3", text: "RunwayとFlowの活用法で、個別ツールの使い方へ進む" },
    { label: "STEP4", text: "AIアバター・AIアニメ・音楽生成へ広げる" }
  ],
  conclusionClosing:
    "9本の合計は約269分です。比較が中心のチャンネルのため、特定ツールの操作手順は各ツールの公式情報や専門の解説で補う前提の並びです。比較動画は公開時点の情報なので、契約前は料金と仕様を公式情報で確かめてください。",
  reasonTitle: "比較から入る理由",
  reasonParagraphs: [
    "このチャンネルの入口は、個別ツールの使い方ではなく比較です。動画生成AIはツールの数が多く、バージョンの更新も速いため、先に活用別の顔ぶれと向き不向きをつかんでから個別ツールの活用法に進む順が、チャンネルの構成に沿っています。",
    "もう一つの理由は、比較の時点が動画ごとに違うことです。2026年1月の比較と2026年5月の比較では、扱うモデルの世代が変わっています。古い比較で全体像をつかみ、新しい比較で選択を固める順に置くと、時点の違いを前提に読めます。"
  ],
  steps: [
    {
      title: "STEP1：比較で全体像をつかむ",
      videos: [
        { ytid: "4F23lk0mwLo", why: "Veo 3.1、Runway Gen-4、Kling、Domo AI、Firefly Video Model、Pikaなどおすすめ7選を活用別に比較する37分（2026年1月公開）。全体像をつかむ入口で、特定ツールの操作手順は扱わない" },
        { ytid: "RNJSErtgXm8", why: "2026年5月時点の動画生成AIを用途別に比べ、Kling 3.0、Veo 3.1、Seedance 2.0などから最適なツール構成を提示する29分。前の比較より新しい時点で、選択を固める" }
      ]
    },
    {
      title: "STEP2：音声AIを選ぶ",
      videos: [
        { ytid: "EdSf1gTkT9k", why: "音声AIを同じセリフで読み比べて選ぶ比較（27分・2026年4月公開）。VOICEVOX、ElevenLabs、Geminiの音声生成、Klingまでを、料金・無料枠とあわせて目的別に整理する" }
      ]
    },
    {
      title: "STEP3：個別ツールの活用法へ進む",
      videos: [
        { ytid: "8ne9BHSochA", why: "Runwayとは何かから入り、Gen-4.5の変更点と活用術20選を扱う28分（2025年12月公開）。初めてRunwayに触れる人の入口になる" },
        { ytid: "2-UybgJHbyw", why: "Runway Gen-4.5の活用法10選（19分・2026年3月公開）。キャラクターの一貫性や実写MV・映画予告風トレーラーの生成まで、前の回の後に実践を深める。料金プランの解説は含まれない" },
        { ytid: "LHikWuwD-t8", why: "Googleの映像制作AI「Flow」の活用法15選（30分）。Nano Banana ProとVeo 3.1の組み合わせで、同一人物のストーリー作りまで扱う" }
      ]
    },
    {
      title: "STEP4：アバター・アニメ・音楽へ広げる",
      videos: [
        { ytid: "zDV9yXyYvlo", why: "DomoAI・HeyGen・KlingAIを比較し、AIアバターの作り方とニュース番組・講義など7ジャンルの活用術を扱う33分" },
        { ytid: "dnowmijRY_8", why: "Domo AIとKling AIを同一プロンプトで比較し、AIアニメ作りの活用事例まで進む36分。アバターの次の応用として置く" },
        { ytid: "RnkdHXTD8Ds", why: "Suno AIでの音楽づくり（30分）。歌詞生成から曲の延長、アレンジ、デュエット化まで、映像に付ける音楽の応用として最後に置く" }
      ]
    }
  ],
  stumblingBlocks: [
    {
      label: "比較動画だけでは操作手順まではわからない",
      text: "比較の4本は選び方が中心で、特定ツールを手順どおりに学ぶ内容ではありません。使うツールを決めたら、公式情報や専門の解説で手順を補ってください。"
    },
    {
      label: "比較の根拠や料金を動画だけで確定させてしまう",
      text: "比較動画のいくつかは、比較根拠の出典明示がないとされています。Runwayの活用法10選には料金プランの解説も含まれません。契約前は公式情報での確認が必要です。"
    },
    {
      label: "ツールのバージョンが動画ごとに違う",
      text: "2026年1月の比較ではRunway Gen-4、活用法の回ではGen-4.5、2026年5月の比較ではKling 3.0が扱われています。公開時期を確かめずに見ると情報が混ざります。"
    }
  ],
  faq: [
    {
      question: "動画生成AIはどれを選べばいいですか？",
      answer: "まず4F23lk0mwLo（7選を活用別に比較）で候補を把握し、より新しい2026年5月時点のRNJSErtgXm8で用途別の「最適なツール構成」を確認する流れがおすすめです。ただし比較根拠の出典は明示されていないため、気になるツールは公式情報で確かめてください。"
    },
    {
      question: "Flowはどこのサービスですか？",
      answer: "LHikWuwD-t8では、Googleの映像制作AI「Flow」として紹介されています。Nano Banana ProとVeo 3.1との組み合わせが中心です。"
    },
    {
      question: "音声AIは無料でも使えますか？",
      answer: "EdSf1gTkT9kでは、VOICEVOX・ElevenLabs・Geminiの音声生成・Klingなどを、無料・有料の選択肢と料金・無料枠で目的別に整理しています。どれが無料で使えるかは動画内の整理と各公式情報で確認してください。"
    }
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "Runwayの動画一覧", href: "/genre/ai/Runway/" },
    { label: "Kling AIの動画一覧", href: "/genre/ai/Kling%20AI/" },
    { label: "生成AIロードマップ", href: "/guide/generative-ai/" }
  ]
};

export default guide;
