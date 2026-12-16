// Arabic text-to-speech in the browser (no server): a JavaScript port of the Kosay Voice Studio pipeline.
//   numbers -> MSA words, CATT diacritizer (ONNX, Apache-2.0), rule-based MSA phonemes, tiny-voca-arabic v2.1
//   acoustic model + synthesizer (ONNX, Apache-2.0, 24 kHz). The Python originals are
//   models/arabic/code/{numbers,arabic_frontend,text}.py and catt_tashkeel/{tokenizer,models}.py.
// Works with onnxruntime-web (browser) or onnxruntime-node (tests): pass the `ort` object to createArabicTTS.

const FATHA = 'َ', DAMMA = 'ُ', KASRA = 'ِ', SUKUN = 'ْ', SHADDA = 'ّ';
const FATHATAN = 'ً', DAMMATAN = 'ٌ', KASRATAN = 'ٍ', DAGGER = 'ٰ';
const MARKS = new Set([FATHA, DAMMA, KASRA, SUKUN, SHADDA, FATHATAN, DAMMATAN, KASRATAN, DAGGER]);
const SHORT = { [FATHA]: 'a', [DAMMA]: 'u', [KASRA]: 'i' };
const TANWEEN = { [FATHATAN]: 'a', [DAMMATAN]: 'u', [KASRATAN]: 'i' };
const SHORT_ORDER = [FATHA, DAMMA, KASRA], TANWEEN_ORDER = [FATHATAN, DAMMATAN, KASRATAN];
const CONS = { 'ء': 'ʔ', 'أ': 'ʔ', 'إ': 'ʔ', 'ؤ': 'ʔ', 'ئ': 'ʔ', 'ب': 'b', 'ت': 't', 'ث': 'θ', 'ج': 'dʒ', 'ح': 'ħ',
  'خ': 'x', 'د': 'd', 'ذ': 'ð', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ʃ', 'ص': 'sˤ', 'ض': 'dˤ', 'ط': 'tˤ',
  'ظ': 'ðˤ', 'ع': 'ʕ', 'غ': 'ɣ', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h',
  'و': 'w', 'ي': 'j', 'ة': 't' };
const SUN = new Set('تثدذرزسشصضطظلن');
const EMPHATIC = new Set(['sˤ', 'dˤ', 'tˤ', 'ðˤ', 'q', 'lˤ']);
const BACKING_BEFORE = new Set(['x', 'ɣ', 'r']);
const VOWELS = ['a', 'i', 'u', 'aː', 'iː', 'uː', 'ɑ', 'ɑː'];
const VSET = new Set(VOWELS);
const LONG = new Set(['aː', 'iː', 'uː', 'ɑː']);
const PAUSE_PUNCT = '،,.؟?!:;؛…';
const LEXICON = {
  'هذا': 'haːðaː', 'هذه': 'haːðihi', 'هذان': 'haːðaːni', 'هذين': 'haːðajni', 'هؤلاء': 'haːʔulaːʔi',
  'ذلك': 'ðaːlika', 'ذلكم': 'ðaːlikum', 'تلك': 'tilka', 'لكن': 'laːkin', 'لكنه': 'laːkinnahu',
  'لكنها': 'laːkinnahaː', 'لكنني': 'laːkinnaniː', 'لكني': 'laːkinniː', 'أولئك': 'ʔulaːʔika', 'هكذا': 'haːkaðaː',
  'الله': 'ʔallˤaːh', 'والله': 'wallˤaːhi', 'بالله': 'billaːhi', 'لله': 'lillaːhi', 'الرحمن': 'ʔarraħmaːn',
  'إله': 'ʔilaːh', 'طه': 'tˤaːhaː', 'داود': 'daːwuːd', 'عمرو': 'ʕamr', 'مئة': 'miʔa', 'مائة': 'miʔa',
};
// token table of the ONNX model (onnx/model.json "symbols", append-only)
const SYMBOLS = ['<pad>', '<bos>', '<eos>', '<sp>', '<unk>', ',', '.', '?', '!', ';', ':', '…', 'b', 'd', 'dʒ', 'dˤ', 'f', 'h', 'j', 'k', 'l', 'lˤ', 'm', 'n', 'q', 'r', 's', 'sˤ', 't', 'tˤ', 'w', 'x', 'z', 'ð', 'ðˤ', 'ħ', 'ɣ', 'ʃ', 'ʔ', 'ʕ', 'θ', 'a', 'i', 'u', 'aː', 'iː', 'uː', 'ɑ', 'ɑː'];
const PUNCT_MAP = { '،': ',', ',': ',', '.': '.', '؟': '?', '?': '?', '!': '!', '؛': ';', ';': ';', ':': ':', '…': '…' };
const PUNCTUATION = new Set([',', '.', '?', '!', ';', ':', '…']);

// ---------- numbers.py ----------
const ONES = ['صفر', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
const TEENS = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
const TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const HUNDREDS = ['', 'مائة', 'مئتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];
const SCALES = [[1e9, 'مليار', 'ملياران', 'مليارات'], [1e6, 'مليون', 'مليونان', 'ملايين'], [1000, 'ألف', 'ألفان', 'آلاف']];
function below1000(n) {
  const parts = [], h = Math.floor(n / 100), rest = n % 100;
  if (h) parts.push(HUNDREDS[h]);
  if (rest) {
    if (rest < 10) parts.push(ONES[rest]);
    else if (rest < 20) parts.push(TEENS[rest - 10]);
    else { const t = Math.floor(rest / 10), o = rest % 10; parts.push(o ? `${ONES[o]} و${TENS[t]}` : TENS[t]); }
  }
  return parts.join(' و');
}
export function numberWords(n) {
  if (n === 0) return ONES[0];
  if (n >= 1e12) return String(n).split('').map((d) => ONES[+d]).join(' ');
  const parts = [];
  for (const [value, one, two, few] of SCALES) {
    const k = Math.floor(n / value); n %= value;
    if (!k) continue;
    if (k === 1) parts.push(one); else if (k === 2) parts.push(two);
    else if (k <= 10) parts.push(`${below1000(k)} ${few}`); else parts.push(`${below1000(k)} ${one}`);
  }
  if (n) parts.push(below1000(n));
  return parts.join(' و');
}
export function expandNumbers(text) {
  text = text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6F0));
  text = text.replace(/(-?)(\d{1,3}(?:[,٬]\d{3})+|\d+)(?:[.٫](\d+))?(\s*[%٪])?/g, (_, sign, whole, frac, pct) => {
    let out = numberWords(parseInt(whole.replace(/[,٬]/g, ''), 10));
    if (frac) out += ' فاصلة ' + (!frac.startsWith('0') ? numberWords(parseInt(frac, 10)) : frac.split('').map((d) => ONES[+d]).join(' '));
    if (sign) out = 'سالب ' + out;
    if (pct) out += ' في المائة';
    return ` ${out} `;
  });
  return text.replace(/[ \t]+/g, ' ').trim();
}

// ---------- arabic_frontend.py ----------
const pick = (m, order) => order.find((x) => m.has(x));
export function normalize(text) {
  text = text.normalize('NFC').replace(/ـ/g, '');
  text = text.replace(/["'«»“”()[\]{}<>*_~`]/g, ' ');
  text = text.replace(/\s*-\s*/g, ' ');
  return text.replace(/\s+/g, ' ').trim();
}
export function splitPhrases(text) {
  const parts = normalize(text).split(/([،,.؟?!:;؛…]+)/);
  const out = [];
  for (let i = 0; i < parts.length; i += 2) {
    const ph = parts[i].trim(), pu = i + 1 < parts.length ? parts[i + 1][0] : '';
    if (ph) out.push([ph, pu]);
    else if (pu && out.length) out[out.length - 1] = [out[out.length - 1][0], out[out.length - 1][1] || pu];
  }
  return out;
}
export function letters(word) {
  const out = [];
  for (const ch of word) {
    if (MARKS.has(ch) && out.length) out[out.length - 1][1].add(ch);
    else if ((ch >= 'ء' && ch <= 'ي') || ch === 'ٱ') out.push([ch, new Set()]);
  }
  return out;
}
export const stripMarks = (s) => [...s].filter((c) => !MARKS.has(c)).join('');

function wordPhones(word, first, lastInPhrase) {
  const bare = stripMarks(word);
  if (Object.prototype.hasOwnProperty.call(LEXICON, bare)) {
    const lx = LEXICON[bare];
    let seq = lx.match(/dʒ|sˤ|dˤ|tˤ|ðˤ|lˤ|[a-zʔʕħθðʃɣχ]ː?/g) || [];
    if (bare.startsWith('ال') && !first) seq = seq.slice(2);
    if (lastInPhrase === false && 'aiu'.includes(lx[lx.length - 1]) && seq.length > 1) return [seq.map((s, i) => [s, i === seq.length - 1]), bare.startsWith('ال')];
    return [seq.map((s) => [s, false]), bare.startsWith('ال')];
  }
  const L = letters(word);
  if (!L.length) return [[], false];
  const out = [];
  let wasl = false, i = 0;
  const pro = [];
  if (i < L.length - 2 && 'وفبك'.includes(L[i][0]) && L[i + 1][0] === 'ا' && L[i + 2][0] === 'ل' && i === 0) { pro.push(L[i]); i += 1; }
  let artL = false;
  if (i === 0 && L.length > 2 && L[0][0] === 'ل' && L[1][0] === 'ل' && !L[0][1].has(SUKUN)) { out.push(['l', false], ['i', false]); i = 1; artL = true; }
  for (const [c, m] of pro) out.push([CONS[c], false], [SHORT[pick(m, SHORT_ORDER) || (c !== 'ب' ? FATHA : KASRA)] || 'a', false]);
  if (!artL && i < L.length - 1 && 'اٱ'.includes(L[i][0]) && L[i + 1][0] === 'ل') {
    const nxt = i + 2 < L.length ? L[i + 2][0] : '';
    if (!pro.length) { wasl = true; if (first) out.push(['ʔ', false], ['a', false]); }
    i += 1;
    if (SUN.has(nxt)) { i += 1; if (L[i][0] !== 'ل' && !L[i][1].has(SHADDA)) L[i][1].add(SHADDA); }
    else { out.push(['l', false]); i += 1; }
  } else if (artL) {
    i = 1;
    const nxt = L.length > 2 ? L[2][0] : '';
    if (SUN.has(nxt) && nxt !== 'ل') { i = 2; if (!L[2][1].has(SHADDA)) L[2][1].add(SHADDA); }
    else { out.push(['l', false]); i = 2; }
  } else if (i === 0 && 'اٱ'.includes(L[0][0])) {
    wasl = true;
    const v = SHORT[pick(L[0][1], SHORT_ORDER) || KASRA] || 'i';
    if (first) out.push(['ʔ', false], [v, false]);
    i = 1;
  }
  const n = L.length;
  while (i < n) {
    const c = L[i][0]; let m = L[i][1];
    const last = i === n - 1, nxt = i + 1 < n ? L[i + 1] : null;
    const prevV = out.length ? out[out.length - 1][0] : '';
    if (c === 'ا') {
      if (prevV === 'a' || prevV === 'ɑ') out[out.length - 1] = ['aː', false];
      else if (i === n - 1 && L.length > 1 && L[i - 1][0] === 'و') { /* silent alif after plural waw */ }
      else if (i ? L[i - 1][1].has(FATHATAN) : false) { /* alif after fathatan */ }
      else out.push(['aː', false]);
      i += 1; continue;
    }
    if (c === 'آ') { out.push(['ʔ', false], ['aː', false]); i += 1; continue; }
    if (c === 'ى') {
      if (prevV === 'a' || prevV === 'ɑ' || !prevV) { if (out.length) out[out.length - 1] = ['aː', false]; else out.push(['aː', false]); }
      else if (prevV === 'i') out[out.length - 1] = ['iː', false];
      else out.push(['aː', false]);
      i += 1; continue;
    }
    if ('وي'.includes(c) && !(pick(m, SHORT_ORDER) || pick(m, TANWEEN_ORDER) || m.has(SHADDA))) {
      const longv = c === 'و' ? ['u', 'uː'] : ['i', 'iː'];
      if (prevV === longv[0]) { out[out.length - 1] = [longv[1], false]; i += 1; continue; }
      if ((prevV === 'a' || prevV === 'ɑ') && m.has(SUKUN)) { out.push([CONS[c], false]); i += 1; continue; }
      if (!prevV || VSET.has(prevV)) {
        if (!m.has(SUKUN) && !m.size && !VSET.has(prevV)) { out.push([longv[1], false]); i += 1; continue; }
      }
    }
    let cons;
    if (c === 'ة') { if (lastInPhrase) { i += 1; continue; } cons = 't'; }
    else cons = CONS[c];
    if (cons === undefined) { i += 1; continue; }
    out.push([cons, false]);
    if ('أإ'.includes(c) && !(pick(m, SHORT_ORDER) || pick(m, TANWEEN_ORDER) || m.has(SUKUN)) && nxt !== null && !'اوي'.includes(nxt[0])) {
      m = new Set(m); m.add(c === 'إ' ? KASRA : FATHA);
    }
    if (m.has(SHADDA)) out.push([cons, false]);
    if (m.has(DAGGER)) out.push(['aː', false]);
    const tv = pick(m, TANWEEN_ORDER), sv = pick(m, SHORT_ORDER);
    if (tv) {
      const v = TANWEEN[tv];
      if (lastInPhrase) { if (v === 'a' && c !== 'ة') out.push(['aː', false]); }
      else out.push([v, true], ['n', true]);
    } else if (sv) {
      const v = SHORT[sv];
      if (!(last && lastInPhrase)) out.push([v, last]);
    }
    i += 1;
  }
  return [out, wasl];
}

function emphasis(seq) {
  const out = seq.slice();
  for (let k = 0; k < out.length; k++) {
    const p = out[k];
    if (p !== 'a' && p !== 'aː') continue;
    const prev = k ? out[k - 1] : '', nxt = k + 1 < out.length ? out[k + 1] : '';
    if (EMPHATIC.has(prev) || BACKING_BEFORE.has(prev) || EMPHATIC.has(nxt)) out[k] = p === 'a' ? 'ɑ' : 'ɑː';
  }
  return out;
}

function syllableStress(phones) {
  const vidx = []; phones.forEach((p, k) => { if (VSET.has(p)) vidx.push(k); });
  if (!vidx.length) return null;
  const syl = vidx.map((k, j) => {
    let coda = j + 1 < vidx.length ? vidx[j + 1] - k - 2 : phones.length - k - 1;
    coda = Math.max(coda, 0);
    const isLong = LONG.has(phones[k]);
    const w = (!isLong && coda === 0) ? 1 : ((isLong ? 1 : 0) + coda === 1 ? 2 : 3);
    return [k, w];
  });
  if (syl.length === 1) return syl[0][0];
  if (syl[syl.length - 1][1] === 3) return syl[syl.length - 1][0];
  if (syl[syl.length - 2][1] >= 2 || syl.length === 2) return syl[syl.length - 2][0];
  return syl[syl.length - 3][0];
}

const SHORTEN = { 'aː': 'a', 'iː': 'i', 'uː': 'u', 'ɑː': 'ɑ' };
/** text + diacritized phrases -> [{p, word, stress, optional}] (arabic_frontend.phonemize) */
function phonesOf(text, dia) {
  const parts = splitPhrases(text);
  const res = [{ p: '^', word: -1, stress: 0, optional: false }];
  let wi = 0;
  parts.forEach(([, punct], pi) => {
    const words = (dia[pi] || '').split(/\s+/).filter(Boolean);
    const pw = words.map((w, j) => { const [seq, wasl] = wordPhones(w, j === 0, j === words.length - 1); return [seq, wasl]; });
    for (let j = 1; j < pw.length; j++) {
      if (pw[j][1] && pw[j - 1][0].length) {
        const prev = pw[j - 1][0], last = prev[prev.length - 1][0];
        if (LONG.has(last)) prev[prev.length - 1] = [SHORTEN[last], false];
        else if (!VSET.has(last)) {
          const b = stripMarks(words[j - 1]);
          const helper = ['هم', 'أنتم', 'لكم', 'عليهم', 'بكم', 'منهم'].includes(b) ? 'u' : (b === 'من' ? 'a' : 'i');
          prev.push([helper, false]);
        } else if (prev[prev.length - 1][1]) prev[prev.length - 1] = [last, false];
      }
    }
    for (let j = 1; j < pw.length; j++) {
      const pv = pw[j - 1][0];
      if (stripMarks(words[j]) === 'الله' && pv.length && pv[pv.length - 1][0] === 'i') pw[j][0] = pw[j][0].map(([p, o]) => [p === 'lˤ' ? 'l' : p, o]);
    }
    pw.forEach(([seq], j) => {
      if (!seq.length) return;
      const ps = emphasis(seq.map(([p]) => p)), st = syllableStress(ps);
      if (j) res.push({ p: ' ', word: -1, stress: 0, optional: false });
      ps.forEach((p, k) => res.push({ p, word: wi, stress: k === st ? 1 : 0, optional: seq[k][1] }));
      wi += 1;
    });
    res.push({ p: punct || ' ', word: -1, stress: 0, optional: false });
  });
  if (res[res.length - 1].p === ' ') res.pop();
  res.push({ p: '$', word: -1, stress: 0, optional: false });
  return res;
}

/** text.py phonemize -> { symbols, ids, stress } */
export function phonemize(text, dia) {
  const symbols = [], stress = [];
  for (const x of phonesOf(text, dia)) {
    let s;
    if (x.p === '^') s = '<bos>'; else if (x.p === '$') s = '<eos>'; else if (x.p === ' ') s = '<sp>';
    else if (x.word < 0) s = PUNCT_MAP[x.p] || ','; else s = x.p;
    if (PUNCTUATION.has(s) && symbols.length && PUNCTUATION.has(symbols[symbols.length - 1])) continue;
    if (PUNCTUATION.has(s) && symbols.length && symbols[symbols.length - 1] === '<sp>') { symbols.pop(); stress.pop(); }
    symbols.push(s); stress.push(x.stress);
  }
  if (!symbols.some((s) => SYMBOLS.indexOf(s) >= 12)) return null;
  return { symbols, ids: symbols.map((s) => { const k = SYMBOLS.indexOf(s); return k < 0 ? 4 : k; }), stress };
}

// ---------- CATT diacritizer (tokenizer.py + models.py, encoder-decoder, greedy) ----------
const BW = { 'ء': "'", 'آ': '|', 'أ': '>', 'ؤ': '&', 'إ': '<', 'ئ': '}', 'ا': 'A', 'ب': 'b', 'ة': 'p', 'ت': 't', 'ث': 'v', 'ج': 'j',
  'ح': 'H', 'خ': 'x', 'د': 'd', 'ذ': '*', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': '$', 'ص': 'S', 'ض': 'D', 'ط': 'T', 'ظ': 'Z', 'ع': 'E',
  'غ': 'g', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ى': 'Y', 'ي': 'y' };
const UNBW = Object.fromEntries(Object.entries(BW).map(([a, b]) => [b, a]));
Object.assign(UNBW, { F: FATHATAN, N: DAMMATAN, K: KASRATAN, a: FATHA, u: DAMMA, i: KASRA, '~': SHADDA, o: SUKUN });
const CATT_LETTERS = ['<PAD>', '<BOS>', '<EOS>', ' ', '$', '&', "'", '*', '<', '>', 'A', 'D', 'E', 'H', 'S', 'T', 'Y', 'Z', 'b', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'v', 'w', 'x', 'y', 'z', '|', '}', '<MASK>'];
const CATT_TASHKEEL = ['<PAD>', '<BOS>', '<EOS>', '<NT>', '<SD>', '<SDD>', '<SF>', '<SFF>', '<SK>', '<SKK>', 'F', 'K', 'N', 'a', 'i', 'o', 'u', '~'];
const CATT_TAGS = { '<SF>': '~a', '<SD>': '~u', '<SK>': '~i', '<SFF>': '~F', '<SDD>': '~N', '<SKK>': '~K' };
const LMAP = Object.fromEntries(CATT_LETTERS.map((c, i) => [c, i]));
const NT = 3, BOS = 1, EOS = 2, SPACE = LMAP[' '];
/** utils.remove_non_arabic */
export function removeNonArabic(text) {
  text = text.replace(/[ً-ْ]/g, '').replace(/ٱ/g, '').replace(/ـ/g, '');
  return text.replace(/[^ء-غف-ي ]/g, ' ').split(/\s+/).filter(Boolean).join(' ');
}

const CMB = { [FATHATAN]: 27, [DAMMATAN]: 28, [KASRATAN]: 29, [FATHA]: 30, [DAMMA]: 31, [KASRA]: 32, [SHADDA]: 33, [SUKUN]: 34, [DAGGER]: 35 };
/** engine.keep_supplied_marks: marks the author wrote win over the diacritizer's guess */
function keepSuppliedMarks(source, predicted) {
  const sup = letters(source), gen = letters(predicted);
  if (sup.map((x) => x[0]).join('') !== gen.map((x) => x[0]).join('')) return [...source].some((c) => MARKS.has(c)) ? source : predicted;
  const vowels = new Set([FATHA, DAMMA, KASRA, FATHATAN, DAMMATAN, KASRATAN, SUKUN]);
  return sup.map(([letter, orig], k) => {
    const guess = gen[k][1], hasV = [...orig].some((x) => vowels.has(x));
    const marks = new Set([...guess].filter((x) => !hasV || !vowels.has(x)));
    orig.forEach((x) => marks.add(x));
    return letter + [...marks].sort((a, b) => CMB[a] - CMB[b]).join('');
  }).join('');
}

const STUDIO_NAMES = [[/\bk(o|u)say\s+studio\b/gi, 'كُوسَايْ سْتُودْيُو'], [/\bdurus\s+revision\b/gi, 'دُرُوسْ رِيفِيزْيُونْ'], [/\bkozi\b/gi, 'كُوزِي']];
/** engine.prepare_arabic, plus: Latin words and symbols are left out (the voice reads Arabic only) */
export function prepareArabic(text) {
  for (const [re, say] of STUDIO_NAMES) text = text.replace(re, say);
  text = expandNumbers(text).replace(/ڨ/g, 'ق').replace(/گ/g, 'ك');
  text = text.replace(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-]*/g, ' ');
  text = text.replace(/[^ء-غـ-ْٰٱ\s،,.؟?!:;؛…\-]/g, ' ');
  return text.replace(/[ \t]+/g, ' ').trim();
}
/** engine.split_chunks(text, 124) */
export function splitChunks(text, limit = 124) {
  const out = [];
  for (const seg of text.split(/(?<=[.!?؟؛…])\s+|\r?\n+/)) {
    let line = [], used = 0;
    for (const w of seg.split(/\s+/).filter(Boolean)) {
      if (line.length && used + w.length + 1 > limit) { out.push(line.join(' ')); line = []; used = 0; }
      line.push(w); used += w.length + 1;
    }
    if (line.length) out.push(line.join(' '));
  }
  return out;
}

export function createArabicTTS(ort, { catt, model, fetchBytes, threads = 1, ep = ['wasm'] } = {}) {
  let sessions = null;
  const diaCache = new Map();
  async function load(onProgress) {
    if (sessions) return sessions;
    const opts = { executionProviders: ep, graphOptimizationLevel: 'all', intraOpNumThreads: threads };
    const parts = [catt + '/encoder.onnx', catt + '/decoder.onnx', model];
    const done = [0, 0, 0], sizes = [11.4, 14.6, 21.4];
    const bytes = await Promise.all(parts.map((u, k) => fetchBytes(u, (p) => { done[k] = p; onProgress && onProgress(done.reduce((a, d, j) => a + d * sizes[j], 0) / 47.4); })));
    const [enc, dec, tts] = await Promise.all(bytes.map((b) => ort.InferenceSession.create(b, opts)));
    sessions = { enc, dec, tts };
    return sessions;
  }
  const boolT = (n, fill) => new ort.Tensor('bool', fill, n);
  async function diacritizePhrase(phrase) {
    const clean = removeNonArabic(stripMarks(phrase));
    if (!clean) return phrase;
    if (diaCache.has(clean)) return diaCache.get(clean);
    const { enc, dec } = sessions;
    const bw = [...clean].map((c) => (c === ' ' ? ' ' : BW[c] || c));
    const src = [BOS, ...bw.map((c) => (LMAP[c] !== undefined ? LMAP[c] : 0)), EOS];
    const N = src.length;
    const srcT = new ort.Tensor('int64', BigInt64Array.from(src.map(BigInt)), [1, N]);
    const encOut = (await enc.run({ src: srcT, src_mask: boolT([1, 1, N, N], new Uint8Array(N * N).fill(1)) })).encoder_output;
    const trg = [BOS];
    for (let i = 0; i < N - 1; i++) {
      const T = trg.length;
      const tri = new Uint8Array(T * T); for (let r = 0; r < T; r++) for (let c = 0; c <= r; c++) tri[r * T + c] = 1;
      const out = (await dec.run({
        trg: new ort.Tensor('int64', BigInt64Array.from(trg.map(BigInt)), [1, T]), enc_src: encOut,
        trg_mask: boolT([1, 1, T, T], tri), src_trg_mask: boolT([1, 1, T, N], new Uint8Array(T * N).fill(1)),
      })).decoder_output;
      const V = out.dims[2], d = out.data, base = (T - 1) * V;
      let best = 0; for (let v = 1; v < V; v++) if (d[base + v] > d[base + best]) best = v;
      trg.push(best);
      for (let t = 0; t < trg.length; t++) if (src[t] === SPACE) trg[t] = NT;
    }
    // decode: letters without BOS/EOS, tags (BOS/EOS inside -> NT), then Buckwalter -> Arabic
    const lettersBw = src.slice(1, -1).map((k) => CATT_LETTERS[k]);
    const tags = trg.slice(1).map((k, j, a) => { const t = CATT_TASHKEEL[k]; return (t === '<BOS>' || (t === '<EOS>' && j !== a.length - 1)) ? '<NT>' : t; }).filter((t) => t !== '<BOS>' && t !== '<EOS>' && t !== '<PAD>');
    let s = '';
    lettersBw.forEach((c, k) => { s += c; const t = tags[k]; if (t in CATT_TAGS) s += CATT_TAGS[t]; else if (t && t !== '<NT>') s += t; });
    const ar = s.split(' ').map((w) => [...w].map((c) => UNBW[c] || c).join('')).join(' ');
    diaCache.set(clean, ar);
    return ar;
  }
  async function shapedPhrase(body) {
    await load();
    const original = body.split(/\s+/).filter(Boolean);
    let guesses = (await diacritizePhrase(stripMarks(body))).split(' ');
    if (guesses.length !== original.length) guesses = original;
    return original.map((w, k) => keepSuppliedMarks(w, guesses[k])).join(' ');
  }
  /** text -> async iterator of Float32Array (24 kHz), one per chunk, so playback can start early */
  async function* speak(text, { voice = 0, speed = 1, pitch = 0, expression = 1, onProgress, signal } = {}) {
    await load(onProgress);
    for (const part of splitChunks(prepareArabic(text), 124)) {
      if (signal && signal.aborted) return;
      const phrases = splitPhrases(part);
      if (!phrases.length) continue;
      const dia = [];
      for (const [body] of phrases) dia.push(await shapedPhrase(body));
      const ph = phonemize(part, dia);
      if (!ph || ph.ids.length > 500) continue;
      const n = ph.ids.length;
      const { audio } = await sessions.tts.run({
        tokens: new ort.Tensor('int64', BigInt64Array.from(ph.ids.map(BigInt)), [1, n]),
        stress: new ort.Tensor('int64', BigInt64Array.from(ph.stress.map(BigInt)), [1, n]),
        voice: new ort.Tensor('int64', BigInt64Array.from([BigInt(voice)]), [1]),
        speed: new ort.Tensor('float32', Float32Array.from([speed]), [1]),
        pitch_shift: new ort.Tensor('float32', Float32Array.from([pitch * Math.log(2) / 12]), [1]),
        pitch_range: new ort.Tensor('float32', Float32Array.from([expression]), [1]),
      });
      yield trimClip(Float32Array.from(audio.data), 24000);
    }
  }
  return { load, speak, diacritizePhrase, shapedPhrase, rate: 24000 };
}

/** engine.assemble: trim silence, short fades, peak-normalise */
export function trimClip(a, rate) {
  let s = 0, e = a.length - 1;
  while (s < a.length && Math.abs(a[s]) <= 0.003) s++;
  while (e > s && Math.abs(a[e]) <= 0.003) e--;
  if (s >= a.length) return new Float32Array(0);
  const out = a.slice(Math.max(0, s - Math.round(rate * 0.02)), Math.min(a.length, e + Math.round(rate * 0.04) + 1));
  const ramp = Math.min(out.length >> 1, Math.round(rate * 0.008));
  for (let i = 0; i < ramp; i++) { const f = i / ramp; out[i] *= f; out[out.length - 1 - i] *= f; }
  let peak = 0; for (const v of out) peak = Math.max(peak, Math.abs(v));
  if (peak > 0) for (let i = 0; i < out.length; i++) out[i] *= 0.9 / peak;
  return out;
}
