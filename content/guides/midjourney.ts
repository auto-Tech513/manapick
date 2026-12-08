const midjourneyGuide = {
slug: "midjourney",
genre: "ai",
title: "Midjourneyは有料プラン制の画像生成AI。料金の仕組みとプロンプトの型から始める無料YouTube動画5本のロードマップ",
description:
"Midjourneyは有料サブスクリプション制の画像生成AIで、プランは月額10ドルから120ドルの4段階です（Midjourney公式ドキュメント、2026-12-08確認）。料金の仕組み、プロンプトの基礎、編集機能を無料YouTube動画5本で学ぶ学習順です。",
publishedAt: "2026-12-08",
intro:
"Midjourneyは、文章（プロンプト）から画像を生成するAIサービスです。利用には有料のサブスクリプションが必要で、公式ドキュメントではBasic（月額10ドル）、Standard（月額30ドル）、Pro（月額60ドル）、Mega（月額120ドル）の4プランが示されています。年払いでは20%の割引があります。プランの違いは、高速生成に使えるFast GPU時間（月3.3時間から60時間）、Fast GPU時間を使わずに画像を無制限に作れるRelax Modeの有無（Standard以上）、生成物を公開ギャラリーに表示しないStealth Modeの有無（ProとMegaのみ）です（Midjourney公式ドキュメント、2026-12-08確認）。このロードマップでは、STEP1で始め方とプロンプトの基礎、STEP2で機能の全体像、STEP3で編集機能へ進む順に、無料のYouTube動画5本を並べています。",
learnPoints: [
"4プランの料金とFast GPU時間、Relax Mode、Stealth Modeの違いがわかる",
"Web版の画面の見方とプロンプトの組み立て方の基礎がわかる",
"生成した画像をMidjourney内で編集して仕上げる流れがわかる"
],
audience: "画像生成AIを仕事の素材作りに使いたい人、Midjourneyの料金体系を理解してから契約したい人向けです。",
conclusionBullets: [
{ label: "STEP1", text: "始め方とプロンプトの基礎を押さえる" },
{ label: "STEP2", text: "機能の全体像と版ごとの違いを確認する" },
{ label: "STEP3", text: "編集機能で生成物を仕上げる" }
],
conclusionClosing:
"5本の合計は約196分です。契約前にSTEP1の動画で画面と操作の流れを確認し、プランの違いを理解してから始める構成です。",
reasonTitle: "操作の前に料金の仕組みを理解する理由",
reasonParagraphs: [
"Midjourneyのプランは、作れる画像の枚数ではなく、高速生成に使えるFast GPU時間で分かれています。Basicは月3.3時間で、使い切るとその月は高速生成が止まります。Standard以上ではRelax Modeで画像を無制限に生成できますが、生成には時間がかかります（Midjourney公式ドキュメント、2026-12-08確認）。自分の生成ペースがどのプランに合うかは、操作に慣れる前に決めにくいため、先に仕組みを理解し、動画で生成の流れを見てから契約する順が向いています。",
"もう一つの理由は、公開範囲の違いです。生成した画像を他の利用者に見せたくない場合は、Stealth ModeがあるProかMegaが必要です（Midjourney公式ドキュメント、2026-12-08確認）。また、公式ドキュメントでは、年間総収入が100万ドルを超える企業はProかMegaの契約が必要とされています。仕事で使う場合は、操作の習熟と同じくらい、プランの条件の確認が前提になります。"
],
steps: [
{
title: "STEP1：始め方とプロンプトの基礎",
videos: [
{ ytid: "38pRtUOybr8", why: "Midjourneyの始め方と使い方を徹底解説する入門動画で、導入の始め方から基本的な使い方までを順に追い、初学者がつまずきやすい前提を整えながら生成までの流れを確認できる" },
{ ytid: "7E27R3rTKX4", why: "Web版の登録方法と画面の見方、プロンプトの組み立て方、スタイライズやカオスなどのパラメータ、画像編集と拡張、各ページの機能までを実際の生成画面で解説するガイドで、基礎から応用までを一巡できる" }
]
},
{
title: "STEP2：機能の全体像を確認する",
videos: [
{ ytid: "n2FndBpH3rQ", why: "Web版の始め方から、プロンプトの作り方とパラメーター、画像参照、パーソナライズ、ムードボード、ドラフトモード、動画生成まで14の章で扱う完全ガイドで、機能の索引として使える" },
{ ytid: "wFHlG7wcRUQ", why: "V7へのアップデート内容と使い方、ドラフトモード、日本語に対応した音声入力までをタイムスタンプ付きで解説する動画で、版が変わると何が変わるのかを確認する材料になる。V7はこの動画の公開時点の版で、現行のデフォルトの版とは異なる場合がある" }
]
},
{
title: "STEP3：編集機能で仕上げる",
videos: [
{ ytid: "BHgJH2Junxw", why: "Midjourneyの編集機能を、基本操作からMove/Resize、Paint、Smart Select、レイヤー、Retextureへと操作画面でステップごとに進む講座で、生成した画像をMidjourney内で仕上げる流れを学べる" }
]
}
],
stumbleTable: [
{ stumble: "Basicプランで生成が止まってしまう", cause: "Fast GPU時間（月3.3時間）を使い切っている", solution: "BasicにはRelax Modeがありません。生成量が多い場合は、Relax Modeで画像を無制限に生成できるStandard以上を検討します（Midjourney公式ドキュメント、2026-12-08確認）" },
{ stumble: "動画の画面と自分の画面が違う", cause: "動画が公開時点のモデルバージョンの画面で解説している", solution: "Midjourneyは版の更新が速いため、動画の公開時期を確認し、パラメータや画面が異なる場合は公式ドキュメントの現行案内を優先する" },
{ stumble: "作った画像が他の利用者に見えてしまう", cause: "生成物が公開ギャラリーに表示される設定であることを知らない", solution: "生成物を非公開にするStealth ModeはProとMegaのみの機能です（Midjourney公式ドキュメント、2026-12-08確認）。仕事の素材など公開したくない生成物がある場合は、契約前にプランを確認する" }
],
studyPlans: [
{ label: "契約前に2日で確認", pace: "STEP1を先に見る", plan: "1日目にSTEP1の2本で画面とプロンプトの基礎を確認し、2日目にSTEP2で機能の全体像を見て、自分に必要なプランを決める" },
{ label: "週末にまとめて196分", pace: "5本を通して見る", plan: "STEP1からSTEP3までを通して見て、生成、参照、編集の流れを一巡する。契約後はSTEP3の編集機能を手元の生成物で試す" }
],
stumblingBlocks: [
{ label: "「Midjourneyとは？」", text: "文章（プロンプト）から画像を生成するAIサービスです。すべてのプランは有料のサブスクリプションで、解約を設定しない限り月単位または年単位で自動更新されます（Midjourney公式ドキュメント、2026-12-08確認）" },
{ label: "「料金は？」", text: "Basic月額10ドル、Standard月額30ドル、Pro月額60ドル、Mega月額120ドルで、年払いでは20%の割引があります（Midjourney公式ドキュメント、2026-12-08確認）" },
{ label: "「無料で使える？」", text: "公式ドキュメントに示されているのは4つの有料プランです。プランの違いはFast GPU時間とRelax Mode、Stealth Modeの有無です（Midjourney公式ドキュメント、2026-12-08確認）" },
{ label: "次の一歩", text: "他の画像生成AIとの違いは生成AIロードマップで確認できます" }
],
faq: [
{ question: "Midjourneyのプランはどう違いますか？", answer: "月額はBasic10ドル、Standard30ドル、Pro60ドル、Mega120ドルです。Fast GPU時間は月3.3時間、15時間、30時間、60時間と増え、Relax Modeでの画像の無制限生成はStandard以上、Stealth ModeはProとMegaのみです（Midjourney公式ドキュメント、2026-12-08確認）。" },
{ question: "年払いにすると安くなりますか？", answer: "年払いでは20%の割引があり、Basicは年96ドル、Standardは年288ドル、Proは年576ドル、Megaは年1,152ドルです（Midjourney公式ドキュメント、2026-12-08確認）。" },
{ question: "Fast GPU時間を使い切ったらどうなりますか？", answer: "Standard以上では、時間のかかるRelax Modeで画像を無制限に生成できます。追加のGPU時間は1時間あたり4ドルで購入できます（Midjourney公式ドキュメント、2026-12-08確認）。BasicにはRelax Modeがないため、翌月の回復を待つか追加購入が必要です。" },
{ question: "どの動画から見ればよいですか？", answer: "STEP1の入門動画で始め方の全体像をつかみ、続けてWeb版のパーフェクトガイドで画面の見方とプロンプトの基礎を確認する順が向いています。" }
],
relatedLinks: [
{ label: "Midjourneyの動画一覧", href: "/genre/ai/Midjourney/" },
{ label: "生成AIロードマップ", href: "/guide/generative-ai/" },
{ label: "ChatGPTロードマップ", href: "/guide/chatgpt/" }
]
} as const;

export default midjourneyGuide;
