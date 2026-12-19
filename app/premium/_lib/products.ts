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
  "honke-g-kentei-check": "https://buy.stripe.com/14AaEQ3mY2OD9Fu1sU8AE06",
  "honke-excel-analysis-toolpak": "https://buy.stripe.com/8x28wI2iU2ODg3SfjK8AE07",
  "license-gyosei-kijutsu": ""
};

export const HONKE_PRODUCTS: HonkeProduct[] = [
  {
    slug: "honke-g-kentei-check",
    code: "HON-069",
    name: "G検定 弱点チェック問題50問 — シラバス10分野別・誤答の取り違え解説つき",
    priceYen: 500,
    summary:
      "G検定の学習を一通り終えたあと、「どの分野が分かっていて、どこでつまずいているか」を確かめるための確認問題50問です。JDLAシラバス2024の全10大項目に沿って manapick編集部が独自に作成し、分野ごとに5問ずつ解ける構成にしました。解説には正解の理由に加えて、誤答の選択肢が「何を指すのか（取り違えの対象）」を併記しています。公式の例題・過去問題は含みません。合格を約束するものでもありません。",
    related: { label: "G検定の解説動画の一覧（本家）", href: "/genre/shikaku/G検定/" },
    forWhom: [
      "G検定を独学していて、問題を解いて理解を確かめたい人",
      "シラバスの項目ごとに、どこでつまずいているかを確かめたい人"
    ],
    includes: [
      "オリジナルの確認問題 50問（4つの選択肢から1つを選ぶ形）と、正解・解説",
      "技術分野8項目（各5問）・法律・倫理分野2項目（各5問）の全10章。1章ずつ解いていけば、どの分野でつまずいているかが見えやすくなります",
      "解説は、正解の理由と、主要な誤答の選択肢が何を指すのか（取り違えの対象）を併記"
    ],
    requirements: [
      "購入者ページ（ブラウザ）で読みます。JavaScript と Cookie を有効にしてください",
      "出題範囲は、G検定公式テキスト第3版（シラバス2024準拠）の標準的な知識の範囲です"
    ],
    canDo: [
      "シラバスの項目ごとに問題を解いて、理解を確かめる",
      "間違えた問題の解説で、正解の理由と誤答の取り違えの対象を確かめる"
    ],
    cannotDo: [
      "G検定の合格を約束するものではありません",
      "JDLA の例題・過去問題・公式テキストの文は含みません（問題はすべてオリジナルです）",
      "合格基準や合格率は JDLA から公表されていないため、記載していません",
      "シラバスは改定されることがあります。受験する回の出題範囲は JDLA の公式ページで確かめてください"
    ]
  },
  {
    slug: "honke-excel-analysis-toolpak",
    code: "HON-075",
    name: "Excel『分析ツール』出力の読み方と手順 — 主要8ツール・静的出力の注意つき",
    priceYen: 500,
    summary:
      "Excelの「分析ツール」で分析はできたのに、出てきた表の数値が何を意味するのか分からない——その「読み方」に迷う人のための手順書です。有効化の手順、主要8ツール（基本統計量・ヒストグラム・相関・回帰分析・t検定・分散分析・移動平均・指数平滑）の実行手順と出力の読み方、よくあるつまずき、関数で代替できる場合の目安までをまとめました。「出力は元データの変更に追随しない」という見落としやすい注意点も、各章で繰り返し明記しています。対象はデスクトップ版 Excel（Microsoft 365／2024／2021）で、Web版 Excel では分析ツールを使えません。",
    related: { label: "Excel の解説動画の一覧（本家）", href: "/genre/data/Excel/" },
    forWhom: [
      "Excel の分析ツールで、基本統計量・相関・回帰分析をしてみたい人",
      "分析ツールが出した表の数値の読み方が分からない人"
    ],
    includes: [
      "全6章の手順書：分析ツールの概要、有効化の手順、共通の実行手順と出力の読み方、主要ツールの手順、よくあるつまずき、関数で代替できる場合の目安（本文 約8,600字）",
      "主要8ツール（基本統計量、ヒストグラム、相関、回帰分析、t 検定（一対の標本による平均の検定）、分散分析（一元配置）、移動平均、指数平滑）の手順と出力の読み方",
      "「出力は静的で、元データの変更に追随しない」という分析ツールの中心的な注意点を、各章で繰り返し明記"
    ],
    requirements: [
      "購入者ページ（ブラウザ）で読みます。JavaScript と Cookie を有効にしてください",
      "手順を試すには、デスクトップ版 Excel（Microsoft 365／2024／2021、Windows と Mac）が必要です。Web 版 Excel では分析ツールを使えません",
      "内容の根拠は Microsoft の公式ドキュメントの範囲に限定し、それを超える仕様の断定はしていません"
    ],
    canDo: [
      "分析ツールを有効にして、主要8ツールを順に実行する",
      "出てきた表の数値の読み方を、手順に沿って確かめる",
      "分析ツールと関数のどちらで進めるかを、目安で判断する"
    ],
    cannotDo: [
      "分析ツールの全機能は扱いません（主要8ツール以外は、第1章の一覧で紹介するにとどめます）",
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
