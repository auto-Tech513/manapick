import type { Guide } from "@/lib/guides";

const guide: Guide = {
  slug: "keito",
  genre: "ai",
  title: "KEITO特集：プロンプトの土台からChatGPT・Copilot・Claudeの総まとめ、Codexまで、6本を学ぶ順に並べる",
  description: "主要な生成AIツールを横断的にカバーする「KEITO【AI&WEB ch】」の特集です。Manapickに掲載した6本（平均スコア29.8点）から、プロンプトの基本、各ツールの網羅型の総まとめ、Codexの解説を順に並べました。",
  publishedAt: "2026-12-09",
  intro: "KEITO【AI&WEB ch】は、ChatGPT・Copilot・Claude・Gemini系ツール・Codexと、主要な生成AIツールを横断的にカバーするチャンネルです。各ツールを「機能の一覧」として体系的に整理した長尺解説が中心で、特定のツールの全体像を短時間で把握したい人に向いています。この特集では、プロンプトの土台から各ツールの総まとめ、Codexへと、中心の5本を並べました。掲載6本の合計は約414分です。",
  learnPoints: [
    "プロンプトの書き方の基本という、すべてのAI活用の土台が先に押さえられる",
    "ChatGPT・Copilot・Claudeの総まとめで、各ツールの全体像と使い分けが見える",
    "Codexのスキル作成や業務自動化という一歩先の使い方がわかる",
  ],
  audience: "生成AIツールを横断して全体像をつかみたい初級者向けです。Claudeの総まとめは中級扱いです。",
  conclusionBullets: [
    { label: "STEP1", text: "プロンプトのコツで土台を作る" },
    { label: "STEP2", text: "ChatGPTとCopilotの総まとめで主要ツールの全体像を押さえる" },
    { label: "STEP3", text: "Claudeの網羅解説とCodexで応用へ進む" },
  ],
  conclusionClosing: "中心の5本の合計は約350分です。ChatGPT（82分）とClaude（142分）は網羅型の長尺で、目的を絞ってチャプターから拾い見する使い方が前提です。",
  reasonTitle: "土台→総まとめ→応用の順に並べる理由",
  reasonParagraphs: [
    "プロンプトの書き方は、どのツールを使う場合でも共通する土台です。16分のコツ解説を最初に置き、その後に各ツールの総まとめへ進むと、機能の見え方が変わります。",
    "総まとめは、ChatGPTとCopilotで主要ツールの全体像を押さえ、Claudeの142分の網羅解説を「機能の抜けチェック」として後に置きました。最後のCodexは、AI活用の一歩先として業務自動化へつなぐ位置づけです。",
  ],
  steps: [
    {
      title: "STEP1：プロンプトの土台を作る",
      videos: [
        { ytid: "qcui5UQV45U", why: "ChatGPTやGeminiのプロンプト（指示出し）のコツ7つの最適解を示す16分。すべてのAI活用の土台になるため最初に置く" },
      ]
    },
    {
      title: "STEP2：主要ツールの総まとめを押さえる",
      videos: [
        { ytid: "8NW2U6iSUTM", why: "ChatGPTの便利機能30種を網羅した総まとめ（82分）。主要AIツールの代表として全体像を把握する" },
        { ytid: "XHPTmvBn9bM", why: "Copilotの現行機能を28分で体系的に整理した総まとめ。ChatGPTと使い分けたい人向け" },
      ]
    },
    {
      title: "STEP3：網羅と応用へ進む",
      videos: [
        { ytid: "OhO0WcRP6Ow", why: "Claudeの20以上の機能を横断する中級向け総まとめ（142分）。他ツールを触れた後の機能抜けチェックに使える" },
        { ytid: "ESGl8Juwytc", why: "OpenAI Codexの完全ガイド（82分）。スキル作成や業務自動化を解説し、AI活用の一歩先を行きたい人向け" },
      ]
    },
  ],
  stumblingBlocks: [
    {
      label: "公開時期とモデル世代のズレ",
      text: "掲載動画の中には、Google AI Studioの解説のように公開時点のモデル世代（Gemini 2.5 Pro）が中心のものがあります。最新モデルで学びたい人には合わない場合があります。"
    },
    {
      label: "長尺動画の情報過多",
      text: "ChatGPT（82分）、Claude（142分）はいずれも網羅型のため、特定の機能だけを短時間で確認したい人には重いです。目的を絞ってチャプターから該当箇所を拾い見する使い方をしてください。"
    },
    {
      label: "導線が多い動画の信頼性判断",
      text: "Codexの解説動画（ESGl8Juwytc）は概要欄にAIスクールやコミュニティへの導線が多く、情報源の切り分けに注意が必要です。"
    },
  ],
  faq: [
    {
      question: "このチャンネルは初心者向けですか？",
      answer: "動画の多くは「初級」タグが付いており、脱初心者を目標にした構成が中心です。ただしClaudeの総まとめ（OhO0WcRP6Ow）は「中級」向けで、Claudeを初めて触る人の入門用には向きません。"
    },
    {
      question: "短時間で1つのAIツールを把握したい場合はどの動画を見ればいいですか？",
      answer: "Copilotの解説（XHPTmvBn9bM）が28分と最も短く、機能の全体像を効率的に確認できます。プロンプトのコツだけ知りたい場合はqcui5UQV45U（16分）が手早いです。"
    },
    {
      question: "複数のAIツールを比較しながら学べますか？",
      answer: "ChatGPT・Copilot・Claude・Gemini系ツール・Codexがそれぞれ独立した動画でカバーされています。とくにCodexの解説動画（ESGl8Juwytc）ではClaude Codeとの比較チャプターも用意されています。"
    },
  ],
  relatedLinks: [
    { label: "チャンネル特集の一覧", href: "/guide/channels/" },
    { label: "ChatGPTの動画一覧", href: "/genre/ai/ChatGPT/" },
    { label: "Codexガイド", href: "/guide/codex/" },
  ]
};

export default guide;
