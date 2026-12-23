import type { Metadata } from "next";
import MyPageClient from "@/components/MyPageClient";
import { absoluteUrl } from "@/lib/manapick";
import { fitMetaDescription } from "@/lib/meta-description";

export const metadata: Metadata = {
  title: "マイページ | Manapick",
  description: fitMetaDescription(
    "お使いのブラウザに保存したManapickの学習記録、連続学習日数、あとで見る、ロードマップ進捗を確認できます。ためたポイントの残高、6サイト共通のスタンプラリーの進み具合、姉妹サイトの残高一覧もここで見られます。学びメモの復習、ガイド進捗、ジャンル達成率とバッジもまとめて確認できます。",
    ["登録不要・ログイン不要です。", "ポイントの書き出しと読み込みもこのページで行えます。"]
  ),
  openGraph: { url: absoluteUrl("/my/") },
  alternates: {
    canonical: absoluteUrl("/my/")
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function MyPage() {
  return <MyPageClient />;
}
