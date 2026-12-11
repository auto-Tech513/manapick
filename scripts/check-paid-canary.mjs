// 有料部分の漏れ検査（本家。ai リポジトリ scripts/check-paid-canary.mjs と同じ目印を見る。rev2-1206 段階3）。
// 1) ビルド出力（HTML・RSC の .txt・.json・.xml・.js・.css・.md・.csv）とリポジトリのソース（app・components・lib・content・public・data・scripts・functions）に、
//    有料本文の目印「MPK-PAID-」が1件でもあれば失敗。有料本文はリポジトリに置かず、購入者配信の Worker の D1 にだけ置く
//    （目印は D1 に入れる各本文の末尾に付く。ai の workers/members/scripts/items-to-sql.mjs）。
// 2) 購入者ページ（/premium/library/）は常に noindex で、サイトマップ・llms・検索用の索引に載せない。
// 3) 商品ページの扱いは PAYMENT_LINKS の状態で決まる（2026-12-12 の販売開始で、この形に変えた）。
//    - 販売中（PAYMENT_LINKS に Stripe の Payment Link がある）：索引可（noindex 無し）、サイトマップに載せ、
//      ページ内にその購入リンクがあり、/premium/ の外（トップ・ガイド等）からリンクされていること。
//    - 準備中（PAYMENT_LINKS が空）：noindex、サイトマップに載せず、購入リンクを置かず、/premium/ の外からリンクしないこと。
// 4) /premium/ のページに AdSense の手動枠・Offer の構造化データが無く、自動広告も読み込まない目印（AdFreeScreen の data-ad-free-screen）があること。
// 5) 購入ボタン：PAYMENT_LINKS（app/premium/_lib/products.ts）の値は空か Stripe の Payment Link の形（https://buy.stripe.com/<英数字・_・->）だけ。
//    javascript: の href は置かない。
//
//   node scripts/check-paid-canary.mjs [out]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const outDir = path.join(root, process.argv[2] ?? "out");
const MARK = "MPK-PAID-";
const errors = [];
const self = fileURLToPath(import.meta.url);

const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? (entry.name === "node_modules" ? [] : walk(path.join(dir, entry.name))) : [path.join(dir, entry.name)]))
    : [];

// 1) ソース
let sourceScanned = 0;
for (const dir of ["app", "components", "lib", "content", "public", "data", "scripts", "functions"]) {
  for (const file of walk(path.join(root, dir))) {
    if (file === self || !/\.(tsx?|mjs|js|json|md|txt|xml|html|csv)$/.test(file)) continue;
    sourceScanned += 1;
    if (fs.readFileSync(file, "utf8").includes(MARK)) errors.push(`${path.relative(root, file)} に有料本文の目印がある`);
  }
}

// 商品ページの slug（app/premium/_lib/products.ts の HONKE_PRODUCTS の slug）
const productsSource = fs.readFileSync(path.join(root, "app/premium/_lib/products.ts"), "utf8");
const listSource = productsSource.slice(productsSource.indexOf("export const HONKE_PRODUCTS"), productsSource.indexOf("export const PRODUCT_NAMES"));
const productSlugs = [...listSource.matchAll(/^\s+slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]);
if (!productSlugs.length) errors.push("app/premium/_lib/products.ts から商品の slug を読めない");

// 5) PAYMENT_LINKS の値（ソース）。販売中かどうかもここで決める
const linksStart = productsSource.indexOf("export const PAYMENT_LINKS");
const linksSource = linksStart < 0 ? "" : productsSource.slice(linksStart, productsSource.indexOf("};", linksStart));
if (!linksSource) errors.push("app/premium/_lib/products.ts に PAYMENT_LINKS が無い");
const paymentLinks = {};
for (const m of linksSource.matchAll(/^\s*"?([^":\s]+)"?\s*:\s*(["'`])(.*?)\2/gm)) {
  if (m[3] !== "" && !/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_-]+$/.test(m[3])) errors.push(`PAYMENT_LINKS の ${m[1]} が Stripe の Payment Link の形ではない`);
  paymentLinks[m[1]] = m[3];
}
const launchedSlugs = productSlugs.filter((slug) => paymentLinks[slug]);
const pendingSlugs = productSlugs.filter((slug) => !paymentLinks[slug]);

let scanned = 0;
if (fs.existsSync(outDir)) {
  const pages = ["premium/library/index.html", ...productSlugs.map((slug) => `premium/${slug}/index.html`)];
  let sitemapText = "";
  const outsideLinks = new Set();
  for (const file of walk(outDir)) {
    if (!/\.(html|txt|json|xml|js|rsc|css|md|csv)$/.test(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    scanned += 1;
    const rel = path.relative(outDir, file).split(path.sep).join("/");
    if (text.includes(MARK)) errors.push(`${rel} に有料本文の目印がある`);
    if (rel === "sitemap.xml") sitemapText = text;
    // 2) llms・検索用の索引には /premium/ を載せない（サイトマップは下で商品ごとに判定）
    if (/(^|\/)([^/]*search-index[^/]*\.json|llms[^/]*\.txt|news-feed\.xml)$/.test(rel) && text.includes("/premium/")) errors.push(`${rel} に /premium/ のページがある`);
    // 3) 準備中の商品ページへのリンクは /premium/ の外に置かない。販売中の商品は外からのリンクを数える
    if (!rel.startsWith("premium/")) {
      for (const slug of pendingSlugs) {
        if (new RegExp(`["'](?:https://manapick\\.app)?/premium/${slug}(?:[/?#"'])`).test(text)) errors.push(`${rel} に準備中の商品ページ /premium/${slug}/ へのリンクがある`);
      }
      for (const slug of launchedSlugs) {
        if (new RegExp(`["'](?:https://manapick\\.app)?/premium/${slug}(?:[/?#"'])`).test(text)) outsideLinks.add(slug);
      }
    }
    // 4) /premium/ に広告の手動枠・Offer を置かない。javascript: の href も置かない
    if (/^premium\//.test(rel) && /\.html$/.test(rel)) {
      if (/class="[^"]*\badsbygoogle\b|data-ad-slot=/.test(text)) errors.push(`${rel} に AdSense の枠がある`);
      if (/"@type":\s*"Offer"/.test(text)) errors.push(`${rel} に Offer の構造化データがある`);
      if (/href="\s*javascript:/i.test(text)) errors.push(`${rel} に javascript: のリンクがある`);
    }
  }
  // 2)・3) サイトマップ：購入者ページと準備中の商品は載せない。販売中の商品は載せる
  if (sitemapText.includes("/premium/library/")) errors.push("sitemap.xml に購入者ページ /premium/library/ がある");
  for (const slug of pendingSlugs) {
    if (sitemapText.includes(`/premium/${slug}/`)) errors.push(`sitemap.xml に準備中の商品ページ /premium/${slug}/ がある`);
  }
  for (const slug of launchedSlugs) {
    if (!sitemapText.includes(`/premium/${slug}/`)) errors.push(`sitemap.xml に販売中の商品ページ /premium/${slug}/ が無い`);
    if (!outsideLinks.has(slug)) errors.push(`販売中の商品ページ /premium/${slug}/ へのリンクが /premium/ の外に無い`);
  }
  for (const page of pages) {
    const file = path.join(outDir, page);
    if (!fs.existsSync(file)) errors.push(`${page} が無い`);
    else {
      const html = fs.readFileSync(file, "utf8");
      const slug = page.startsWith("premium/") && page !== "premium/library/index.html" ? page.split("/")[1] : null;
      const noindex = /<meta name="robots" content="noindex, nofollow"\/?>/.test(html);
      // 購入者ページと準備中の商品は noindex 必須。販売中の商品は noindex を付けない
      if (slug && launchedSlugs.includes(slug)) {
        if (noindex) errors.push(`${page} は販売中なのに noindex がある`);
        if (!html.includes(paymentLinks[slug])) errors.push(`${page} に PAYMENT_LINKS の購入リンクが無い`);
      } else {
        if (!noindex) errors.push(`${page} に noindex が無い`);
        if (/(buy|checkout)\.stripe\.com/.test(html)) errors.push(`${page} に Stripe の購入リンクがある（販売中でないページ）`);
      }
      if (!/<span hidden="" data-ad-free-screen=""/.test(html)) errors.push(`${page} に広告を読み込まない目印（AdFreeScreen）が無い`);
    }
  }
} else {
  errors.push(`${outDir} が無い`);
}

console.log(`paid canary check: source=${sourceScanned} out=${scanned} products=${productSlugs.length} errors=${errors.length}`);
for (const error of errors) console.error(error);
if (errors.length) process.exitCode = 1;
