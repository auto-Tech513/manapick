// meta description の長さを Bing の推奨（150〜160字）にそろえる部品（seo-1205 仕様 5、2026-12-05 14:4x）。
// - base（各ページの既存の説明文）が 150〜160字ならそのまま返す（変えない）。
// - 160字を超えるときは、160字以内の最後の文末（。）で切る（文の途中で切らない。意味を足さない）。
// - 150字に届かないときは、extras（そのページに表示している事実の1文）から、150〜160字に収まる組み合わせを
//   足す文が少ない順・先に書いた文を優先して選ぶ（文の順番は変えない）。収まる組み合わせが無いときは、
//   160字を超えない範囲で先に書いた文から足す（150字未満のまま残る）。
// title・本文は変えない。足す文は、そのページに表示している事実だけにする（呼び出し側で選ぶ）。
export const META_DESCRIPTION_MIN = 150;
export const META_DESCRIPTION_MAX = 160;

type Extra = string | null | undefined | false;

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function trimToSentence(value: string) {
  if (value.length <= META_DESCRIPTION_MAX) return value;
  const head = value.slice(0, META_DESCRIPTION_MAX);
  const end = Math.max(head.lastIndexOf("。"), head.lastIndexOf("！"), head.lastIndexOf("？"));
  if (end >= 0) return head.slice(0, end + 1);
  return head.slice(0, META_DESCRIPTION_MAX - 1) + "…";
}

export function fitMetaDescription(base: string, extras: readonly Extra[] = []): string {
  const original = normalize(base);
  if (original.length >= META_DESCRIPTION_MIN && original.length <= META_DESCRIPTION_MAX) return original;
  const head = trimToSentence(original);
  if (head.length >= META_DESCRIPTION_MIN) return head;
  const sentences = extras
    .filter((extra): extra is string => Boolean(extra))
    .map(normalize)
    .filter((sentence, index, list) => sentence && !head.includes(sentence) && list.indexOf(sentence) === index)
    .slice(0, 8);
  // 150〜160字に収まる組み合わせのうち、足す文が少ないもの（同数なら先に書いた文を優先）を選ぶ。文の順番は変えない。
  const masks = Array.from({ length: 1 << sentences.length }, (_, mask) => mask)
    .filter((mask) => mask > 0)
    .sort((a, b) => bitCount(a) - bitCount(b) || lowFirst(a, b, sentences.length));
  for (const mask of masks) {
    const text = head + sentences.filter((_, index) => mask & (1 << index)).join("");
    if (text.length >= META_DESCRIPTION_MIN && text.length <= META_DESCRIPTION_MAX) return text;
  }
  // 150字に届く組み合わせが無いときは、160字を超えない範囲で先に書いた文から足す。
  let text = head;
  for (const sentence of sentences) {
    if (text.length + sentence.length <= META_DESCRIPTION_MAX) text += sentence;
  }
  return text;
}

function bitCount(value: number) {
  let count = 0;
  for (let rest = value; rest; rest &= rest - 1) count += 1;
  return count;
}

// 先に書いた文（下位ビット）を多く含む組み合わせを先にする。
function lowFirst(a: number, b: number, size: number) {
  for (let index = 0; index < size; index += 1) {
    const bit = 1 << index;
    if ((a & bit) !== (b & bit)) return a & bit ? -1 : 1;
  }
  return 0;
}
