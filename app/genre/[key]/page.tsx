import BridgeLinks from "@/components/BridgeLinks";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guidePath, guides } from "@/lib/guides";
import AdSlot from "@/components/AdSlot";
import NetworkContextBand from "@/components/NetworkContextBand";
import DurationFilter from "@/components/DurationFilter";
import FoldSection from "@/components/FoldSection";
import {
  absoluteUrl,
  displayChannel,
  genreDisplayName,
  publishedGenreKeys,
  scoreText,
  videoFreshness,
  videoPath,
  videos,
  youtubeThumbnail,
  type Video
} from "@/lib/manapick";
import { MIN_SUB_PAGE_VIDEOS, eligibleSubPagePath, eligibleSubPagesForGenre } from "@/lib/sub-pages";
import GuidePrCard from "@/components/GuidePrCard";
import prLinksData from "@/content/pr-links.json";
import type { GuidePrLink } from "@/lib/pr-links";
import Phrase from "@/components/Phrase";
import TopicMap from "@/components/TopicMap";
import { fitMetaDescription } from "@/lib/meta-description";

const guidePrLinks = prLinksData as Record<string, GuidePrLink[]>;

type GenrePageProps = {
  params: Promise<{ key: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedGenreKeys.map((key) => ({ key }));
}

function genreVideos(key: string): Video[] {
  return videos
    .filter((video) => video.genre === key)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}

const TOP_VIDEO_COUNT = 6;

type VideoGroup = { sub: string; videos: Video[] };

const OTHER_GROUP_LABEL = "その他のトピック";

// サブジャンルごとにまとめる。並びは掲載本数の多い順、同数ならサブジャンル名順。各グループ内はスコア順を保つ。
// 掲載がトピック別ページの基準（MIN_SUB_PAGE_VIDEOS本）に満たないサブジャンルは、折りたたみが細かくなりすぎないよう最後の1グループにまとめる。
function groupVideosBySub(list: Video[]): VideoGroup[] {
  const map = new Map<string, Video[]>();
  for (const video of list) {
    const sub = video.sub || OTHER_GROUP_LABEL;
    const bucket = map.get(sub);
    if (bucket) bucket.push(video);
    else map.set(sub, [video]);
  }
  const groups = Array.from(map, ([sub, videos]) => ({ sub, videos }));
  const major = groups
    .filter((group) => group.videos.length >= MIN_SUB_PAGE_VIDEOS && group.sub !== OTHER_GROUP_LABEL)
    .sort((a, b) => b.videos.length - a.videos.length || a.sub.localeCompare(b.sub, "ja"));
  const minorVideos = list.filter((video) => !major.some((group) => group.sub === (video.sub || OTHER_GROUP_LABEL)));
  return minorVideos.length > 0 ? [...major, { sub: OTHER_GROUP_LABEL, videos: minorVideos }] : major;
}

type ChannelStat = { channel: string; count: number; total: number; scored: number; top: Video };

// 掲載データだけから算出する「掲載本数が多いチャンネル」。チャンネル名が確認できない動画は除く。
function genreChannelStats(list: Video[]): ChannelStat[] {
  const map = new Map<string, ChannelStat>();
  for (const video of list) {
    const channel = displayChannel(video);
    if (!channel) continue;
    const entry = map.get(channel) ?? { channel, count: 0, total: 0, scored: 0, top: video };
    entry.count += 1;
    if (typeof video.score === "number") {
      entry.total += video.score;
      entry.scored += 1;
    }
    if ((video.score ?? -1) > (entry.top.score ?? -1)) entry.top = video;
    map.set(channel, entry);
  }
  const average = (item: ChannelStat) => (item.scored > 0 ? item.total / item.scored : 0);
  return Array.from(map.values())
    .filter((item) => item.count >= 2)
    .sort((a, b) => b.count - a.count || average(b) - average(a) || a.channel.localeCompare(b.channel, "ja"))
    .slice(0, 5);
}

function genreGuideSlug(key: string): string | null {
  const guide = guides.find((item) => item.genre === key);
  return guide ? guide.slug : null;
}

type GenreSeo = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  links: readonly { label: string; href: string; note: string }[];
  faq: readonly { question: string; answer: string }[];
};

function genreSeoFor(key: string, label: string, count: number): GenreSeo {
  const fallback: GenreSeo = {
    title: `${label}の学習動画${count}本｜見る順に厳選・無料 | Manapick`,
    description: `${label}を学び直すための無料YouTube動画を7軸35点で採点し、見る順（ロードマップ）に整理。登録不要・全部無料。`,
    h1: `${label}の学習動画（${count}本）`,
    lead: `${label}を学び直すための無料YouTube動画を、7軸35点で採点して“見る順”に整理しました。登録不要・全部無料です。`,
    links: [],
    faq: []
  };

  const targets: Record<string, GenreSeo> = {
    video: {
      title: "YouTubeサムネイルの作り方が学べる無料動画｜初心者向け | Manapick",
      description: "YouTubeサムネイルの作り方と動画編集を学べる無料動画を厳選。初心者がカット、テロップ、デザインまで順番に学べます。",
      h1: `YouTubeサムネイルの作り方と動画編集の無料動画（${count}本）`,
      lead: "YouTubeサムネイルの作り方を探している人は、画像の作り方だけでなく、動画本編の流れと入口の見せ方を合わせて学ぶと改善しやすくなります。このページでは、動画編集・デザイン・サムネイル制作に関する無料YouTube動画を7軸35点で確認し、初心者が見る順を決めやすいように整理しています。",
      links: [
        { label: "YouTubeサムネイルの作り方を学ぶ動画", href: "/genre/video/%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3/", note: "デザイン・サムネイル制作の動画をまとめて確認" },
        { label: "動画編集ロードマップ", href: "/guide/video-editing/", note: "編集の流れからサムネイルまで順番に学ぶ" }
      ],
      faq: [
        { question: "動画編集は何から学べばいい？", answer: "まず無料の編集ソフトで短い動画を1本完成させ、カット・テロップ・BGMの基本操作を一通り経験するのがおすすめです。その後、エフェクトやサムネイルなど必要な技術を足していくと迷いにくくなります。" },
        { question: "動画編集初心者はサムネイルも同時に学ぶべき？", answer: "最初は短い動画を1本完成させ、次にサムネイルを整える順番がおすすめです。動画内容と入口の見せ方を合わせると、改善点を見つけやすくなります。" },
        { question: "無料ツールだけでも練習できますか？", answer: "できます。CapCutやDaVinci Resolveの無料版から始められます。まずは無料で1本作り、必要になった機能だけ有料ツール（Premiere Pro、After Effectsなど）を検討すれば十分です。" }
      ]
    },
    prog: {
      title: "Pythonは難しい？初心者向け無料動画ロードマップ | Manapick",
      description: "Pythonが難しいと感じる初心者向けに、環境構築・文法・Webアプリまで無料動画を整理。つまずきポイントも確認できます。",
      h1: `Pythonは難しい？プログラミング学習動画（${count}本）`,
      lead: "Pythonは難しいと感じやすい一方で、学ぶ順番を分けると進めやすくなります。最初は環境構築と基本文法を一周し、次にエラーや反復練習、最後に小さなWebアプリや自動化へ進む流れです。このページでは、Pythonを中心にプログラミングの無料YouTube動画を採点し、初心者が迷いやすい入口から順番に見られるよう整理しています。",
      links: [
        { label: "Pythonは難しい？初心者向けロードマップ", href: "/guide/python/", note: "環境構築からFlaskまで無料動画で確認" },
        { label: "Python動画だけを見る", href: "/genre/prog/Python/", note: "Python入門・基礎講座を一覧で比較" }
      ],
      faq: [
        { question: "Pythonは初心者には難しいですか？", answer: "環境構築やエラー文で難しく感じることがあります。ただ、短い動画で全体像を一周してから復習する順番なら、文法暗記だけで進めるより続けやすくなります。" },
        { question: "Pythonは何から勉強するべき？", answer: "まず実行環境と基本文法、その後にデータ処理やWebアプリなど目的別の小さな題材へ進むのがおすすめです。最初から大きなアプリを作ろうとしないほうが安全です。" },
        { question: "エラーで止まったらどうすればいい？", answer: "エラー文をそのまま検索するか、生成AIに貼って日本語で説明してもらうと原因を切り分けやすくなります。まず動く環境を保つことを優先してください。" }
      ]
    },
    data: {
      title: "エクセル統計の使い方が学べる無料動画｜データ分析入門 | Manapick",
      description: "エクセル統計の使い方、集計、分析、パワークエリを無料動画で整理。Excelからデータ分析を始めたい人向けです。",
      h1: `エクセル統計の使い方とデータ分析動画（${count}本）`,
      lead: "エクセル統計の使い方を学ぶなら、統計用語を暗記する前に、手元の表を整え、集計し、読み取る流れを体験するのが近道です。平均や割合、ピボット、グラフ、パワークエリを使う目的が見えると、業務の数字も扱いやすくなります。このページでは、Excelとデータ分析の無料YouTube動画を整理しています。",
      links: [
        { label: "エクセル統計の使い方ロードマップ", href: "/guide/excel-data/", note: "Excel分析からパワークエリまで順番に学ぶ" },
        { label: "統計の動画だけを見る", href: "/genre/data/%E7%B5%B1%E8%A8%88/", note: "統計入門・仮説検定・Excel統計を確認" }
      ],
      faq: [
        { question: "エクセル統計は何から使えばいい？", answer: "最初は平均、割合、並べ替え、ピボットテーブルなど、業務の表を読む操作から始めるのがおすすめです。必要になった統計用語をあとから確認すると理解しやすくなります。" },
        { question: "Excelだけでデータ分析はできますか？", answer: "日常業務の集計や傾向把握ならExcelだけで十分始められます。繰り返し作業が多い場合は、パワークエリやPythonへ広げると効率化できます。" },
        { question: "統計が苦手でも大丈夫ですか？", answer: "大丈夫です。最初から検定や数式へ入らず、表を整えてグラフで傾向を見るところから始めると、統計の意味も後からつながりやすくなります。" },
        { question: "エクセル統計を学んだ先の仕事や資格は？", answer: "データ集計や分析は、データ系の職種や事務職で広く使われます。どんな仕事で生きるかはmanapick careerのデータ分野、関連する資格はmanapick licenseで確認できます。学ぶ順を決めてから仕事像を見ると、必要な深さを判断しやすくなります。" }
      ]
    },
    ai: {
      title: "AIプロンプトのコツとCopilot活用事例が学べる無料動画 | Manapick",
      description: "AIプロンプトのコツ、Copilot活用事例、ChatGPT/Gemini/Claudeの使い分けを無料動画で整理。仕事に使う順番がわかります。",
      h1: `AIプロンプトのコツとCopilot活用動画（${count}本）`,
      lead: "AIプロンプトのコツやCopilot活用事例を探すなら、まず生成AIの基本操作を触り、次に自分の仕事に近い文章作成・表整理・資料作成へ当てはめる順番が使いやすいです。プロンプトは目的、前提、出力形式を伝える設計です。このページでは、生成AIを仕事に使うための無料動画を整理しています。",
      links: [
        { label: "AIプロンプトのコツを学ぶ動画", href: "/genre/ai/%E3%83%97%E3%83%AD%E3%83%B3%E3%83%97%E3%83%88/", note: "指示出し・プロンプト設計の動画を比較" },
        { label: "Copilot活用事例を見る", href: "/genre/ai/Copilot/", note: "Microsoft 365 Copilotの業務利用を確認" },
        { label: "生成AIロードマップ", href: "/guide/generative-ai/", note: "ChatGPT/Gemini/Claudeから順番に学ぶ" }
      ],
      faq: [
        { question: "AIプロンプトのコツは何ですか？", answer: "目的、前提、出力形式、制約を分けて伝えることです。短い命令だけでなく、誰向けに何を作るかまで入れると回答のブレを減らせます。" },
        { question: "Copilot活用事例は何から見るべき？", answer: "Word、Excel、PowerPointなど、普段使う作業に近い事例から見るのがおすすめです。社内データを扱う場合は、所属先の利用ルールも確認してください。" },
        { question: "ChatGPTとCopilotはどう使い分ける？", answer: "ChatGPTは幅広い相談や文章作成、CopilotはMicrosoft 365上の文書・表・スライド作業と相性があります。用途ごとに試すと判断しやすくなります。" }
      ]
    },
    shikaku: {
      title: "社労士試験の独学に役立つ無料動画｜資格勉強ロードマップ | Manapick",
      description: "社労士試験、宅建、ITパスポートなど資格勉強の無料動画を整理。計画、範囲把握、過去問演習の順に学べます。",
      h1: `社労士試験と資格勉強の無料動画（${count}本）`,
      lead: "社労士試験や資格勉強は、いきなり全範囲を読み始めるより、試験日から逆算して計画を作り、範囲を見て、過去問へ移る順番が続けやすいです。社労士は科目数が多いため、最初に試験制度と学習時間の目安を押さえることが大切です。このページでは、資格ジャンルの無料動画を整理しています。",
      links: [
        { label: "社労士試験の動画だけを見る", href: "/genre/shikaku/%E7%A4%BE%E5%8A%B4%E5%A3%AB/", note: "社労士の試験制度・勉強法・科目対策を確認" },
        { label: "資格勉強の始め方ロードマップ", href: "/guide/certification/", note: "計画から過去問までの順番を見る" }
      ],
      faq: [
        { question: "資格試験は独学でも始められますか？", answer: "始められます。最初に試験日、必要な学習時間の目安、過去問演習を始める時期を決めておくと、範囲の広い試験でも計画を立てやすくなります。" },
        { question: "資格試験は何から勉強すればいい？", answer: "まず試験制度と出題範囲の全体像を確認し、次に入口になりやすい分野から学びます。過去問で出題の傾向を確認しながら戻ると続けやすくなります。資格ごとの動画は、このページの資格別一覧から選べます。" },
        { question: "資格勉強は動画だけで足りますか？", answer: "動画だけでは演習量が不足します。動画で全体像をつかみ、問題集や過去問で確認する組み合わせが現実的です。" },
        { question: "資格を取った後、どんな仕事につながる？", answer: "資格は取得後の使い道まで見ると、学習の目的がぶれません。仕事像はmanapick career、受験要件や費用はmanapick licenseで確認できます。試験制度と将来像を合わせて把握すると、計画を立てやすくなります。" }
      ]
    },
    marke: {
      title: "マーケティングYouTubeおすすめ動画｜Canva初心者も学べる | Manapick",
      description: "マーケティングをYouTubeで学びたい初心者向けに、Webマーケ、SEO、SNS、Canva基礎の無料動画を整理します。",
      h1: `マーケティングYouTubeおすすめ動画（${count}本）`,
      lead: "マーケティングをYouTubeで学ぶときは、SNSの小技や広告操作だけを先に追うより、Webマーケティングの全体像、SEOと計測、SNS・制作の順に見ると施策のつながりが分かります。Canva初心者向けの動画も、何を誰に届けるかを理解してから見ると使いやすくなります。このページでは無料動画を整理しています。",
      links: [
        { label: "マーケティングYouTubeおすすめロードマップ", href: "/guide/web-marketing/", note: "Webマーケ・SEO・SNS・広告を順番に学ぶ" },
        { label: "Canva初心者向け動画を見る", href: "/genre/marke/SNS/", note: "SNS制作やCanva基礎の動画を確認" },
        { label: "Webマーケ動画だけを見る", href: "/genre/marke/Web%E3%83%9E%E3%83%BC%E3%82%B1/", note: "Webマーケの全体像と広告基礎を比較" }
      ],
      faq: [
        { question: "マーケティングはYouTubeだけで学べますか？", answer: "基礎の全体像や用語理解はYouTubeだけでも始められます。動画を見た後、自分のサイトやSNSに当てはめて、数字を見ながら改善する練習が必要です。" },
        { question: "Canva初心者は何から始めるべき？", answer: "まずテンプレートで1枚作り、文字量、余白、色を整えるところからで十分です。マーケティングの目的を先に決めると、作るものがぶれにくくなります。" },
        { question: "Webマーケの学習順は？", answer: "全体像、SEOと計測、SNS運用、広告の順がおすすめです。広告から始めるより、数字を見て改善する土台を先に作るほうが判断しやすくなります。" },
        { question: "マーケティングを学んだ後、仕事や資格にどうつなげる？", answer: "学んだ内容は、使う場面と結びつけると定着します。どんな職種で生かせるかはmanapick careerのマーケティング分野、関連する資格の要件はmanapick licenseで確認でき、学ぶ順から仕事・資格まで一本の線でたどれます。" }
      ]
    }
  };

  // タイトル・H1・説明文はジャンル全体の中身を表す形に統一する。
  // 特定クエリ向けの言い回しは /learn/ の個別ページが担い、ジャンル・ガイドと同じ語を奪い合わないようにする。
  // Search Consoleでは「〇〇 youtube おすすめ」系の順位が一般語より高かった（2026-11-01確認）ため、その意図に合わせる。
  const seoLabels: Record<string, string> = {
    ai: "生成AI",
    prog: "プログラミング",
    video: "動画編集",
    english: "英語",
    data: "データ分析・DX",
    marke: "Webマーケティング",
    biz: "Office・資料作成",
    shikaku: "資格試験",
    kaikei: "簿記・FP・会計資格",
    money: "お金・投資"
  };
  const seoLabel = seoLabels[key] ?? label;
  const topSubs = eligibleSubPagesForGenre(key)
    .slice(0, 3)
    .map((item) => item.sub)
    .join("・");
  const leads: Record<string, string> = {
    video: `動画編集は、まず1本を完成させる基本操作、次にテロップやエフェクト、最後にサムネイルなどの見せ方へ進むと迷いにくくなります。このページでは、${topSubs}などの無料YouTube学習動画を7軸35点で採点し、見る順に整理しています。`,
    shikaku: `資格試験の勉強は、試験日から逆算して計画を作り、出題範囲を確認してから過去問へ進む順番が基本です。このページでは、${topSubs}など、資格試験の無料YouTube学習動画を7軸35点で採点し、資格ごとに見る順を整理しています。`,
    data: `Excelやデータ分析は、表を整える、集計する、グラフで読み取る流れを先に体験すると、統計用語も後からつながりやすくなります。このページでは、${topSubs}などの無料YouTube学習動画を7軸35点で採点し、見る順に整理しています。`,
    ai: `生成AIは、まず基本操作を触り、次に文章作成・表の整理・資料作成など自分の仕事に当てはめる順番が使いやすいです。このページでは、${topSubs}などの無料YouTube学習動画を7軸35点で採点し、見る順に整理しています。`,
    prog: `プログラミングは、環境構築と基本文法を一周し、次に小さな題材で手を動かす順番が続けやすいです。このページでは、${topSubs}などの無料YouTube学習動画を7軸35点で採点し、見る順に整理しています。`
  };
  const base = targets[key] ?? fallback;
  return {
    ...base,
    title: `${seoLabel}のおすすめYouTube学習動画${count}本｜${topSubs} | Manapick`,
    description: `${seoLabel}（${topSubs}など）の無料YouTube学習動画${count}本を7軸35点で採点し、見る順に整理。各動画の得点内訳とレビューも掲載。登録不要・全部無料。`,
    h1: `${seoLabel}のおすすめYouTube学習動画（${count}本）`,
    lead: leads[key] ?? base.lead
  };
}

function genreEditorialNote(key: string, label: string) {
  const notes: Record<string, string> = {
    ai: "生成AIは機能更新が速いため、単なるニュース紹介ではなく、仕事で再現しやすい基本操作・プロンプト設計・主要AIの使い分けを重視しています。無料版で試せる内容を優先し、成果を断定する動画や情報商材誘導が強い動画は掲載しません。",
    prog: "プログラミングは長尺講座だけで挫折しやすいため、環境構築、文法、手を動かす題材の順に進められる動画を優先しています。コードを写すだけで終わらず、エラー時の確認や小さな成果物につながる説明があるかを見ています。",
    video: "動画編集はツール操作と企画・見せ方が混ざりやすいため、最初の1本を作る操作、サムネイルやテロップの考え方、発信後の改善を分けて選んでいます。派手な実績訴求より、無料ツールでも再現しやすい手順を重視します。",
    english: "英語は方法論が多いため、学習順、習慣化、TOEICなどの測定軸を整理できる動画を優先しています。短期で話せると断定する内容ではなく、毎日の練習に落とし込める説明と、目的別に使い分けられる構成を見ています。",
    data: "データ分析は統計用語だけでなく、表を整える、集計する、読み取る流れが大切です。Excelやパワークエリなど、仕事の表で再現しやすい手順を優先し、専門用語の暗記に偏りすぎない動画を選んでいます。",
    marke: "Webマーケは施策名だけを追うと迷いやすいため、全体像、SEO、SNS、広告、計測の関係が見える動画を優先しています。成果を保証する表現ではなく、実務で数字を見て改善する考え方まで説明しているかを確認しています。",
    biz: "Office・資料作成は、操作の速さだけでなく、相手に伝わる成果物にできるかを重視しています。PowerPoint、Excel、Word、Canvaなどを、資料の目的、構成、見た目の整え方とあわせて学べる動画を選んでいます。",
    shikaku: "資格学習は範囲が広いため、試験制度、学習計画、過去問演習へつながる動画を優先しています。特定教材の購入を強く迫る内容や合格を断定する表現ではなく、独学でも全体像をつかめる説明を重視しています。",
    kaikei: "会計資格は、仕訳や試験範囲の暗記だけでなく、なぜその処理をするのかが分かる動画を選んでいます。簿記の基礎、財務諸表、試験対策を分け、実務助言ではなく学習の入口として安全に使える内容を優先します。",
    money: "お金・投資は判断を誤る影響が大きいため、特定商品の推奨ではなく、制度や基礎知識を落ち着いて学べる動画を選んでいます。利益を保証する表現、過度な煽り、情報商材誘導が強い内容は掲載しません。"
  };
  return notes[key] ?? `${label}の動画は、無料で学び始めやすく、説明の根拠と見る順が分かるものを優先しています。誇張表現や誘導の強い動画は避け、初級から上級へ進みやすい構成で整理しています。`;
}

export async function generateMetadata({ params }: GenrePageProps): Promise<Metadata> {
  const { key } = await params;
  if (!publishedGenreKeys.includes(key)) return {};

  const label = genreDisplayName(key);
  const list = genreVideos(key);
  const count = list.length;
  const seo = genreSeoFor(key, label, count);
  const title = seo.title;
  // Bing の「説明が短すぎる」指摘への対応：レベル内訳と合計時間を足す（実データから算出）。
  const levelMix = (["初級", "中級", "上級"] as const)
    .map((lv) => ({ lv, n: list.filter((v) => v.level === lv).length }))
    .filter((x) => x.n > 0)
    .map((x) => `${x.lv}${x.n}本`)
    .join("・");
  const totalMinutes = list.reduce((sum, v) => sum + (v.minutes || 0), 0);
  // 150〜160字にそろえる（seo-1205 仕様 5）。足すのは画面に出ている事実（トピック別ロードマップの数・上位の表示・時間の絞り込み）だけ。
  const subPageCount = eligibleSubPagesForGenre(key).length;
  const description = fitMetaDescription(`${seo.description}レベル内訳は${levelMix}、合計約${Math.round(totalMinutes / 60)}時間分。`, [
    subPageCount > 0 ? `トピック別ロードマップは${subPageCount}テーマ。` : null,
    `スコアが高い${Math.min(TOP_VIDEO_COUNT, count)}本を先に表示。`,
    "時間（〜10分・10〜30分・30分〜）で絞り込めます。"
  ]);
  const url = absoluteUrl(`/genre/${key}/`);

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [absoluteUrl("/brand/ogp-manapick.png")]
    },
    twitter: {
      card: "summary_large_image",
      site: "@manapick_app",
      title,
      description,
      images: [absoluteUrl("/brand/ogp-manapick.png")]
    }
  };
}

export default async function GenrePage({ params }: GenrePageProps) {
  const { key } = await params;
  if (!publishedGenreKeys.includes(key)) notFound();

  const label = genreDisplayName(key);
  const list = genreVideos(key);
  const guideSlug = genreGuideSlug(key);
  const url = absoluteUrl(`/genre/${key}/`);
  const subPages = eligibleSubPagesForGenre(key);
  const seo = genreSeoFor(key, label, list.length);
  const prCourseItems = (guidePrLinks[key] ?? []).filter((item) => item.kind === "course");
  // 依頼6（2026-12-03）：講座とは別の書籍セクション。講座セクション（見出し・文案・位置）は変えない。書籍の無いジャンルでは出さない
  const prBookItems = (guidePrLinks[key] ?? []).filter((item) => item.kind !== "course");
  const bookSection = prBookItems.length > 0 ? (
    <section className="genre-hub-pr genre-hub-books guide-pr-section" aria-labelledby="genre-hub-books-title">
      <div className="guide-pr-heading">
        <div>
          <p className="section-eyebrow">【PR】広告</p>
          <h2 id="genre-hub-books-title"><Phrase>{label + "の書籍・教材（PR）"}</Phrase></h2>
          <p className="guide-pr-disclosure">本ページにはアフィリエイト広告（PR）を含みます。</p>
        </div>
        <span className="guide-pr-badge">PR</span>
      </div>
      <div className="guide-pr-grid">
        {prBookItems.map((item) => (
          <GuidePrCard key={item.url} genre={key} item={item} placement="genre-hub-books" phrase />
        ))}
      </div>
      {key === "money" ? (
        <p className="guide-pr-note">※教材・講座の紹介です。特定の金融商品の推奨ではありません。</p>
      ) : null}
    </section>
  ) : null;
  const channelStats = genreChannelStats(list);
  const topVideos = list.slice(0, TOP_VIDEO_COUNT);
  const rest = list.slice(TOP_VIDEO_COUNT);
  const videoGroups = groupVideosBySub(list);
  const renderVideoCard = (video: Video) => {
    const freshness = videoFreshness(video);

    return (
      <li key={video.ytid} data-minutes={video.minutes} data-ytid={video.ytid}>
        <Link href={videoPath(video.ytid)} className="genre-hub-card">
          <span className="genre-hub-thumb">
            <Image
              src={youtubeThumbnail(video.ytid)}
              alt={video.title + "のサムネイル"}
              width={320}
              height={180}
              sizes="(min-width: 768px) 320px, 90vw"
              loading="lazy"
            />
            {freshness ? <span className={`freshness-badge is-${freshness.tone}`}>{freshness.label}</span> : null}
          </span>
          <span className="genre-hub-card-title"><Phrase>{video.title}</Phrase></span>
          <span className="genre-hub-card-meta">{scoreText(video)}・{video.minutes}分・{video.sub}</span>
        </Link>
      </li>
    );
  };

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seo.h1,
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: list.length,
      itemListElement: list.slice(0, 30).map((video, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(videoPath(video.ytid)),
        name: video.title
      }))
    }
  };
  const faqData = seo.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: seo.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  } : null;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ホーム",
        item: absoluteUrl("/")
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: url
      }
    ]
  };

  return (
    <main className="genre-hub">
      <nav className="genre-hub-crumb" aria-label="パンくず">
        <Link href="/">ホーム</Link>
        <span aria-hidden="true">›</span>
        <span>{label}</span>
      </nav>

      <h1 className="genre-hub-title"><Phrase>{seo.h1}</Phrase></h1>
      <p className="genre-hub-lead">
        {seo.lead}
      </p>
      {guideSlug ? (
        <p className="genre-hub-roadmap">
          <Link href={guidePath(guideSlug)}>▶ {label}の完全ロードマップ（初級→上級の見る順）を読む</Link>
        </p>
      ) : null}
      {seo.links.length > 0 ? (
        <section className="genre-hub-query-links" aria-label="関連する検索意図">
          {seo.links.map((item) => (
            <Link key={item.href + item.label} href={item.href}>
              <span>{item.label}</span>
              <small>{item.note}</small>
            </Link>
          ))}
        </section>
      ) : null}
      <NetworkContextBand genreKey={key} pagePath={`/genre/${key}/`} />
      <TopicMap list={list} name={label} />
      <FoldSection className="genre-hub-editorial" titleId="genre-editorial-title" eyebrow="編集部の選び方" title={`${label}で注意して見ていること`}>
        <p>{genreEditorialNote(key, label)}</p>
      </FoldSection>
      {subPages.length > 0 ? (
        <section className="genre-hub-subpages" aria-labelledby="genre-hub-subpages-title">
          <h2 id="genre-hub-subpages-title"><Phrase>{label}のトピック別ロードマップ</Phrase></h2>
          <div className="genre-hub-subpage-grid">
            {subPages.map((item) => (
              <Link key={item.key + item.sub} href={eligibleSubPagePath(item)}>
                <span><Phrase>{item.sub}</Phrase></span>
                <strong>{item.count}本</strong>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* 書籍セクション：講座の無いジャンルは動画一覧の前（動画一覧の後に置くと直後の広告枠 genre-after-videos と隣り合うため） */}
      {prCourseItems.length === 0 ? bookSection : null}

      <section className="genre-hub-videos" id="videos" aria-labelledby="genre-hub-videos-title">
        <p className="section-eyebrow">掲載動画</p>
        <h2 id="genre-hub-videos-title">
          <Phrase>{label}の掲載動画{list.length}本</Phrase>
        </h2>
        <p className="genre-hub-videos-note">
          {rest.length > 0
            ? videoGroups.length > 1
              ? `スコアが高い${topVideos.length}本を先に表示しています。すべての動画はトピックごとにまとめているので、気になるトピックを開いてください。`
              : `スコアが高い${topVideos.length}本を先に表示しています。残りの${rest.length}本は下の一覧を開くと表示されます。`
            : `掲載している${list.length}本をスコアの高い順に表示しています。`}
        </p>
        <DurationFilter scopeId="videos" pagePath={`/genre/${key}/`} />
        <div data-filter-group>
          <h3 className="genre-hub-videos-subtitle">スコア上位{topVideos.length}本</h3>
          <ul className="genre-hub-grid" role="list">
            {topVideos.map((video) => renderVideoCard(video))}
          </ul>
        </div>
        {rest.length > 0 && videoGroups.length > 1 ? (
          <>
            <h3 className="genre-hub-videos-subtitle">トピック別にすべて見る</h3>
            <div className="genre-hub-groups">
              {videoGroups.map((group) => {
                const subPage = subPages.find((item) => item.sub === group.sub);

                return (
                  <details key={group.sub} className="fold-group">
                    <summary>
                      <span className="fold-group-name">{group.sub}</span>
                      <span className="fold-group-count">{group.videos.length}本</span>
                    </summary>
                    <div className="fold-group-body">
                      <ul className="genre-hub-grid" role="list">
                        {group.videos.map((video) => renderVideoCard(video))}
                      </ul>
                      {subPage ? (
                        <p className="fold-group-link">
                          <Link href={eligibleSubPagePath(subPage)}>{group.sub}の見る順ページへ</Link>
                        </p>
                      ) : null}
                    </div>
                  </details>
                );
              })}
            </div>
          </>
        ) : rest.length > 0 ? (
          <details className="fold-group">
            <summary>
              <span className="fold-group-name">残りの動画</span>
              <span className="fold-group-count">{rest.length}本</span>
            </summary>
            <div className="fold-group-body">
              <ul className="genre-hub-grid" role="list">
                {rest.map((video) => renderVideoCard(video))}
              </ul>
            </div>
          </details>
        ) : null}
      </section>

      {/* 書籍セクション：講座のあるジャンルは動画一覧の後・講座セクションの前（広告枠とは講座セクションをはさむ） */}
      {prCourseItems.length > 0 ? bookSection : null}

      {/* PRセクションは 2026-11-29 にFAQの後ろ（ページ最下部）から動画一覧の直後へ移動。
          最下部では最初のリンクがページの約76%の深さにあり届きにくかった（2026-11-29 実測、オーナー指摘）。部品・見た目・件数は不変 */}
      {prCourseItems.length > 0 ? (
        <section className="genre-hub-pr guide-pr-section" aria-labelledby="genre-hub-pr-title">
          <div className="guide-pr-heading">
            <div>
              <p className="section-eyebrow">【PR】広告</p>
              <h2 id="genre-hub-pr-title">{label}を本格的に学べる講座・スクール（PR）</h2>
              <p className="guide-pr-disclosure">本ページにはアフィリエイト広告（PR）を含みます。</p>
              <p className="guide-pr-lead">動画で「面白そう」が見えたら、次は体系立てて学ぶ番です。{label}の学習を本格化するための講座・スクールを、関連するものだけ集めました。まずは無料体験や資料請求で、進め方が自分に合うか確かめるのがおすすめです。</p>
            </div>
            <span className="guide-pr-badge">PR</span>
          </div>
          <div className="guide-pr-grid">
            {prCourseItems.map((item) => (
              <GuidePrCard key={item.url} genre={key} item={item} placement="genre-hub" />
            ))}
          </div>
        </section>
      ) : null}

      <AdSlot slot="1438236565" placement="genre-after-videos" />

      {channelStats.length > 0 ? (
        <section className="genre-hub-channels" aria-labelledby="genre-hub-channels-title">
          <p className="section-eyebrow">チャンネルから選ぶ</p>
          <h2 id="genre-hub-channels-title">
            <Phrase>{label}で掲載本数が多いYouTubeチャンネル</Phrase>
          </h2>
          <p className="genre-hub-channels-note">
            Manapickに掲載している{list.length}本のうち、同じチャンネルの動画が2本以上あるものを掲載本数の多い順に表示しています。チャンネル自体の評価や公式な順位ではありません。
          </p>
          <ol className="genre-hub-channel-list">
            {channelStats.map((item, index) => (
              <li key={item.channel}>
                <Link href={videoPath(item.top.ytid)}>
                  <span className="genre-hub-channel-rank" aria-hidden="true">{index + 1}</span>
                  <span className="genre-hub-channel-body">
                    <strong>{item.channel}</strong>
                    <span className="genre-hub-channel-meta">
                      掲載{item.count}本{item.scored > 0 ? `・平均${Math.round((item.total / item.scored) * 10) / 10}/35` : ""}
                    </span>
                    <span className="genre-hub-channel-top"><Phrase>代表動画：{item.top.title}</Phrase></span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="genre-hub-research-link">
            <Link href="/research/youtube-learning-data/">
              <Phrase>掲載動画全体の集計（長さ・スコアの分布）も見る</Phrase> <span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
      ) : null}

      <AdSlot slot="1438236565" placement="genre-before-faq" />
      {seo.faq.length > 0 ? (
        <section className="genre-hub-faq" aria-labelledby="genre-hub-faq-title">
          <h2 id="genre-hub-faq-title">
            <Phrase>{label}を学ぶ前によくある質問</Phrase>
          </h2>
          <div className="genre-hub-faq-list">
            {seo.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}


      <BridgeLinks path={`/genre/${key}/`} />
      <p className="genre-hub-back">
        <Link href="/">← すべてのジャンルを見る</Link>
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />
      {faqData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, "\\u003c") }}
        />
      ) : null}
    </main>
  );
}
