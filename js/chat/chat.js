// Durus Revision study assistant, by Kosay Studio. Mascot: Kozi.
// Answers come only from the site's lessons (data/chat/kb.json, built by scripts/build.mjs):
//   1. search: BM25 over every lesson part (Arabic/French/English normalisation), boosted for the lesson the student is on;
//   2. answer: either the lesson passages themselves (instant, any device) or, if the student turns it on, an open-source
//      model (Qwen2.5 Instruct, Apache-2.0) running in the browser with WebGPU, given only those passages;
//   3. voice (optional, on demand): free voices running in the browser (tiny-voca-arabic, Piper) or the device's own voices.
// Nothing is sent to a server: no account, no API key, no personal data. Needs a connection (models and lessons load online).
import { mountKozi } from './kozi.js';

const TR = window.TR;
const V = TR.VERSION || '1';
const UI_FR = () => document.documentElement.lang === 'fr';
const LS = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ---------------- texts ----------------
const T = {
  ar: {
    title: 'المساعد التعليمي', by: 'من Kosay Studio',
    welcome: 'مرحباً بك في المساعد التعليمي من Kosay Studio! أنا هنا لمساعدتك على فهم الدروس والمحتوى التعليمي الموجود داخل موقع دروس Revision. يمكنني شرح الدروس والإجابة عن أسئلتك التعليمية. أحتاج إلى اتصال بالإنترنت لكي أعمل.',
    start: 'ابدأ المحادثة', offline: 'لا يوجد اتصال بالإنترنت. يرجى إعادة الاتصال لاستخدام المساعد التعليمي.',
    placeholder: 'اكتب سؤالك عن الدروس…', send: 'إرسال', newChat: 'محادثة جديدة', settings: 'الإعدادات', close: 'إغلاق',
    copy: 'نسخ', copied: 'تمّ النسخ', listen: 'استمع', stop: 'إيقاف', replay: 'إعادة الاستماع', thinking: 'يبحث في الدروس…', writing: 'يكتب الإجابة…', keptLesson: 'عرضتُ لك نصّ الدرس نفسه، لأنّ صياغة الذكاء الاصطناعي لم تكن مطابقة للدرس بما يكفي.',
    hello: 'مرحبا! اسألني عن أي درس من دروس الموقع: أشرح لك الفكرة ببساطة وأعطيك رابط الدرس.',
    fromLesson: 'من درس', summary: 'محاور الدرس', example: 'مثال', remember: 'تذكّر', related: 'دروس مرتبطة', openLesson: 'افتح الدرس',
    notFound: 'لم أجد جوابًا لهذا السؤال في دروس الموقع. جرّب أن تكتب اسم الدرس أو المفهوم بكلمات أخرى، أو افتح الدرس واسألني من داخله.',
    outScope: 'سؤالك خارج محتوى دروس الموقع، وأنا متخصّص فقط في شرح الدروس الموجودة في Durus Revision. اسألني مثلًا عن درس في الرياضيات أو العلوم أو اللغات.',
    thanks: 'العفو! بالتوفيق في مراجعتك 🌟', sugTitle: 'اقتراحات',
    sExplain: (h) => `اشرح لي «${h}» ببساطة`, sExample: (h) => `أعطني مثالًا عن «${h}»`, sSum: (t) => `لخّص لي درس «${t}»`,
    engine: 'طريقة الإجابة', eLessons: 'من الدروس مباشرة (فوري، يعمل على كلّ الأجهزة)', eSmall: 'تجريبي: ذكاء اصطناعي خفيف داخل المتصفّح', eBig: 'تجريبي: ذكاء اصطناعي أدقّ داخل المتصفّح', aiWarn: 'تجريبي: يحتاج بطاقة رسومية قويّة. على البطاقات المدمجة قد يتوقّف، فيرجع المساعد لنصّ الدرس. كلّ إجابة تُراجع آليًا مع الدرس، وإن لم تطابقه يُعرض نصّ الدرس.',
    noGpu: 'غير متاح: هذا المتصفّح لا يدعم WebGPU.', dl: 'تحميل لمرّة واحدة', loadingModel: 'تحميل النموذج', modelReady: 'النموذج جاهز.',
    voice: 'الصوت', vAr: 'العربية', vFr: 'الفرنسية', vEn: 'الإنجليزية', preview: 'معاينة', autoRead: 'قراءة الإجابات بالصوت تلقائيًا',
    answerLang: 'لغة الإجابة', auto: 'تلقائي (حسب السؤال)', device: 'من جهازك', loadingVoice: 'تحميل الصوت',
    privacy: 'أسئلتك تُعالَج على جهازك ولا تُرسل إلى أيّ خادم. لا نحفظ أيّ معلومة شخصية.', models: 'النماذج والتراخيص',
    voiceErr: 'تعذّر تشغيل هذا الصوت. جرّب صوتًا آخر من الإعدادات.', modelErr: 'تعذّر تشغيل النموذج على هذا الجهاز، سأجيب من الدروس مباشرة.',
    smartNote: 'إجابة مصاغة بالذكاء الاصطناعي اعتمادًا على الدروس أدناه.', levelAll: 'كلّ المستويات', level: 'المستوى',
    previewText: 'مرحبًا، أنا كوزي، مساعدك في مراجعة الدروس.',
  },
  fr: {
    title: 'Assistant d’étude', by: 'par Kosay Studio',
    welcome: 'Bienvenue dans l’assistant d’étude de Kosay Studio ! Je suis là pour t’aider à comprendre les leçons et le contenu du site Durus Revision. Je peux expliquer les leçons et répondre à tes questions. J’ai besoin d’une connexion Internet pour fonctionner.',
    start: 'Commencer la conversation', offline: 'Pas de connexion Internet. Reconnecte-toi pour utiliser l’assistant d’étude.',
    placeholder: 'Pose ta question sur les leçons…', send: 'Envoyer', newChat: 'Nouvelle conversation', settings: 'Réglages', close: 'Fermer',
    copy: 'Copier', copied: 'Copié', listen: 'Écouter', stop: 'Arrêter', replay: 'Réécouter', thinking: 'Je cherche dans les leçons…', writing: 'J’écris la réponse…', keptLesson: 'Je te montre le texte de la leçon lui-même : la reformulation de l’IA ne collait pas assez à la leçon.',
    hello: 'Bonjour ! Pose-moi une question sur une leçon du site : je t’explique simplement et je te donne le lien de la leçon.',
    fromLesson: 'Leçon', summary: 'Plan de la leçon', example: 'Exemple', remember: 'À retenir', related: 'Leçons liées', openLesson: 'Ouvrir la leçon',
    notFound: 'Je n’ai pas trouvé de réponse dans les leçons du site. Essaie d’autres mots (le nom de la leçon ou de la notion), ou ouvre la leçon et pose ta question depuis elle.',
    outScope: 'Ta question sort du contenu des leçons du site : je suis spécialisé uniquement dans les leçons de Durus Revision. Demande-moi par exemple une notion de maths, de sciences ou de langues.',
    thanks: 'Avec plaisir ! Bonne révision 🌟', sugTitle: 'Suggestions',
    sExplain: (h) => `Explique-moi « ${h} » simplement`, sExample: (h) => `Donne-moi un exemple de « ${h} »`, sSum: (t) => `Résume la leçon « ${t} »`,
    engine: 'Mode de réponse', eLessons: 'Directement depuis les leçons (instantané, tous appareils)', eSmall: 'Expérimental : IA légère dans le navigateur', eBig: 'Expérimental : IA plus précise dans le navigateur', aiWarn: 'Expérimental : demande une carte graphique puissante. Sur une puce graphique intégrée elle peut s’arrêter, et l’assistant revient au texte de la leçon. Chaque réponse est comparée automatiquement à la leçon ; si elle ne correspond pas, le texte de la leçon s’affiche.',
    noGpu: 'Indisponible : ce navigateur ne prend pas en charge WebGPU.', dl: 'téléchargé une seule fois', loadingModel: 'Téléchargement du modèle', modelReady: 'Modèle prêt.',
    voice: 'Voix', vAr: 'Arabe', vFr: 'Français', vEn: 'Anglais', preview: 'Écouter', autoRead: 'Lire les réponses à voix haute automatiquement',
    answerLang: 'Langue des réponses', auto: 'Automatique (selon la question)', device: 'de ton appareil', loadingVoice: 'Téléchargement de la voix',
    privacy: 'Tes questions sont traitées sur ton appareil et ne sont envoyées à aucun serveur. Aucune donnée personnelle n’est enregistrée.', models: 'Modèles et licences',
    voiceErr: 'Impossible de lire cette voix. Choisis-en une autre dans les réglages.', modelErr: 'Le modèle ne fonctionne pas sur cet appareil : je réponds directement depuis les leçons.',
    smartNote: 'Réponse rédigée par l’IA à partir des leçons ci-dessous.', levelAll: 'Tous les niveaux', level: 'Niveau',
    previewText: 'Bonjour, je suis Kozi, ton assistant de révision.',
  },
};
const t = (k, ...a) => { const v = (UI_FR() ? T.fr : T.ar)[k]; return typeof v === 'function' ? v(...a) : v; };

// ---------------- knowledge base + search ----------------
const AR_STOP = new Set(('في من على الى إلى عن ما ماذا متى اين أين كيف هل هو هي هم هذا هذه ذلك تلك التي الذي الذين ان أن إن او أو ثم مع كل لا لم لن قد كان كانت يكون به بها له لها لنا لي عند بين حتى اذا إذا ايضا أيضا جدا اي أي شنوة شنوا شنو شنية اشنوة اش آش علاش كيفاش وقتاش وين قداش برشا متاع متع باش كي اللي هاذا هاذي يعني اشرح اشرحلي اشرحي فسر فسرلي وضح وضحلي عرف عرفلي اعطني أعطني اعطيني عطيني قلي قولي نحب نحبك نفهم فهمني لخص لخصلي ملخص مثال امثله أمثلة مثالا درس الدرس دروس ببساطه ببساطة بطريقة سهلة سهل بسيط مبسط لو سمحت من فضلك عافاك يا ماهو ماهي ماهيه شنوه شنيه شنيا اشنيه نحسب احسب نحسبو نعمل نعملو اعمل نكتب اكتب نعرف تعرف نعرفو يعرف نجم ننجم نلقى نلقا معنى معنا تعريف عرف كيفية طريقة').split(' ').map((w) => norm(w)));
const LAT_STOP = new Set(('le la les un une des de du d l au aux et ou en est sont que qui quoi quel quelle quels quelles comment pourquoi quand dans sur pour par avec ce cet cette ces se sa son ses mon ma mes ton ta tes il elle ils elles on je tu nous vous moi toi c qu ne pas plus a y donne donner explique expliquer moi exemple exemples resume resumer lecon simplement svp the a an of to in on for and or is are what which who how why when with by from this that these those it be explain give me example summary summarize lesson please simple simply do does can vous tu utilise utiliser utilisez utilises permet faut peut use used uses using you your we').split(' '));
function norm(s) {
  return String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[ڨگ]/g, 'ق')
    .replace(/[’'`]/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
}
function stem(w) {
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
const tokens = (s, stop = true) => norm(s).split(' ').filter((w) => w && w.length > 1 && !(stop && (AR_STOP.has(w) || LAT_STOP.has(w)))).map(stem);

let KB = null;
async function loadKB() {
  if (KB) return KB;
  const res = await fetch('/data/chat/kb.json?v=' + V);
  if (!res.ok) throw new Error('kb ' + res.status);
  const { parts } = await res.json();
  const df = new Map(); let total = 0;
  parts.forEach((p) => {
    const tk = tokens(p.t + ' ' + p.t + ' ' + p.h + ' ' + p.h + ' ' + p.x);
    p.tf = new Map(); tk.forEach((w) => p.tf.set(w, (p.tf.get(w) || 0) + 1));
    p.len = tk.length; total += tk.length;
    p.th = new Set(tokens(p.t + ' ' + p.h));
    p.tf.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1));
  });
  KB = { parts, df, avg: total / parts.length, N: parts.length, vocab: [...df.keys()] };
  return KB;
}
function where() {
  const h = decodeURIComponent(location.hash.replace(/^#/, ''));
  let m = h.match(/^\/d\/([0-9])\/([a-z0-9]+)/); if (m) return { lv: m[1], id: m[2] };
  m = h.match(/^\/[nx]\/([0-9])(?:\/([a-z]+))?/); if (m) return { lv: m[1], subj: m[2] };
  return {};
}
// unknown word -> known words sharing its stem (استقلت -> استقلال), so spelling and conjugation matter less
function expand(w) {
  if (KB.df.has(w)) return [w];
  if (w.length < 4) return [];
  const pre = w.length >= 6 ? w.slice(0, -2) : w.slice(0, -1);
  if (pre.length < 4) return [];
  return KB.vocab.filter((v) => v.startsWith(pre) && v.length <= w.length + 4).sort((x, y) => KB.df.get(y) - KB.df.get(x)).slice(0, 3);
}
/** BM25 + "how much of the question does this passage cover" (idf-weighted, unknown words count fully). */
function search(q, ctx, n = 6) {
  const { parts, df, avg, N } = KB;
  const qt = [...new Set(tokens(q))];
  const maxIdf = Math.log(1 + (N + 0.5) / 0.5);
  const terms = qt.map((w) => ({ w, alts: expand(w) }));
  const idfOf = (v) => Math.log(1 + (N - df.get(v) + 0.5) / (df.get(v) + 0.5));
  terms.forEach((x) => { x.idf = x.alts.length ? Math.max(...x.alts.map(idfOf)) : maxIdf; });
  const known = terms.filter((x) => x.alts.length).map((x) => x.w);
  const totalIdf = terms.reduce((a, x) => a + x.idf, 0);
  if (!known.length) return { hits: [], qt, known };
  const lv = ctx.lv || (settings.level !== 'auto' ? settings.level : '');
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
    scored.push({ p, s, cov: got / totalIdf, rare });
  }
  scored.sort((a, b) => b.s - a.s);
  return { hits: scored.slice(0, n), qt, known };
}
/** is the best passage a real answer? (tuned on in-scope and out-of-scope test questions, see README) */
const answers = (f) => { const h = f.hits[0]; return !!(h && h.s >= 3 && (h.cov >= 0.75 || (h.cov >= 0.5 && h.rare))); };

// ---------------- answers ----------------
const GREET = /^(سلام|السلام عليكم|السلام|مرحبا|اهلا|عسلامه|صباح الخير|مساء الخير|bonjour|salut|hello|hi|hey|coucou|bonsoir)(?=\s|$)/i;
const THANKS = /^(شكرا|يعيشك|بارك الله فيك|merci|thanks|thank you|يعطيك الصحه)(?=\s|$)/i;
const lessonLink = (p) => `#/d/${p.l}/${p.i}`;
const levelName = (lv) => { const L = (TR.LEVELS || []).find((x) => x.id === lv); return L ? (UI_FR() ? L.fr : L.ar) : ''; };
const subjName = (s) => { const S = (TR.SUBJECTS || {})[s]; return S ? (UI_FR() ? S.fr : S.ar) : ''; };
function langOf(text) {
  const ar = (text.match(/[؀-ۿ]/g) || []).length, lat = (text.match(/[A-Za-zÀ-ÿ]/g) || []).length;
  if (ar >= lat * 0.6) return 'ar';
  return /\b(the|and|is|are|what|how|why|of|you|with)\b/i.test(text) && !/\b(le|la|les|est|et|une|des|du|pourquoi|comment)\b/i.test(text) ? 'en' : 'fr';
}
function sources(hits) {
  const seen = new Set(), out = [];
  for (const h of hits) { if (seen.has(h.p.i + h.p.l)) continue; seen.add(h.p.i + h.p.l); out.push({ l: h.p.l, i: h.p.i, t: h.p.t, s: h.p.s }); if (out.length === 3) break; }
  return out;
}
const firstSentences = (s, max) => { s = s.replace(/\n+/g, ' '); if (s.length <= max) return s; const cut = s.slice(0, max); const k = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('؟ '), cut.lastIndexOf('! ')); return (k > max * 0.5 ? cut.slice(0, k + 1) : cut.replace(/\s+\S*$/, '') + '…'); };

function lessonAnswer(q, found) {
  const best = found.hits[0].p, nq = norm(q), wantEx = /مثال|امثل|exemple|example/.test(nq), wantSum = /لخص|ملخص|resum|summar/.test(nq);
  let p = best;
  if (wantSum) p = KB.parts.find((x) => x.i === best.i && x.l === best.l && x.k === 'o') || best;
  const lines = [];
  lines.push(`**${p.h || p.t}**`);
  if (p.k === 'c') {
    const body = p.x.split('\n').slice(1).filter((l) => l !== p.f && l !== p.y && l !== p.e && l !== p.m && !(p.e || '').includes(l)).join('\n');
    if (wantEx && p.e) lines.push(`${t('example')}: ${p.e}`);
    if (p.y) lines.push(p.y);
    lines.push(firstSentences(body, p.y ? 380 : 600));
    if (!wantEx && p.e) lines.push(`${t('example')}: ${firstSentences(p.e, 300)}`);
    if (p.m) lines.push(`${t('remember')}: ${p.m}`);
  } else if (p.k === 'o' && (p.y || p.m)) {
    if (p.y) lines.push(p.y);
    if (p.m) lines.push(`${t('summary')}: ${p.m}`);
  } else lines.push(firstSentences(p.x.split('\n').join('\n'), 700));
  return { text: lines.filter(Boolean).join('\n\n'), sources: sources([{ p }, ...found.hits]), mode: 'lessons' };
}

// ---------------- optional in-browser model (WebLLM) ----------------
// q4f32 on purpose: the f16 build hung an integrated AMD GPU in testing (DXGI_ERROR_DEVICE_HUNG); f32 ran fine, same download size.
const MODELS = { small: { id: 'Qwen2.5-0.5B-Instruct-q4f32_1-MLC', mb: 290 }, big: { id: 'Qwen2.5-1.5B-Instruct-q4f32_1-MLC', mb: 880 } };
let gpu = null, engine = null, engineId = '', engineLoading = null;
async function gpuInfo() {
  if (gpu) return gpu;
  try { const a = navigator.gpu && (await navigator.gpu.requestAdapter()); gpu = { ok: !!a }; } catch (e) { gpu = { ok: false }; }
  return gpu;
}
async function getEngine(kind, onProgress) {
  const g = await gpuInfo(); if (!g.ok) throw new Error('no webgpu');
  const id = MODELS[kind].id;
  if (engine && engineId === id) return engine;
  if (engineLoading && engineLoading.id === id) return engineLoading.p;
  const p = (async () => {
    const webllm = await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm');
    const worker = new Worker(new URL('./llm-worker.js', import.meta.url), { type: 'module' });
    if (engine) { try { await engine.unload(); } catch (e) { /* ignore */ } }
    engine = null; engineId = '';
    // small prefill chunks + short context: on integrated GPUs one long GPU job makes Windows reset the device (TDR)
    const e = await webllm.CreateWebWorkerMLCEngine(worker, id, { initProgressCallback: (r) => onProgress && onProgress(r.progress || 0) }, { prefill_chunk_size: 64, context_window_size: 2048 });
    engine = e; engineId = id; return e;
  })();
  engineLoading = { id, p };
  try { return await p; } finally { engineLoading = null; }
}
/** Safety net against invented facts: every number and almost every content word of the model's answer must come from
 *  the lesson passages (or the question). Otherwise the answer is dropped and the lesson text is shown instead. */
function grounded(answer, context, q) {
  const src = new Set(tokens(context + ' ' + q, false)), pre = new Set([...src].map((w) => w.slice(0, 4)));
  const nums = (x) => (norm(x).match(/\d+/g) || []);
  const srcNums = new Set(nums(context + ' ' + q));
  if (nums(answer).some((n) => !srcNums.has(n))) return 0;
  const words = tokens(answer).filter((w) => w.length > 2);
  if (!words.length) return 0;
  return words.filter((w) => src.has(w) || pre.has(w.slice(0, 4))).length / words.length;
}
const NOT_IN_LESSONS = /لم اجد الجواب|n.ai pas trouve|could not find/;
async function smartAnswer(q, found, lang, onToken) {
  const ctx = found.hits.slice(0, 3).map((h, k) => `[${k + 1}] ${h.p.t}${h.p.h ? ' — ' + h.p.h : ''} (${levelName(h.p.l)}, ${subjName(h.p.s)})\n${h.p.x.slice(0, 600)}`).join('\n\n');
  const lvl = levelName(where().lv || found.hits[0].p.l);
  const sys = lang === 'ar'
    ? `أنت «كوزي»، المساعد التعليمي من Kosay Studio في موقع Durus Revision (دروس حسب البرنامج التونسي). أجب فقط اعتمادًا على مقاطع الدروس المعطاة. اشرح بالعربية الفصحى المبسّطة لتلميذ في مستوى ${lvl}، بجمل قصيرة وواضحة، ويمكنك ذكر المصطلح بالفرنسية بين قوسين إن وُجد في الدرس. إذا كانت المقاطع لا تحتوي على الجواب فقل بوضوح: «لم أجد الجواب في دروس الموقع». لا تخترع أيّ معلومة غير موجودة في المقاطع. لا تتجاوز 140 كلمة.`
    : lang === 'en'
      ? `You are "Kozi", the study assistant by Kosay Studio on the Durus Revision site (Tunisian curriculum). Answer ONLY from the lesson passages provided, in simple English for a student (${lvl}). If the passages do not contain the answer, say clearly: "I could not find this in the site's lessons." Never invent facts. At most 120 words.`
      : `Tu es « Kozi », l’assistant d’étude de Kosay Studio sur le site Durus Revision (programme tunisien). Réponds UNIQUEMENT à partir des extraits de leçons fournis, en français simple pour un élève (${lvl}), avec des phrases courtes. Si les extraits ne contiennent pas la réponse, dis clairement : « Je n’ai pas trouvé la réponse dans les leçons du site. » N’invente rien. 120 mots au maximum.`;
  const eng = await getEngine(settings.engine === 'big' ? 'big' : 'small');
  const stream = await eng.chat.completions.create({
    messages: [{ role: 'system', content: sys }, { role: 'user', content: (lang === 'ar' ? 'مقاطع الدروس:\n' : 'Extraits :\n') + ctx + '\n\n' + (lang === 'ar' ? 'السؤال: ' : 'Question : ') + q }],
    temperature: 0.2, top_p: 0.9, max_tokens: 360, stream: true,
  });
  let text = '';
  for await (const ch of stream) { const d = ch.choices[0] && ch.choices[0].delta.content; if (d) { text += d; onToken && onToken(text); } }
  text = text.trim();
  if (NOT_IN_LESSONS.test(norm(text))) return { text: t('notFound'), mode: 'none' };
  const g = grounded(text, ctx, q);
  if (g < 0.7) { const e = new Error('ungrounded ' + g.toFixed(2)); e.ungrounded = true; throw e; }
  return { text, sources: sources(found.hits), mode: 'smart', grounded: +g.toFixed(2) };
}

// ---------------- voices ----------------
const KV = (id, n, sp, ar, fr) => ({ id: 'kv:' + id, lang: 'ar', engine: 'ar', speaker: sp, label: UI_FR() ? fr : ar, mb: 48, note: 'tiny-voca-arabic v2.1 · Apache-2.0' });
const HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/';
const PP = (id, lang, path, sp, ar, fr, lic, mb = 63) => ({ id: 'pp:' + id, lang, engine: 'piper', model: HF + path, speaker: sp, label: UI_FR() ? fr : ar, mb, note: 'Piper · ' + lic });
function builtInVoices() {
  return [
    KV('am6', 'Kozi', 1, 'كوزي (ذكر، مساعد)', 'Kozi (homme, assistant)'), KV('a000', 'Amal', 0, 'أمل (أنثى، مساعدة)', 'Amal (femme, assistante)'),
    KV('sm3', 'Sami', 5, 'سامي (ذكر، راوٍ)', 'Sami (homme, conteur)'), KV('sf1', 'Salma', 4, 'سلمى (أنثى، راوية)', 'Salma (femme, conteuse)'),
    PP('siwis', 'fr', 'fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx', 0, 'Siwis (أنثى)', 'Siwis (femme)', 'CC BY 4.0'),
    PP('upmc-pierre', 'fr', 'fr/fr_FR/upmc/medium/fr_FR-upmc-medium.onnx', 1, 'Pierre (ذكر)', 'Pierre (homme)', 'CC BY-SA 4.0', 77),
    PP('kristin', 'en', 'en/en_US/kristin/medium/en_US-kristin-medium.onnx', 0, 'Kristin (أنثى)', 'Kristin (femme)', 'domaine public'),
    PP('joe', 'en', 'en/en_US/joe/medium/en_US-joe-medium.onnx', 0, 'Joe (ذكر)', 'Joe (homme)', 'CC0'),
  ];
}
function deviceVoices() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter((v) => /^(ar|fr|en)/i.test(v.lang)).map((v) => ({ id: 'dv:' + v.voiceURI, lang: v.lang.slice(0, 2).toLowerCase(), engine: 'device', voice: v, label: `${v.name} (${t('device')})` }));
}
const allVoices = () => [...builtInVoices(), ...deviceVoices()];
const voiceFor = (lang) => { const all = allVoices(); return all.find((v) => v.id === settings.voices[lang]) || all.find((v) => v.lang === lang); };

let worker = null, jobSeq = 0;
const jobs = new Map();
function ttsWorker() {
  if (!worker) {
    worker = new Worker(new URL('./tts-worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => { const j = jobs.get(data.id); if (j) j(data); };
  }
  return worker;
}
const audioCache = new Map();
const player = { ctx: null, analyser: null, nodes: [], end: 0, jobId: 0, key: '', raf: 0, synth: false, onState: null };
function audioCtx() {
  if (!player.ctx) { player.ctx = new (window.AudioContext || window.webkitAudioContext)(); player.analyser = player.ctx.createAnalyser(); player.analyser.fftSize = 512; player.gain = player.ctx.createGain(); player.gain.connect(player.analyser); player.analyser.connect(player.ctx.destination); }
  if (player.ctx.state === 'suspended') player.ctx.resume();
  return player.ctx;
}
function mouthLoop() {
  cancelAnimationFrame(player.raf);
  const buf = new Float32Array(player.analyser.fftSize);
  const step = () => {
    player.analyser.getFloatTimeDomainData(buf);
    let s = 0; for (const v of buf) s += v * v;
    kozi && kozi.talk(Math.min(1, Math.sqrt(s / buf.length) * 5));
    if (player.ctx.currentTime < player.end + 0.05 || player.pending) player.raf = requestAnimationFrame(step); else stopAudio(true);
  };
  player.raf = requestAnimationFrame(step);
}
function schedule(pcm, rate) {
  const ctx = audioCtx(), buf = ctx.createBuffer(1, pcm.length, rate);
  buf.copyToChannel(pcm, 0);
  const src = ctx.createBufferSource(); src.buffer = buf; src.connect(player.gain);
  const at = Math.max(ctx.currentTime + 0.05, player.end); src.start(at); player.end = at + buf.duration + 0.12;
  player.nodes.push(src);
}
function stopAudio(natural) {
  player.nodes.forEach((n) => { try { n.stop(); } catch (e) { /* already stopped */ } }); player.nodes = []; player.end = 0; player.pending = false;
  if (player.jobId && worker) worker.postMessage({ id: player.jobId, cmd: 'cancel' });
  player.jobId = 0;
  if (player.synth && 'speechSynthesis' in window) speechSynthesis.cancel(); player.synth = false;
  cancelAnimationFrame(player.raf); kozi && kozi.talk(0);
  const k = player.key; player.key = '';
  if (player.onState) player.onState(k, 'idle', natural);
}
/** speak text with the chosen voice for its language; one voice at a time (a new one stops the previous). */
function speak(text, key, onState) {
  stopAudio();
  const clean = text.replace(/\*\*/g, '').replace(/https?:\S+/g, '').slice(0, 1400);
  const lang = langOf(clean), v = voiceFor(lang);
  player.key = key; player.onState = onState;
  if (!v) { onState(key, 'error'); return; }
  onState(key, 'playing');
  if (v.engine === 'device') {
    const u = new SpeechSynthesisUtterance(clean); u.voice = v.voice; u.lang = v.voice.lang; u.rate = 1;
    u.onend = u.onerror = () => { if (player.key === key) stopAudio(true); };
    player.synth = true; kozi && kozi.talk(-1); speechSynthesis.speak(u); return;
  }
  const ck = v.id + '|' + clean;
  audioCtx();
  if (audioCache.has(ck)) { audioCache.get(ck).forEach((c) => schedule(c.pcm, c.rate)); mouthLoop(); return; }
  const id = ++jobSeq, got = [];
  player.jobId = id; player.pending = true;
  jobs.set(id, (m) => {
    if (player.jobId !== id) { if (m.type === 'done' || m.type === 'error') jobs.delete(id); return; }
    if (m.type === 'progress') onState(key, 'loading', m.p);
    else if (m.type === 'chunk') { got.push({ pcm: m.pcm, rate: m.rate }); onState(key, 'playing'); schedule(m.pcm, m.rate); if (got.length === 1) mouthLoop(); }
    else if (m.type === 'done') { jobs.delete(id); player.pending = false; if (got.length) { audioCache.set(ck, got); if (audioCache.size > 24) audioCache.delete(audioCache.keys().next().value); } else stopAudio(true); }
    else if (m.type === 'error') { jobs.delete(id); player.pending = false; console.warn('[assistant voice]', m.message); onState(key, 'error'); stopAudio(); }
  });
  ttsWorker().postMessage({ id, engine: v.engine, text: clean, model: v.model, speaker: v.speaker });
}

// ---------------- settings ----------------
const settings = Object.assign({ engine: 'lessons', voices: {}, autoRead: false, answerLang: 'auto', level: 'auto' }, LS.get('tr.chat.settings', {}));
const saveSettings = () => LS.set('tr.chat.settings', settings);

// ---------------- answer cache (repeated questions cost nothing) ----------------
const cacheKey = (q, ctx) => [settings.engine, ctx.lv || '', ctx.id || '', settings.answerLang, norm(q)].join('|');
const cacheGet = (k) => (LS.get('tr.chat.cache', {})[k] || null);
function cacheSet(k, v) { const c = LS.get('tr.chat.cache', {}); c[k] = v; const keys = Object.keys(c); if (keys.length > 60) delete c[keys[0]]; LS.set('tr.chat.cache', c); }

// ---------------- UI ----------------
let root, kozi, log, input, sendBtn, sugBox, busy = false, history = [];
const icon = {
  send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6l-.1 6.5L15 12 3.3 13.9z" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
  replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
function fmt(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').split(/\n{2,}/).map((p) => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('');
}
function addMsg(who, html, extra) {
  const el = document.createElement('div');
  el.className = 'kz-msg kz-' + who; el.setAttribute('dir', 'auto');
  el.innerHTML = `<div class="kz-bubble">${html}</div>` + (extra || '');
  log.appendChild(el); log.scrollTop = log.scrollHeight;
  return el;
}
function sourcesHtml(src) {
  if (!src || !src.length) return '';
  return `<div class="kz-src"><span>${t('related')}:</span>` + src.map((s) => `<a href="#/d/${esc(s.l)}/${esc(s.i)}" data-close>${esc(s.t)} <small>· ${esc(levelName(s.l))} · ${esc(subjName(s.s))}</small></a>`).join('') + '</div>';
}
function botMsg(ans) {
  const key = 'm' + Date.now() + Math.random().toString(36).slice(2, 6);
  const tools = `<div class="kz-tools"><button type="button" data-act="copy" title="${t('copy')}">${icon.copy}<span>${t('copy')}</span></button><button type="button" data-act="listen" title="${t('listen')}">${icon.play}<span>${t('listen')}</span></button><button type="button" data-act="replay" hidden title="${t('replay')}">${icon.replay}</button><span class="kz-vstate" aria-live="polite"></span></div>`;
  const note = ans.mode === 'smart' ? `<p class="kz-note">${t('smartNote')}</p>` : '';
  const el = addMsg('bot', fmt(ans.text) + note, sourcesHtml(ans.sources) + tools);
  el.dataset.key = key; el._ans = ans;
  return el;
}
function voiceState(key, state, p) {
  const el = log && log.querySelector(`[data-key="${key}"]`); if (!el) return;
  const b = el.querySelector('[data-act="listen"]'), st = el.querySelector('.kz-vstate'), rp = el.querySelector('[data-act="replay"]');
  if (state === 'loading') { st.textContent = `${t('loadingVoice')} ${Math.round(p * 100)}%`; return; }
  st.textContent = state === 'error' ? t('voiceErr') : '';
  const on = state === 'playing';
  b.innerHTML = (on ? icon.stop : icon.play) + `<span>${on ? t('stop') : t('listen')}</span>`; b.dataset.on = on ? '1' : '';
  if (state === 'idle') { rp.hidden = false; kozi && kozi.set('happy'); }
  if (on) kozi && kozi.set('happy');
}
function setOnline() {
  const off = !navigator.onLine;
  root.classList.toggle('kz-off', off);
  root.querySelector('.kz-offline').hidden = !off;
  input.disabled = off; sendBtn.disabled = off || busy;
  if (off) kozi && kozi.set('sleepy'); else if (!busy) kozi && kozi.set('happy');
}
function suggestions() {
  if (!sugBox) return;
  const ctx = where(); let list = [];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  if (KB) {
    if (ctx.id) {
      const ps = KB.parts.filter((p) => p.i === ctx.id && p.l === ctx.lv);
      const cs = ps.filter((p) => p.k === 'c');
      if (ps.length) list.push(t('sSum', ps[0].t));
      if (cs[0]) list.push(t('sExplain', cs[0].h));
      if (cs[1] && cs[1].e) list.push(t('sExample', cs[1].h)); else if (cs[1]) list.push(t('sExplain', cs[1].h));
    } else {
      const pool = KB.parts.filter((p) => p.k === 'c' && p.h && p.h.length < 48 && (!ctx.lv || p.l === ctx.lv) && (!ctx.subj || p.s === ctx.subj) && (p.g === 'ar') === !UI_FR());
      for (let k = 0; k < 3 && pool.length; k++) { const p = pick(pool); list.push(k === 1 && p.e ? t('sExample', p.h) : t('sExplain', p.h)); }
    }
  }
  list = [...new Set(list)].slice(0, 3);
  sugBox.innerHTML = list.length ? list.map((s) => `<button type="button" class="kz-chip" dir="auto">${esc(s)}</button>`).join('') : '';
}

async function ask(q) {
  q = q.trim().slice(0, 500);
  if (!q || busy) return;
  if (!navigator.onLine) { setOnline(); return; }
  stopAudio();
  addMsg('me', fmt(q));
  input.value = ''; autosize();
  busy = true; sendBtn.disabled = true; kozi.set('think');
  const typing = addMsg('bot kz-typing', `<span class="kz-dots"><i></i><i></i><i></i></span><span class="kz-tt">${t('thinking')}</span>`);
  let el;
  try {
    await loadKB();
    const ctx = where(), lang = settings.answerLang === 'auto' ? langOf(q) : settings.answerLang;
    const plainQ = norm(q);
    let ans;
    if (GREET.test(plainQ) && tokens(q).length <= 2) ans = { text: t('hello'), mode: 'chat' };
    else if (THANKS.test(plainQ) && tokens(q).length <= 3) ans = { text: t('thanks'), mode: 'chat' };
    else {
      const ck = cacheKey(q, ctx);
      ans = cacheGet(ck);
      if (!ans) {
        const prev = history.length ? history[history.length - 1] : '';
        let found = search(q, ctx);
        if (tokens(q).length < 3 && prev) { const f2 = search(prev + ' ' + q, ctx); if (f2.hits.length && (!found.hits.length || f2.hits[0].s > found.hits[0].s)) found = f2; }
        const top = found.hits[0];
        if (!found.known.length) ans = { text: t('outScope'), mode: 'none' };
        else if (!answers(found)) ans = { text: t('notFound'), mode: 'none' };
        else if (settings.engine !== 'lessons') {
          const tt = typing.querySelector('.kz-tt'); if (tt) tt.textContent = t('writing');
          try {
            ans = await smartAnswer(q, found, lang);
            if (!ans.text) throw new Error('empty');
          } catch (e) {
            console.warn('[assistant model]', e);
            if (/device|lost|not loaded|disposed/i.test(String(e && e.message))) { engine = null; engineId = ''; }
            ans = lessonAnswer(q, found); ans.text = (e.ungrounded ? t('keptLesson') : t('modelErr')) + '\n\n' + ans.text;
          }
        } else ans = lessonAnswer(q, found);
        if (ans.mode === 'lessons' || ans.mode === 'smart') cacheSet(ck, ans);
      }
    }
    history.push(q); if (history.length > 6) history.shift();
    typing.remove();
    el = botMsg(ans);
    kozi.set(ans.mode === 'none' ? 'think' : 'happy');
    if (ans.mode === 'none') setTimeout(() => kozi.set('happy'), 2200);
    if (settings.autoRead && ans.mode !== 'chat') speak(ans.text, el.dataset.key, voiceState);
  } catch (e) {
    console.warn('[assistant]', e);
    typing.remove();
    addMsg('bot', fmt(navigator.onLine ? t('notFound') : t('offline')));
    kozi.set('think');
  } finally {
    busy = false; setOnline(); suggestions();
  }
}

function autosize() { input.style.height = 'auto'; input.style.height = Math.min(140, input.scrollHeight) + 'px'; }

function settingsHtml() {
  const g = gpu || { ok: false };
  const eng = (val, label, extra, dis) => `<label class="kz-opt${dis ? ' kz-dis' : ''}"><input type="radio" name="kz-engine" value="${val}" ${settings.engine === val ? 'checked' : ''} ${dis ? 'disabled' : ''}><span>${label}${extra ? `<small>${extra}</small>` : ''}</span></label>`;
  const vs = (lang, label) => {
    const list = allVoices().filter((v) => v.lang === lang), cur = voiceFor(lang);
    return `<div class="kz-vrow"><label>${label}<select data-vlang="${lang}">${list.map((v) => `<option value="${esc(v.id)}" ${cur && cur.id === v.id ? 'selected' : ''}>${esc(v.label)}${v.mb ? ` · ${v.mb} MB` : ''}</option>`).join('')}</select></label><button type="button" class="kz-btn2" data-preview="${lang}">${icon.play}<span>${t('preview')}</span></button></div>`;
  };
  return `<div class="kz-set" role="dialog" aria-label="${t('settings')}">
    <div class="kz-set-h"><strong>${t('settings')}</strong><button type="button" class="kz-ic" data-act="close-set" aria-label="${t('close')}">${icon.x}</button></div>
    <fieldset><legend>${t('engine')}</legend>
      ${eng('lessons', t('eLessons'))}
      ${eng('small', t('eSmall'), `Qwen2.5‑0.5B Instruct · Apache‑2.0 · ${MODELS.small.mb} MB, ${t('dl')}`, !g.ok)}
      ${eng('big', t('eBig'), `Qwen2.5‑1.5B Instruct · Apache‑2.0 · ${MODELS.big.mb} MB, ${t('dl')}`, !g.ok)}
      <p class="kz-hint">${g.ok ? t('aiWarn') : t('noGpu')}</p><p class="kz-hint kz-mstate" aria-live="polite"></p>
    </fieldset>
    <fieldset><legend>${t('answerLang')}</legend><select data-set="answerLang"><option value="auto">${t('auto')}</option><option value="ar" ${settings.answerLang === 'ar' ? 'selected' : ''}>العربية</option><option value="fr" ${settings.answerLang === 'fr' ? 'selected' : ''}>Français</option><option value="en" ${settings.answerLang === 'en' ? 'selected' : ''}>English</option></select></fieldset>
    <fieldset><legend>${t('voice')}</legend>${vs('ar', t('vAr'))}${vs('fr', t('vFr'))}${vs('en', t('vEn'))}
      <label class="kz-switch"><input type="checkbox" data-set="autoRead" ${settings.autoRead ? 'checked' : ''}><span>${t('autoRead')}</span></label><p class="kz-hint kz-pstate" aria-live="polite"></p></fieldset>
    <p class="kz-hint">${t('privacy')}</p>
    <details class="kz-lic"><summary>${t('models')}</summary><p>Qwen2.5 Instruct (Alibaba Cloud, Apache‑2.0) via WebLLM (MLC, Apache‑2.0) · tiny‑voca‑arabic v2.1 (Apache‑2.0) · CATT diacritizer (Apache‑2.0) · Piper voices: Siwis (CC BY 4.0), UPMC (CC BY‑SA 4.0), Kristin (public domain), Joe (CC0) · piper‑phonemize (MIT) · onnxruntime‑web (MIT). Kozi © Kosay Studio.</p></details>
  </div>`;
}
async function openSettings() {
  await gpuInfo();
  const box = root.querySelector('.kz-set-wrap');
  box.innerHTML = settingsHtml(); box.hidden = false;
  box.querySelector('[data-act="close-set"]').focus();
}

function build() {
  root = document.createElement('section');
  root.className = 'kz'; root.setAttribute('aria-label', t('title'));
  root.innerHTML = `
    <header class="kz-h">
      <canvas class="kz-face" width="200" height="200" aria-hidden="true"></canvas>
      <div class="kz-ht"><strong>${t('title')}</strong><small>Kozi · ${t('by')}</small></div>
      <button type="button" class="kz-ic" data-act="new" title="${t('newChat')}" aria-label="${t('newChat')}">${icon.plus}</button>
      <button type="button" class="kz-ic" data-act="settings" title="${t('settings')}" aria-label="${t('settings')}">${icon.gear}</button>
      <button type="button" class="kz-ic" data-act="close" title="${t('close')}" aria-label="${t('close')}">${icon.x}</button>
    </header>
    <div class="kz-offline" role="alert" hidden>${t('offline')}</div>
    <div class="kz-log" role="log" aria-live="polite"></div>
    <div class="kz-sug" aria-label="${t('sugTitle')}"></div>
    <form class="kz-in"><textarea rows="1" maxlength="500" placeholder="${t('placeholder')}" aria-label="${t('placeholder')}" dir="auto"></textarea><button type="submit" class="kz-send" aria-label="${t('send')}" title="${t('send')}">${icon.send}</button></form>
    <div class="kz-set-wrap" hidden></div>
    <div class="kz-intro" hidden>
      <div class="kz-intro-card">
        <img src="/assets/kozi/kozi-wave.webp" alt="Kozi" width="200" height="250" class="kz-intro-img">
        <p dir="auto">${t('welcome')}</p>
        <button type="button" class="kz-primary" data-act="start">${t('start')}</button>
      </div>
    </div>`;
  document.body.appendChild(root);
  kozi = mountKozi(root.querySelector('.kz-face'));
  log = root.querySelector('.kz-log'); input = root.querySelector('textarea'); sendBtn = root.querySelector('.kz-send'); sugBox = root.querySelector('.kz-sug');
  addMsg('bot', fmt(t('hello')));

  root.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  input.addEventListener('input', autosize);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(input.value); } });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const s = root.querySelector('.kz-set-wrap'); if (!s.hidden) s.hidden = true; else close(); } });
  root.addEventListener('click', async (e) => {
    const chip = e.target.closest('.kz-chip'); if (chip) { ask(chip.textContent); return; }
    if (e.target.closest('[data-close]') && matchMedia('(max-width: 640px)').matches) { close(); return; }
    const b = e.target.closest('[data-act],[data-preview]'); if (!b) return;
    const act = b.dataset.act, msg = b.closest('.kz-msg');
    if (act === 'close') close();
    else if (act === 'new') { stopAudio(); history = []; log.innerHTML = ''; addMsg('bot', fmt(t('hello'))); suggestions(); input.focus(); }
    else if (act === 'settings') openSettings();
    else if (act === 'close-set') { root.querySelector('.kz-set-wrap').hidden = true; input.focus(); }
    else if (act === 'start') { LS.set('tr.chat.intro', 1); root.querySelector('.kz-intro').hidden = true; kozi.set('happy'); input.focus(); }
    else if (act === 'copy') {
      const txt = msg._ans.text.replace(/\*\*/g, '') + (msg._ans.sources && msg._ans.sources.length ? '\n\n' + msg._ans.sources.map((s) => `${s.t}: ${location.origin}/#/d/${s.l}/${s.i}`).join('\n') : '');
      try { await navigator.clipboard.writeText(txt); b.querySelector('span').textContent = t('copied'); setTimeout(() => { b.querySelector('span').textContent = t('copy'); }, 1500); } catch (err) { /* clipboard blocked */ }
    } else if (act === 'listen') { if (b.dataset.on) stopAudio(); else speak(msg._ans.text, msg.dataset.key, voiceState); }
    else if (act === 'replay') speak(msg._ans.text, msg.dataset.key, voiceState);
    else if (b.dataset.preview) {
      const st = root.querySelector('.kz-pstate');
      const txt = { ar: 'مرحبًا، أنا كوزي، مساعدك في مراجعة الدروس.', fr: 'Bonjour, je suis Kozi, ton assistant de révision.', en: 'Hello, I am Kozi, your study assistant.' }[b.dataset.preview];
      speak(txt, 'preview', (k, s, p) => { st.textContent = s === 'loading' ? `${t('loadingVoice')} ${Math.round(p * 100)}%` : s === 'error' ? t('voiceErr') : ''; });
    }
  });
  root.addEventListener('change', async (e) => {
    const el = e.target;
    if (el.name === 'kz-engine') {
      settings.engine = el.value; saveSettings();
      if (el.value !== 'lessons') {
        const st = root.querySelector('.kz-mstate');
        try { await getEngine(el.value, (p) => { st.textContent = `${t('loadingModel')} ${Math.round(p * 100)}%`; }); st.textContent = t('modelReady'); }
        catch (err) { console.warn('[assistant model]', err); st.textContent = t('modelErr'); settings.engine = 'lessons'; saveSettings(); root.querySelector('input[value="lessons"]').checked = true; }
      }
    } else if (el.dataset.vlang) { settings.voices[el.dataset.vlang] = el.value; saveSettings(); }
    else if (el.dataset.set === 'autoRead') { settings.autoRead = el.checked; saveSettings(); }
    else if (el.dataset.set === 'answerLang') { settings.answerLang = el.value; saveSettings(); }
  });
  window.addEventListener('online', setOnline); window.addEventListener('offline', setOnline);
  window.addEventListener('hashchange', () => { if (root.classList.contains('kz-open')) suggestions(); });
  if ('speechSynthesis' in window) speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => { const s = root.querySelector('.kz-set-wrap'); if (!s.hidden) s.innerHTML = settingsHtml(); });
}

let opener = null;
export function open(from) {
  opener = from || document.activeElement;
  if (!root) build();
  root.classList.add('kz-open'); document.documentElement.classList.add('kz-lock');
  kozi.start(); setOnline();
  const intro = root.querySelector('.kz-intro');
  if (!LS.get('tr.chat.intro', 0)) { intro.hidden = false; kozi.set('wave'); intro.querySelector('button').focus(); }
  else input.focus();
  if (navigator.onLine) loadKB().then(suggestions).catch(() => {});
}
export function close() {
  if (!root) return;
  stopAudio(); kozi.stop();
  root.classList.remove('kz-open'); document.documentElement.classList.remove('kz-lock');
  if (opener && opener.focus) opener.focus();
}
export const isOpen = () => !!(root && root.classList.contains('kz-open'));
// for tests
export const _test = { search, loadKB, tokens, norm, langOf, lessonAnswer, where, answers, getEngine, smartAnswer, settings, grounded };
