// Builds data/index.js (search index) and checks the content.
// Usage: node scripts/build.mjs        (exit code 1 if a check fails)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const errors = [];
const fail = (m) => errors.push(m);

// minimal browser-free TR
const TR = { lessons: {}, fig: { expand: (s) => s, wrap: (s) => s } };
TR.add = (lv, list) => { (TR.lessons[lv] ||= []).push(...list.map((l) => ({ ...l, level: lv }))); };
TR.tb = (h, rows) => '<table>' + h.join(' ') + rows.map((r) => r.join(' ')).join(' ') + '</table>';
TR.svg = (vb, inner, cap) => '<svg>' + inner + '</svg>' + (cap || '');
TR.EX = {}; TR.EXAMS = {}; TR.FLASH = {};
TR.addEx = (lv, m) => { const o = (TR.EX[lv] ||= {}); for (const k in m) o[k] = (o[k] || []).concat(m[k]); };
TR.addExam = (lv, l) => (TR.EXAMS[lv] ||= []).push(...l);
TR.addFlash = (lv, l) => (TR.FLASH[lv] ||= []).push(...l);
const ctx = vm.createContext({ TR, window: { TR }, console });
vm.runInContext(read('js/catalog.js'), ctx, { filename: 'catalog.js' });
for (const [lv, files] of Object.entries(TR.FILES)) for (const f of files) {
  const p = `data/${f}.js`;
  if (!fs.existsSync(path.join(root, p))) { fail(`missing ${p}`); continue; }
  try { vm.runInContext(read(p), ctx, { filename: p }); } catch (e) { fail(`${p}: ${e.message}`); }
}

const norm = (s) => String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[ً-ْـ]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[’'`]/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const txt = (v) => (v == null ? '' : typeof v === 'string' ? v : Array.isArray(v) ? v.map(txt).join(' ') : typeof v === 'object' ? Object.values(v).map(txt).join(' ') : String(v));

// 1. catalog <-> lessons
const index = [];
let lessonCount = 0;
for (const lv of Object.keys(TR.PROG)) {
  const have = new Map((TR.lessons[lv] || []).map((l) => [l.id, l]));
  const used = new Set();
  const chapters = [];
  for (const [k, p] of Object.entries(TR.PROG[lv])) p.ch.forEach((c, i) => {
    const title = typeof c === 'string' ? c : c[0];
    if (k === 'tech' && ![1, 2, 3].includes(c[1])) fail(`${lv} tech "${title}": bad trimester`);
    const ids = k === 'tech' ? c[2] || [] : ((TR.LES[lv] || {})[k] || {})[i] || [];
    chapters.push([k, title, ids]);
  });
  for (const [k, title, ids] of chapters) {
    for (const id of ids) {
      const l = have.get(id);
      if (!l) { fail(`${lv}: lesson "${id}" listed in catalog but missing`); continue; }
      if (used.has(id)) fail(`${lv}: lesson "${id}" listed twice`);
      used.add(id); lessonCount++;
      for (const k of ['ar', 'fr', 'goals', 'intro', 'concepts', 'summary']) if (!l[k] || (Array.isArray(l[k]) && !l[k].length)) fail(`${lv}/${id}: missing ${k}`);
      (l.concepts || []).forEach((c, i) => { if (!c.h || !c.body) fail(`${lv}/${id}: concept ${i} incomplete`); if (!c.simple && l.lang === 'ar') fail(`${lv}/${id}: concept ${i} has no simple explanation`); });
      if (!(l.concepts || []).some((c) => c.ex)) fail(`${lv}/${id}: no worked example`);
      const title2 = l.lang === 'fr' ? txt(l.fr.fr || l.fr) : l.ar;
      const body = [l.ar, txt(l.fr), ...(l.concepts || []).map((c) => txt(c.h) + ' ' + txt(c.fr)), txt(l.summary), txt(l.rules), (l.glossary || []).map((g) => g[0] + ' ' + g[1]).join(' ')].join(' ');
      index.push({ lv, id, s: k, t: title2, ch: title, lang: l.lang, nt: norm(title2 + ' ' + (l.lang === 'fr' ? l.ar : l.fr)), n: norm(title + ' ' + body) });
    }
  }
  for (const id of have.keys()) if (!used.has(id)) fail(`${lv}: lesson "${id}" exists but is not in the catalog`);
}

// 2. exercises and devoirs
const TYPES = { mcq: (q) => Array.isArray(q.o) && q.o[q.a] != null, tf: (q) => typeof q.a === 'boolean', fill: (q) => Array.isArray(q.a) && q.a.every(Array.isArray) && (String(q.q).match(/_{3,}/g) || ['x']).length === q.a.length,
  num: (q) => typeof q.a === 'number', match: (q) => Array.isArray(q.pairs) && q.pairs.length > 1, order: (q) => Array.isArray(q.items) && q.items.length > 1,
  table: (q) => Array.isArray(q.rows) && q.rows.some((r) => r.some((c) => c && typeof c === 'object' && Array.isArray(c.a))), short: (q) => Array.isArray(q.kw) && q.model };
let exCount = 0, examCount = 0;
const checkQ = (q, w) => { if (!TYPES[q.t]) return; if (!q.q) fail(`${w}: no question text`); if (!TYPES[q.t](q)) fail(`${w}: malformed ${q.t}`); };
for (const [lv, m] of Object.entries(TR.EX)) for (const [id, list] of Object.entries(m)) {
  if (!(TR.lessons[lv] || []).some((l) => l.id === id)) fail(`exercises for unknown lesson ${lv}/${id}`);
  list.forEach((q, i) => { checkQ(q, `ex ${lv}/${id}#${i + 1}`); if (TYPES[q.t]) exCount++; if (!q.e && TYPES[q.t]) fail(`ex ${lv}/${id}#${i + 1}: no explanation`); });
}
for (const [lv, list] of Object.entries(TR.EXAMS)) for (const e of list) {
  examCount++;
  if (!['c', 's'].includes(e.kind) || ![1, 2, 3].includes(e.tri) || !e.dur || !e.title) fail(`devoir ${lv}/${e.id}: kind/tri/dur/title`);
  if (list.filter((x) => x.id === e.id).length > 1) fail(`devoir ${lv}/${e.id}: duplicate id`);
  e.parts.forEach((p, pi) => p.qs.forEach((q, i) => checkQ(q, `devoir ${lv}/${e.id} part ${pi + 1} q${i + 1}`)));
}

// 3. forbidden content: exams/tests, personal data, secrets
const banned = [/gmail\.com|@[a-z0-9.-]+\.(com|tn|net)\b/i, /(api[_-]?key|secret|token|password)\s*[:=]/i];
const scan = ['index.html', 'js/app.js', 'js/practice.js', 'js/core.js', 'js/catalog.js', 'js/figs.js', 'js/widgets.js', 'js/chat/boot.js', 'js/chat/chat.js', 'js/chat/kozi.js', 'js/chat/ar-tts.js', 'js/chat/tts-worker.js', 'js/chat/llm-worker.js', 'js/chat/rag.mjs', 'api/chat.mjs', 'data/chat/kb.json', ...Object.values(TR.FILES).flat().map((f) => `data/${f}.js`)];
for (const p of scan) {
  if (!fs.existsSync(path.join(root, p))) continue;
  const s = read(p);
  banned.forEach((re, i) => { const m = s.match(re); if (m && !(p === 'scripts/build.mjs')) fail(`${p}: forbidden text (${['personal', 'secret'][i]}): "${m[0]}"`); });
}

fs.writeFileSync(path.join(root, 'data/index.js'), '/* generated by scripts/build.mjs — search index */\nTR.INDEX = ' + JSON.stringify(index) + ';\n');

// 3b. knowledge base of the study assistant (js/chat): one passage per lesson part, loaded only when the chat opens.
//     Fields: l level, i lesson id, s subject, g lang, t lesson title, h part heading, k kind (o overview, c concept, r rules,
//     g glossary), x full plain text (searched), y simple explanation (overview: intro), e example, m memo (overview: summary),
//     f French heading of a concept.
const plain = (v) => txt(v).replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|tr|h\d)>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\{\{[^}]*\}\}/g, ' ').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
const cut = (s, n) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s);
const kb = [];
for (const e of index) {
  const l = TR.lessons[e.lv].find((x) => x.id === e.id);
  const base = { l: e.lv, i: e.id, s: e.s, g: l.tl || l.lang || 'ar', t: e.t };
  kb.push({ ...base, h: '', k: 'o', x: cut([e.ch, plain(l.intro), plain(l.goals), plain(l.summary)].join('\n'), 1400), y: cut(plain(l.intro), 500) || undefined, m: cut(plain(l.summary), 600) || undefined });
  (l.concepts || []).forEach((c, ci) => {
    const ex = c.ex ? cut([plain(c.ex.q), plain(c.ex.steps)].filter(Boolean).join('\n'), 600) : '';
    kb.push({ ...base, h: plain(c.h), k: 'c', n: ci, x: cut([plain(c.h), plain(c.fr), plain(c.body), plain(c.simple), ex, plain(c.memo), plain(c.err)].filter(Boolean).join('\n'), 1800),
      y: cut(plain(c.simple), 700) || undefined, e: ex || undefined, m: cut(plain(c.memo), 300) || undefined, f: plain(c.fr) || undefined });
  });
  const rules = plain(l.rules);
  if (rules) kb.push({ ...base, h: '', k: 'r', x: cut(rules, 1400) });
  const gl = (l.glossary || []).map((g) => plain(g[0]) + ' : ' + plain(g[1])).join('\n');
  if (gl) kb.push({ ...base, h: '', k: 'g', x: cut(gl, 1000) });
}
fs.mkdirSync(path.join(root, 'data/chat'), { recursive: true });
fs.writeFileSync(path.join(root, 'data/chat/kb.json'), JSON.stringify({ v: 1, built: new Date().toISOString().slice(0, 10), parts: kb }));

// 4. local files referenced by index.html exist
for (const m of read('index.html').matchAll(/(?:src|href)="\/?([^"?#:]+\.(?:js|css|png|svg|ico|webmanifest|woff2))/g)) {
  if (!fs.existsSync(path.join(root, m[1]))) fail(`index.html references missing file ${m[1]}`);
}

const chapters = Object.values(TR.PROG).reduce((n, p) => n + Object.values(p).reduce((a, s) => a + s.ch.length, 0), 0);
console.log(`levels: ${TR.LEVELS.length} · chapters: ${chapters} · lessons: ${lessonCount} · exercises: ${exCount} · devoirs: ${examCount} · index: ${(fs.statSync(path.join(root, 'data/index.js')).size / 1024).toFixed(1)} KB · assistant kb: ${kb.length} parts, ${(fs.statSync(path.join(root, 'data/chat/kb.json')).size / 1024).toFixed(0)} KB`);
if (errors.length) { console.error('\nFAILED:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('all checks passed');
