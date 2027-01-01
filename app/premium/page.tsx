/* 自動で配った物。正本は ops/kit/premium（直すときは正本を直して deploy.py） */
import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import AdFreeScreen from "@/components/AdFreeScreen";
import { HONKE_PRODUCTS, paymentLinkFor } from "./_lib/products";
import { PremiumShelf } from "@/components/premium/PremiumShow";
import { viewOf } from "@/components/premium/view";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

export const metadata: Metadata = {
  title: "プレミアム（デジタル教材）| Manapick",
  description: fitMetaDescription(
    "動画で学んだ内容を、問題と手順で定着させる有料教材の一覧。販売中の教材は各100円（税込）で、購入後すぐにブラウザで読めます。見る・共有・スタンプ集めで500ptためるとポイント交換もできます。支払いはStripeの決済ページで行います。",
    ["購入後は購入者ページからいつでも読み直せます。", "返金と特定商取引法に基づく表記は各教材のページに載せています。"]
  ),
  openGraph: { url: absoluteUrl("/premium/") },
  alternates: { canonical: absoluteUrl("/premium/") }
};










/* 見せ方（以下は deploy.py が書く） */
const INDEX = "プレミアム";
const LEAF = "" as string, PATH = "/premium/";
const USE = { site: "honke", points: "/my/#my-points", library: "/premium/library/", refund: <>デジタルの商品のため、原則として返金はできません。開けない・こわれているなどの不具合のときは、直すか、返金で対応します。買ったときのメールアドレスを添えて<a href="/contact/">お問い合わせ</a>ください。</> };
const LEAD = "動画で学んだことを、自分の手で確かめる教材です。解いたり、貼ったりすると、その場で答えが返ってきます。";
const PRODUCTS = HONKE_PRODUCTS.map((p) => ({ view: viewOf(p.slug)!, href: `/premium/${p.slug}/`, selling: Boolean(paymentLinkFor(p.slug)) }));
const FOLDS = [
  { title: "無料で読めるものは、減りませんか", body: <p>無料のページは、これからも登録なし・0円のままです。有料の商品を作るために、無料の内容を減らすことはしません。</p> },
  { title: "買った後は、どこで使えますか", body: <p>支払いが終わると、購入者ページが開きます。別の端末では、買ったときのメールのリンクか、<Link href="/premium/library/">購入者ページ</Link>のログインから開けます（ログインは30日間続きます）。</p> },
  { title: "返金はできますか", body: <p>デジタルの商品のため、原則としてできません。開けない・こわれているなどの不具合のときは、直すか、返金で対応します。<a href="/contact/">お問い合わせ</a>ください。</p> },
  { title: "入れた内容は、どこかに送られますか", body: <p>送りません。答えた記録や書いた文は、使っている端末の中だけに残ります。端末やブラウザを変えると、引きつがれません。</p> }
];

export default function PremiumPage() {
  void PATH;
  return <><AdFreeScreen /><main className="study-plan-page"><header className="knowledge-header google-anno-skip"><Link href="/" aria-label="Manapick トップへ"><BrandLogo compact /></Link><Link className="knowledge-header-link" href="/start/">今日の1本診断</Link></header><nav className="knowledge-breadcrumb" aria-label="パンくず"><Link href="/">ホーム</Link><span aria-hidden="true">›</span>{LEAF ? <><Link href="/premium/">{INDEX}</Link><span aria-hidden="true">›</span><span>{LEAF}</span></> : <span>{INDEX}</span>}</nav><div style={{ maxWidth: 1152, margin: "0 auto", padding: "14px 16px 72px" }}><PremiumShelf use={USE} lead={LEAD} products={PRODUCTS} folds={FOLDS} /></div></main></>;
}
