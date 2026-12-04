import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { absoluteUrl } from "@/lib/manapick";
import Phrase from "@/components/Phrase";
import TrackedPrLink from "@/components/TrackedPrLink";

const title = "manapi商店 | 学びとAI作業を続けやすくする16の定番";
const description = "学習動画やAI作業を続けやすくする実在商品を、姿勢・画面・操作・ローカルAIの用途別に1商品ずつ紹介します。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/shop/") },
  openGraph: { title, description, url: absoluteUrl("/shop/"), type: "website", images: [{ url: absoluteUrl("/brand/ogp-manapick.png"), width: 1200, height: 630, alt: "Manapick - 学び直しを、最短ルートに。" }] },
  twitter: { card: "summary", title, description }
};

type ShopProduct = { id: string; category: string; maker: string; name: string; image: string; fit: string; reason: string; checks: string[]; officialUrl: string; amazon: string; rakuten?: string };

const products: ShopProduct[] = [
  { id: "flexispot-e7", category: "姿勢・デスク", maker: "FLEXISPOT", name: "FLEXISPOT E7", image: "/shop/flexispot-e7.webp", fit: "学習やAI作業が長く、座り続ける時間を区切りたい", reason: "動画を見て手を動かす日は、姿勢を変えるだけで区切りを作れます。昇降を『次の章へ進む合図』として使える一台です。", checks: ["天板サイズ", "身長に合う昇降範囲", "搬入と組み立て"], officialUrl: "https://www.flexispot.jp/standing-desk-E7-family", amazon: "https://www.amazon.co.jp/dp/B09DPLML58?tag=saunastampral-22", rakuten: "https://a.r10.to/TCH3i8" },
  { id: "ergotron-lx-pro", category: "姿勢・デスク", maker: "ERGOTRON", name: "ERGOTRON LX Pro", image: "/shop/ergotron-lx-pro.webp", fit: "講義画面とノートを見比べても、首と机を窮屈にしたくない", reason: "画面の位置を動かせると、動画を見る時間とノートを書く時間で姿勢を切り替えられます。机上も空き、教材を広げやすくなります。", checks: ["画面重量1.8〜10kg", "VESA規格", "天板の厚さ"], officialUrl: "https://www.ergotron.com/ja-jp/%E8%A3%BD%E5%93%81/%E8%A3%BD%E5%93%81%E8%A9%B3%E7%B4%B0/45-695", amazon: "https://www.amazon.co.jp/s?k=ERGOTRON+LX+Pro+45-695-292&tag=saunastampral-22", rakuten: "https://a.r10.to/h8PDHs" },
  { id: "dell-u3225qe", category: "学ぶ・作る", maker: "Dell", name: "Dell U3225QE", image: "/shop/dell-u3225qe.webp", fit: "講義、資料、AIの回答を同時に開いて往復を減らしたい", reason: "31.5インチ4Kの広さは、動画だけを大きくするためではなく、根拠と自分のノートを同時に残すために使えます。", checks: ["視聴距離と机幅", "PCの映像出力", "必要な接続端子"], officialUrl: "https://www.dell.com/ja-jp/shop/u3225qe-monitor/apd/210-BQMM/monitors-monitor-accessories", amazon: "https://www.amazon.co.jp/dp/B0F1FNY9YS?tag=saunastampral-22", rakuten: "https://a.r10.to/hPoob0" },
  { id: "stream-deck-neo", category: "学ぶ・作る", maker: "Elgato", name: "Stream Deck Neo", image: "/shop/stream-deck-neo.webp", fit: "教材、タイマー、ノート、AIを開く順番を毎回考えたくない", reason: "8個のキーに学習開始の操作をまとめれば、準備の面倒を減らせます。学ぶ内容ではなく、始めるまでの摩擦を小さくする道具です。", checks: ["対応OS", "USB-C接続", "短縮したい操作を3つ決める"], officialUrl: "https://www.elgato.com/jp/ja/p/stream-deck-neo", amazon: "https://www.amazon.co.jp/dp/B0CWL3V6R8?tag=saunastampral-22", rakuten: "https://a.r10.to/h5Pk7Z" },
  { id: "mac-mini-m6", category: "AI・プログラミング", maker: "Apple", name: "Mac mini M6", image: "/shop/mac-mini-m6.webp", fit: "PythonやローカルAIを、机を圧迫しない常設環境で学びたい", reason: "小さく置けて、開発環境を毎回片づけずに済みます。ローカルAIはモデルごとに必要メモリが違うため、用途を決めてから構成を選びます。", checks: ["必要メモリ", "保存容量", "画面と入力機器は別途"], officialUrl: "https://www.apple.com/jp/mac-mini/specs/", amazon: "https://www.amazon.co.jp/dp/B0HGH1RV1L?tag=saunastampral-22", rakuten: "https://a.r10.to/hPnaGE" },
  { id: "raspberry-pi-5", category: "AI・プログラミング", maker: "Raspberry Pi", name: "Raspberry Pi 5", image: "/shop/raspberry-pi-5.webp", fit: "Python、センサー、軽量AIを完成品ではなく仕組みから学びたい", reason: "小さな自動化を組む過程そのものが教材になります。大規模LLM用PCではなく、AIと現実の機器をつなぐ実験機として選びます。", checks: ["電源・冷却・保存媒体", "国内流通品", "大規模LLM向けではない"], officialUrl: "https://www.raspberrypi.com/products/raspberry-pi-5/", amazon: "https://www.amazon.co.jp/dp/B0CRJDHRVP?tag=saunastampral-22" },
  { id: "screenbar-halo-2", category: "姿勢・デスク", maker: "BenQ", name: "ScreenBar Halo 2", image: "/shop/screenbar-halo-2.webp", fit: "夜の学習で、画面と手元の明るさの差に目が疲れてしまう", reason: "画面へ映り込まないよう手元を照らすフロントライトと、背面を照らすバックライトで、画面と部屋の明暗差を小さくできます。机に置くライトと違い、場所を取りません。", checks: ["モニターの厚さ0.43〜6cm", "湾曲モニターの曲率", "USB Type-C給電"], officialUrl: "https://www.benq.com/ja-jp/lighting/monitor-light/screenbar-halo-2.html", amazon: "https://www.amazon.co.jp/dp/B0DK59YKRS?tag=saunastampral-22", rakuten: "https://a.r10.to/hReWPq" },
  { id: "scansnap-ix1600", category: "学ぶ・作る", maker: "PFU", name: "ScanSnap iX1600", image: "/shop/scansnap-ix1600.webp", fit: "紙の教材やプリント、過去問をデータ化して検索できるようにしたい", reason: "毎分40枚の両面スキャンで、教材の山をまとめてPDFにできます。紙のままでは探せない過去の教材が、検索して呼び出せる資料に変わります。", checks: ["置き場所の幅と奥行き", "Wi-FiかUSBか", "検索できるPDFの設定"], officialUrl: "https://www.pfu.ricoh.com/global/scanners/scansnap/ix1600/index.html", amazon: "https://www.amazon.co.jp/dp/B0C23XW1T9?tag=saunastampral-22", rakuten: "https://a.r10.to/hghM5I" },
  { id: "boox-note-air5-c", category: "学ぶ・作る", maker: "BOOX", name: "BOOX Note Air5 C", image: "/shop/boox-note-air5-c.webp", fit: "教材のPDFへの書き込みと読書を、目に負担の少ない画面で一台にまとめたい", reason: "カラー電子ペーパーに付属ペンで書き込めて、Androidのアプリも使えます。液晶の光で目が疲れる人の、読む・書く専用機です。", checks: ["使いたい読書アプリの対応", "ペンとカバーの要否", "国内正規代理店品か"], officialUrl: "https://sktgroup.co.jp/boox-noteair5c/", amazon: "https://www.amazon.co.jp/dp/B0FT8CTF76?tag=saunastampral-22", rakuten: "https://a.r10.to/h5ZmkT" },
  { id: "plaud-note", category: "学ぶ・作る", maker: "PLAUD", name: "PLAUD Note", image: "/shop/plaud-note.webp", fit: "講義や勉強会の音声を、聞き返すのではなく文字で復習したい", reason: "カード型のレコーダーが録音し、AIが文字起こしと要約まで行います。復習が、録音の聞き直しからテキストの検索に変わります。", checks: ["無料の文字起こしは月300分まで", "録音の同意とマナー", "使うスマホとの対応"], officialUrl: "https://jp.plaud.ai/products/plaud-note-ai-voice-recorder", amazon: "https://www.amazon.co.jp/dp/B0F3X9VSBZ?tag=saunastampral-22", rakuten: "https://a.r10.to/hYqu5B" },
  { id: "mx-master-4", category: "学ぶ・作る", maker: "Logicool", name: "MX Master 4", image: "/shop/mx-master-4.webp", fit: "資料とブラウザとAIを行き来するマウス操作を、もっと速くしたい", reason: "1秒に1000行の高速スクロールと、よく使う操作を呼び出す触覚パネルで、長い資料の往復と操作の手数を減らせます。約6年ぶりに刷新された現行モデルです。", checks: ["手の大きさとの相性", "Bluetoothかレシーバーか", "対応OS"], officialUrl: "https://www.logicool.co.jp/ja-jp/products/mice/mx-master-4.html", amazon: "https://www.amazon.co.jp/dp/B0FR8M3WS8?tag=saunastampral-22", rakuten: "https://a.r10.to/hYxe8W" },
  { id: "pomera-dm250", category: "学ぶ・作る", maker: "キングジム", name: "ポメラ DM250", image: "/shop/pomera-dm250.webp", fit: "通知に邪魔されず、文章を書く練習だけに集中したい", reason: "テキスト入力専用の道具で、開けばすぐ書けます。学んだ内容の要約や感想を書くアウトプットの練習に、余計な機能がないことが効きます。", checks: ["キーピッチ17mm", "スマホ・PCへの転送方法", "駆動は約24時間"], officialUrl: "https://www.kingjim.co.jp/pomera/dm250/", amazon: "https://www.amazon.co.jp/dp/B0B5ZSJ1WW?tag=saunastampral-22", rakuten: "https://a.r10.to/h5wEtv" },
  { id: "jetson-orin-nano-super", category: "AI・プログラミング", maker: "NVIDIA", name: "Jetson Orin Nano Super", image: "/shop/jetson-orin-nano-super.webp", fit: "Raspberry Piの次に、GPUで動く本格的なAIの実験をしたい", reason: "67 TOPSの演算性能で、画像認識や生成AIのモデルを手元の基板で動かせます。クラウドのAIを使う側から、AIを動かす側へ進む一台です。", checks: ["電源と保存媒体（microSD・NVMe）", "対応するJetPackの版", "放熱と置き場所"], officialUrl: "https://www.nvidia.com/ja-jp/autonomous-machines/embedded-systems/jetson-orin/nano-super-developer-kit/", amazon: "https://www.amazon.co.jp/dp/B0BZJTQ5YP?tag=saunastampral-22" },
  { id: "exword-xd-sa6500", category: "語学", maker: "CASIO", name: "EX-word XD-SA6500", image: "/shop/exword-xd-sa6500.webp", fit: "英語と国語を、スマホの通知に邪魔されず腰を据えて調べたい", reason: "国語・英語・教養の160コンテンツを収録した生活・教養モデルです。動画で学んだ言葉をその場で引く習慣が、専用機だと続きます。", checks: ["収録辞書の顔ぶれ", "単3電池2本で駆動", "本体カラーは3色"], officialUrl: "https://www.casio.com/jp/exword/product.XD-SA6500GD/", amazon: "https://www.amazon.co.jp/dp/B0F4X4R9HC?tag=saunastampral-22", rakuten: "https://a.r10.to/h5yIuC" },
  { id: "loop-quiet-2", category: "集中・勉強グッズ", maker: "Loop", name: "Loop Quiet 2", image: "/shop/loop-quiet-2.webp", fit: "家族の生活音や外の騒音で、読む・解くに集中できない", reason: "SNR 24dBの耳栓で周囲の音量だけを下げ、勉強に向かう静けさを作ります。柔らかいシリコン製で、長時間つけても耳が痛くなりにくい設計です。", checks: ["付属4サイズの合う大きさ", "完全な無音にはならない", "返品保証の条件"], officialUrl: "https://www.loopearplugs.jp/products/quiet", amazon: "https://www.amazon.co.jp/dp/B0D3V61JC8?tag=saunastampral-22", rakuten: "https://a.r10.to/hPPL5c" },
  { id: "kitchen-safe-xl", category: "集中・勉強グッズ", maker: "Kitchen Safe", name: "タイムロッキングコンテナ XL", image: "/shop/kitchen-safe-xl.webp", fit: "勉強中ついスマホを触ってしまうのを、意志ではなく仕組みで止めたい", reason: "設定した時間が来るまで開かない箱にスマホを入れます。誘惑を我慢するのではなく、物理的に遠ざけるための道具です。", checks: ["スマホが入るサイズか", "タイマーは最長10日", "単3電池2本で駆動"], officialUrl: "https://www.kitchensafe.com/products/kitchensafe-xl", amazon: "https://www.amazon.co.jp/dp/B00UY0TS9A?tag=saunastampral-22", rakuten: "https://a.r10.to/hPiK5d" }
] as const;

const categories = Array.from(new Set(products.map((product) => product.category)));
const imageCredits: Record<(typeof products)[number]["id"], string> = {
  "flexispot-e7": "FLEXISPOT公式製品画像",
  "ergotron-lx-pro": "Ergotron公式資料",
  "dell-u3225qe": "Dell公式製品画像",
  "stream-deck-neo": "Elgato公式製品画像",
  "mac-mini-m6": "Apple公式製品画像",
  "raspberry-pi-5": "SimonWaldherr / Wikimedia Commons (CC BY-SA)",
  "screenbar-halo-2": "BenQ公式製品画像",
  "scansnap-ix1600": "PFU公式製品画像",
  "boox-note-air5-c": "BOOX公式製品画像",
  "plaud-note": "PLAUD公式製品画像",
  "mx-master-4": "Logicool公式製品画像",
  "pomera-dm250": "キングジム公式製品画像",
  "jetson-orin-nano-super": "NVIDIA公式製品画像",
  "exword-xd-sa6500": "CASIO公式製品画像",
  "loop-quiet-2": "Loop公式製品画像",
  "kitchen-safe-xl": "Kitchen Safe公式製品画像"
};

export default function ShopPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: absoluteUrl("/shop/"),
    mainEntity: { "@type": "ItemList", numberOfItems: products.length, itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: product.name, url: absoluteUrl(`/shop/#${product.id}`) })) }
  };

  return (
    <main className="mp-shop-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="mp-shop-topbar google-anno-skip"><Link href="/" aria-label="Manapickトップへ"><BrandLogo /></Link><Link href="/">学習動画へ戻る</Link></header>
      <nav className="mp-shop-breadcrumbs" aria-label="パンくず"><Link href="/">トップ</Link><span>/</span><span>manapi商店</span></nav>
      <header className="mp-shop-hero">
        <span aria-hidden="true">MP</span>
        <div><p>PR / MANAPI SHOP</p><h1><Phrase>manapi商店</Phrase></h1><strong><Phrase>学ぶ前に買うのではなく、続かない理由が道具にあるときだけ。</Phrase></strong><p>16商品に絞り、学習とAI作業のどこで役立つか、買う前に何を見るかを整理しました。</p></div>
      </header>

      <nav className="mp-shop-network" aria-label="3サイトのmanapi商店">
        <span aria-current="page"><strong>学ぶ</strong><small>manapick</small></span>
        <a href="https://ai.manapick.app/shop/" target="_blank" rel="noopener"><strong>AIを選ぶ</strong><small>manapick AI</small></a>
        <a href="https://license.manapick.app/shop/" target="_blank" rel="noopener"><strong>資格を選ぶ</strong><small>manapick license</small></a>
      </nav>

      <section className="mp-shop-policy" aria-label="掲載基準"><strong>掲載基準</strong><span>✓ 1用途1商品</span><span>✓ 公式仕様を確認</span><span>✓ 価格・在庫を断定しない</span></section>
      <nav className="mp-shop-categories" aria-label="商品カテゴリ">{categories.map((category) => <a href={`#category-${category}`} key={category}>{category}</a>)}</nav>

      {categories.map((category) => (
        <section className="mp-shop-section" id={`category-${category}`} key={category}>
          <p className="mp-shop-eyebrow">ONE PICK FOR ONE JOB</p><h2>{category}</h2>
          <div className="mp-shop-grid">
            {products.filter((product) => product.category === category).map((product) => (
              <article className="mp-shop-card" id={product.id} key={product.id}>
                <figure className="mp-shop-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={`${product.name}の製品画像`} width={900} height={560} loading="lazy" />
                  <figcaption>{imageCredits[product.id]}</figcaption>
                </figure>
                <div><p className="mp-shop-maker"><span>PR案内</span>{product.maker}</p><h3>{product.name}</h3><p className="mp-shop-fit"><strong>向いている人</strong>{product.fit}</p><p>{product.reason}</p><ul>{product.checks.map((check) => <li key={check}>{check}</li>)}</ul><div className="mp-shop-actions"><TrackedPrLink genre="shop" kind="product" label={product.name} placement="shop-card" store="amazon" href={product.amazon}>Amazonで見る <span aria-hidden="true">↗</span></TrackedPrLink>{product.rakuten ? <TrackedPrLink genre="shop" kind="product" label={product.name} placement="shop-card" store="rakuten" href={product.rakuten}>楽天で見る <span aria-hidden="true">↗</span></TrackedPrLink> : null}<a href={product.officialUrl} target="_blank" rel="noopener noreferrer">公式仕様 <span aria-hidden="true">↗</span></a></div></div>
              </article>
            ))}
          </div>
        </section>
      ))}
      <p className="mp-shop-disclosure">移動先のmanapick AIには広告（アフィリエイト）リンクが含まれます。価格・在庫・販売元・返品条件は購入先でご確認ください。掲載順は報酬額ではなく、学習と作業への対応関係で決めています。</p>
    </main>
  );
}
