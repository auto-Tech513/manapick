/* 8サイト横断検索（manapick 8サイト＋サ印帳で同じもの。正本は ops/kit/netsearch）。
   最初の1回押されたときだけ読み込まれる。索引は manapick.app/x/ から、いまのサイトの分を先に、残りを続けて読む。
   話し言葉の条件（合格率30%以上の国家資格、年収600万円以上の仕事、東京で水風呂のあるサウナ）を読み取り、チップで直せる。
   しぼりこみの数字は x/f-<site>.json（ops/bin/cross_facets.py）。すべて端末の中で計算し、打った言葉はどこへも送らない。 */
(() => {
  if (window.manapickSearch) return;
  const BASE = "https://manapick.app/x/";
  const SITES = {
    manapick: ["学ぶ", "#5b82f0", "https://manapick.app"], "manapick-ai": ["AI", "#ff4b3a", "https://ai.manapick.app"], "manapick-license": ["資格", "#1fa04a", "https://license.manapick.app"],
    "manapick-career": ["仕事", "#e9b800", "https://career.manapick.app"], "manapick-company": ["企業", "#d0246c", "https://company.manapick.app"], "manapick-politics": ["法律・政治", "#7c4ae8", "https://politics.manapick.app"], "manapick-psych": ["心理", "#1fb2c8", "https://psych.manapick.app"], saincho: ["サウナ", "#c3392b", "https://saincho.jp"]
  };
  const HERE = Object.keys(SITES).find((id) => location.host === SITES[id][2].slice(8)) || document.documentElement.dataset.netSite || "manapick";
  const ORDER = [HERE, ...Object.keys(SITES).filter((id) => id !== HERE)];
  const norm = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/[\s・，、。「」『』【】（）()|｜\-‐–—:：!！?？]/g, "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const store = { get: () => { try { return JSON.parse(localStorage.getItem("net-search-recent") || "[]"); } catch { return []; } }, set: (v) => { try { localStorage.setItem("net-search-recent", JSON.stringify(v.slice(0, 6))); } catch { /* 保存できない環境では履歴を出さない */ } } };
  let rows = [], lists = {}, loaded = {}, meta = { syn: [], pin: [], try: [], hot: [] }, started = false, shown = null, flip = false, host, root, el = {}, site = "", limit = 24, from = null, timer = 0;

  // ---- 話し言葉の条件と、しぼりこみ
  const HINT = [["license", "manapick-license", "資格", /資格|検定|免許|試験/], ["career", "manapick-career", "職業", /職業|仕事|職種|働/], ["company", "manapick-company", "企業", /企業|会社|メーカー|銘柄|上場/], ["ai", "manapick-ai", "AIツール", /ai(?!r)|生成|ツール|アプリ/], ["sauna", "saincho", "サウナ", /サウナ|銭湯|温泉|水風呂/], ["video", "manapick", "学習動画", /動画|講座/], ["psych", "manapick-psych", "心理学の話", /心理|実験|効果/]];
  const EX = { license: ["合格率30%以上の国家資格", "勉強時間100時間以内の資格"], career: ["年収600万円以上の仕事", "資格なしで始められる仕事"], company: ["平均年収1000万円以上の会社", "配当利回り4%以上のプライム企業"], ai: ["無料で日本語が使えるAI", "月3000円以下のAI 画像"], sauna: ["東京で水風呂のある1000円以下のサウナ", "深夜も入れる大阪のサウナ"], video: ["20分以内の初級の動画"], psych: ["根拠が見つからない心理学の話"] };
  const FAC = {}, facWait = {}; let man = {}, manFor = "", sort = null, panel = false, kind = "", pick = [], cmp = false, talk = null, forced = "";
  const nf = (v) => Number(v).toLocaleString("ja-JP");
  async function facets(id) { // id：license など
    const h = HINT.find((x) => x[0] === id); if (!h || FAC[id] || facWait[id]) return; facWait[id] = 1;
    try { const j = await (await fetch(BASE + "f-" + h[1] + ".json")).json(); for (const c of j.s) { c.site = h[1]; c.noun = h[2]; FAC[c.id] = c; } } catch { facWait[id] = 0; FAC[id] = null; }
    render();
  }
  const rx = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const optNames = (f, i) => { const o = f.o[i], n = [o, ...((f.a && f.a[i]) || [])]; if (f.k === "pref") n.push(o.replace(/[都府県]$/, "")); if (f.k === "cat" || f.k === "ind" || f.k === "g") n.push(...o.split(/[・／/]/).filter((x) => x.length > 1)); return n.map(low).filter((x) => x.length > 1).sort((a, b) => b.length - a.length); };
  const low = (t) => String(t).normalize("NFKC").toLowerCase();
  const UNIT = { "%": "(?:%|パーセント)", 円: "円", 万円: "万円?", 億円: "億円?", 人: "[人名]", 時間: "時間", 分: "分", 度: "(?:度|℃)", "／5": "点" };
  function parse(q, S) { // 1つの種類について、条件と残りの言葉に分ける
    let t = " " + low(q) + " "; const C = []; let so = null; const eat = (m) => { t = t.replace(m, " "); };
    if (S.id === "license") t = t.replace(/難易度[がの]?(低|易)[いし]*い?|難しくない/, " やさしい ").replace(/難易度[がの]?高い?|難しい/, " 難しい 難関 最難関 "); if (S.id === "company") t = t.replace(/(^|[^a-z])it(?![a-z])/, "$1情報・通信業 ");
    for (const pass of [0, 1]) S.f.forEach((f, fi) => {
      if (f.t !== "n" || C.some((c) => c.f === fi) || (so && so.f === fi)) return; const names = [f.l.replace(/（.*/, ""), f.s, ...(f.a || [])].filter(Boolean).map(low).sort((a, b) => b.length - a.length), nm = names.map(rx).join("|");
      const N = "(?:約|およそ)?\\s*([\\d,.]+)\\s*(万|億)?", U = f.u === "万円" ? "円?" : f.u === "億円" ? "円?" : f.u === "円" ? "円" : UNIT[f.u], P = "\\s*(以上|超え?る?|より高い?|より多い?|以下|以内|未満|まで|より安い?|より低い?|より短い?|を切る|台)?";
      let m = t.match(new RegExp(`(?:${nm})[がはのをも、:\\s]*${N}\\s*(?:${U})?${P}`)) || (!pass || f.u === "／5" ? null : t.match(new RegExp(`${N}\\s*${f.u === "万円" ? "(?<=万)円?" : f.u === "億円" ? "(?<=億)円?" : U}${P}`)));
      if (m && !(f.u === "万円" && !m[2] && Number(m[1].replace(/,/g, "")) < 100) && !(f.u === "円" && m[2] === "億")) {
        let v = Number(m[1].replace(/,/g, "")); if (f.u === "円" && m[2] === "万") v *= 1e4; if (f.u === "万円" && m[2] === "億") v *= 1e4; if (f.u === "億円" && m[2] === "万") return; if (f.u === "度" && (/水/.test(f.l) ? v > 40 : v < 40)) return;
        const w = m[3] || "", op = /以上|超|高|多/.test(w) ? "ge" : /以下|以内|未満|まで|安|低|短|切/.test(w) ? "le" : f.b > 0 ? "ge" : "le"; if (v > 0) { C.push({ f: fi, op, v }); eat(m[0]); return; }
      }
      if (!pass) return; m = t.match(new RegExp(`(?:${nm})[がはの]?\\s*(高い?|多い?|大きい?|低い?|安い?|少ない?|短い?|長い?)?`)); if (!m) return;
      if (f.u === "／5") { C.push({ f: fi, op: "ge", v: 4 }); eat(m[0]); return; }
      const lone = low(f.l) === m[0].trim(); if (lone && !/順|ランキング/.test(t)) return; so = { f: fi, d: /高|多|大き|長/.test(m[1] || "") ? -1 : /低|安|少|短/.test(m[1] || "") ? 1 : f.b > 0 ? -1 : 1 }; eat(m[0]);
    });
    S.f.forEach((f, fi) => { if (f.t !== "s") return; const all = f.o.flatMap((_, i) => optNames(f, i).map((n) => [n, i])).sort((a, b) => b[0].length - a[0].length), got = []; for (const [n, i] of all) if (t.includes(n)) { if (S.noun && low(S.noun) === n) continue; got.includes(i) || got.push(i); eat(n); } if (got.length) C.push({ f: fi, op: "in", v: got }); });
    const rest = t.replace(new RegExp(HINT.find((h) => h[0] === S.id)[3].source, "g"), " ").replace(/(おすすめ|オススメ|人気|教えて|探して|さがして|知りたい|ください|ほしい|欲しい|したい|してみたい|始められる|はじめられる|取れる|とれる|行ける|入れる|使える|受けられる|選べる|ランキング|一覧|ところ|もの|こと|ある|いい|良い|高い|安い|順)/g, " ").split(/[\s、。,!?！？・]+|の|で|が|を|に|は|と|な|も|へ/).map(norm).filter((w) => w.length > 1);
    return { S, C, so, rest };
  }
  function intent(q) { // どの種類の、どんな条件か。読み取れないときは null
    if (forced) { const h = HINT.find((x) => x[0] === forced); if (!low(q).startsWith(low(h[2]))) forced = ""; else { facets(forced); const S = FAC[forced]; return S ? { ...parse(q, S), sc: 9 } : null; } }
    const t = low(q), ids = HINT.filter((h) => h[3].test(t)).map((h) => h[0]); const here = HINT.filter((h) => h[1] === HERE).map((h) => h[0]); const num = /\d/.test(t), cand = [...new Set([...ids, ...(num || !ids.length ? here : [])])];
    cand.forEach(facets); if (ids.some((i) => !(i in FAC))) return null; /* 言葉が指す種類を読み込んでいる間は、別の種類で答えない */ let best = null;
    for (const id of cand) { const S = FAC[id]; if (!S) continue; const p = parse(q, S), hint = ids.includes(id), place = id === "sauna" && hint && p.rest.length && p.rest.every((w) => facRows(S).filter(({ r }) => r.a.includes(w) || r.b.includes(w)).length > 2), n = p.C.length + (place ? 1 : 0), nums = p.C.filter((c) => c.op !== "in").length; if (!(hint ? n || p.so : nums || n > 1)) continue; const sc = (hint ? 3 : 0) + n * 2 + nums + (here.includes(id) ? 1 : 0) + (p.so ? 1 : 0) - p.rest.length * .5; if (!best || sc > best.sc) best = { ...p, sc }; }
    return best;
  }
  const ok = (v, c) => { const x = v[c.f]; if (c.op === "in") return Array.isArray(x) ? (c.all ? c.v.every((i) => x.includes(i)) : c.v.some((i) => x.includes(i))) : c.v.includes(x); return x !== null && x !== undefined && (c.op === "ge" ? x >= c.v : x <= c.v); };
  const key = (c) => (c.op === "in" ? `${c.f}` : `${c.f}`);
  function plan(I) { // 読み取った条件に、手で足した・外した条件を重ねる
    if (manFor !== I.S.id) { man = {}; manFor = I.S.id; sort = null; pick = []; cmp = false; } if (pick.length && talk && talk.S !== I.S) { pick = []; cmp = false; }
    const M = new Map(I.C.map((c) => [key(c), { ...c, all: I.S.f[c.f].and }])); for (const k in man) man[k] ? M.set(k, { ...man[k], all: I.S.f[man[k].f].and }) : M.delete(k); return [...M.values()];
  }
  const facRows = (S) => S.rows || (S.rows = rows.filter((r) => r.s === S.site && r.u.startsWith(S.pre) && S.r[r.u.slice(S.pre.length)]).map((r) => ({ r, v: S.r[r.u.slice(S.pre.length)] })));
  const val = (f, x) => (x === null || x === undefined || (Array.isArray(x) && !x.length) ? "" : f.t === "n" ? `${nf(x)}${f.u}` : Array.isArray(x) ? x.slice(0, 3).map((i) => f.o[i]).join("・") : f.o[x]);
  const say = (f, c) => (c.op === "in" ? c.v.map((i) => f.o[i]).join(c.all ? "＋" : "か") : `${f.s || f.l} ${nf(c.v)}${f.u}${c.op === "ge" ? "以上" : "以下"}`);
  async function load() {
    if (started) return; started = true;
    fetch(BASE + "meta.json").then((r) => r.json()).then((m) => { meta = m; meta.synN = m.syn.map((g) => g.map(norm)); meta.pinR = m.pin.map((p) => [new RegExp(p[0], "i"), ...p.slice(1)]); render(); }).catch(() => {});
    const one = async (id) => {
      try {
        const res = await fetch(BASE + id + ".json"); if (!res.ok) throw 0; const data = await res.json();
        const add = []; lists[id] = [];
        data.g.forEach(([pre, label, items], gi) => {
          lists[id].push([pre, label, items.length, items.some((x) => x[0] === "")]);
          items.forEach(([p, n, x]) => add.push({ s: id, u: pre + p, n, k: label, g: gi, a: norm(n), b: x ? norm(x) : "", x: x || "" }));
        });
        rows = rows.concat(add); loaded[id] = 1;
      } catch { loaded[id] = -1; }
      render();
    };
    await one(ORDER[0]); await Promise.all(ORDER.slice(1).map(one));
  }
  function words(q) {
    return q.normalize("NFKC").trim().split(/[\s　]+/).filter(Boolean).slice(0, 6).map((w) => { const n = norm(w); const group = (meta.synN || []).find((g) => g.includes(n)); return n ? [n, ...(group || []).filter((x) => x !== n)] : null; }).filter(Boolean);
  }
  const split = (q) => q.normalize("NFKC").replace(/(について|とは|って何|ってなに|を教えて|教えて|したい|やり方|方法|なるには|なりたい|なり方|取るには|勉強|どうやって|どれくらい|いくら|ですか|ますか|なる)/g, " ").split(/[\s　、。?？!！]+|の|は|が|を|に|で|と/).filter((w) => norm(w).length > 1 && !/^(について|とは|って何|ってなに|教えて|したい|どれくらい|いくら|ですか|ますか|どうやって|なるには|なりたい|なり方|取るには|勉強)$/.test(w)).slice(0, 5).join(" ");
  // 「そのもの」のページ（資格・職業・企業・AI・法律・施設）を先に、動画は後ろに
  const WEIGHT = { 資格: 26, 職業: 26, 企業: 24, AIツール: 26, 法律: 24, サウナ施設: 20, "計算・道具": 26, 職業くわしく: 18, 用語: 5, 心理学の話: 24, 実験してみる: 22, ジャンル: 5, 動画: -16 };
  function find(q) {
    const W = words(q); if (!W.length) return []; const whole = norm(q), out = [];
    for (const r of rows) {
      let s = 0, miss = 0;
      for (const alts of W) {
        let best = 0;
        for (let i = 0; i < alts.length; i++) {
          const w = alts[i], at = r.a.indexOf(w); let v = 0;
          if (at === 0) v = 46; else if (at > 0) v = 34 - Math.min(10, at / 3); else if (r.b && r.b.includes(w)) v = 14;
          if (v && i) v *= .82; if (v > best) best = v;
        }
        if (!best) miss++; s += best;
      }
      if (!s || (miss && (miss > W.length / 2 || r.k === "動画"))) continue;
      s /= W.length; if (miss) s -= 60; if (r.a === whole) s += 60; else if (r.a.startsWith(whole)) s += 18;
      s += Math.max(0, 14 - r.a.length / 3) + Math.max(0, 9 - r.g * 1.6) + (r.s === HERE ? 7 : 0) + (WEIGHT[r.k] || 0); if (r.u.split("/").length > 4) s -= 3;
      out.push([s, r, miss]);
    }
    const full = out.filter((x) => !x[2]); if (full.length >= 12) out.splice(0, out.length, ...full); out.full = full.length;
    if (!out.length && whole.length >= 3) { // 1つも無いとき：2文字ずつの重なりで近いものを出す
      const G = [...new Set(Array.from({ length: whole.length - 1 }, (_, i) => whole.slice(i, i + 2)))];
      for (const r of rows) { const c = G.filter((g) => r.a.includes(g)).length / G.length; if (c >= .5) out.push([c * 30 + (r.s === HERE ? 2 : 0), r]); }
      out.near = true;
    }
    const near = out.near, n = out.full; out.sort((a, b) => (a[2] || 0) - (b[2] || 0) || b[0] - a[0]); const res = out.slice(0, near ? 40 : n >= 12 ? 9999 : n + 40).map((x) => x[1]); res.near = near; res.full = n; return res;
  }
  function mark(text, W) { // 打った言葉に印を付ける（ひらがな・カタカナの違いもそろえて探す）
    const chars = [...text], map = []; let flat = "";
    chars.forEach((c, i) => { for (const ch of norm(c)) { flat += ch; map.push(i); } });
    const on = new Set(); for (const alts of W) for (const w of alts) { let i = flat.indexOf(w); while (i >= 0 && w) { for (let j = i; j < i + w.length; j++) on.add(map[j]); i = flat.indexOf(w, i + w.length); } }
    let html = "", open = false; chars.forEach((c, i) => { const m = on.has(i); if (m !== open) { html += m ? "<mark>" : "</mark>"; open = m; } html += esc(c); }); return html + (open ? "</mark>" : "");
  }
  const href = (id, u) => (id === HERE ? "" : SITES[id][2]) + u.split("/").map(encodeURIComponent).join("/");
  const dot = (id) => `<i class="dot" style="--c:${SITES[id][1]}"></i>`;
  const row = (r, W) => `<a class="row" href="${href(r.s, r.u)}">${dot(r.s)}<span><b>${W ? mark(r.n, W) : esc(r.n)}</b><small>${esc(SITES[r.s][0])}${r.k === SITES[r.s][0] ? "" : "・" + esc(r.k)}${r.k === "サウナ施設" && r.x ? "・" + esc(r.x) : ""}</small></span></a>`;
  function render() {
    if (!root || host.hidden) return; shown = el.input.value;
    try { draw(); flip = !flip; el.body.style.transform = flip ? "translateZ(0)" : ""; /* iPhone で描き直されないことがあるため、描画をうながす */ } catch (error) {
      el.body.innerHTML = '<p class="note">結果を出せませんでした。ページを開き直して、もう一度試してください。</p>'; el.status.textContent = "";
      try { window.gtag?.("event", "net_search_error", { message: String(error && error.message).slice(0, 90) }); } catch { /* 計測は無くてもよい */ }
    }
  }
  function draw() {
    const q = el.input.value.trim(); el.clear.hidden = !el.input.value; if (el.mic && el.mic.dataset.ok) el.mic.hidden = !!el.input.value && el.mic.getAttribute("aria-pressed") !== "true";
    const wait = Object.keys(loaded).length < ORDER.length, bad = ORDER.filter((id) => loaded[id] === -1);
    if (!q) {
      el.tabs.hidden = true; const rec = store.get(); const own = (lists[HERE] || []).filter((x) => x[3]), ids = HINT.filter((h) => h[1] === HERE).map((h) => h[0]), ex = [...ids.flatMap((i) => EX[i]), ...Object.keys(EX).filter((i) => !ids.includes(i)).map((i) => EX[i][0])].slice(0, 4);
      const h1 = (document.querySelector("main h1, h1")?.textContent || "").trim().slice(0, 40), here = decodeURIComponent(location.pathname), near = here !== "/" && h1 && loaded[HERE] ? find((split(h1) || h1).split(/[ （(]/)[0]).filter((r) => !(r.s === HERE && r.u === here)).slice(0, 4) : [];
      const ask = `<section class="ask"><h2>話し言葉でも探せます</h2><div class="exs">${ex.map((w) => `<button type="button" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div></section>`;
      el.body.innerHTML = (rec.length ? `<section><h2>最近調べた言葉<button type="button" data-forget>消す</button></h2><div class="chips">${rec.map((w) => `<button type="button" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div></section>` : "")
        + ask + `<section><h2>条件から探す</h2>${ways()}</section>`
        + (near.length ? `<section><h2>いまのページに近いもの</h2>${near.map((r) => row(r)).join("")}</section>` : "")
        + (own.length ? `<section><h2>このサイトの一覧から探す</h2><div class="links">${own.map(([p, l, n]) => `<a href="${p}">${esc(l)}<small>${n.toLocaleString()}</small></a>`).join("")}</div></section>` : "")
        + `<section><h2>よく調べられている言葉</h2><div class="chips">${meta.try.map((w) => `<button type="button" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div></section>`
        + (meta.hot.length ? `<section><h2>8サイトでいま見られているページ</h2>${[...meta.hot].sort((a, b) => (b[0] === HERE) - (a[0] === HERE)).slice(0, 8).map(([s, u, n]) => row({ s, u, n, k: "人気" })).join("")}</section>` : "");
      el.status.textContent = ""; return;
    }
    const I = intent(q); if (I) return facet(I, q, wait); panel = false;
    let Q = q, all = find(q); if (!all.full && /[のはがをにでと]|とは|教えて|したい|なり/.test(q)) { const c = split(q), t = c && norm(c) !== norm(q) ? find(c) : []; if (t.full) { Q = c; all = t; } }
    const W = words(Q), by = {}; all.forEach((r) => { by[r.s] = (by[r.s] || 0) + 1; }); if (site && !by[site]) site = "";
    const inSite = site ? all.filter((r) => r.s === site) : all, kinds = {}; inSite.slice(0, 400).forEach((r) => { kinds[r.k] = (kinds[r.k] || 0) + 1; }); if (kind && !kinds[kind]) kind = "";
    const hit = kind ? inSite.filter((r) => r.k === kind) : inSite, show = hit.slice(0, limit), KL = Object.entries(kinds).sort((a, b) => b[1] - a[1]).slice(0, 7);
    const pins = site ? [] : (meta.pinR || []).filter((p) => p[0].test(q.normalize("NFKC"))).slice(0, 2);
    el.tabs.hidden = !all.length; el.tabs.innerHTML = [["", "すべて", all.length], ...ORDER.filter((id) => by[id]).map((id) => [id, SITES[id][0], by[id]])].map(([id, l, n]) => `<button type="button" data-site="${id}" aria-pressed="${id === site}">${id ? dot(id) : ""}${l}<small>${n.toLocaleString()}</small></button>`).join("");
    const A = site || kind || all.near ? null : answer(all, Q), ans = A ? A[1] : "", SC = scheme(hit);
    el.body.innerHTML = (KL.length > 1 && all.length > 5 && !all.near ? `<div class="kinds" role="group" aria-label="種類でしぼる">${[["", "どの種類も"], ...KL].map(([k, n], i) => `<button type="button" data-kind="${esc(k)}" aria-pressed="${k === kind}">${i ? `${esc(k)}<small>${n}</small>` : n}</button>`).join("")}</div>` : "")
      + ans + (SC && !ans ? `<button type="button" class="by" data-scheme="${SC.id}" data-w="${esc(W.length > 1 ? Q : "")}"><b>${SC.noun}を条件でしぼる</b><small>${SC.f.slice(0, 4).map((f) => f.s || f.l).join("・")}</small></button>` : "") + pins.map((p) => `<a class="pin" href="${esc(p[2])}"><b>${esc(p[1])}</b><small>${esc(p[3])}</small></a>`).join("")
      + (all.near ? `<p class="note">「${esc(q)}」を含む題名は見つかりませんでした。言葉の近いページを出しています。</p>` : "")
      + show.filter((r) => !(A && r === A[0])).map((r, i) => (!all.near && !site && !kind && W.length > 1 && i === all.full && i < show.length ? `<p class="note part">${i ? "言葉の一部が合うページ" : "すべての言葉を含む題名は無かったので、一部が合うページを出しています"}</p>` : "") + row(r, W)).join("")
      + (hit.length > show.length ? `<button type="button" class="more" data-more>つづきを見る（あと${(hit.length - show.length).toLocaleString()}件）</button>` : "")
      + (!all.length && !wait ? `<div class="none"><b>「${esc(q)}」は見つかりませんでした</b><p>言葉を短くするか、条件から探してみてください。</p>${ways()}<h2 style="margin-top:22px">よく調べられている言葉</h2><div class="chips">${meta.try.map((w) => `<button type="button" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div></div>` : "");
    el.status.textContent = wait ? "ほかのサイトも調べています" : bad.length ? `${bad.map((id) => SITES[id][0]).join("・")}の一覧を読み込めませんでした` : `${all.length.toLocaleString()}件`;
  }
  const ways = () => `<div class="links ways">${HINT.slice().sort((a, b) => (b[1] === HERE) - (a[1] === HERE)).map((h) => `<button type="button" data-scheme="${h[0]}">${dot(h[1])}<span>${h[2].replace("の話", "")}</span></button>`).join("")}</div>`;
  function scheme(hit) { // 結果の多くが同じ種類なら、条件でしぼる入口を出す
    const top = hit.slice(0, 30), h = HINT.find((x) => top.filter((r) => r.s === x[1] && ({ license: "資格", career: "職業", company: "企業", ai: "AIツール", sauna: "サウナ施設", video: "動画", psych: "心理学の話" })[x[0]] === r.k).length >= Math.max(3, top.length * .3)); if (!h) return null; facets(h[0]); return FAC[h[0]] || null;
  }
  const facOf = (r) => { const h = r && HINT.find((x) => x[1] === r.s), S = h && FAC[h[0]]; if (h && !(h[0] in FAC)) facets(h[0]); return S && r.u.startsWith(S.pre) ? [S, S.r[r.u.slice(S.pre.length)]] : []; };
  const inner = (r) => r.n.split(/[（(）)「」【】]/).map(norm).filter((w) => w.length > 1), askOf = (S, w) => S.f.findIndex((f) => f.t === "n" && [f.l.replace(/（.*/, ""), f.s, ...(f.a || [])].filter(Boolean).some((x) => norm(x) === w));
  function answer(all, q) { // 「宅建 合格率」のように1つに決まるときは、数字と次の一歩を先に見せる
    const T = q.normalize("NFKC").split(/\s+/).map(norm).filter(Boolean); if (!T.length || T.length > 3) return null; let best = null;
    for (const r of all.slice(0, 14)) {
      const [S, v] = facOf(r); if (!v || S.id === "video" || S.id === "psych") continue; const N = inner(r); let hit = 0, asked = [];
      const fine = T.every((w) => { const m = r.a === w || N[0] === w ? 4 : N.some((x) => x === w) ? 3 : N.some((x, i) => i && x.startsWith(w)) ? 2.5 : S.id === "company" && w.length > 2 && r.a.startsWith(w) ? 1 : 0; if (m) { hit = Math.max(hit, m); return true; } const i = askOf(S, w); if (i < 0 || !val(S.f[i], v[i])) return false; asked.push(i); return true; });
      if (!fine || !hit) continue; const big = S.id === "company" ? Math.log10(1 + (v[S.f.findIndex((f) => f.k === "sales" || f.s === "売上高" || /売上/.test(f.l))] || 0)) / 10 : 0, sc = hit + asked.length + (r.s === HERE ? .6 : 0) + big; if (!best || sc > best.sc) best = { r, S, v, asked, sc };
    }
    if (!best) return null; const { r, S, v, asked } = best, L = S.f.map((f, i) => [f, val(f, v[i]), asked.includes(i)]).filter((x) => x[1]).sort((a, b) => b[2] - a[2]); if (L.length < 2) return null;
    return [r, `<div class="ans"><a href="${href(r.s, r.u)}"><small>${S.noun}</small><b>${esc(r.n)}</b></a><dl>${L.slice(0, 6).map(([f, x, h]) => `<div${h ? ' class="hot"' : ""}><dt>${esc(f.s || f.l)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl><div class="act"><a href="${href(r.s, r.u)}">くわしく見る</a><button type="button" data-like="${S.id}" data-u="${esc(r.u)}">似た${S.noun}を探す</button></div></div>`];
  }
  function facet(I, q, wait) { // 条件で探す画面：読み取った条件のチップ、並べかえ、しぼりこみ、くらべる表
    const S = I.S, C = plan(I), R0 = facRows(S), word = (r) => I.rest.every((w) => r.a.includes(w) || r.b.includes(w)), pass0 = (x) => C.every((c) => ok(x.v, c)), got = I.rest.filter((w) => R0.some(({ r }) => r.a.includes(w) || r.b.includes(w))), used = C.length && !R0.some((x) => pass0(x) && got.every((w) => x.r.a.includes(w) || x.r.b.includes(w))) && R0.some(pass0) ? [] : got, lost = I.rest.filter((w) => !used.includes(w));
    const base = used.length ? R0.filter(({ r }) => used.every((w) => r.a.includes(w) || r.b.includes(w))) : R0, pass = (x, L) => L.every((c) => ok(x.v, c)); let hit = base.filter((x) => pass(x, C));
    const so = sort || I.so || (() => { const c = C.find((x) => x.op !== "in"); if (!c && S.id === "ai") return null; const f = c ? c.f : S.f.findIndex((x) => x.t === "n"); return f < 0 ? null : { f, d: S.f[f].b > 0 ? -1 : 1 }; })();
    if (so) hit = hit.slice().sort((a, b) => { const x = a.v[so.f], y = b.v[so.f], n = x === null || x === undefined, m = y === null || y === undefined; return n || m ? n - m : (x - y) * so.d; });
    talk = { I, C, S, base }; el.tabs.hidden = true; const nums = S.f.map((f, i) => [f, i]).filter(([f]) => f.t === "n"), miss = C.filter((c) => c.op !== "in").map((c) => [S.f[c.f], base.filter((x) => (x.v[c.f] === null || x.v[c.f] === undefined) && pass(x, C.filter((d) => d !== c))).length]).filter((x) => x[1]);
    const bar = `<div class="cond"><div class="chips2"><span class="is">${dot(S.site)}${S.noun}</span>${C.map((c) => `<button type="button" data-off="${c.f}" aria-label="${esc(say(S.f[c.f], c))} を外す">${esc(say(S.f[c.f], c))}<i aria-hidden="true">×</i></button>`).join("")}${used.map((w) => `<span class="is w">「${esc(w)}」</span>`).join("")}</div><div class="tool"><button type="button" class="add" data-panel aria-expanded="${panel}">${panel ? "条件を閉じる" : "＋ 条件でしぼる"}</button>${nums.length ? `<label class="so"><select data-sort aria-label="並び順">${so ? "" : `<option value="" selected>おすすめ順</option>`}${nums.flatMap(([f, i]) => [[i, -1], [i, 1]].map(([k, d]) => `<option value="${k},${d}"${so && so.f === k && so.d === d ? " selected" : ""}>${esc(f.s || f.l)}が${f.u === "分" || f.u === "時間" ? (d < 0 ? "長い" : "短い") : f.u === "円" ? (d < 0 ? "高い" : "安い") : f.u === "人" || f.u === "億円" ? (d < 0 ? "多い" : "少ない") : d < 0 ? "高い" : "低い"}順</option>`)).join("")}</select></label>` : ""}</div></div>`;
    const cnt = (f, c) => base.filter((x) => pass(x, C.filter((d) => d.f !== f)) && ok(x.v, { ...c, all: S.f[f].and })).length;
    const pan = panel ? `<div class="pan">${S.f.map((f, i) => { const now = C.find((c) => c.f === i); const B = f.t === "n" ? f.p.map((p) => ({ f: i, op: f.b > 0 ? "ge" : "le", v: p })).map((c) => [`${nf(c.v)}${f.u}${c.op === "ge" ? "以上" : "以下"}`, c, now && now.op === c.op && now.v === c.v]) : f.o.map((o, k) => [o, { f: i, op: "in", v: [k] }, now && now.op === "in" && now.v.includes(k), k]); const L = B.map((b) => [b[0], b[1], b[2], b[3], cnt(i, b[1])]).filter((b) => b[4] || b[2]); if (!L.length) return ""; const many = L.length > 12; return `<fieldset><legend>${esc(f.l)}</legend><div class="opts${many ? " many" : ""}">${L.sort((a, b) => (many && f.k !== "pref" ? b[4] - a[4] : 0)).map((b) => `<button type="button" aria-pressed="${!!b[2]}" data-set="${i}" data-c="${esc(JSON.stringify(b[1]))}">${esc(b[0])}<small>${b[4].toLocaleString()}</small></button>`).join("")}</div></fieldset>`; }).join("")}<button type="button" class="more" data-panel>${hit.length.toLocaleString()}件を見る</button></div>` : "";
    const line = (x) => { const o = [...new Set([...C.map((c) => c.f), ...(so ? [so.f] : []), ...S.f.map((_, i) => i)])].map((i) => [S.f[i], val(S.f[i], x.v[i])]).filter((y) => y[1]).slice(0, 4); return o.map(([f, y]) => `<span>${f.t === "n" ? `${esc(f.s || f.l)} <em>${esc(y)}</em>` : esc(y)}</span>`).join(""); };
    const KD = { license: "資格", career: "職業", company: "企業", ai: "AIツール", sauna: "サウナ施設", video: "動画", psych: "心理学の話" }[S.id], sq = split(q), fr = sq ? find(sq) : [], REL = panel || !hit.length || fr.near ? [] : fr.filter((r) => r.k !== KD && r.s === S.site && r.k !== "ニュース" && r.k !== "サウニュ〜").slice(0, 3);
    const pk = (x) => pick.some((p) => p.r === x.r), show = hit.slice(0, limit);
    const relax = !hit.length && !wait ? C.map((c) => [c, base.filter((x) => pass(x, C.filter((d) => d !== c))).length]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]) : [];
    el.body.innerHTML = bar + pan + (cmp && pick.length > 1 ? table(S) : (lost.length ? `<p class="note">「${esc(lost.join("」「"))}」は条件にできなかったので、のぞいて探しています。</p>` : "")
      + show.map((x) => `<div class="frow"><a href="${href(x.r.s, x.r.u)}"><b>${esc(x.r.n)}</b><small>${line(x)}</small></a><button type="button" class="pk" data-pick="${esc(x.r.u)}" aria-pressed="${pk(x)}">${pk(x) ? "✓ 選択中" : "くらべる"}</button></div>`).join("")
      + (hit.length > show.length ? `<button type="button" class="more" data-more>つづきを見る（あと${(hit.length - show.length).toLocaleString()}件）</button>` : "")
      + (miss.length && hit.length ? `<p class="note sm">${miss.map(([f, n]) => `${esc(f.s || f.l)}が分からない${n.toLocaleString()}件`).join("、")}は、結果に入れていません。</p>` : "")
      + (S.id === "company" && hit.length ? `<p class="note sm">平均年収は、会社が国に出した報告書（有価証券報告書）の値です。持株会社は、本社で働く人だけの平均になることがあります。</p>` : "")
      + (REL.length ? `<h2 class="rel">関連するページ</h2>${REL.map((r) => row(r)).join("")}` : "")
      + (!hit.length && !wait ? `<div class="none"><b>すべての条件に合う${S.noun}は、ありませんでした</b>${relax.length ? `<p>1つ外すと、見つかります。</p><div class="opts">${relax.map(([c, n]) => `<button type="button" data-off="${c.f}">「${esc(say(S.f[c.f], c))}」を外す<small>${n.toLocaleString()}件</small></button>`).join("")}</div>` : `<p>条件を変えて試してください。</p>`}</div>` : ""))
      + (pick.length ? `<div class="cmpb"><span>${pick.length}件を選択中${pick.length < 2 ? "（2件から）" : ""}</span><button type="button" data-unpick>やめる</button><button type="button" class="on" data-cmp ${pick.length < 2 ? "disabled" : ""}>${cmp ? "一覧に戻る" : "表でくらべる"}</button></div>` : "");
    el.status.textContent = wait && !R0.length ? "読み込んでいます" : `${hit.length.toLocaleString()}件`;
  }
  const table = (S) => `<div class="tb"><table><thead><tr><th></th>${pick.map((x) => `<th><a href="${href(x.r.s, x.r.u)}">${esc(x.r.n)}</a></th>`).join("")}</tr></thead><tbody>${S.f.map((f, i) => { const V = pick.map((x) => x.v[i]), N = f.t === "n" ? V.filter((v) => v !== null && v !== undefined) : [], best = N.length > 1 && new Set(N).size > 1 ? (f.b > 0 ? Math.max(...N) : Math.min(...N)) : null; return V.every((v) => !val(f, v)) ? "" : `<tr><th>${esc(f.s || f.l)}</th>${V.map((v) => `<td${best !== null && v === best ? ' class="bst"' : ""}>${esc(val(f, v) || "不明")}</td>`).join("")}</tr>`; }).join("")}</tbody></table></div><p class="note sm">黄色は、数字の上で${S.f.some((f) => f.t === "n") ? "いちばん高い（安さ・短さでは低い）もの" : "差のあるもの"}です。自分に合うかどうかは、くわしいページで確かめてください。</p>`;
  const CSS = `:host{all:initial}:host([hidden]){display:none!important}*{box-sizing:border-box}[hidden]{display:none!important}
.back{position:fixed;inset:0;z-index:2147483000;background:rgb(12 13 18/.62);font-family:"Zen Kaku Gothic New","Hiragino Sans","Noto Sans JP",system-ui,sans-serif;color:#17181d;font-size:16px;line-height:1.6;line-break:strict;-webkit-text-size-adjust:100%}
.box{display:flex;flex-direction:column;width:min(760px,100%);height:min(780px,calc(100dvh - 72px));margin:36px auto;background:#fff;border-radius:16px;overflow:hidden}
.top{flex:none;display:flex;align-items:center;gap:8px;padding:12px;background:#121218;color:#fff}
.field{flex:1;min-width:0;display:flex;align-items:center;gap:10px;height:52px;padding:0 6px 0 16px;border-radius:12px;background:#fff;color:#17181d}
.go{flex:none;display:grid;place-items:center;width:44px;height:40px;border:0;border-radius:9px;background:#121218;color:#fff}.go svg{width:20px;height:20px}.field:focus-within{outline:3px solid #ffd800;outline-offset:2px}
input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;font:inherit;font-size:17px;font-weight:600;color:inherit}input::placeholder{color:#62646e;font-weight:400}input::-webkit-search-cancel-button{display:none}
button{font:inherit;color:inherit;cursor:pointer}.x{flex:none;height:44px;padding:0 12px;border:0;background:none;font-size:15px;font-weight:700}.field .x{color:#4d4f59;font-size:14px}
.tabs{flex:none;display:flex;gap:8px;padding:12px 16px;overflow-x:auto;border-bottom:1px solid #e3e3e8;scrollbar-width:none}.tabs button{flex:none;display:flex;align-items:center;gap:7px;min-height:40px;padding:0 14px;border:1px solid #cfd0d7;border-radius:20px;background:#fff;font-size:15px;font-weight:700}.tabs small{font-size:13px;font-weight:500;color:#5a5c66}.tabs button[aria-pressed=true]{background:#121218;border-color:#121218;color:#fff}.tabs button[aria-pressed=true] small{color:#d5d6dd}
.body{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:6px 16px 28px}section{margin-top:20px}h2{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px;font-size:15px;font-weight:800;line-height:1.5}h2 button{min-height:36px;padding:0 8px;border:0;background:none;font-size:14px;color:#4d4f59;text-decoration:underline;text-underline-offset:3px}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chips button{min-height:44px;padding:0 16px;border:0;border-radius:22px;background:#f0f0f4;font-size:15px;font-weight:700}
.links{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:8px}.links a{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:48px;padding:8px 14px;border:1px solid #d9dae0;border-radius:10px;color:inherit;font-size:15px;font-weight:700;text-decoration:none}.links small{font-size:13px;font-weight:500;color:#5a5c66}
.dot{flex:none;width:12px;height:12px;border:3px solid var(--c);border-radius:50%;background:#fff}
.row{display:grid;grid-template-columns:12px minmax(0,1fr);gap:14px;align-items:start;padding:13px 4px;border-bottom:1px solid #e9e9ee;color:inherit;text-decoration:none}.row .dot{margin-top:7px}.row b{display:block;font-size:16px;font-weight:700;line-height:1.55;overflow-wrap:anywhere}.row small{display:block;margin-top:2px;font-size:13.5px;color:#5a5c66}
mark{background:linear-gradient(transparent 58%,#ffe27a 58%);color:inherit}
.pin{display:block;margin-top:12px;padding:14px 18px;border-radius:12px;background:#121218;color:#fff;text-decoration:none}.pin b{display:block;font-size:17px;font-weight:800}.pin small{font-size:14px;color:#d5d6dd}
.row:hover b,.links a:hover{text-decoration:underline;text-underline-offset:4px}a:focus-visible,button:focus-visible{outline:3px solid #1b57e0;outline-offset:2px;border-radius:8px}
.ask{margin-top:16px}.exs{display:grid;gap:8px}.exs button{min-height:46px;padding:8px 14px;border:1.5px solid #d9dae0;border-radius:10px;background:#fff;text-align:left;font-size:15.5px;font-weight:700;line-height:1.4}.ways{grid-template-columns:repeat(auto-fill,minmax(106px,1fr))!important;gap:7px!important}.links button{display:flex;align-items:center;gap:8px;min-height:46px;padding:6px 11px;border:1px solid #d9dae0;border-radius:10px;background:#fff;font-size:15px;font-weight:700;text-align:left}
.kinds{display:flex;gap:6px;overflow-x:auto;padding:10px 0 4px;scrollbar-width:none}.kinds button{flex:none;min-height:38px;padding:0 12px;border:0;border-radius:8px;background:#f0f0f4;font-size:14px;font-weight:700}.kinds small,.opts small{margin-left:5px;font-size:12.5px;font-weight:500;color:#5a5c66}.kinds button[aria-pressed=true],.opts button[aria-pressed=true]{background:#121218;color:#fff}.kinds [aria-pressed=true] small,.opts [aria-pressed=true] small{color:#d5d6dd}
.by{display:block;width:100%;margin-top:12px;padding:11px 16px;border:1.5px solid #121218;border-radius:12px;background:#fff;text-align:left}.by b{display:block;font-size:16px;font-weight:800}.by small{font-size:13.5px;color:#5a5c66}
.ans{margin-top:12px;border:2px solid #121218;border-radius:14px;padding:14px 16px}.ans>a{color:inherit;text-decoration:none}.ans>a small{font-size:13px;color:#5a5c66}.ans>a b{display:block;font-size:19px;font-weight:800;line-height:1.4}.ans dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}.ans dl div{background:#f4f4f7;border-radius:8px;padding:8px 10px}.ans dt{font-size:12.5px;color:#4d4f59}.ans dd{margin:0;font-size:16px;font-weight:800;line-height:1.35;overflow-wrap:anywhere}.ans .hot{grid-column:1/-1;background:#fff3c4}.ans .hot dd{font-size:26px}.act{display:grid;grid-template-columns:1fr 1fr;gap:8px}.act>*{display:flex;align-items:center;justify-content:center;min-height:46px;border:1.5px solid #121218;border-radius:10px;background:#fff;color:#17181d;font-size:15px;font-weight:800;text-decoration:none}.act a{background:#121218;color:#fff}
.cond{position:sticky;top:-6px;z-index:2;background:#fff;padding:12px 0 10px;border-bottom:1px solid #e3e3e8}.chips2{display:flex;flex-wrap:wrap;gap:7px}.chips2>*{display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 12px;border:0;border-radius:9px;background:#121218;color:#fff;font-size:14.5px;font-weight:700}.chips2 i{font-style:normal;font-size:17px;line-height:1;opacity:.85}.chips2 .dot{display:block}.chips2 .is{background:#f0f0f4;color:#17181d}.tool{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px}.tool .add{min-height:42px;padding:0 8px;border:1.5px solid #121218;border-radius:9px;background:#fff;font-size:14.5px;font-weight:800}.tool .add[aria-expanded=true]{background:#f0f0f4}.so select{width:100%;height:42px;padding:0 10px;border:1px solid #cfd0d7;border-radius:9px;background:#fff;color:#17181d;font:inherit;font-size:16px;font-weight:700;max-width:100%}
.pan{padding:4px 0 12px;border-bottom:1px solid #e3e3e8}fieldset{margin:14px 0 0;padding:0;border:0;min-width:0}legend{padding:0;margin-bottom:8px;font-size:14px;font-weight:800}.opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(146px,1fr));gap:7px}.opts.many{max-height:210px;overflow-y:auto}.opts button{display:flex;align-items:center;justify-content:space-between;min-height:42px;padding:5px 11px;border:1px solid #cfd0d7;border-radius:9px;background:#fff;font-size:14px;font-weight:700;text-align:left;line-height:1.3}
.body h2.rel{margin:22px 0 4px}.none .opts{grid-template-columns:1fr}.none .opts small{white-space:nowrap}.frow{display:flex;align-items:center;gap:10px;padding:12px 2px;border-bottom:1px solid #e9e9ee}.frow a{flex:1;min-width:0;color:inherit;text-decoration:none}.frow b{display:block;font-size:16px;font-weight:700;line-height:1.5;overflow-wrap:anywhere}.frow small{display:flex;flex-wrap:wrap;gap:2px 12px;margin-top:3px;font-size:13.5px;color:#4d4f59}.frow em{font-style:normal;font-weight:800;color:#17181d}.pk{flex:none;min-height:40px;min-width:78px;padding:0 9px;border:1.5px solid #cfd0d7;border-radius:9px;background:#fff;font-size:13px;font-weight:700}.pk[aria-pressed=true]{background:#ffe27a;border-color:#d8b21c}.frow a:hover b{text-decoration:underline;text-underline-offset:4px}
.cmpb{position:sticky;bottom:-28px;display:flex;align-items:center;gap:8px;margin:14px -16px -28px;padding:10px 16px;background:#121218;color:#fff;font-size:14.5px}.cmpb span{flex:1}.cmpb button{min-height:42px;padding:0 14px;border:1.5px solid #fff;border-radius:9px;background:none;color:#fff;font-size:14.5px;font-weight:800}.cmpb .on{background:#ffd800;border-color:#ffd800;color:#17181d}.cmpb [disabled]{opacity:.45}
.tb{margin-top:14px;overflow-x:auto}.tb table{width:100%;border-collapse:collapse;font-size:14.5px;line-height:1.45}.tb th,.tb td{padding:10px 9px;border-bottom:1px solid #e3e3e8;text-align:left;vertical-align:top;overflow-wrap:anywhere;min-width:88px}.tb tbody th{font-weight:700;color:#4d4f59;min-width:76px;width:22%}.tb thead a{color:inherit;font-weight:800}.bst{background:#fff3c4;font-weight:800}.sm{font-size:13.5px!important;color:#4d4f59}.field .x{display:grid;place-items:center;padding:0;width:42px}.field .x[hidden]{display:none}.field .x svg{width:20px;height:20px}.mic[aria-pressed=true]{color:#d0246c}
.more{display:block;width:100%;min-height:52px;margin-top:16px;border:2px solid #121218;border-radius:12px;background:#fff;font-size:16px;font-weight:800}.note{margin:14px 0 4px;font-size:15px}.part{margin:26px 0 6px;font-weight:800}.none{padding:26px 0}.none b{font-size:17px}.none p{margin:6px 0 16px;font-size:15px}
.foot{flex:none;display:flex;justify-content:space-between;gap:12px;padding:9px 16px;border-top:1px solid #e3e3e8;font-size:13.5px;color:#4d4f59}
@media(max-width:700px){.back{background:#fff}.box{width:100%;height:100%;margin:0;border-radius:0}.top{padding:10px;padding-top:max(10px,env(safe-area-inset-top))}.foot span:last-child{display:none}}`;
  function build() {
    host = document.createElement("div"); host.id = "net-search"; host.hidden = true; root = host.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${CSS}</style><div class="back"><div class="box" role="dialog" aria-modal="true" aria-label="8サイトをまとめて検索"><div class="top" role="search"><div class="field"><slot name="q"></slot><button type="button" class="x" data-clear hidden aria-label="入力を消す"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><button type="button" class="x mic" data-mic hidden aria-label="声で入力する" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg></button><button type="button" class="go" data-go aria-label="検索する"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg></button></div><button type="button" class="x" data-close>閉じる</button></div><div class="tabs" role="group" aria-label="サイトでしぼる" hidden></div><div class="body"></div><div class="foot"><span role="status"></span><span>↑↓で選ぶ　Enterで開く　Escで閉じる</span></div></div></div>`;
    const form = document.createElement("form"); form.slot = "q"; form.action = "#"; form.autocomplete = "off"; form.innerHTML = '<input type="text" inputmode="search" enterkeyhint="search" name="net-search-q" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="調べたい言葉" placeholder="職業・資格・企業・AI・心理" maxlength="60">';
    const put = (node, css) => css.split(";").forEach((d) => { const i = d.indexOf(":"); if (i > 0) node.style.setProperty(d.slice(0, i).trim(), d.slice(i + 1).trim(), "important"); });
    put(form, "display:block;flex:1;min-width:0;height:100%;margin:0;padding:0;border:0;background:none;box-shadow:none;position:static;width:auto;max-width:none");
    put(form.firstChild, 'display:block;box-sizing:border-box;width:100%;height:100%;min-height:0;margin:0;padding:0;border:0;border-radius:0;outline:0;background:none;box-shadow:none;color:#17181d;font:600 17px/1.4 "Zen Kaku Gothic New","Hiragino Sans","Noto Sans JP",system-ui,sans-serif;letter-spacing:0;text-align:left;appearance:none;-webkit-appearance:none');
    host.append(form);
    const $ = (s) => root.querySelector(s); el = { back: $(".back"), box: $(".box"), input: form.firstChild, clear: $("[data-clear]"), mic: $("[data-mic]"), tabs: $(".tabs"), body: $(".body"), status: $("[role=status]") };
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $("[data-mic]"); let rec = null; if (SR) { mic.hidden = false; mic.dataset.ok = 1; } // ブラウザの音声入力。対応していないときは出さない
    const listen = () => { if (rec) { rec.stop(); return; } try { rec = new SR(); rec.lang = "ja-JP"; rec.interimResults = true; rec.onresult = (e) => { el.input.value = [...e.results].map((x) => x[0].transcript).join("").replace(/[。、]$/, ""); changed(); }; rec.onend = rec.onerror = () => { rec = null; mic.setAttribute("aria-pressed", "false"); }; rec.start(); mic.setAttribute("aria-pressed", "true"); el.status.textContent = "話してください（声は、ブラウザの機能で文字になります）"; } catch { rec = null; mic.hidden = true; } };
    const remember = () => { const q = el.input.value.trim(); if (q.length > 1) store.set([q, ...store.get().filter((w) => w !== q)]); };
    const changed = () => { if (el.input.value === shown) return; limit = 24; man = {}; sort = null; kind = ""; cmp = false; if (!el.input.value) { panel = false; pick = []; } render(); el.body.scrollTop = 0; };
    ["input", "keyup", "change", "compositionend", "paste"].forEach((t) => el.input.addEventListener(t, () => { clearTimeout(timer); timer = setTimeout(changed, 60); }));
    setInterval(() => { if (!host.hidden && el.input.value !== shown) { try { window.gtag?.("event", "net_search_poll"); } catch { /* 計測は無くてもよい */ } changed(); } }, 220);
    const go = () => { clearTimeout(timer); limit = 24; render(); el.body.scrollTop = 0; remember(); el.input.blur(); };
    form.addEventListener("submit", (e) => { e.preventDefault(); go(); });
    root.addEventListener("click", (e) => {
      const t = e.target.closest("button,a"); if (e.target === el.back) return close(); if (!t) return;
      if (t.tagName === "A") { remember(); const same = t.origin === location.origin && t.pathname === location.pathname; if (same) { e.preventDefault(); close(); } return; }
      const D = t.dataset;
      if ("mic" in D) return listen(); if ("kind" in D) { kind = D.kind; limit = 24; render(); el.body.scrollTop = 0; return; }
      if ("scheme" in D) { const h = HINT.find((x) => x[0] === D.scheme); const S0 = FAC[h[0]], low0 = low(h[2]); let w0 = D.w ? D.w.split(/\s+/).filter((w) => w && !low0.includes(low(w)) && !h[3].test(low(w)) && S0 && facRows(S0).some(({ r }) => r.a.includes(norm(w)) || r.b.includes(norm(w)))).join(" ") : ""; el.input.value = h[2] + " " + w0; forced = h[0]; man = {}; manFor = h[0]; sort = null; panel = true; cmp = false; pick = []; limit = 24; facets(h[0]); render(); el.body.scrollTop = 0; el.input.blur(); return; }
      if ("like" in D) { const S = FAC[D.like], v = S.r[D.u.slice(S.pre.length)], want = { license: ["cat", "dif"], career: ["cat"], company: ["ind", "pref"], ai: ["cat", "free"], sauna: ["pref", "ft"], video: ["g", "lv"], psych: ["rate"] }[S.id]; man = {}; manFor = S.id; S.f.forEach((f, i) => { if (want.includes(f.k) && val(f, v[i])) man[i] = { f: i, op: "in", v: Array.isArray(v[i]) ? v[i].slice(0, 2) : [v[i]] }; }); el.input.value = S.noun + " "; forced = S.id; sort = null; panel = false; cmp = false; pick = []; limit = 24; render(); el.body.scrollTop = 0; return; }
      if ("off" in D) { man[D.off] = null; limit = 24; cmp = false; render(); return; } if ("panel" in D) { panel = !panel; render(); el.body.scrollTop = 0; return; }
      if ("set" in D) { const c = JSON.parse(D.c), k = D.set, now = talk.C.find((x) => String(x.f) === k); const y = el.body.querySelector(".opts.many") && [...el.body.querySelectorAll(".opts.many")].map((x) => x.scrollTop), top = el.body.scrollTop; if (c.op === "in") { const v = now && now.op === "in" ? now.v : [], n = v.includes(c.v[0]) ? v.filter((x) => x !== c.v[0]) : [...v, c.v[0]]; man[k] = n.length ? { f: c.f, op: "in", v: n } : null; } else man[k] = now && now.op === c.op && now.v === c.v ? null : c; limit = 24; render(); el.body.scrollTop = top; y && el.body.querySelectorAll(".opts.many").forEach((x, i) => { x.scrollTop = y[i]; }); return; }
      if ("pick" in D) { const i = pick.findIndex((p) => p.r.u === D.pick); if (i >= 0) pick.splice(i, 1); else { if (pick.length > 2) pick.shift(); const x = talk.S.rows.find((q) => q.r.u === D.pick); if (x) pick.push(x); } const top = el.body.scrollTop; render(); el.body.scrollTop = top; return; }
      if ("unpick" in D) { pick = []; cmp = false; render(); return; } if ("cmp" in D) { cmp = !cmp; render(); el.body.scrollTop = 0; return; }
      if ("go" in t.dataset) go(); else if ("close" in t.dataset) close(); else if ("clear" in t.dataset) { forced = ""; man = {}; panel = false; pick = []; cmp = false; sort = null; kind = ""; el.input.value = ""; site = ""; render(); el.input.focus(); } else if ("word" in t.dataset) { forced = ""; man = {}; sort = null; kind = ""; panel = false; cmp = false; pick = []; el.input.value = t.dataset.word; limit = 24; site = ""; render(); el.body.scrollTop = 0; remember(); }
      else if ("site" in t.dataset) { site = t.dataset.site; kind = ""; limit = 24; render(); el.body.scrollTop = 0; el.tabs.querySelector(`[data-site="${site}"]`)?.focus(); } else if ("more" in t.dataset) { const n = limit; limit += 40; render(); el.body.querySelectorAll(".row")[n]?.focus(); } else if ("forget" in t.dataset) { store.set([]); render(); el.input.focus(); }
    });
    root.addEventListener("change", (e) => { if (e.target.matches("[data-sort]")) { if (!e.target.value) return; const [f, d] = e.target.value.split(",").map(Number); sort = { f, d }; limit = 24; render(); } });
    host.addEventListener("keydown", (e) => {
      if (e.isComposing) { e.stopPropagation(); return; } if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); return close(); }
      if (e.composedPath()[0]?.tagName === "SELECT") { e.stopPropagation(); return; }
      const L = [...el.body.querySelectorAll("a")], now = root.activeElement || document.activeElement, i = L.indexOf(now);
      if (e.key === "ArrowDown" && L.length) { e.preventDefault(); L[Math.min(L.length - 1, i + 1)].focus(); } else if (e.key === "ArrowUp" && L.length) { e.preventDefault(); if (i <= 0) el.input.focus(); else L[i - 1].focus(); }
      else if (e.key === "Enter" && now === el.input) { e.preventDefault(); go(); }
      else if (e.key === "Tab") { const F = [el.input, ...root.querySelectorAll("button,a,select")].filter((x) => x.getClientRects().length); const a = now; if (e.shiftKey && a === F[0]) { e.preventDefault(); F[F.length - 1].focus(); } else if (!e.shiftKey && a === F[F.length - 1]) { e.preventDefault(); F[0].focus(); } }
      if (e.key !== "Tab") e.stopPropagation();
    });
    document.body.append(host);
  }
  let over = "";
  // スマホ：キーボードが出ている間は、見えている高さに合わせる（結果がキーボードの下に隠れないように）
  const V = window.visualViewport;
  function fit() { if (!host || host.hidden || !V) return; const m = innerWidth <= 700; el.box.style.height = m && V.height < innerHeight - 90 ? `${Math.round(V.height)}px` : ""; el.box.style.transform = m && V.offsetTop > 1 ? `translateY(${Math.round(V.offsetTop)}px)` : ""; }
  V?.addEventListener("resize", fit); V?.addEventListener("scroll", fit);
  function open(query) {
    if (!host) build(); from = document.activeElement; host.hidden = false; over = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    if (query) el.input.value = query; load(); render(); el.input.focus(); fit(); setTimeout(fit, 400); if (!query) el.input.select();
    try { window.gtag?.("event", "net_search_open"); } catch { /* 計測できなくても検索は動く */ }
  }
  function close() { if (!host || host.hidden) return; host.hidden = true; document.documentElement.style.overflow = over; from?.focus?.(); }
  window.manapickSearch = { open, close };
})();
