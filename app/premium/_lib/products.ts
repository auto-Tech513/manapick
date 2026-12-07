// 本家で売る有料商品の「買う前に分かること」（rev2-1206 段階3。仕様：HDD impl-1123/rev2-1206/00_実装仕様_rev2-1206.md）。
// - 有料本文はここに置かない（購入者配信の Worker の D1 にだけ置く）。ここは商品ページに出す説明だけ。
// - 説明の中身は HDD rev2-1206/F_有料本文/items/ の各本文の冒頭（使い方・できること／できないこと）と、
//   D_レビュー/第2回/00_結論.md の「対象の人・中身と量」から取った。量は本文で数えた値（2026-12-06）。
// - 「省ける時間」は根拠が無いので書かない。合格・成果を約束する表現をしない。

export type HonkeProduct = {
  /** 商品の slug（Stripe の Payment Link の metadata.product・D1 の items.product と同じ） */
  slug: string;
  /** 商品の ID（候補の番号） */
  code: string;
  name: string;
  /** 税込の価格（円） */
  priceYen: number;
  /** 商品ページの説明文（meta description にも使う） */
  summary: string;
  /** 関係する本家のページ（動画の一覧。商品ページからの外向きのリンクだけ。こちらから商品ページへのリンクは置かない） */
  related: { label: string; href: string };
  forWhom: string[];
  includes: string[];
  requirements: string[];
  canDo: string[];
  cannotDo: string[];
};

/**
 * 購入ボタンの行き先（Stripe の Payment Link の URL）。ここ1か所だけで持つ。
 * 空の間（と Stripe の Payment Link の形でない間）は購入ボタンを出さず「準備中」と表示する（paymentLinkFor）。URL は評価チームが Stripe で作ったものを入れる
 * （Payment Link の metadata に product=<slug> と site=honke を入れること。仕様の段階1）。
 */
export const PAYMENT_LINKS: Record<string, string> = {
  "honke-g-kentei-check": "",
  "honke-excel-analysis-toolpak": "",
  "license-gyosei-kijutsu": ""
};

export const HONKE_PRODUCTS: HonkeProduct[] = [
  {
    slug: "honke-g-kentei-check",
    code: "HON-069",
    name: "G検定 動画で学んだ範囲のオリジナル確認問題",
    priceYen: 500,
    summary:
      "G検定を無料の解説動画で独学している人のための、オリジナルの確認問題102問と解説です。JDLAが公開しているシラバスの項目に沿って並べ、各問の解説に根拠の一次資料を書いています。",
    related: { label: "G検定の解説動画の一覧（本家）", href: "/genre/shikaku/G検定/" },
    forWhom: [
      "G検定を、本家で紹介している無料の解説動画で独学していて、問題を解いて理解を確かめたい人",
      "シラバスの項目ごとに、どこでつまずいているかを確かめたい人"
    ],
    includes: [
      "オリジナルの確認問題 102問（4つの選択肢から1つを選ぶ形）と解説",
      "日本ディープラーニング協会（JDLA）が公開しているシラバスの項目に沿った8章",
      "解説は「つまずきやすい点・確かめ方・次に確かめること」の順。各問に、根拠にした一次の公開資料（論文・法令・公式文書）を記載",
      "8章のうち5章の始めに、本家で紹介している解説動画（YouTube）への外部リンク"
    ],
    requirements: [
      "購入者ページ（ブラウザ）で読みます。JavaScript と Cookie を有効にしてください",
      "動画は YouTube の外部リンクです（manapick の動画ではありません）。動画は YouTube で無料で見られ、この商品の代金に動画の視聴は含まれません",
      "本文は 2026年12月6日時点の JDLA の公開ページの項目名に合わせています"
    ],
    canDo: [
      "シラバスの項目ごとに問題を解いて、理解を確かめる",
      "間違えた問題の「つまずきやすい点」と「確かめ方」を読み、根拠の資料で確かめる"
    ],
    cannotDo: [
      "G検定の合格を約束するものではありません",
      "JDLA の例題・過去問題・公式テキストの文は含みません（問題はすべてオリジナルです）",
      "動画の何分目に当たるかは示していません（動画との対応は章単位です）",
      "シラバスは改定されることがあります。受験する回の出題範囲は JDLA の公式ページで確かめてください"
    ]
  },
  {
    slug: "honke-excel-analysis-toolpak",
    code: "HON-075",
    name: "Excel の分析ツールで統計をする手順書（練習データつき）",
    priceYen: 500,
    summary:
      "Excelの分析ツールで基本統計量・相関・回帰分析を順に実行し、出てきた表の数値を1つずつ読めるようにする手順書です。架空の40店舗の練習データと、答え合わせの値、判断のチェック表がつきます。",
    related: { label: "Excel の解説動画の一覧（本家）", href: "/genre/data/Excel/" },
    forWhom: [
      "Excel の分析ツールで、基本統計量・相関・回帰分析をしてみたい人",
      "分析ツールが出した表の数値の読み方が分からない人"
    ],
    includes: [
      "手順書 約9,600字（準備・基本統計量・相関・単回帰・重回帰・判断のチェック表・練習データの7章）",
      "練習データ（架空の40店舗の CSV。実在の店舗・会社とは関係ありません）",
      "各段階の「よくあるつまずき」と「答え合わせの値」、結果を人に説明する前の判断のチェック表（10項目）"
    ],
    requirements: [
      "購入者ページ（ブラウザ）で読みます。JavaScript と Cookie を有効にしてください",
      "手順を試すには、分析ツール（アドイン）を使える Excel が要ります（Windows・Mac の手順を記載）",
      "手順と画面の名前は Microsoft の公式ページと大学の講義資料に合わせたもので、作成した環境に Excel が無く、実機での手順と出力の確認はしていません。答え合わせの値は、同じ練習データを統計ソフト（Python の statsmodels）で計算した値です"
    ],
    canDo: [
      "分析ツールを有効にして、基本統計量・相関・回帰分析（単回帰・重回帰）を順に実行する",
      "出てきた表の数値を、答え合わせの値と比べながら1つずつ読む",
      "判断のチェック表で、結果を説明する前に確かめる"
    ],
    cannotDo: [
      "分析ツールの全機能（分散分析・t 検定・指数平滑など）は扱いません",
      "統計の理論の証明はしません"
    ]
  },
  {
    slug: "license-gyosei-kijutsu",
    code: "LIC-105",
    name: "行政書士 記述式の答え方練習（オリジナル問題）",
    priceYen: 500,
    summary:
      "行政書士試験の記述式の答えを組み立てる練習のための、オリジナルの問題集です。民法と行政法の条文の要件と効果を40字程度で書く問題25問と、答えを組み立てる手順・チェックリストがつきます。",
    related: { label: "行政書士の解説動画の一覧（本家）", href: "/genre/shikaku/行政書士/" },
    forWhom: [
      "行政書士試験の記述式（40字程度）の答えの書き方を練習したい人",
      "条文の知識はあるのに、記述式の答えが問いからずれてしまう人"
    ],
    includes: [
      "本文 約13,000字",
      "オリジナルの練習問題 25問（民法・行政手続法・行政事件訴訟法・行政不服審査法・国家賠償法の条文の「要件」と「効果」を40字程度で書く）と、書く要素・解答例・つまずきやすい点",
      "答えを組み立てる4つの手順、よくある失点の型、書いた後のチェックリスト（1枚）",
      "各問に根拠の条文と e-Gov 法令検索（デジタル庁）の URL を記載"
    ],
    requirements: [
      "購入者ページ（ブラウザ）で読みます。JavaScript と Cookie を有効にしてください",
      "条文は 2026年12月6日に e-Gov 法令検索から取得したものです。試験は、試験を実施する日の属する年度の4月1日現在施行されている法令から出題されます。受験する年度の4月1日までの改正の有無を e-Gov で確かめてください"
    ],
    canDo: [
      "問いの最後の一文から書く中身を決め、条文の語で要件と効果を並べる練習をする",
      "解答例と比べ、チェックリストで見直す"
    ],
    cannotDo: [
      "判例の考え方を答えにする問いは入っていません",
      "行政書士試験研究センターの過去の問題文や、その言い換えは使っていません（問題はすべてオリジナルです）",
      "解答例は本書の一例で、試験の模範解答や採点基準ではありません",
      "個別の事件についての法律相談ではありません"
    ]
  }
];

/** 購入者ページの一覧に出す商品名（購入はメールアドレス単位で全サイト共通のため、本家以外の商品の名前も持つ）。無い slug はそのまま出す */
export const PRODUCT_NAMES: Record<string, string> = {
  ...Object.fromEntries(HONKE_PRODUCTS.map((product) => [product.slug, product.name])),
  // rev2-1206 の他サイトの新商品（仕様の表）
  "license-biz-accounting-drill": "実在企業の数字で解く 財務指標ドリル（ビジネス会計検定3級の範囲）",
  "ai-translation-data-handling": "翻訳 AI のデータの扱い 一覧と確認表",
  // manapick AI の商品（ai リポジトリ content/premium.json の catalog の name。origin/main c58a6cd）
  "video-edit": "AIに組み込める道具カタログ：動画を編集する",
  "image-edit": "AIに組み込める道具カタログ：画像を編集する",
  "video-make": "AIに組み込める道具カタログ：動画をつくる",
  "image-make": "AIに組み込める道具カタログ：画像をつくる",
  research: "AIに組み込める道具カタログ：調べる・分析する",
  email: "AIに組み込める道具カタログ：メールの返信・予定",
  transcribe: "AIに組み込める道具カタログ：会議や音声を文字にする",
  automate: "AIに組み込める道具カタログ：決まった作業を自動にする",
  documents: "AIに組み込める道具カタログ：資料・PDF・翻訳",
  voice: "AIに組み込める道具カタログ：声と音",
  foundation: "AIに組み込める道具カタログ：AIを手元で動かす・道具をつなぐ土台"
};

/** 購入ボタンの行き先。Stripe の Payment Link の形（https://buy.stripe.com/<英数字・_・->）でなければ空（＝準備中）。license の paymentLinkFor と同じ形 */
export const PAYMENT_LINK_PATTERN = /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_-]+$/;
export function paymentLinkFor(slug: string) {
  const url = (Object.hasOwn(PAYMENT_LINKS, slug) ? PAYMENT_LINKS[slug] : "").trim();
  return PAYMENT_LINK_PATTERN.test(url) ? url : "";
}

export function honkeProduct(slug: string) {
  return HONKE_PRODUCTS.find((product) => product.slug === slug);
}
