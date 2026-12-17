// Durus Revision — lesson search shared by the browser (js/chat/chat.js) and the server (api/chat.mjs).
// No DOM, no Node APIs: pure functions over the knowledge base data/chat/kb.json (built by scripts/build.mjs).

export function norm(s) {
  return String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[ڨگ]/g, 'ق')
    .replace(/[’'`]/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
}
const AR_STOP = new Set(('في من على الى إلى عن ما ماذا متى اين أين كيف هل هو هي هم هذا هذه ذلك تلك التي الذي الذين ان أن إن او أو ثم مع كل لا لم لن قد كان كانت يكون به بها له لها لنا لي عند بين حتى اذا إذا ايضا أيضا جدا اي أي شنوة شنوا شنو شنية اشنوة اش آش علاش كيفاش وقتاش وين قداش برشا متاع متع باش كي اللي هاذا هاذي يعني اشرح اشرحلي اشرحي فسر فسرلي وضح وضحلي عرف عرفلي اعطني أعطني اعطيني عطيني قلي قولي نحب نحبك نفهم فهمني لخص لخصلي ملخص مثال امثله أمثلة مثالا درس الدرس دروس ببساطه ببساطة بطريقة سهلة سهل بسيط مبسط لو سمحت من فضلك عافاك يا ماهو ماهي ماهيه شنوه شنيه شنيا اشنيه نحسب احسب نحسبو نعمل نعملو اعمل نكتب اكتب نعرف تعرف نعرفو يعرف نجم ننجم نلقى نلقا معنى معنا تعريف عرف كيفية طريقة حل حلل احل نحل حللي اصلح تمرين التمرين تمارين').split(' ').map((w) => norm(w)));
const LAT_STOP = new Set(('le la les un une des de du d l au aux et ou en est sont que qui quoi quel quelle quels quelles comment pourquoi quand dans sur pour par avec ce cet cette ces se sa son ses mon ma mes ton ta tes il elle ils elles on je tu nous vous moi toi c qu ne pas plus a y donne donner explique expliquer moi exemple exemples resume resumer lecon simplement svp the a an of to in on for and or is are what which who how why when with by from this that these those it be explain give me example summary summarize lesson please simple simply do does can vous tu utilise utiliser utilisez utilises permet faut peut use used uses using you your we resous resoudre exercice exercise solve').split(' '));
export function stem(w) {
  if (/[؀-ۿ]/.test(w)) {
    for (const p of ['وال', 'بال', 'كال', 'فال', 'لل', 'ال']) if (w.startsWith(p) && w.length - p.length >= 3) { w = w.slice(p.length); break; }
    if (w.length > 4 && w[0] === 'و') w = w.slice(1);
    for (const s of ['ات', 'ون', 'ين', 'ان', 'يه', 'ه']) if (w.endsWith(s) && w.length - s.length >= 3) { w = w.slice(0, -s.length); break; }
    return w;
  }
  if (w.length > 4 && /(es|s|x)$/.test(w)) w = w.replace(/(es|s|x)$/, '');
  if (w.length > 5 && /(ment|tion|ing)$/.test(w)) w = w.replace(/(ment|tion|ing)$/, '');
  if (w.length > 4 && /(er|ez|ee|e|ed)$/.test(w)) w = w.replace(/(er|ez|ee|e|ed)$/, '');
  return w;
}
export const tokens = (s, stop = true) => norm(s).split(' ').filter((w) => w && w.length > 1 && !(stop && (AR_STOP.has(w) || LAT_STOP.has(w)))).map(stem);

/** kb.json parts -> searchable index */
export function buildKB(parts) {
  const df = new Map(); let total = 0;
  parts.forEach((p) => {
    const tk = tokens(p.t + ' ' + p.t + ' ' + p.h + ' ' + p.h + ' ' + p.x);
    p.tf = new Map(); tk.forEach((w) => p.tf.set(w, (p.tf.get(w) || 0) + 1));
    p.len = tk.length; total += tk.length;
    p.th = new Set(tokens(p.t + ' ' + p.h));
    p.tf.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1));
  });
  return { parts, df, avg: total / parts.length, N: parts.length, vocab: [...df.keys()] };
}
// unknown word -> known words sharing its stem (استقلت -> استقلال), so spelling and conjugation matter less
function expand(KB, w) {
  if (KB.df.has(w)) return [w];
  if (w.length < 4) return [];
  const pre = w.length >= 6 ? w.slice(0, -2) : w.slice(0, -1);
  if (pre.length < 4) return [];
  return KB.vocab.filter((v) => v.startsWith(pre) && v.length <= w.length + 4).sort((x, y) => KB.df.get(y) - KB.df.get(x)).slice(0, 3);
}
/** BM25 + "how much of the question does this passage cover" (idf-weighted, unknown words count fully).
 *  ctx: { lv, id, subj } of the page the student is on (all optional). */
export function search(KB, q, ctx = {}, n = 6) {
  const { parts, df, avg, N } = KB;
  const qt = [...new Set(tokens(q))];
  const maxIdf = Math.log(1 + (N + 0.5) / 0.5);
  const terms = qt.map((w) => ({ w, alts: expand(KB, w) }));
  const idfOf = (v) => Math.log(1 + (N - df.get(v) + 0.5) / (df.get(v) + 0.5));
  terms.forEach((x) => { x.idf = x.alts.length ? Math.max(...x.alts.map(idfOf)) : maxIdf; });
  const known = terms.filter((x) => x.alts.length).map((x) => x.w);
  const totalIdf = terms.reduce((a, x) => a + x.idf, 0);
  if (!known.length) return { hits: [], qt, known };
  const lv = ctx.lv || '';
  const rarest = terms.reduce((a, x) => (x.idf > a.idf ? x : a), terms[0]);
  const scored = [];
  for (const p of parts) {
    let s = 0, got = 0, rare = false;
    for (const x of terms) {
      let best = 0;
      for (const v of x.alts) { const f = p.tf.get(v); if (f) best = Math.max(best, idfOf(v) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * p.len / avg))); }
      if (best) { s += best; got += x.idf; if (x === rarest && x.alts.some((v) => p.th.has(v))) rare = true; }
    }
    if (!s) continue;
    if (lv && p.l === lv) s *= 1.3;
    if (ctx.id && p.i === ctx.id) s *= 1.7;
    if (ctx.subj && p.s === ctx.subj) s *= 1.15;
    if (p.k === 'o') s *= 0.85; // a concrete part answers better than the lesson overview
    else if (p.k === 'g') s *= 0.75; // the glossary is a word list, not an explanation
    scored.push({ p, s, cov: got / totalIdf, rare });
  }
  scored.sort((a, b) => b.s - a.s);
  return { hits: scored.slice(0, n), qt, known };
}
/** is the best passage a real answer? (tuned on in-scope and out-of-scope test questions, see README) */
export const answers = (f) => { const h = f.hits[0]; return !!(h && h.s >= 3 && (h.cov >= 0.75 || (h.cov >= 0.5 && h.rare))); };

/** Search with the page context, and for very short follow-ups also with the previous question. */
export function find(KB, q, ctx = {}, prev = '') {
  let found = search(KB, q, ctx);
  if (tokens(q).length < 3 && prev) { const f2 = search(KB, prev + ' ' + q, ctx); if (f2.hits.length && (!found.hits.length || f2.hits[0].s > found.hits[0].s)) found = f2; }
  return found;
}

export const GREET = /^(سلام|السلام عليكم|السلام|مرحبا|اهلا|عسلامه|صباح الخير|مساء الخير|bonjour|salut|hello|hi|hey|coucou|bonsoir)(?=\s|$)/i;
export const THANKS = /^(شكرا|يعيشك|بارك الله فيك|merci|thanks|thank you|يعطيك الصحه)(?=\s|$)/i;
export function smallTalk(q) {
  const n = norm(q), k = tokens(q).length;
  if (GREET.test(n) && k <= 2) return 'hello';
  if (THANKS.test(n) && k <= 3) return 'thanks';
  return '';
}
/** Clearly outside school learning, whatever the lessons contain: live facts (today's weather, the time, yesterday's match,
 *  prices, news) and entertainment or personal requests. "عناصر الطقس" (a geography notion) is not caught: only "today's" weather. */
const NOW = /(^| )(اليوم|توا|تو|البارح|امس|غدوه|غدا|الان|هالايامات|today|tonight|tomorrow|yesterday|now|currently|aujourd hui|demain|hier|maintenant|ce soir|cette semaine)( |$)/;
const LIVE = /(طقس|سخانه|برد|مطر|meteo|weather|ماتش|مقابله|كوره|football|foot|match|score|سعر|اسعار|prix|price|اخبار|خبر|news|actualite|بورصه|dollar|euro)/;
const FUN = /(نكت|blague|joke|اغني|chanson|song|lyrics|فيلم|مسلسل|film|movie|serie|netflix|لعبه فيديو|jeux? video|video game|fortnite|minecraft|roblox|free fire|pubg|وصفه|طبخ|recette|recipe|رساله حب|love letter|lettre d amour|حبيبت|copine|girlfriend|boyfriend|قداش الساعه|كم الساعه|quelle heure|what time|instagram|tiktok|snapchat|facebook)/;
export const offTopic = (q) => { const n = norm(q); return (NOW.test(n) && LIVE.test(n)) || FUN.test(n); };

export function langOf(text) {
  const ar = (text.match(/[؀-ۿ]/g) || []).length, lat = (text.match(/[A-Za-zÀ-ÿ]/g) || []).length;
  if (ar >= lat * 0.6) return 'ar';
  return /\b(the|and|is|are|what|how|why|of|you|with)\b/i.test(text) && !/\b(le|la|les|est|et|une|des|du|pourquoi|comment)\b/i.test(text) ? 'en' : 'fr';
}
export function sources(hits) {
  const seen = new Set(), out = [];
  for (const h of hits) { if (seen.has(h.p.i + h.p.l)) continue; seen.add(h.p.i + h.p.l); out.push({ l: h.p.l, i: h.p.i, t: h.p.t, s: h.p.s }); if (out.length === 3) break; }
  return out;
}
export const firstSentences = (s, max) => { s = s.replace(/\n+/g, ' '); if (s.length <= max) return s; const cut = s.slice(0, max); const k = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('؟ '), cut.lastIndexOf('! ')); return (k > max * 0.5 ? cut.slice(0, k + 1) : cut.replace(/\s+\S*$/, '') + '…'); };

/** Answer made only of the lesson text. L = labels { example, remember, summary } in the interface language. */
export function lessonAnswer(KB, q, found, L) {
  const best = found.hits[0].p, nq = norm(q), wantEx = /مثال|امثل|exemple|example/.test(nq), wantSum = /لخص|ملخص|resum|summar/.test(nq);
  let p = best;
  if (wantSum) p = KB.parts.find((x) => x.i === best.i && x.l === best.l && x.k === 'o') || best;
  const lines = [];
  lines.push(`**${p.h || p.t}**`);
  if (p.k === 'c') {
    const body = p.x.split('\n').slice(1).filter((l) => l !== p.f && l !== p.y && l !== p.e && l !== p.m && !(p.e || '').includes(l)).join('\n');
    if (wantEx && p.e) lines.push(`${L.example}: ${p.e}`);
    if (p.y) lines.push(p.y);
    lines.push(firstSentences(body, p.y ? 380 : 600));
    if (!wantEx && p.e) lines.push(`${L.example}: ${firstSentences(p.e, 300)}`);
    if (p.m) lines.push(`${L.remember}: ${p.m}`);
  } else if (p.k === 'o' && (p.y || p.m)) {
    if (p.y) lines.push(p.y);
    if (p.m) lines.push(`${L.summary}: ${p.m}`);
  } else lines.push(firstSentences(p.x, 700));
  return { text: lines.filter(Boolean).join('\n\n'), sources: sources([{ p }, ...found.hits]), mode: 'lessons' };
}

/** Safety net against invented facts (used for the small in-browser model): every number and almost every content word
 *  of the answer must come from the lesson passages or the question. Returns the share of supported words (0..1). */
export function grounded(answer, context, q) {
  const src = new Set(tokens(context + ' ' + q, false)), pre = new Set([...src].map((w) => w.slice(0, 4)));
  const nums = (x) => (norm(x).match(/\d+/g) || []);
  const srcNums = new Set(nums(context + ' ' + q));
  if (nums(answer).some((n) => !srcNums.has(n))) return 0;
  const words = tokens(answer).filter((w) => w.length > 2);
  if (!words.length) return 0;
  return words.filter((w) => src.has(w) || pre.has(w.slice(0, 4))).length / words.length;
}
