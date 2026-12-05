import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

const privacyTitle = "プライバシーポリシー | Manapick";
// meta description を 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実だけ。
const privacyDescriptionLead =
  "ManapickのCookie、アクセス解析、広告配信、アフィリエイトに関する個人情報の扱いを説明します。";
const privacyDescription = fitMetaDescription(
  privacyDescriptionLead,
  [
    "Search Console、GA4、Google AdSense、アフィリエイトサービスを利用します。",
    "第三者配信事業者はCookieで広告を配信することがあり、Googleの広告設定で無効にできます。",
    "目的外利用は行いません。"
  ]
);

export const metadata: Metadata = {
  title: privacyTitle,
  description: privacyDescription,
  alternates: {
    canonical: absoluteUrl("/privacy/")
  },
  openGraph: {
    title: privacyTitle,
    description: privacyDescription,
    url: absoluteUrl("/privacy/"),
    type: "article",
    images: [{ url: absoluteUrl("/brand/ogp-manapick.png"), width: 1200, height: 630, alt: "Manapick - 学び直しを、最短ルートに。" }]
  },
  twitter: {
    card: "summary",
    site: "@manapick_app",
    title: privacyTitle,
    description: privacyDescription
  }
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="プライバシーポリシー"
      lead="Manapickでは、アクセス解析や広告配信のため、必要な範囲でCookie等を利用します。"
      sections={[
        {
          heading: "取得する情報",
          body: "お問い合わせ時の入力内容、アクセス解析で取得される閲覧情報、広告配信に必要なCookie等を取得します。"
        },
        {
          heading: "利用目的",
          body: "お問い合わせ対応、掲載内容の改善、利用状況の把握、広告配信の最適化のために利用します。法令に基づく場合を除き、目的外利用は行いません。"
        },
        {
          heading: "外部サービス",
          body: "Search Console、Google Analytics 4（GA4）、Google AdSenseなどの広告配信サービス、アフィリエイトサービスを利用します。各サービスの規約とプライバシーポリシーに従い、サイト改善や広告配信のために必要な範囲で利用します。"
        },
        {
          heading: "広告配信について",
          body: (
            <>
              当サイトは第三者配信の広告サービス（Google AdSense 等）を利用します。第三者配信事業者（Google
              を含む）はCookieを使用し、ユーザーの過去のアクセス情報に基づいて広告を配信することがあります。ユーザーは
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
                Googleの広告設定
              </a>
              で第三者配信のためのCookie使用を無効にできます。また、
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                www.aboutads.info
              </a>
              で第三者配信事業者のCookieを無効にすることもできます。あわせて、当サイトはAmazonアソシエイト、楽天アフィリエイト、A8.net等のアフィリエイトプログラムに参加します。当サイトは適格販売や申込により収入を得る場合があります。広告やアフィリエイトリンクを掲載する場合は、PR表記など読者が広告と分かる表示を行います。
            </>
          )
        },
        {
          heading: "メールマガジンについて",
          body: "メールマガジンへの登録時に入力されたメールアドレスは、配信サービスKit（Kit, Inc.、米国）のシステムで管理されます。利用目的はメールマガジンの配信のみです。登録時には、確認メールによる二重の同意（ダブルオプトイン）を行います。配信停止は、各メールの末尾にある配信停止リンクからいつでも可能です。"
        },
        {
          heading: "アクセス解析について",
          body: "Manapickでは、サイト改善のためGoogle Analytics 4（GA4）を利用します。GA4はCookieを使用して閲覧状況を集計しますが、個人を直接特定する目的では利用しません。Cookieの利用を望まない場合は、ブラウザ設定でCookieを無効にするか、Google アナリティクス オプトアウト アドオンをご利用ください。"
        }
      ]}
    />
  );
}
