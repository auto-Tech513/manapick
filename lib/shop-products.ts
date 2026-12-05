// manapi商店（/shop/）の商品データ。2026-12-05 rev-1204 でページから切り出し、カテゴリを読者の用途で整理し、商品を追加。
// - Amazon：amazon.co.jp の商品ページで題名・著者/メーカー・販売中を確かめた ASIN だけを dp リンクにする（確認時刻と画面の題名は
//   HDD impl-1123/rev-1204/honke/ の商品 TSV）。商品ページが 404 だった ASIN は、メーカー名と型番の検索リンクにしている。
// - 楽天：既存の a.r10.to 短縮リンク（14件）はそのまま。追加した商品は短縮リンクを作らず、hgc 形式の登録 ID（rakutenSearchUrl）で
//   楽天市場の ISBN 検索へつなぐ。
// - 本（追加分）は画像を持たない（出版社の公式画像を確かめていないため）。紹介文は本の事実（何を扱うか・版と発行年・対応する記事テーマ）だけで書く。

export const AMAZON_TAG = "saunastampral-22";
export const RAKUTEN_HGC_ID = "54a3df97.7b517783.54a3df98.4a5688eb";

export function amazonDp(asin: string) {
  return `https://www.amazon.co.jp/dp/${asin}?tag=${AMAZON_TAG}`;
}

export function amazonSearch(query: string) {
  return `https://www.amazon.co.jp/s?k=${query.split(" ").map(encodeURIComponent).join("+")}&tag=${AMAZON_TAG}`;
}

export function rakutenSearchUrl(query: string) {
  return `https://hb.afl.rakuten.co.jp/hgc/${RAKUTEN_HGC_ID}/?pc=${encodeURIComponent(
    `https://search.rakuten.co.jp/search/mall/${query.split(" ").map(encodeURIComponent).join("+")}/`
  )}&link_type=text&ut=eyJwYWdlIjoidXJsIiwidHlwZSI6InRleHQiLCJjb2wiOjF9`;
}

export type ShopCategory = { key: string; name: string; lead: string };

export const shopCategories: ShopCategory[] = [
  { key: "ai-prog", name: "AI・プログラミング", lead: "手を動かす環境と、最初の1冊。" },
  { key: "data", name: "Excel・データ分析", lead: "表計算・統計・SQLを本で確かめる。" },
  { key: "language", name: "語学・英語", lead: "単語・文法・発音を、紙と専用機で。" },
  { key: "license", name: "資格の独学", lead: "試験の版を確かめてから選ぶ。" },
  { key: "work-money", name: "お金・仕事・発信", lead: "制度・資料・マーケ・動画編集の入門書。" },
  { key: "notes", name: "記録・ノート・復習", lead: "学んだことを、あとで探せる形に残す。" },
  { key: "screen", name: "画面と操作", lead: "見比べる・切り替える手間を減らす。" },
  { key: "desk", name: "机・姿勢・照明", lead: "長く座る日の、体と目の負担を減らす。" },
  { key: "focus", name: "集中を続ける", lead: "意志ではなく、仕組みで邪魔を減らす。" }
];

export type ShopProduct = {
  id: string;
  category: string;
  maker: string;
  name: string;
  image?: string;
  imageCredit?: string;
  fit: string;
  reason: string;
  checks: string[];
  price?: string;
  officialUrl?: string;
  guide?: { href: string; title: string };
  amazon: string;
  rakuten?: string;
};

export const shopProducts: ShopProduct[] = [
  // ---- AI・プログラミング ----
  { id: "mac-mini-m6", category: "ai-prog", maker: "Apple", name: "Mac mini M6", image: "/shop/mac-mini-m6.webp", imageCredit: "Apple公式製品画像", fit: "PythonやローカルAIを、机を圧迫しない常設環境で学びたい", reason: "小さく置けて、開発環境を毎回片づけずに済みます。ローカルAIはモデルごとに必要メモリが違うため、用途を決めてから構成を選びます。", checks: ["必要メモリ", "保存容量", "画面と入力機器は別途"], officialUrl: "https://www.apple.com/jp/mac-mini/specs/", amazon: amazonDp("B0HGH1RV1L"), rakuten: "https://a.r10.to/hPnaGE" },
  { id: "raspberry-pi-5", category: "ai-prog", maker: "Raspberry Pi", name: "Raspberry Pi 5", image: "/shop/raspberry-pi-5.webp", imageCredit: "SimonWaldherr / Wikimedia Commons (CC BY-SA)", fit: "Python、センサー、軽量AIを完成品ではなく仕組みから学びたい", reason: "小さな自動化を組む過程そのものが教材になります。大規模LLM用PCではなく、AIと現実の機器をつなぐ実験機として選びます。", checks: ["電源・冷却・保存媒体", "国内流通品", "大規模LLM向けではない"], officialUrl: "https://www.raspberrypi.com/products/raspberry-pi-5/", amazon: amazonSearch("Raspberry Pi 5") },
  { id: "jetson-orin-nano-super", category: "ai-prog", maker: "NVIDIA", name: "Jetson Orin Nano Super", image: "/shop/jetson-orin-nano-super.webp", imageCredit: "NVIDIA公式製品画像", fit: "Raspberry Piの次に、GPUで動く本格的なAIの実験をしたい", reason: "67 TOPSの演算性能で、画像認識や生成AIのモデルを手元の基板で動かせます。クラウドのAIを使う側から、AIを動かす側へ進む一台です。", checks: ["電源と保存媒体（microSD・NVMe）", "対応するJetPackの版", "放熱と置き場所"], officialUrl: "https://www.nvidia.com/ja-jp/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/", amazon: amazonSearch("Jetson Orin Nano Super 開発者キット") },
  { id: "dokugaku-programmer", category: "ai-prog", maker: "日経BP", name: "独学プログラマー", price: "定価 ¥2,420", fit: "Pythonの文法だけでなく、仕事でのやり方まで独学で進めたい", reason: "副題は「Python言語の基本から仕事のやり方まで」。2018年2月発行の翻訳書（コーリー・アルソフ 著）で、Pythonの入門ロードマップと同じテーマです。", checks: ["2018年2月発行", "扱う言語はPython", "紙か電子書籍か"], guide: { href: "/guide/python/", title: "Pythonのロードマップ" }, amazon: amazonDp("4822292274"), rakuten: rakutenSearchUrl("9784822292270") },
  { id: "wakaba-git", category: "ai-prog", maker: "シーアンドアール研究所", name: "改訂2版 わかばちゃんと学ぶ Git使い方入門", price: "定価 ¥2,453", fit: "Gitの用語でつまずかず、変更の記録と共有の流れをつかみたい", reason: "2021年6月発行の改訂2版（湊川あい 著）。GitHub・SourceTree・コマンド操作に対応したGitの入門書で、Git・GitHubのロードマップと同じテーマです。", checks: ["改訂2版（2021年6月）", "GitHub・SourceTree・コマンドに対応", "紙か電子書籍か"], guide: { href: "/guide/git-github/", title: "Git・GitHubのロードマップ" }, amazon: amazonDp("4863543433"), rakuten: rakutenSearchUrl("9784863543430") },
  { id: "chatgpt-copilot-textbook", category: "ai-prog", maker: "SBクリエイティブ", name: "ChatGPT & Copilotの教科書［改訂第2版］", price: "定価 ¥2,090", fit: "ChatGPTとCopilotの使い方を、1冊で整理してから仕事に使いたい", reason: "2026年4月発行の改訂第2版（中島大介 著）。書名のとおりChatGPTとCopilotの2つを扱い、ChatGPTのロードマップと同じテーマです。", checks: ["改訂第2版（2026年4月）", "画面や機能は更新される", "紙か電子書籍か"], guide: { href: "/guide/chatgpt/", title: "ChatGPTのロードマップ" }, amazon: amazonDp("4815641374"), rakuten: rakutenSearchUrl("9784815641375") },
  // ---- Excel・データ分析 ----
  { id: "excel-saikyo-2nd", category: "data", maker: "SBクリエイティブ", name: "Excel 最強の教科書［完全版］【2nd Edition】", price: "定価 ¥1,760", fit: "Excelの操作と関数を、仕事で使う前に1冊で通して確かめたい", reason: "2022年3月発行の2nd Edition（藤井直弥・大山啓介 著）。Excelの基本ロードマップと同じテーマです。", checks: ["2nd Edition（2022年3月）", "使っているExcelの版", "紙か電子書籍か"], guide: { href: "/guide/excel-basics/", title: "Excelの基本ロードマップ" }, amazon: amazonDp("4815615667"), rakuten: rakutenSearchUrl("9784815615666") },
  { id: "kanzen-dokushu-tokei", category: "data", maker: "ダイヤモンド社", name: "完全独習 統計学入門", price: "定価 ¥1,980", fit: "統計の考え方を、独学用の入門書で順に確かめたい", reason: "2006年9月発行（小島寛之 著）の統計学の入門書です。統計の基礎ロードマップと同じテーマです。", checks: ["2006年9月発行", "扱うのは統計の基礎", "紙か電子書籍か"], guide: { href: "/guide/statistics/", title: "統計の基礎ロードマップ" }, amazon: amazonDp("4478820090"), rakuten: rakutenSearchUrl("9784478820094") },
  { id: "sukkiri-sql-4", category: "data", maker: "インプレス", name: "スッキリわかるSQL入門 第4版 ドリル256問付き！", price: "定価 ¥3,080", fit: "SQLを読むだけでなく、問題を解きながら身につけたい", reason: "2024年2月発行の第4版（中山清喬・飯田理恵子 著）。書名のとおりドリル256問が付き、SQLのロードマップと同じテーマです。", checks: ["第4版（2024年2月）", "ドリル256問付き", "紙か電子書籍か"], guide: { href: "/guide/sql/", title: "SQLのロードマップ" }, amazon: amazonDp("4295018465"), rakuten: rakutenSearchUrl("9784295018469") },
  { id: "todai-data-scientist", category: "data", maker: "マイナビ出版", name: "東京大学のデータサイエンティスト育成講座", price: "定価 ¥3,278", fit: "Pythonでのデータ分析を、手を動かしながら学びたい", reason: "副題は「Pythonで手を動かして学ぶデータ分析」。2019年3月発行で、本サイトの「データ分析・DX」ジャンルと同じテーマです。", checks: ["2019年3月発行", "扱う言語はPython", "紙か電子書籍か"], guide: { href: "/genre/data/", title: "データ分析・DXの動画" }, amazon: amazonDp("4839965250"), rakuten: rakutenSearchUrl("9784839965259") },
  // ---- 語学・英語 ----
  { id: "exword-xd-sa6500", category: "language", maker: "CASIO", name: "EX-word XD-SA6500", price: "¥34,800", image: "/shop/exword-xd-sa6500.webp", imageCredit: "CASIO公式製品画像", fit: "英語と国語を、スマホの通知に邪魔されず腰を据えて調べたい", reason: "国語・英語・教養の160コンテンツを収録した生活・教養モデルです。動画で学んだ言葉をその場で引く習慣が、専用機だと続きます。", checks: ["収録辞書の顔ぶれ", "単3電池2本で駆動", "本体カラーは3色"], officialUrl: "https://www.casio.com/jp/exword/product.XD-SA6500GD/", amazon: amazonDp("B0F4X4R9HC"), rakuten: "https://a.r10.to/h5yIuC" },
  { id: "kin-no-phrase", category: "language", maker: "朝日新聞出版", name: "［増補改訂版］TOEIC L&R TEST 出る単特急 金のフレーズ", price: "定価 ¥990", fit: "TOEIC L&Rの単語を、フレーズの形で覚えたい", reason: "2026年1月発行の増補改訂版（TEX加藤 著）。TOEIC L&R向けの単語集で、TOEICのロードマップと同じテーマです。", checks: ["増補改訂版（2026年1月）", "対象はTOEIC L&R", "音声の入手方法"], guide: { href: "/guide/toeic/", title: "TOEICのロードマップ" }, amazon: amazonDp("4023324647"), rakuten: rakutenSearchUrl("9784023324640") },
  { id: "ichioku-eibunpo", category: "language", maker: "ナガセ（東進ブックス）", name: "一億人の英文法", price: "定価 ¥1,980", fit: "受験用の暗記ではなく、話すための英文法として学び直したい", reason: "副題は「すべての日本人に贈る『話すため』の英文法」。2011年9月発行（大西泰斗・ポール・マクベイ 著）で、英語の独学ロードマップと同じテーマです。", checks: ["2011年9月発行", "文法書（問題集ではない）", "紙か電子書籍か"], guide: { href: "/guide/english/", title: "英語の独学ロードマップ" }, amazon: amazonDp("4890855270"), rakuten: rakutenSearchUrl("9784890855278") },
  { id: "eigomimi-3", category: "language", maker: "KADOKAWA", name: "改訂3版 英語耳", price: "定価 ¥1,760", fit: "聞き取れない原因を、発音の側から直したい", reason: "副題は「発音ができるとリスニングができる」。2021年4月発行の改訂3版（松澤喜好 著）で、英語の発音ロードマップと同じテーマです。", checks: ["改訂3版（2021年4月）", "音声の入手方法", "紙か電子書籍か"], guide: { href: "/guide/pronunciation/", title: "英語の発音ロードマップ" }, amazon: amazonDp("4041112591"), rakuten: rakutenSearchUrl("9784041112595") },
  // ---- 資格の独学 ----
  { id: "pavlov-boki3-2026", category: "license", maker: "翔泳社", name: "パブロフ流でみんな合格 日商簿記3級 テキスト＆問題集 2026年度版", price: "定価 ¥1,518", fit: "簿記3級を、テキストと問題集を分けずに1冊で進めたい", reason: "2026年2月発行の2026年度版（よせだあつこ 著）。テキストと問題集が1冊になっており、日商簿記3級の8週間プランと同じテーマです。", checks: ["2026年度版", "受験する時期に合う版か", "ネット試験・紙試験の別"], guide: { href: "/guide/boki3-plan/", title: "日商簿記3級の8週間プラン" }, amazon: amazonDp("4798194662"), rakuten: rakutenSearchUrl("9784798194660") },
  { id: "itpass-kakomon-r8a", category: "license", maker: "インプレス", name: "かんたん合格 ITパスポート過去問題集 令和8年度秋期", price: "定価 ¥1,540", fit: "ITパスポートの過去問を、繰り返し解いて仕上げたい", reason: "2026年6月発行の令和8年度秋期版（間久保恭子 著）。書名に全文PDF・単語帳・過去問アプリの表記があり、ITパスポートのロードマップと同じテーマです。", checks: ["令和8年度秋期版", "受験する時期に合う版か", "特典の入手方法"], guide: { href: "/guide/it-passport/", title: "ITパスポートのロードマップ" }, amazon: amazonDp("4295024503"), rakuten: rakutenSearchUrl("9784295024507") },
  { id: "genai-passport-textbook", category: "license", maker: "インプレス", name: "徹底攻略Biz 生成AIパスポート 教科書＆問題集", price: "定価 ¥2,090", fit: "生成AIパスポートの範囲を、教科書と問題で確かめたい", reason: "2026年5月発行。生成AI活用普及協会（GUGA）監修の教科書と問題集を合わせた1冊で、生成AIパスポートのロードマップと同じテーマです。", checks: ["2026年5月発行", "受験する回のシラバス", "紙か電子書籍か"], guide: { href: "/guide/genai-passport/", title: "生成AIパスポートのロードマップ" }, amazon: amazonDp("4295024309"), rakuten: rakutenSearchUrl("9784295024309") },
  // ---- お金・仕事・発信 ----
  { id: "okane-no-daigaku-kaitei", category: "work-money", maker: "朝日新聞出版", name: "【改訂版】本当の自由を手に入れる お金の大学", price: "定価 ¥1,650", fit: "投資の前に、家計と制度の全体像を1冊で見ておきたい", reason: "2024年11月発行の改訂版（両＠リベ大学長 著）。お金の基本ロードマップと同じテーマです。教材の紹介で、特定の金融商品の推奨ではありません。", checks: ["改訂版（2024年11月）", "制度の数字は最新情報で確認", "紙か電子書籍か"], guide: { href: "/guide/money-basics/", title: "お金の基本ロードマップ" }, amazon: amazonDp("4023323780"), rakuten: rakutenSearchUrl("9784023323780") },
  { id: "nisa-hajimekata", category: "work-money", maker: "KADOKAWA", name: "イラストと図解で丸わかり! 世界一やさしい新NISAの始め方", price: "定価 ¥1,650", fit: "新NISAの仕組みを、イラストと図解で確かめたい", reason: "2024年4月発行（小林亮平 著）。新NISAのロードマップと同じテーマです。教材の紹介で、特定の金融商品の推奨ではありません。", checks: ["2024年4月発行", "改訂版の発売予定（2026年12月16日とAmazonに表示）", "制度の数字は最新情報で確認"], guide: { href: "/guide/nisa/", title: "新NISAのロードマップ" }, amazon: amazonDp("4046068434"), rakuten: rakutenSearchUrl("9784046068439") },
  { id: "presen-shiryo-kanzen", category: "work-money", maker: "インプレス", name: "一生使えるプレゼン上手の資料作成入門 完全版", price: "定価 ¥1,980", fit: "スライド資料の作り方を、基本から整え直したい", reason: "2024年2月発行の完全版（岸啓介 著）。PowerPoint資料作成のロードマップと同じテーマです。", checks: ["完全版（2024年2月）", "使っている資料作成ソフト", "紙か電子書籍か"], guide: { href: "/guide/powerpoint/", title: "PowerPoint資料作成のロードマップ" }, amazon: amazonDp("429501852X"), rakuten: rakutenSearchUrl("9784295018520") },
  { id: "chinmoku-web-marketing", category: "work-money", maker: "エムディエヌコーポレーション", name: "沈黙のWebマーケティング アップデート・エディション", price: "定価 ¥2,420", fit: "Webマーケティングの基本を、物語形式で読み通したい", reason: "2020年9月発行のアップデート・エディション（松尾茂起 著）。Webマーケティングのロードマップと同じテーマです。", checks: ["アップデート・エディション（2020年9月）", "最新の検索の仕様は別途確認", "紙か電子書籍か"], guide: { href: "/guide/web-marketing/", title: "Webマーケティングのロードマップ" }, amazon: amazonDp("4295200301"), rakuten: rakutenSearchUrl("9784295200307") },
  { id: "davinci-resolve-kyohon", category: "work-money", maker: "技術評論社", name: "改訂新版 手を動かして学ぶ DaVinci Resolve 映像編集パーフェクト教本", price: "定価 ¥4,180", fit: "DaVinci Resolveの動画編集を、手順どおりに覚えたい", reason: "2025年12月発行の改訂新版（玉井雅利 著）。DaVinci Resolveのロードマップと同じテーマです。", checks: ["改訂新版（2025年12月）", "使っているDaVinci Resolveの版", "紙か電子書籍か"], guide: { href: "/guide/davinci-resolve/", title: "DaVinci Resolveのロードマップ" }, amazon: amazonDp("4297152851"), rakuten: rakutenSearchUrl("9784297152857") },
  // ---- 記録・ノート・復習 ----
  { id: "scansnap-ix1600", category: "notes", maker: "PFU", name: "ScanSnap iX1600", price: "¥32,151", image: "/shop/scansnap-ix1600.webp", imageCredit: "PFU公式製品画像", fit: "紙の教材やプリント、過去問をデータ化して検索できるようにしたい", reason: "毎分40枚の両面スキャンで、教材の山をまとめてPDFにできます。紙のままでは探せない過去の教材が、検索して呼び出せる資料に変わります。", checks: ["置き場所の幅と奥行き", "Wi-FiかUSBか", "検索できるPDFの設定"], officialUrl: "https://www.pfu.ricoh.com/global/scanners/scansnap/ix1600/index.html", amazon: amazonDp("B0C23XW1T9"), rakuten: "https://a.r10.to/hghM5I" },
  { id: "boox-note-air5-c", category: "notes", maker: "BOOX", name: "BOOX Note Air5 C", price: "¥96,800", image: "/shop/boox-note-air5-c.webp", imageCredit: "BOOX公式製品画像", fit: "教材のPDFへの書き込みと読書を、目に負担の少ない画面で一台にまとめたい", reason: "カラー電子ペーパーに付属ペンで書き込めて、Androidのアプリも使えます。液晶の光で目が疲れる人の、読む・書く専用機です。", checks: ["使いたい読書アプリの対応", "ペンとカバーの要否", "国内正規代理店品か"], officialUrl: "https://sktgroup.co.jp/boox-noteair5c/", amazon: amazonDp("B0FT8CTF76"), rakuten: "https://a.r10.to/h5ZmkT" },
  { id: "plaud-note", category: "notes", maker: "PLAUD", name: "PLAUD Note", price: "¥23,760", image: "/shop/plaud-note.webp", imageCredit: "PLAUD公式製品画像", fit: "講義や勉強会の音声を、聞き返すのではなく文字で復習したい", reason: "カード型のレコーダーが録音し、AIが文字起こしと要約まで行います。復習が、録音の聞き直しからテキストの検索に変わります。", checks: ["無料の文字起こしは月300分まで", "録音の同意とマナー", "使うスマホとの対応"], officialUrl: "https://jp.plaud.ai/products/plaud-note-ai-voice-recorder", amazon: amazonDp("B0F3X9VSBZ"), rakuten: "https://a.r10.to/hYqu5B" },
  { id: "pomera-dm250", category: "notes", maker: "キングジム", name: "ポメラ DM250", price: "¥42,000", image: "/shop/pomera-dm250.webp", imageCredit: "キングジム公式製品画像", fit: "通知に邪魔されず、文章を書く練習だけに集中したい", reason: "テキスト入力専用の道具で、開けばすぐ書けます。学んだ内容の要約や感想を書くアウトプットの練習に、余計な機能がないことが効きます。", checks: ["キーピッチ17mm", "スマホ・PCへの転送方法", "駆動は約24時間"], officialUrl: "https://www.kingjim.co.jp/pomera/dm250/", amazon: amazonDp("B0B5ZSJ1WW"), rakuten: "https://a.r10.to/h5wEtv" },
  // ---- 画面と操作 ----
  { id: "dell-u3225qe", category: "screen", maker: "Dell", name: "Dell U3225QE", price: "¥128,959", image: "/shop/dell-u3225qe.webp", imageCredit: "Dell公式製品画像", fit: "講義、資料、AIの回答を同時に開いて往復を減らしたい", reason: "31.5インチ4Kの広さは、動画だけを大きくするためではなく、根拠と自分のノートを同時に残すために使えます。", checks: ["視聴距離と机幅", "PCの映像出力", "必要な接続端子"], officialUrl: "https://www.dell.com/ja-jp/shop/u3225qe-monitor/apd/210-BQMM/monitors-monitor-accessories", amazon: amazonDp("B0F4P9F74G"), rakuten: "https://a.r10.to/hPoob0" },
  { id: "stream-deck-neo", category: "screen", maker: "Elgato", name: "Stream Deck Neo", price: "¥10,980", image: "/shop/stream-deck-neo.webp", imageCredit: "Elgato公式製品画像", fit: "教材、タイマー、ノート、AIを開く順番を毎回考えたくない", reason: "8個のキーに学習開始の操作をまとめれば、準備の面倒を減らせます。学ぶ内容ではなく、始めるまでの摩擦を小さくする道具です。", checks: ["対応OS", "USB-C接続", "短縮したい操作を3つ決める"], officialUrl: "https://www.elgato.com/jp/ja/p/stream-deck-neo", amazon: amazonDp("B0CWL3V6R8"), rakuten: "https://a.r10.to/h5Pk7Z" },
  { id: "mx-master-4", category: "screen", maker: "Logicool", name: "MX Master 4", price: "¥14,500", image: "/shop/mx-master-4.webp", imageCredit: "Logicool公式製品画像", fit: "資料とブラウザとAIを行き来するマウス操作を、もっと速くしたい", reason: "1秒に1000行の高速スクロールと、よく使う操作を呼び出す触覚パネルで、長い資料の往復と操作の手数を減らせます。約6年ぶりに刷新された現行モデルです。", checks: ["手の大きさとの相性", "Bluetoothかレシーバーか", "対応OS"], officialUrl: "https://www.logicool.co.jp/ja-jp/products/mice/mx-master-4.html", amazon: amazonDp("B0FR8M3WS8"), rakuten: "https://a.r10.to/hYxe8W" },
  // ---- 机・姿勢・照明 ----
  { id: "flexispot-e7", category: "desk", maker: "FLEXISPOT", name: "FLEXISPOT E7", image: "/shop/flexispot-e7.webp", imageCredit: "FLEXISPOT公式製品画像", fit: "学習やAI作業が長く、座り続ける時間を区切りたい", reason: "動画を見て手を動かす日は、姿勢を変えるだけで区切りを作れます。昇降を『次の章へ進む合図』として使える一台です。", checks: ["天板サイズ", "身長に合う昇降範囲", "搬入と組み立て"], officialUrl: "https://www.flexispot.jp/standing-desk-E7-family", amazon: amazonSearch("FLEXISPOT E7"), rakuten: "https://a.r10.to/TCH3i8" },
  { id: "ergotron-lx-pro", category: "desk", maker: "ERGOTRON", name: "ERGOTRON LX Pro", image: "/shop/ergotron-lx-pro.webp", imageCredit: "Ergotron公式資料", fit: "講義画面とノートを見比べても、首と机を窮屈にしたくない", reason: "画面の位置を動かせると、動画を見る時間とノートを書く時間で姿勢を切り替えられます。机上も空き、教材を広げやすくなります。", checks: ["画面重量1.8〜10kg", "VESA規格", "天板の厚さ"], officialUrl: "https://www.ergotron.com/ja-jp/%E8%A3%BD%E5%93%81/%E8%A3%BD%E5%93%81%E8%A9%B3%E7%B4%B0/45-695", amazon: "https://www.amazon.co.jp/s?k=ERGOTRON+LX+Pro+45-695-292&tag=saunastampral-22", rakuten: "https://a.r10.to/h8PDHs" },
  { id: "screenbar-halo-2", category: "desk", maker: "BenQ", name: "ScreenBar Halo 2", price: "¥26,588", image: "/shop/screenbar-halo-2.webp", imageCredit: "BenQ公式製品画像", fit: "夜の学習で、画面と手元の明るさの差に目が疲れてしまう", reason: "画面へ映り込まないよう手元を照らすフロントライトと、背面を照らすバックライトで、画面と部屋の明暗差を小さくできます。机に置くライトと違い、場所を取りません。", checks: ["モニターの厚さ0.43〜6cm", "湾曲モニターの曲率", "USB Type-C給電"], officialUrl: "https://www.benq.com/ja-jp/lighting/monitor-light/screenbar-halo-2.html", amazon: amazonDp("B0DK59YKRS"), rakuten: "https://a.r10.to/hReWPq" },
  // ---- 集中を続ける ----
  { id: "loop-quiet-2", category: "focus", maker: "Loop", name: "Loop Quiet 2", price: "¥1,691", image: "/shop/loop-quiet-2.webp", imageCredit: "Loop公式製品画像", fit: "家族の生活音や外の騒音で、読む・解くに集中できない", reason: "SNR 24dBの耳栓で周囲の音量だけを下げ、勉強に向かう静けさを作ります。柔らかいシリコン製で、長時間つけても耳が痛くなりにくい設計です。", checks: ["付属4サイズの合う大きさ", "完全な無音にはならない", "返品保証の条件"], officialUrl: "https://www.loopearplugs.jp/products/quiet", amazon: amazonDp("B0D3V61JC8"), rakuten: "https://a.r10.to/hPPL5c" },
  { id: "kitchen-safe-xl", category: "focus", maker: "Kitchen Safe", name: "タイムロッキングコンテナ XL", price: "¥4,580", image: "/shop/kitchen-safe-xl.webp", imageCredit: "Kitchen Safe公式製品画像", fit: "勉強中ついスマホを触ってしまうのを、意志ではなく仕組みで止めたい", reason: "設定した時間が来るまで開かない箱にスマホを入れます。誘惑を我慢するのではなく、物理的に遠ざけるための道具です。", checks: ["スマホが入るサイズか", "タイマーは最長10日", "単3電池2本で駆動"], officialUrl: "https://www.kitchensafe.com/products/kitchensafe-xl", amazon: amazonDp("B00UY0TS9A"), rakuten: "https://a.r10.to/hPiK5d" },
  { id: "jabra-speak2-55", category: "desk", maker: "Jabra（GN）", name: "Jabra Speak2 55", price: "¥18,860", image: "/shop/jabra-speak2-55.webp", imageCredit: "Jabra公式製品画像", fit: "オンライン会議やオンライン講座で、相手の声も自分の声もはっきり届けたい", reason: "50mmフルレンジスピーカーとノイズキャンセル付きビームフォーミングマイク4本を備えたスピーカーフォンです。声の大きさをそろえる機能とフルデュプレックスで、聞き取りと発言のしやすさを机の上で完結させます。", checks: ["USB-C／USB-A両対応ケーブル", "バッテリー最長12時間", "Microsoft Teams・Zoomに対応"], officialUrl: "https://www.jabra.com/ja-jp/business/speakerphones/jabra-speak-series/jabra-speak2-55", amazon: amazonDp("B0BWKDDXTR"), rakuten: rakutenSearchUrl("Jabra Speak2 55") },
  { id: "elgato-wave-3", category: "screen", maker: "Elgato", name: "Elgato Wave:3", price: "¥21,304", image: "/shop/elgato-wave-3.webp", imageCredit: "Elgato公式製品画像", fit: "勉強の配信や録画、オンライン発表で声をきれいに残したい", reason: "コンデンサーマイクに音声処理を内蔵し、Clipguard 2.0が大きな声でも音割れを抑えます。無料のWave Linkでアプリごとの音量をまとめられ、録画と配信の音まわりを1本に寄せられます。", checks: ["USB-C接続", "タップミュートとヘッドホン端子", "Auto Gainで入力調整を補助"], officialUrl: "https://www.elgato.com/jp/ja/p/wave-3", amazon: amazonDp("B0GQRSQ86L"), rakuten: rakutenSearchUrl("Elgato Wave:3") },
  { id: "tourbox-elite-plus", category: "screen", maker: "TourBox", name: "TourBox Elite Plus", price: "¥28,670", image: "/shop/tourbox-elite-plus.webp", imageCredit: "TourBox公式製品画像", fit: "動画編集やイラスト制作の操作を左手に寄せて、作業を速くしたい", reason: "ダイヤルとホイール、ボタンを左手で操作するコンソールです。Premiere ProやPhotoshop、CLIP STUDIO PAINTなどの初期プリセットがあり、ショートカットの行き来を減らして編集に集中できます。", checks: ["iPadOS・Android・macOS・Windowsに対応", "DaVinci ResolveやAfter Effectsにも対応", "BluetoothとUSB-Cの両対応"], officialUrl: "https://www.tourboxtech.com/jp/", amazon: amazonDp("B0DR2MHF2L"), rakuten: rakutenSearchUrl("TourBox Elite Plus") },
  { id: "caldigit-ts4", category: "screen", maker: "CalDigit", name: "CalDigit TS4", price: "¥91,300", image: "/shop/caldigit-ts4.webp", imageCredit: "CalDigit公式製品画像", fit: "ノートPC1台にモニターや周辺機器をまとめ、机の配線を1本に寄せたい", reason: "18ポートのThunderbolt 4ドックです。98W給電と2.5GbE、SD／microSDリーダーを備え、ケーブルの抜き差しを減らして学習デスクの切り替えを速くします。", checks: ["Thunderbolt 4ポート×3", "USB 10Gb/s×8", "DisplayPort 1.4と98W給電"], officialUrl: "https://www.caldigit.com/thunderbolt-station-4/", amazon: amazonDp("B09GJRPQPW"), rakuten: rakutenSearchUrl("CalDigit TS4") },
  { id: "kingjim-visual-bar-timer", category: "focus", maker: "キングジム", name: "キングジム ビジュアルバータイマー VBT10（シロ）", price: "¥1,878", image: "https://m.media-amazon.com/images/I/51-+u8jjByL._AC_SL1000_.jpg", imageCredit: "Amazon.co.jpの商品画像", fit: "時間を区切って、資格や語学の勉強を続けるリズムを作りたい", reason: "横方向の大きな目盛り20個が減っていくことで残り時間を見せるタイマーです。リピート計測モードで作業と休憩を繰り返せるため、区切り学習にそのまま使えます。文具メーカー4社の共同調査（2025年11月発表）で「勉強はかどり文具」に選ばれました。", checks: ["カウントダウンは最大99分50秒", "消音切替とマグネット付き", "単4形電池2本（別売）"], officialUrl: "https://www.kingjim.co.jp/sp/vbt10", amazon: amazonDp("B0CWR2368W"), rakuten: rakutenSearchUrl("キングジム ビジュアルバータイマー VBT10") },
  { id: "book-genai-passport-official", category: "license", maker: "翔泳社", name: "AXリテラシー教科書 生成AIパスポート 公式テキスト 2027年版", price: "定価 ¥2,090", fit: "生成AIパスポートを、発行団体の公式テキストで押さえたい", reason: "資格の発行団体GUGAが執筆した唯一の公式テキストで、2027年版シラバスに対応します。教科書＆問題集と組み合わせる前の土台として選びます。", checks: ["2027年版シラバス対応", "GUGA執筆の公式テキスト", "A5判・296ページ"], guide: { href: "/guide/genai-passport/", title: "生成AIパスポートのロードマップ" }, amazon: amazonDp("4798198080"), rakuten: rakutenSearchUrl("9784798198088") },
  { id: "book-zukai-genai", category: "ai-prog", maker: "インプレス", name: "図解でスッキリ 生成AIのきほんとしくみ", price: "定価 ¥1,980", fit: "生成AIの仕組みを、図解で一通り押さえてから使い始めたい", reason: "岩田宇史 著、広木大地 監修。248ページを図解中心に進め、生成AIの仕組みの全体像を短時間でつかみます。", checks: ["図解中心の248ページ", "広木大地が監修", "A5判"], guide: { href: "/guide/generative-ai/", title: "生成AIの始め方ガイド" }, amazon: amazonDp("4295024899"), rakuten: rakutenSearchUrl("9784295024897") },
  { id: "book-claude-taizen", category: "ai-prog", maker: "日経BP", name: "Claude活用大全 AIと共に学び働き遊ぶ実践ガイド", price: "定価 ¥2,860", fit: "Claudeを学びと仕事に使い倒すための実践例をまとめて読みたい", reason: "アクセンチュアのAnthropicビジネスグループが編集した実践ガイドです。学び・働き・遊びの用途別に、Claudeの使い方を整理しています。", checks: ["アクセンチュアが編集", "用途別の実践ガイド", "2026年8月発行"], guide: { href: "/guide/claude/", title: "Claudeのロードマップ" }, amazon: amazonDp("4296071610"), rakuten: rakutenSearchUrl("9784296071616") },
  { id: "book-gemini-kyokasho", category: "ai-prog", maker: "SBクリエイティブ", name: "この1冊でしっかりわかる Geminiの教科書", price: "定価 ¥2,310", fit: "Geminiを基礎から順に覚えて、調べ物と文章作成に使いたい", reason: "佐倉井理冴 著。240ページでGeminiの基本操作と活用を1冊にまとめています。", checks: ["240ページ", "2025年12月発行", "紙か電子書籍か"], guide: { href: "/guide/gemini/", title: "Geminiのロードマップ" }, amazon: amazonDp("4815637660"), rakuten: rakutenSearchUrl("9784815637668") },
  { id: "book-lmstudio", category: "ai-prog", maker: "翔泳社", name: "LM StudioでつくるローカルLLM入門", price: "定価 ¥2,640", fit: "自分のPCでLLMを動かして、仕組みから学びたい", reason: "武井一巳 著。LM StudioでローカルLLMを動かし、課金なしで試しながら仕組みを理解します。データを外に出さない実験環境の作り方も学べます。", checks: ["LM Studioの操作を追える", "ローカル実行で試せる", "2026年8月発行"], guide: { href: "/genre/ai/", title: "AI動画" }, amazon: amazonDp("4798197963"), rakuten: rakutenSearchUrl("9784798197968") },

];

// manapi編集部のいちおし（4点）。理由は本の事実（何を扱うか・版と発行年・本サイトのどの記事テーマと対応するか）だけで書く。
export const shopPicks: { id: string; reason: string }[] = [
  { id: "chatgpt-copilot-textbook", reason: "2026年4月発行の改訂第2版。ChatGPTとCopilotの2つを1冊で扱い、本サイトの「生成AI」ジャンルと同じテーマです。" },
  { id: "pavlov-boki3-2026", reason: "2026年度版で、テキストと問題集が1冊。日商簿記3級の8週間プラン（無料動画18本）と並べて使えます。" },
  { id: "kin-no-phrase", reason: "2026年1月発行の増補改訂版のTOEIC L&R単語集。TOEICのロードマップ（無料動画11本）と同じテーマです。" },
  { id: "todai-data-scientist", reason: "2019年3月発行で、副題は「Pythonで手を動かして学ぶデータ分析」。本サイトの「データ分析・DX」ジャンルと同じテーマです。" }
];
