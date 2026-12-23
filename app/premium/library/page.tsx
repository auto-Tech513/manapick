import type { Metadata } from "next";
import AdFreeScreen from "@/components/AdFreeScreen";
import PolicyPage from "@/components/PolicyPage";
import { absoluteUrl } from "@/lib/manapick";
import PremiumLibrary from "../_components/PremiumLibrary";
import { PRODUCT_NAMES } from "../_lib/products";

// 購入者ページの「器」（rev2-1206 段階3。ai の app/premium/library/page.tsx と同じ役割）。
// - 本文を含まない静的なページ。本文は購入者配信の Worker（premium-api.manapick.app）から Cookie つきで取る。
// - 検索に出さない（noindex・サイトマップに載せない）。広告を置かない（AdFreeScreen：AdSense の読み込みをしない）。
// - GA4 は全ページ共通の読み込み（app/layout.tsx）のまま。
const TITLE = "購入者ページ | Manapick";
const DESC = "Manapickの有料コンテンツの購入者向けページです。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { url: absoluteUrl("/premium/library/") },
  alternates: { canonical: absoluteUrl("/premium/library/") },
  robots: { index: false, follow: false }
};

export default function PremiumLibraryPage() {
  return (
    <>
      <AdFreeScreen />
      <PolicyPage
        title="購入者ページ"
        lead="購入した有料コンテンツを読むページです。このページに広告はありません。"
        sections={[
          {
            heading: "開き方",
            body: "購入した直後は、この端末でそのまま開けます。別の端末では、購入時のメールのリンクか、下の「メールのリンクで開く」から開いてください。ログインは30日間続きます。"
          }
        ]}
      >
        <PremiumLibrary names={PRODUCT_NAMES} />
        <section className="mt-8 border-t border-ink/10 pt-5">
          <h2 className="text-xl font-black">購入・返金・領収書について</h2>
          <p className="mt-3 leading-8">
            購入した内容・返金・領収書についての質問は、購入時のメールアドレスを添えて
            <a className="font-black text-primary" href="/contact/">お問い合わせ</a>
            ください。
          </p>
        </section>
      </PolicyPage>
    </>
  );
}
