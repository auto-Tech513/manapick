import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

// 法人向けメニュー（rev2-1206 段階4、オーナー指示 2026-12-06 15:50・回答 18:0x）。
// ai の /business/ と同じ役割の窓口。料金欄は出さない（JSON-LD にも price・offers を出さない）。成果報酬は載せない。
// 問い合わせは既存のフォーム（種別「広告・PR・掲載連携」）。このページに AdSense の手動枠は置かない。
const businessTitle = "法人向けメニュー | Manapick";
const CONTACT_FORM_URL = "https://forms.gle/peNeHJf7paQw7Bqu8";

const menus = [
  {
    heading: "広告バナー",
    body: "教材・講座・学習サービスのバナーを、「PR」の表示つきで掲載します。掲載する場所はご相談のうえで決めます。"
  },
  {
    heading: "教材・講座の紹介ページ（PR）",
    body: "教材・講座の対象者、料金、注意点、公式リンクを整理したPRページを作ります。動画の採点とは別のページで、採点には反映しません。"
  },
  {
    heading: "タイアップ記事（PR）",
    body: "学び方や教材の使い方を紹介する記事を、PR表記つきで作ります。"
  }
];

// 掲載の基準（rev2-1206 E/00_共通 §3 の C1〜C6・C8 を本家の評価の名前に置き換えた文。/affiliate/ の既存文と矛盾させない）
const policies = [
  {
    heading: "採点と順位",
    body: "掲載料・紹介料で、動画の採点やランキングの順位、動画の紹介の結論・分量は変えません。広告・PR・提供資料・紹介料が関係する場合は、読者に分かる位置で「PR」「広告」と表示し、リンクには rel 属性 sponsored・nofollow・noopener を付けます。"
  },
  {
    heading: "表現とリンク先",
    body: "根拠のない「限定」「人気」の表示、読者を急がせる表現、当たり外れで気を引く演出は使いません。成果や効果を断定する表現も使いません。リンク先は公式ページまたは資料ページに限ります。"
  },
  {
    heading: "お引き受けの範囲",
    body: "ご相談をいただいても、掲載をお約束するものではありません。掲載できない内容はお引き受けしません。広告は、記事本文の段落の間、図表やカードの内側、ボタンやメニューのすぐ隣には置きません。"
  }
];

// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実だけ。
const businessDescription = fitMetaDescription(
  "教材・講座・学習サービスを提供する企業・個人の皆さまに向けた、Manapickの広告掲載・PRのご相談窓口です。広告バナー、教材・講座の紹介ページ、タイアップ記事のご相談を受け付けます。",
  [
    "料金はご相談への返信でご案内します。",
    "掲載料・紹介料で、動画の採点やランキングの順位は変えません。",
    "ご相談をいただいても、掲載をお約束するものではありません。"
  ]
);

export const metadata: Metadata = {
  title: businessTitle,
  description: businessDescription,
  alternates: {
    canonical: absoluteUrl("/business/")
  },
  openGraph: {
    title: businessTitle,
    description: businessDescription,
    url: absoluteUrl("/business/"),
    type: "article",
    images: [{ url: absoluteUrl("/brand/ogp-manapick.png"), width: 1200, height: 630, alt: "Manapick - 学び直しを、最短ルートに。" }]
  },
  twitter: {
    card: "summary",
    site: "@manapick_app",
    title: businessTitle,
    description: businessDescription
  }
};

// 構造化データ：WebPage と掲載メニューの一覧だけ（価格・offers は出さない）
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": absoluteUrl("/business/#webpage"),
  name: "法人向けメニュー",
  url: absoluteUrl("/business/"),
  description: businessDescription,
  inLanguage: "ja",
  isPartOf: { "@id": absoluteUrl("/#website") },
  publisher: { "@id": absoluteUrl("/#organization") },
  mainEntity: {
    "@type": "ItemList",
    name: "掲載メニュー",
    itemListElement: menus.map((menu, index) => ({ "@type": "ListItem", position: index + 1, name: menu.heading }))
  }
};

export default function BusinessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <PolicyPage
        title="法人向けメニュー"
        lead="教材・講座・学習サービスを提供する企業・個人の皆さまからの、広告掲載・PRのご相談の窓口です。ご相談いただけるメニューと、掲載の基準をまとめています。"
        sections={[
          ...menus,
          { heading: "料金", body: "料金はご相談への返信でご案内します。" },
          ...policies
        ]}
      >
        <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-card">
          <h2 className="text-xl font-black">ご相談の方法</h2>
          <p className="mt-3 leading-8 text-ink/76">
            お問い合わせフォームの種別で「広告・PR・掲載連携」を選び、会社名・サービス名・ご希望のメニューを内容欄にお書きください。内容を確認のうえ、掲載の可否と進め方をご連絡します。
          </p>
          <a
            className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-black text-white shadow-button transition duration-200 ease-[var(--ease-standard)] hover:bg-primaryInk focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
            href={CONTACT_FORM_URL}
            target="_blank"
            rel="noopener"
          >
            お問い合わせフォームを開く
          </a>
        </section>
      </PolicyPage>
    </>
  );
}
