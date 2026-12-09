const codexGuide = {
slug: "codex",
genre: "ai",
title: "CodexはChatGPTプランで使えるOpenAIのコーディングエージェント。CLIとIDE拡張の違いから無料YouTube動画5本で学ぶロードマップ",
description:
"OpenAIのCodexは、コードを書いてレビューし、出荷まで進めるコーディングエージェントで、ChatGPTの全プランに含まれます（OpenAI公式ヘルプ、2026-12-09確認）。CLI、IDE拡張、デスクトップアプリ、Webの違いと始め方を無料YouTube動画5本で学ぶ学習順です。",
publishedAt: "2026-12-09",
intro:
"Codexは、OpenAIのコーディングエージェントです。公式ヘルプでは、コードを書いてレビューし、出荷まで進めるエージェントと説明され、ChatGPTの無料プランとGoを含む全プランに含まれるとされています。使う場所は、ChatGPTデスクトップアプリのCodexモード、ターミナルで使うCodex CLI、IDE拡張、Codex Webの4つがあります。いずれもChatGPTアカウントでサインインして使います。クラウドでタスクを任せるCodex Cloudは、対象のPlus、全てのPro、Business、Enterprise、Healthcare、Educationのアカウントで使え、無料プランとGoには含まれません（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。このロードマップでは、STEP1で全体像、STEP2で実演と全体像、STEP3でアプリの機能へ進む順に、無料のYouTube動画5本を並べています。",
learnPoints: [
"Codexの4つの使い方（デスクトップアプリ、CLI、IDE拡張、Web）と、プランごとの利用範囲の違いがわかる",
"CLIはプロジェクトのフォルダでcodexと実行し、ChatGPTアカウントでサインインして始める流れがわかる",
"権限とサンドボックス、プランモードなど、任せ方を決める設定の考え方がわかる"
],
audience: "ChatGPTの契約はあるがCodexは未経験の人、AIにコードを書かせる働き方を小さく試したい人向けです。",
conclusionBullets: [
{ label: "STEP1", text: "全体像と始め方を押さえる" },
{ label: "STEP2", text: "実演と全体像で使い方を固める" },
{ label: "STEP3", text: "アプリの機能と任せ方の設定を学ぶ" }
],
conclusionClosing:
"5本の合計は約232分です。STEP1で自分に合う使い方を選び、小さなタスクから試す構成です。",
reasonTitle: "いきなり任せず、使い方と権限を先に理解する理由",
reasonParagraphs: [
"Codexは、置かれた場所によって動き方が変わります。CLIは自分のプロジェクトのフォルダで動かし、ターミナルからタスクを伝えます。Codex CloudはOpenAIが管理するコンピューターでタスクを実行し、使っているパソコンがスリープしていても作業が続きます（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。手元のファイルを触らせるのか、クラウドに任せるのかを先に決めると、権限の設定で迷いません。",
"もう一つの理由は、利用上限がプランで違うことです。CodexはChatGPTの全プランに含まれますが、利用上限はプランによって異なり、使い方やタスクの複雑さでも消費が変わります（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。大きなタスクをいきなり任せるのではなく、小さなタスクで消費の感覚をつかんでから広げる順が向いています。"
],
steps: [
{
title: "STEP1：全体像と始め方",
videos: [
{ ytid: "YMZ6YZelTO0", why: "Codexの使い方を基礎から解説する18分の講座動画で、特徴の説明のあとにダウンロードと使い方を示し、3つのハンズオンで実際に操作しながら進めるため、コード経験が少なくても入り口を確認できる" },
{ ytid: "9Tyg5HN27qw", why: "Codexの概要と基礎から実際の動作確認、チャットパネルの要素、思考やメモリに関わる機能までを順に追える入門ガイドで、必須のTipsが3つに絞って章立てされているため、まず試す操作を決めてから見進められる" }
]
},
{
title: "STEP2：実演と全体像で使い方を固める",
videos: [
{ ytid: "H5TGzM_PCW4", why: "CodexをIDE版（VS Code拡張）とCLI版の両面から63分で解説する入門動画で、ChatGPTの登録と拡張機能の導入から、WebサイトとLPの作成デモ、/initによるAGENTS.mdの生成、エラー対処までを順に実演し、両版の違いと使い分けを押さえられる" },
{ ytid: "ESGl8Juwytc", why: "Codexの基本からスキル作成、業務自動化までを非エンジニアにも分かるように解説する完全ガイドで、ChatGPTとの違い、主要機能、スキルの作り方、料金プランと始め方までを章ごとに確認できる" }
]
},
{
title: "STEP3：アプリの機能と任せ方",
videos: [
{ ytid: "uWg7ILnmGC8", why: "Codexアプリの完全ガイドで、始め方から主要機能までを網羅し、権限とサンドボックス、プランモード、Computer Use、定期実行の自動化、モバイル連携までを章を分けて扱うため、任せ方の設定を学ぶ材料になる" }
]
}
],
stumbleTable: [
{ stumble: "どの使い方から始めればよいかわからない", cause: "Codexにはデスクトップアプリ、CLI、IDE拡張、Webの4つの使い方がある", solution: "コードを書く環境が決まっていない場合はデスクトップアプリ、ターミナルに慣れている場合はCLI、普段のエディタで使いたい場合はIDE拡張から始めます（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）" },
{ stumble: "クラウドのタスクが使えない", cause: "Codex Cloudは無料プランとGoには含まれていない", solution: "Codex Cloudは対象のPlus、全てのPro、Business、Enterprise、Healthcare、Educationのアカウントで使えます（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。無料プランでは手元で動く使い方から試します" },
{ stumble: "途中で利用上限に達してしまう", cause: "利用上限はプランで異なり、タスクの複雑さや長さでも消費が変わる", solution: "タスクを小さく分けて任せ、消費の感覚をつかみます。上限に近づいたら設定や利用状況ダッシュボードで残量とリセット時刻を確認できます（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）" }
],
studyPlans: [
{ label: "入門2日プラン", pace: "STEP1とSTEP2を分けて見る", plan: "1日目にSTEP1の2本で全体像をつかみ、自分のChatGPTアカウントでサインインして小さなタスクを1つ試す。2日目にSTEP2でCLIとIDE版の実演を見て、自分の環境に合う使い方を決める" },
{ label: "週末にまとめて232分", pace: "5本を通して見る", plan: "STEP1からSTEP3までを通して見て、使い方、実演、権限の設定を一巡する。見終わったら小さなプロジェクトで1タスクだけ任せ、結果のレビューまで行う" }
],
stumblingBlocks: [
{ label: "「Codexとは？」", text: "OpenAIのコーディングエージェントです。コードを書いてレビューし、出荷まで進める働きをすると公式ヘルプで説明されています（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）" },
{ label: "「料金は？」", text: "CodexはChatGPTの無料プランとGoを含む全プランに含まれ、利用上限はプランによって異なります（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。プランの価格そのものは公式の料金ページで確認してください" },
{ label: "「プログラミング経験がなくても使える？」", text: "STEP1の動画はコード経験が少ない人向けの内容です（動画の内容紹介に基づきます）。ただし、生成されたコードが正しいかの確認は必要で、最初は小さなタスクから試すのが向いています" },
{ label: "次の一歩", text: "GitとGitHubの基礎はGit・GitHubロードマップで確認できます" }
],
faq: [
{ question: "Codexは無料で使えますか？", answer: "CodexはChatGPTの無料プランとGoを含む全プランに含まれますが、利用上限はプランによって異なります。クラウドで実行するCodex Cloudは無料プランとGoには含まれません（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。" },
{ question: "CLIはどうやって始めますか？", answer: "プロジェクトのフォルダを開いてcodexと実行し、求められたらChatGPTアカウントでサインインします。そのあと、完了させたいタスクを文章で伝えます（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。" },
{ question: "IDEで使えますか？", answer: "使えます。CodexのVS Code拡張は多くのVS Codeフォークと互換性があり、他のIDEではIDEのターミナルでCodex CLIを実行する方法が公式ヘルプで案内されています（OpenAI公式ヘルプ「Using Codex with your ChatGPT plan」、2026-12-09確認）。" },
{ question: "どの動画から見ればよいですか？", answer: "STEP1の18分の講座で入り口を確認し、続けて入門ガイドで動作の様子を見る順が向いています。CLIとIDE版で迷っている場合はSTEP2の63分の実演が判断材料になります。" }
],
relatedLinks: [
{ label: "Codexの動画一覧", href: "/genre/ai/OpenAI%20Codex/" },
{ label: "ChatGPTロードマップ", href: "/guide/chatgpt/" },
{ label: "Git・GitHubロードマップ", href: "/guide/git-github/" }
]
} as const;

export default codexGuide;
