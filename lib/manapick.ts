import genresData from "@/content/genres.json";
import videosData from "@/content/videos.json";
import { META_DESCRIPTION_MAX, META_DESCRIPTION_MIN, fitMetaDescription } from "@/lib/meta-description";
import { videoPath, youtubeThumbnail } from "@/lib/manapick-paths";

// URL 関数は動画データを読まない lib/manapick-paths.ts に置き、ここから同じ名前で再公開する（perf-1205）
export { videoPath, youtubeThumbnail };

// The custom domain is the public canonical. Cloudflare build environments may
// omit NEXT_PUBLIC_SITE_URL, so the fallback must never point at the Pages host.
const FALLBACK_SITE_URL = "https://manapick.app";

function normalizeSiteUrl(value: string | undefined) {
  const raw = value?.trim() || FALLBACK_SITE_URL;

  try {
    return new URL(raw).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export type GenreStatus = "published" | "preparing" | "checking";

export type Genre = {
  key: string;
  label: string;
  icon: string;
  status: GenreStatus;
  note?: string;
  subgenres: string[];
  monetization: string;
  prItems: string[];
};

export type AxisScore = {
  axis: string;
  score: number;
  note: string;
};

export type ScoreStatus = "confirmed";

export type Video = {
  genre: string;
  sub: string;
  ytid: string;
  level: "初級" | "中級" | "上級";
  minutes: number;
  channel: string;
  score: number | null;
  viewCount?: number;
  publishedAt?: string;
  scoreStatus?: ScoreStatus;
  scoreConfirmedAt?: string;
  editorNote?: string;
  // YouTube Data API の thumbnails.maxres 有無（実寸確認で記録）。
  // Discover の大きな画像の振り分けに使う。未記録は「なし」として扱う。
  hasMaxresThumbnail?: boolean;
  axisScores: AxisScore[];
  title: string;
  url: string;
  tags: string[];
  review: string[];
  // 「こんな人には向いていない」欄の文章（2026-12-05 オーナー決定で全本に追加）。
  // 各動画のレコード（レビュー・軸スコア・分数・レベル等）に基づく個別の文章。
  notFor?: string;
};

export const genres = genresData as Genre[];
export const videos = videosData as Video[];

const nonConfirmedVideos = videos.filter((video) => video.scoreStatus !== "confirmed");

if (nonConfirmedVideos.length > 0) {
  const sampleIds = nonConfirmedVideos.slice(0, 8).map((video) => video.ytid).join(", ");
  throw new Error(
    "All Manapick videos must be owner-confirmed before build. " +
      "nonConfirmed=" +
      nonConfirmedVideos.length +
      (sampleIds ? " sample=" + sampleIds : "")
  );
}

export const publishedGenreKeys = genres
  .filter((genre) => genre.status === "published")
  .map((genre) => genre.key);

// 汎用コメントの機械的な定義（監査 scripts/audit-content.mjs と同一）：
// 同一の（軸・点数・文）が10本以上に出現するノートは「汎用」とみなす。
// 規約・権利は全動画で同一文が正当なため対象外。表示側の正直化
// （汎用コメントの扱い）はこの集合だけを根拠にする。
const GENERIC_NOTE_THRESHOLD = 10;
const axisNoteKey = (entry: AxisScore) => `${entry.axis}|${entry.score}|${entry.note}`;
const axisNoteCounts = new Map<string, number>();
for (const video of videos) {
  for (const entry of video.axisScores) {
    if (entry.axis === "規約・権利") continue;
    axisNoteCounts.set(axisNoteKey(entry), (axisNoteCounts.get(axisNoteKey(entry)) ?? 0) + 1);
  }
}
const genericAxisNoteKeys = new Set(
  Array.from(axisNoteCounts.entries())
    .filter(([, count]) => count >= GENERIC_NOTE_THRESHOLD)
    .map(([key]) => key)
);

export function isGenericAxisNote(entry: AxisScore) {
  return entry.axis !== "規約・権利" && genericAxisNoteKeys.has(axisNoteKey(entry));
}

export function genericAxisNoteCount(video: Video) {
  return video.axisScores.filter((entry) => isGenericAxisNote(entry)).length;
}

export function subGenrePath(key: string, sub: string) {
  return "/genre/" + key + "/" + encodeURIComponent(sub) + "/";
}

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

// Discover の大きな画像（幅1200px以上・16:9）用。maxres（1280×720）が
// ある動画はそれ、無い動画は生成カード（/og/videos/、1280×720）を使う。
export function videoLargeImage(video: Video) {
  return video.hasMaxresThumbnail
    ? "https://i.ytimg.com/vi/" + video.ytid + "/maxresdefault.jpg"
    : absoluteUrl("/og/videos/" + video.ytid + ".png");
}

// ページ内のポスター（VideoEmbed）用（perf-1205）：生成カードは同じ画素の可逆 WebP（PNG の約半分）を使う。
// og:image・JSON-LD・Discover 用は videoLargeImage（PNG）のまま。
export function videoPosterImage(video: Video) {
  return video.hasMaxresThumbnail
    ? "https://i.ytimg.com/vi/" + video.ytid + "/maxresdefault.jpg"
    : absoluteUrl("/og/videos/" + video.ytid + ".webp");
}

export function youtubeEmbedUrl(ytid: string) {
  return "https://www.youtube-nocookie.com/embed/" + ytid;
}

export function genreDisplayName(key: string) {
  if (key === "biz") return "Office・資料作成";
  const genre = genres.find((item) => item.key === key);
  return genre ? genre.label : key;
}

export function genreLabel(key: string) {
  const shortLabels: Record<string, string> = {
    ai: "生成AI",
    prog: "プログラミング",
    video: "動画編集",
    english: "英語",
    data: "データ分析",
    marke: "Webマーケ",
    biz: "Office・資料",
    shikaku: "資格",
    kaikei: "会計資格",
    money: "お金・投資"
  };
  return shortLabels[key] ?? genreDisplayName(key);
}

export function scoreStatus(_video: Video): ScoreStatus {
  return "confirmed";
}

export function scoreText(video: Video) {
  return video.score === null ? "スコア準備中" : video.score + "/35";
}

export function scoreLabel(video: Video) {
  return scoreText(video) + " 運営者が採点済み";
}

export function scoreConfirmationDate(video: Video) {
  if (!video.scoreConfirmedAt) return null;
  return video.scoreConfirmedAt.replace(/-/g, "/");
}

/** YouTube の公開日（日本時間の日付、YYYY/MM/DD）。保持している publishedAt をそのまま表示に使う（2026-11-13、所有者承認 2026-11-11）。 */
export function youtubePublishedDate(video: Video) {
  if (!video.publishedAt) return null;
  const time = new Date(video.publishedAt);
  if (Number.isNaN(time.getTime())) return null;
  return new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(time);
}

export function videoFreshness(video: Video): { label: string; tone: "new" | "evergreen"; note: string } | null {
  if (!video.publishedAt) return null;
  const publishedTime = new Date(video.publishedAt).getTime();
  if (Number.isNaN(publishedTime)) return null;
  const ageDays = Math.max(0, (Date.now() - publishedTime) / (1000 * 60 * 60 * 24));
  if (ageDays <= 180) {
    return { label: "新着", tone: "new", note: "公開から半年以内の動画です。" };
  }
  if (ageDays >= 365 * 3 && (video.score ?? 0) >= 28) {
    return { label: "定番", tone: "evergreen", note: "公開から時間が経っても基礎確認に使いやすい動画です。" };
  }
  return null;
}

export function displayChannel(video: Video) {
  const channel = video.channel?.trim();
  if (!channel || channel.includes("確認")) return null;
  return channel;
}

export function videoDescription(video: Video) {
  // レビュー1文目だけでは短く重複もあるため、掲載データ（ジャンル・レベル・長さ・確定スコア）を添えて一意で具体的な説明にする。
  // 2026-11-13: Bing Webmaster の「meta description が短すぎる」指摘（実測で動画ページの64%が80字未満）への対応として、
  // 1文目が短い場合は2文目（扱う内容）も足し、全体の上限も150字から160字へ広げる。
  // 2026-12-05（seo-1205 仕様 5）：150〜160字に届かない動画は、残りのレビュー文（ページの3行レビュー）と、
  // ページに表示しているチャンネル名・YouTube公開日・採点済みの表示を足して 150〜160字にする。150〜160字の動画は変えない。
  const legacy = legacyVideoDescription(video);
  if (legacy.length >= META_DESCRIPTION_MIN && legacy.length <= META_DESCRIPTION_MAX) return legacy;
  const suffix = videoDescriptionSuffix(video);
  const lines = videoReviewLines(video);
  let base = lines[0] ?? video.title.replace(/\s+/g, " ").trim();
  for (const line of lines.slice(1)) {
    if (base.length + suffix.length >= META_DESCRIPTION_MIN) break;
    base = `${base}${line}`;
  }
  const head = compactText(base, Math.max(40, META_DESCRIPTION_MAX - suffix.length)) + suffix;
  const channel = displayChannel(video);
  const published = youtubePublishedDate(video);
  return fitMetaDescription(head, [
    channel ? `${channel}の動画。` : null,
    published ? `YouTube公開日は${published}。` : null,
    "運営者が7軸35点で採点済み。",
    video.scoreConfirmedAt ? `確認日は${scoreConfirmationDate(video)}。` : null,
    "運営者が採点済み。"
  ]);
}

function videoReviewLines(video: Video) {
  return (video.review ?? []).map((line) => line.replace(/\s+/g, " ").trim()).filter(Boolean);
}

function videoDescriptionSuffix(video: Video) {
  const facts = [
    video.sub && video.sub !== genreLabel(video.genre) ? `${genreLabel(video.genre)}「${video.sub}」` : genreLabel(video.genre),
    video.level,
    video.minutes > 0 ? `約${video.minutes}分` : null,
    typeof video.score === "number" ? `Manapickスコア${video.score}/35` : null
  ].filter(Boolean).join("・");
  return `（${facts}）`;
}

// 2026-12-05 までの組み立て（150〜160字の動画はこの結果をそのまま使う）。
function legacyVideoDescription(video: Video) {
  const suffix = videoDescriptionSuffix(video);
  const lines = videoReviewLines(video);
  let base = lines[0] ?? video.title.replace(/\s+/g, " ").trim();
  if (base.length < 70 && lines[1]) base = `${base}${lines[1]}`;
  // それでも短い場合は3文目（向いている人・注意点）まで足す。Bing の推奨は150〜160字。
  if (base.length < 100 && lines[2]) base = `${base}${lines[2]}`;
  return compactText(base, Math.max(40, 160 - suffix.length)) + suffix;
}

function compactText(value: string, maxLength: number) {
  const normalized = value.replace(/\s+/g, " ").trim();
  return normalized.length > maxLength ? normalized.slice(0, maxLength - 1) + "…" : normalized;
}

// 軸コメントは文の途中で切り取ったり、文の途中に埋め込んだりしない。
// 必ず独立した1文として置くことで、「内容。点を評価しています」のような
// 文の破綻（2026-11-04 の横断評価で実測）を防ぐ。
function noteSentence(note: string) {
  const normalized = note.replace(/\s+/g, " ").trim();
  if (!normalized) return "";
  return /[。！？]$/.test(normalized) ? normalized : normalized + "。";
}

// 表示側の正直化（専門家裁定 2026-11-05）：生成プローズでは汎用ノートを
// 引用しない。軸の選定（スコア順）とスコア文は維持し、引用だけを空にする。
// 汎用軸を避けて選び直すと「最も高い」等の文が虚偽になるため行わない。
function quotableNote(entry: AxisScore) {
  return isGenericAxisNote(entry) ? "" : noteSentence(entry.note);
}

function stableIndex(value: string, length: number, salt = 0) {
  if (length <= 0) return 0;
  return (Array.from(value).reduce((total, char, index) => {
    return (total + char.charCodeAt(0) * (index + 1 + salt)) % 1000003;
  }, 97 + salt) % length);
}

function includesEither(a: string, b: string) {
  const left = a.trim().toLowerCase();
  const right = b.trim().toLowerCase();
  if (!left || !right) return false;
  return left.includes(right) || right.includes(left);
}

function subjectTagKind(video: Video, tag: string) {
  if (includesEither(tag, video.sub)) return "sub";
  if (includesEither(tag, genreDisplayName(video.genre)) || includesEither(tag, genreLabel(video.genre))) return "genre";
  return null;
}

function isLowValueLearningTag(tag: string) {
  const value = tag.trim();
  return /^\d+$/.test(value) || /^20\d{2}$/.test(value);
}

export function videoPositionText(video: Video) {
  const genreName = genreDisplayName(video.genre);
  const duration = video.minutes >= 40 ? "じっくり取り組む" : "短時間で全体像をつかみやすい";
  const variants = [
    `この動画は、${genreName}の中でも「${video.sub}」に焦点を当てた${video.level}向けの${video.minutes}分コンテンツです。${duration}長さなので、学習の入口や復習ポイントを確認し、次に見る動画を選ぶための基準にできます。`,
    `${video.minutes}分という尺で、${genreName}の「${video.sub}」を${video.level}の視点から扱う1本です。先に全体像をつかみたいときも、見終わった後に理解の抜けを探したいときも使いやすい位置づけです。`,
    `${video.level}の学習者が「${video.sub}」（${genreName}）の要点をつかむための${video.minutes}分です。長すぎず短すぎない範囲で、重要なテーマを確認してから次の学習へ進めます。`,
    `${genreName}を学び直す中で「${video.sub}」を確認したい人向けに、${video.minutes}分でまとまった動画です。まず見る動画を絞りたいときの候補として、レベル感と所要時間を見ながら選べます。`
  ];

  return variants[stableIndex(video.ytid, variants.length, 3)];
}

export function videoAudienceText(video: Video) {
  const levelAudience: Record<Video["level"], string> = {
    初級: "前提知識が少なく、まず全体像や基本操作を押さえたい人",
    中級: "基礎を一通り触り、次に実践や応用へ進みたい人",
    上級: "実務・試験・制作などで、より具体的な使い方を確認したい人"
  };
  const genreAudience: Record<string, string> = {
    ai: "AIを仕事の調査、文章作成、思考整理に取り入れたい人",
    prog: "手を動かしながらプログラミングの理解を深めたい人",
    video: "動画編集やクリエイティブ制作の流れを整えたい人",
    english: "英語学習を習慣化し、聞く・話す・試験対策につなげたい人",
    data: "ExcelやBIで数字を読み、業務改善に生かしたい人",
    marke: "Web集客や広告運用の考え方を実務に結びつけたい人",
    biz: "Office操作や資料作成を仕事の成果物につなげたい人",
    shikaku: "資格学習の範囲をつかみ、合格までの順番を決めたい人",
    kaikei: "会計・簿記・税務の基礎を仕事や資格学習に生かしたい人",
    money: "お金や投資の基礎を、生活設計の判断材料として学びたい人"
  };
  const level = levelAudience[video.level];
  const genre = genreAudience[video.genre] ?? `${genreDisplayName(video.genre)}を学び直したい人`;
  const variants = [
    `${level}に向いています。特に${genre}が、${video.sub}の要点を見比べる前の1本として使いやすい動画です。`,
    `おすすめしたいのは、${level}です。${genre}なら、視聴後に自分の目的と合う部分をメモしておくと次の動画へ進みやすくなります。`,
    `${video.level}の学習段階で、迷わずテーマを絞りたい人に合います。${genre}にとって、最初の確認や復習の材料にしやすい内容です。`,
    `基礎確認から一歩進めたい人まで、${video.level}の前提に合わせて見やすい動画です。${genre}は、関連動画を見る前の判断材料として活用できます。`
  ];

  return variants[stableIndex(video.ytid, variants.length, 17)];
}

export function videoLearningPoints(video: Video) {
  const tags = video.tags.filter((tag) => tag && !isLowValueLearningTag(tag));
  const points: string[] = [];

  for (const tag of tags) {
    const kind = subjectTagKind(video, tag);
    if (kind === "sub") {
      points.push(`この動画で押さえたい「${tag}」の考え方。`);
    } else if (kind === "genre") {
      continue;
    } else if (points.length === 0) {
      points.push(`視聴前に知っておきたい「${tag}」の見方。`);
    } else if (points.length === 1) {
      points.push(`${video.level}の段階でつまずきやすい「${tag}」の確認ポイント。`);
    } else {
      points.push(`学んだ「${tag}」を次の行動にどうつなげるか。`);
    }
    if (points.length >= 3) break;
  }

  const fallback = [
    "最初に確認したい全体像と学習テーマ。",
    `${video.level}レベルで確認したい用語・操作・考え方の流れ。`,
    `${video.minutes}分の中で、視聴後に復習すべきポイント。`,
    "関連動画へ進む前にメモしておきたい疑問点。"
  ];

  return Array.from(new Set([...points, ...fallback])).slice(0, 3);
}

export function videoAxisCommentary(video: Video) {
  const axisStyle = stableIndex(video.ytid, 2, 31);

  if (video.axisScores.length === 0) {
    const review = video.review.filter(Boolean);
    if (axisStyle === 0) {
      return [
        `この動画は7軸メモが未整備のため、既存レビューをもとに視聴前の判断材料を整理しています。${review[0] ?? `${video.sub}の学習テーマを確認する入口として使えます。`}`,
        review[1]
          ? `レビューでは「${review[1]}」と整理しています。${video.level}の学習者は、見終わったあとに自分の目的と合う部分をメモしておくと次の動画を選びやすくなります。`
          : `${video.level}の学習者は、見終わったあとに理解できた点と追加で調べたい点を分けておくと、次の動画を選びやすくなります。`
      ];
    }

    return [
      `7軸メモがない動画では、レビュー本文を中心に確認します。${review[0] ?? `${video.sub}の学習テーマを確認する入口として使えます。`}`,
      review[1]
        ? `補足として「${review[1]}」という見立てがあります。視聴後は、分かった点と追加確認したい点を分けておくと関連動画を選びやすくなります。`
        : `視聴後は、分かった点と追加確認したい点を分けておくと関連動画を選びやすくなります。`
    ];
  }

  const descending = [...video.axisScores].sort((a, b) => b.score - a.score);
  const ascending = [...video.axisScores].sort((a, b) => a.score - b.score);
  const top = descending[0];
  const second = descending.find((axis) => axis.axis !== top.axis);
  const low = ascending[0];
  const lines =
    axisStyle === 0
      ? [`${video.sub}の観点では「${top.axis}」が最も高く${top.score}/5です。${quotableNote(top)}`]
      : [`採点上の強みは「${top.axis}」で${top.score}/5です。${quotableNote(top)}`];

  if (second) {
    lines.push(
      axisStyle === 0
        ? `あわせて「${second.axis}」も${second.score}/5です。${quotableNote(second)}`
        : `次に高いのは「${second.axis}」で${second.score}/5です。${quotableNote(second)}`
    );
  }

  if (low.axis === top.axis) {
    // 全軸同点などで最高軸と最低軸が同じ場合は、同じ軸・同じコメントを
    // 「強み」と「弱点」の両方に使い回さない。
    lines.push(
      `軸ごとの点数に大きな差はなく、最も低い軸でも${low.score}/5です。弱点の有無よりも、自分の目的に合うかで選ぶと判断しやすい動画です。`
    );
  } else if (second && low.axis === second.axis) {
    // 2番目に紹介した軸がそのまま最低軸でもある場合は、同じコメントを繰り返さない。
    lines.push(
      low.score <= 3
        ? `点数が最も低い軸も「${low.axis}」の${low.score}/5です。必要なら関連動画や教材で補う前提で見ると安心です。`
        : `点数が最も低い軸も「${low.axis}」の${low.score}/5です。大きな弱点は少ないものの、自分の目的に合うかは視聴前に確認しておくと無駄がありません。`
    );
  } else if (low.score <= 3) {
    lines.push(
      axisStyle === 0
        ? `一方で「${low.axis}」は${low.score}/5です。${quotableNote(low)}必要なら関連動画や教材で補う前提で見ると安心です。`
        : `注意して見たいのは「${low.axis}」です。${low.score}/5です。${quotableNote(low)}`
    );
  } else {
    lines.push(
      axisStyle === 0
        ? `低めの軸でも「${low.axis}」が${low.score}/5あります。${quotableNote(low)}大きな弱点は少ないものの、自分の目的に合うかは視聴前に確認しておくと無駄がありません。`
        : `最も控えめな軸は「${low.axis}」ですが${low.score}/5です。${quotableNote(low)}弱点を把握したうえで視聴できます。`
    );
  }

  return lines;
}

export function videoViewingTips(video: Video) {
  const low = video.axisScores.length > 0 ? [...video.axisScores].sort((a, b) => a.score - b.score)[0] : null;
  const longTips = [
    `${video.minutes}分あるため、前半で全体像、後半で細部や演習を確認するように分けて見るのがおすすめです。`,
    `少し長めの${video.minutes}分です。最初は流れをつかみ、必要な章だけ戻って見直すと負担を抑えられます。`,
    `${video.minutes}分の動画なので、一度に完走しようとせず、区切りごとにメモを残す見方が合います。`
  ];
  const shortTips = [
    `${video.minutes}分なので、1回目は止めずに流れをつかみ、2回目で気になった用語や操作をメモすると定着しやすくなります。`,
    `${video.minutes}分で見られるため、まず通して確認し、必要な部分だけ後から戻る使い方が向いています。`,
    `短めの${video.minutes}分です。視聴後に「分かったこと」と「まだ曖昧なこと」を分けておくと次の学習につながります。`
  ];
  const durationTip =
    video.minutes >= 40
      ? longTips[stableIndex(video.ytid, longTips.length, 43)]
      : shortTips[stableIndex(video.ytid, shortTips.length, 43)];
  const caution = low
    ? low.score <= 3
      ? `気をつけたい点は「${low.axis}」です。${quotableNote(low)}`
      : `最低スコア軸は「${low.axis}」ですが${low.score}/5あります。${quotableNote(low)}自分の目的と合う部分を中心に見ると使いやすいです。`
    : `7軸メモがない動画なので、レビュー本文とタイトルを照らし合わせ、必要に応じて関連動画で補足確認してください。`;

  return [durationTip, caution];
}

export function videoEditorialSummary(video: Video, nextVideo?: Video) {
  const genreName = genreDisplayName(video.genre);
  const review = compactText(video.review.find(Boolean) ?? video.title, 52);
  const topAxis = video.axisScores.length > 0 ? [...video.axisScores].sort((a, b) => b.score - a.score)[0] : null;
  const lowAxis = video.axisScores.length > 0 ? [...video.axisScores].sort((a, b) => a.score - b.score)[0] : null;
  const audienceByLevel: Record<Video["level"], string> = {
    初級: "基礎や全体像を押さえたい人",
    中級: "実践や応用へ進みたい人",
    上級: "実務や試験対策で具体的に確認したい人"
  };
  const topAxisText = topAxis
    ? `採点では「${topAxis.axis}」が最も高く${topAxis.score}/5です。${quotableNote(topAxis)}`
    : "採点メモが薄い動画では、レビュー本文とタイトルの一致を中心に確認しています。";
  const cautionText = lowAxis
    ? topAxis && lowAxis.axis === topAxis.axis
      ? `軸ごとの点数差は小さく、最も低い軸でも${lowAxis.score}/5です。弱点よりも目的との相性で判断すると選びやすい動画です。`
      : `一方で「${lowAxis.axis}」は${lowAxis.score}/5です。${quotableNote(lowAxis)}`
    : "視聴後は、分かったことと残った疑問を分けてメモすると次の動画を選びやすくなります。";
  const nextText = nextVideo
    ? `続けるなら、次は「${compactText(nextVideo.title, 30)}」で別角度から補えます。`
    : "続けるなら、同じジャンルの関連動画へ進み、今回の理解を別角度から補うと学習が続きます。";

  return `${genreName}の「${video.sub}」を${video.level}で学ぶ人向けに、${video.minutes}分で確認できる1本です。${audienceByLevel[video.level]}に向いています。レビューでは「${review}」と整理しています。${topAxisText}${cautionText}${nextText}`;
}

export function findVideo(ytid: string) {
  return videos.find((video) => video.ytid === ytid) ?? null;
}

export function relatedVideos(video: Video, limit = 6) {
  const candidates = videos
    .filter((item) => item.ytid !== video.ytid)
    .filter((item) => publishedGenreKeys.includes(item.genre));

  const sameSub = candidates
    .filter((item) => item.sub === video.sub)
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  const sameGenre = candidates
    .filter((item) => item.sub !== video.sub && item.genre === video.genre)
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  const fallback = candidates
    .filter((item) => item.genre !== video.genre)
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1));

  const seen = new Set<string>();
  return [...sameSub, ...sameGenre, ...fallback].filter((item) => {
    if (seen.has(item.ytid)) return false;
    seen.add(item.ytid);
    return true;
  }).slice(0, limit);
}

export function isoDuration(minutes: number) {
  return "PT" + Math.max(1, Math.round(minutes)) + "M";
}
