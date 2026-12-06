import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

const contactTitle = "お問い合わせ | Manapick";
// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実だけ。
const contactDescriptionLead =
  "掲載動画の削除要請、権利に関する連絡、内容修正の依頼、広告・PR掲載のご相談を受け付けるManapickのお問い合わせページです。";
const contactDescription = fitMetaDescription(
  contactDescriptionLead,
  [
    "返信が必要な内容には3営業日以内を目安に返信します。",
    "メールは contact@manapick.app でも受け付けます。",
    "権利者から削除要請を受けた場合は内容を確認し、速やかに掲載を見直します。",
    "内容を確認し、必要に応じて掲載内容を更新します。"
  ]
);

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: {
    canonical: absoluteUrl("/contact/")
  },
  openGraph: {
    title: contactTitle,
    description: contactDescription,
    url: absoluteUrl("/contact/"),
    type: "article",
    images: [{ url: absoluteUrl("/brand/ogp-manapick.png"), width: 1200, height: 630, alt: "Manapick - 学び直しを、最短ルートに。" }]
  },
  twitter: {
    card: "summary",
    site: "@manapick_app",
    title: contactTitle,
    description: contactDescription
  }
};

export default function ContactPage() {
  return (
    <PolicyPage
      title="お問い合わせ"
      lead="掲載動画の削除要請、権利に関するご連絡、内容修正のご依頼、広告・PR掲載のご相談は、下記フォームより受け付けています。"
      sections={[
        {
          heading: "削除要請",
          body: "掲載動画の権利者または関係者から削除要請を受けた場合、内容を確認したうえで速やかに掲載の見直しを行います。"
        },
        {
          heading: "連絡方法",
          body: "動画URL、該当箇所、修正または削除をご希望の理由を分かる範囲でお知らせください。内容を確認し、必要に応じて掲載内容を更新します。"
        },
        {
          heading: "広告・PR掲載のご相談",
          body: (
            <>
              企業・個人の皆さまからの広告掲載、PR、タイアップのご相談も受け付けています。ご希望の内容をフォームからお送りください。内容を確認のうえ、掲載の可否と進め方をご連絡します。メールでのご相談は contact@manapick.app でも受け付けています。メニューと掲載の基準は<a href="/business/">法人向けメニュー</a>にまとめています。
            </>
          )
        }
      ]}
    >
      <section className="rounded-lg border border-ink/10 bg-white p-5 shadow-card">
        <h2 className="text-xl font-black">お問い合わせフォーム</h2>
        <p className="mt-3 leading-8 text-ink/76">
          ご連絡は、フォームからお送りください。返信が必要な内容には、3営業日以内を目安に返信いたします。
        </p>
        <a
          className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-black text-white shadow-button transition duration-200 ease-[var(--ease-standard)] hover:bg-primaryInk focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          href="https://forms.gle/peNeHJf7paQw7Bqu8"
          target="_blank"
          rel="noopener"
        >
          お問い合わせフォームを開く
        </a>
      </section>
    </PolicyPage>
  );
}
