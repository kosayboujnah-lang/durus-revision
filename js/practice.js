/* Durus Revision — exercices, devoirs, tests, jeux, progression (stockée uniquement sur l'appareil) */
(function () {
  var $ = TR.$, $$ = TR.$$, esc = TR.esc, icon = TR.icon;
  var t = function (k) { return TR.t(k); };

  /* ---------- extra icons ---------- */
  Object.assign(TR.ICONS, {
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8 21h8M9.5 17h5v4h-5z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4M15.5 11.5h.01M18 13.5h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
    flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 2-5 5-5 8a7 7 0 0 0 7 7z"/>'
  });

  /* ---------- keep "90°" and space-grouped numbers ("3 412", "50 000") left-to-right inside Arabic text.
     Without this, RTL text shows "3 412" as "412 3". Drawings, HTML tags and {{fig:…}} tokens are left untouched. ---------- */
  var expand0 = TR.fig.expand;
  var NUM_RE = /(\d{1,3}(?:[   ]\d{3})+(?:[.,]\d+)?|\d+(?:[.,]\d+)?)(\s?°)?/g;
  var NEEDS_RE = /°|\d[   ]\d{3}/;
  function ltrNums(text) {
    return text.replace(NUM_RE, function (m, n, deg) {
      if (!deg && !/[   ]/.test(n)) return m;
      return '<span dir="ltr">' + n + (deg ? '°' : '') + '</span>';
    });
  }
  /* Math formulas inside Arabic text ("cos² x + sin² x = 1", "(a + b)²", "3 × 4 = 12") are also kept
     left-to-right; otherwise RTL reorders their terms. Only for strings that contain Arabic. */
  var AR_RE = /[؀-ۿ]/;
  var FORM_RE = /(?:[A-Za-z0-9Ͱ-Ͽ̂√ⁿᵖˣ⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺₀-₉ℝℕℤℚ∞=+\-−×÷/()[\]|<>≤≥≠≈∈⊂⇒⇔→°.,;:'_&#%   ]|𝔻)+/g;
  var OP_RE = /[=+−×÷/<>≤≥≠≈√²³⁻ⁿ∈⊂⇒⇔→]|&[lg]t;|[A-Za-z]\(/;
  function ltrFormulas(text) {
    return text.replace(FORM_RE, function (m) {
      var lead = m.match(/^[\s.,:]*/)[0], trail = m.slice(lead.length).match(/[\s.,:]*$/)[0];
      var core = m.slice(lead.length, m.length - trail.length);
      if (core.length < 3 || !OP_RE.test(core) || !/[A-Za-z0-9Ͱ-Ͽ√]/.test(core)) return ltrNums(m);
      return lead + '<span dir="ltr">' + core + '</span>' + trail;
    });
  }
  TR.fig.expand = function (s) {
    if (typeof s !== 'string') return expand0(s);
    var ar = AR_RE.test(s);
    if (!NEEDS_RE.test(s) && !(ar && OP_RE.test(s))) return expand0(s);
    s = s.split(/(<svg[\s\S]*?<\/svg>|<[^>]*>|\{\{[^}]*\}\})/).map(function (part) {
      return /^(<|\{\{)/.test(part) ? part : (ar ? ltrFormulas(part) : ltrNums(part));
    }).join('');
    return expand0(s);
  };

  /* ---------- i18n ---------- */
  function addI18n(lang, o) { Object.assign(TR.I18N[lang], o); }
  addI18n('ar', {
    exT: 'تمارين تفاعلية', exP: 'جاوب واضغط «تحقّق»: تشوف الإصلاح والتفسير مباشرة.', check: 'تحقّق', retry: 'عاود', right: 'الإجابة الصحيحة', why: 'التفسير',
    good: 'صحيح!', part: 'إجابة ناقصة', bad: 'خطأ', tru: 'صحيح', fals: 'خطأ', hint: 'تلميح', yourAns: 'إجابتك', model: 'إجابة نموذجية',
    doneLesson: 'أكملت الدرس', doneLessonOk: 'الدرس مكتمل', practice: 'تمارين وفروض', practiceP: 'فروض مراقبة وفروض تأليفية واختبارات تجريبية مع إصلاح آلي، وألعاب للمراجعة.',
    devC: 'فرض مراقبة', devS: 'فرض تأليفي', mock: 'اختبار تجريبي', mockP: '10 أسئلة عشوائية من دروس الثلاثي، مع إصلاح آلي.', start: 'ابدأ', submit: 'سلّم الورقة',
    note: 'العدد', best: 'أحسن عدد', min: 'دقيقة', pts: 'ن', timeUp: 'الوقت وفى! تصحّحت الورقة.', result: 'النتيجة', backHub: 'رجوع للتمارين', again: 'عاود من جديد',
    games: 'ألعاب وتحديات', speed: 'تحدّي السرعة', speedP: '60 ثانية: جاوب على أكثر ما يمكن من الأسئلة.', cardsG: 'بطاقات المراجعة', cardsP: 'اقلب البطاقة وثبّت المصطلحات والتعريفات.',
    know: 'عرفتها', again2: 'نعاودها', flip: 'اقلب', score: 'النتيجة', combo: 'سلسلة', go: 'هيّا!', finished: 'وفى!',
    me: 'تقدّمي', xp: 'نقطة', lvl: 'المستوى', badges: 'الإنجازات', stats: 'إحصائيات', lRead: 'دروس مكتملة', exOk: 'تمارين صحيحة', exDone: 'فروض واختبارات', bestSpeed: 'أحسن تحدّي', streak: 'أيام متتالية',
    reset: 'مسح التقدّم', resetQ: 'متأكّد؟ باش يتمسح التقدّم والنقاط الكل من هذا الجهاز.', meP: 'التقدّم محفوظ على جهازك فقط، بلا حساب.', progLv: 'التقدّم حسب المستوى',
    noEx: 'التمارين متاع المادة هاذي قيد الإعداد.', levelUp: 'مستوى جديد', newBadge: 'إنجاز جديد', exCount: 'تمرين', lvlNames: ['مبتدئ', 'متعلّم', 'مجتهد', 'متمكّن', 'لامع', 'نجم القسم', 'خبير', 'بطل', 'أسطورة'],
    mention: ['حاول مرّة أخرى', 'متوسّط', 'قريب', 'حسن', 'حسن جدًّا', 'ممتاز'], q: 'سؤال', of: 'من', locked: 'مقفول', cardsLeft: 'بطاقة باقية', ex: 'التمرين'
  });
  addI18n('fr', {
    exT: 'Exercices interactifs', exP: 'Réponds puis clique « Vérifier » : la correction et l’explication s’affichent.', check: 'Vérifier', retry: 'Recommencer', right: 'Bonne réponse', why: 'Explication',
    good: 'Correct !', part: 'Réponse incomplète', bad: 'Faux', tru: 'Vrai', fals: 'Faux', hint: 'Indice', yourAns: 'Ta réponse', model: 'Réponse modèle',
    doneLesson: 'J’ai terminé ce cours', doneLessonOk: 'Cours terminé', practice: 'Exercices et devoirs', practiceP: 'Devoirs de contrôle, devoirs de synthèse et tests blancs corrigés automatiquement, plus des jeux de révision.',
    devC: 'Devoir de contrôle', devS: 'Devoir de synthèse', mock: 'Test blanc', mockP: '10 questions au hasard sur les cours du trimestre, correction automatique.', start: 'Commencer', submit: 'Rendre la copie',
    note: 'Note', best: 'Meilleure note', min: 'min', pts: 'pt', timeUp: 'Temps écoulé ! La copie a été corrigée.', result: 'Résultat', backHub: 'Retour aux exercices', again: 'Recommencer',
    games: 'Jeux et défis', speed: 'Défi rapidité', speedP: '60 secondes : réponds au maximum de questions.', cardsG: 'Cartes de révision', cardsP: 'Retourne la carte et retiens le vocabulaire.',
    know: 'Je sais', again2: 'À revoir', flip: 'Retourner', score: 'Score', combo: 'Série', go: 'C’est parti !', finished: 'Terminé !',
    me: 'Ma progression', xp: 'points', lvl: 'Niveau', badges: 'Succès', stats: 'Statistiques', lRead: 'cours terminés', exOk: 'exercices réussis', exDone: 'devoirs et tests', bestSpeed: 'meilleur défi', streak: 'jours d’affilée',
    reset: 'Effacer la progression', resetQ: 'Sûr ? Toute la progression et les points de cet appareil seront effacés.', meP: 'La progression est enregistrée uniquement sur ton appareil, sans compte.', progLv: 'Progression par niveau',
    noEx: 'Les exercices de cette matière sont en préparation.', levelUp: 'Nouveau niveau', newBadge: 'Nouveau succès', exCount: 'exercices', lvlNames: ['Débutant', 'Apprenti', 'Appliqué', 'Confirmé', 'Brillant', 'Star de la classe', 'Expert', 'Champion', 'Légende'],
    mention: ['Réessaie', 'Moyen', 'Presque', 'Bien', 'Très bien', 'Excellent'], q: 'Question', of: 'sur', locked: 'Verrouillé', cardsLeft: 'cartes restantes', ex: 'Exercice'
  });
  function T(k, fr) { return (fr ? TR.I18N.fr : TR.I18N[TR.lang])[k]; }

  /* ---------- data registries ---------- */
  var TYPES = ['mcq', 'tf', 'fill', 'num', 'match', 'order', 'table', 'short'];
  function usable(q) { return TYPES.indexOf(q.t) >= 0; }
  TR.EX = {}; TR.EXAMS = {}; TR.FLASH = {};
  TR.addEx = function (lv, map) { var o = TR.EX[lv] || (TR.EX[lv] = {}); Object.keys(map).forEach(function (id) { o[id] = (o[id] || []).concat(map[id].filter(usable)); }); };
  TR.addExam = function (lv, list) {
    var a = TR.EXAMS[lv] || (TR.EXAMS[lv] = []);
    list.forEach(function (e) { e.parts.forEach(function (p) { p.qs = p.qs.filter(usable); }); e.parts = e.parts.filter(function (p) { return p.qs.length; }); e.level = lv; a.push(e); });
  };
  TR.addFlash = function (lv, list) { (TR.FLASH[lv] || (TR.FLASH[lv] = [])).push.apply(TR.FLASH[lv], list); };
  TR.exOf = function (lv, id) { return (TR.EX[lv] || {})[id] || []; };

  /* ---------- progress store (localStorage only) ---------- */
  var KEY = 'tr.progress';
  function blank() { return { v: 1, xp: 0, read: {}, ok: {}, exams: {}, badges: {}, days: [], speed: 0, cards: 0, mocks: 0 }; }
  TR.P = (function () { try { var p = JSON.parse(localStorage.getItem(KEY)); if (p && p.v === 1) return Object.assign(blank(), p); } catch (e) { } return blank(); })();
  TR.saveP = function () { try { localStorage.setItem(KEY, JSON.stringify(TR.P)); } catch (e) { } };
  var LV_XP = [0, 100, 300, 600, 1000, 1600, 2400, 3500, 5000];
  TR.lvlOf = function (xp) {
    var n = 0; while (n < LV_XP.length - 1 && xp >= LV_XP[n + 1]) n++;
    var cur = LV_XP[n], nxt = LV_XP[n + 1] || cur;
    return { n: n + 1, name: T('lvlNames')[n], cur: cur, next: nxt, pct: nxt > cur ? Math.min(100, Math.round((xp - cur) * 100 / (nxt - cur))) : 100 };
  };
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  TR.streak = function () {
    var days = TR.P.days, n = 0, d = new Date();
    for (; ;) { var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); if (days.indexOf(k) >= 0) { n++; d.setDate(d.getDate() - 1); } else break; }
    return n;
  };
  TR.gain = function (xp) {
    if (!xp) return;
    var before = TR.lvlOf(TR.P.xp).n; TR.P.xp += xp;
    var d = today(); if (TR.P.days.indexOf(d) < 0) { TR.P.days.push(d); if (TR.P.days.length > 60) TR.P.days.shift(); }
    TR.saveP(); TR.toast('+' + xp + ' ' + T('xp'));
    var after = TR.lvlOf(TR.P.xp); if (after.n > before) setTimeout(function () { TR.toast('★ ' + T('levelUp') + ': ' + after.name); }, 900);
    checkBadges(); TR.updXP();
  };
  TR.updXP = function () {
    var c = $('#xpchip'); if (!c) return; var l = TR.lvlOf(TR.P.xp);
    c.innerHTML = icon('star') + '<b>' + TR.P.xp + '</b><small>' + T('lvl') + ' ' + l.n + '</small>'; c.title = l.name;
  };
  function nRead() { return Object.keys(TR.P.read).length; }
  function nOk() { return Object.keys(TR.P.ok).length; }
  function nExams() { return Object.keys(TR.P.exams).length + TR.P.mocks; }
  function bestExam() { var b = 0; Object.keys(TR.P.exams).forEach(function (k) { b = Math.max(b, TR.P.exams[k].best); }); return b; }
  var BADGES = [
    ['read1', 'book', 'أوّل درس', 'Premier cours', function () { return nRead() >= 1; }],
    ['read10', 'book', '10 دروس', '10 cours', function () { return nRead() >= 10; }],
    ['read30', 'layers', '30 درس', '30 cours', function () { return nRead() >= 30; }],
    ['ok1', 'check', 'أوّل تمرين صحيح', 'Premier exercice réussi', function () { return nOk() >= 1; }],
    ['ok50', 'target', '50 تمرين صحيح', '50 exercices réussis', function () { return nOk() >= 50; }],
    ['ok200', 'trophy', '200 تمرين صحيح', '200 exercices réussis', function () { return nOk() >= 200; }],
    ['exam1', 'pen', 'أوّل فرض', 'Premier devoir', function () { return nExams() >= 1; }],
    ['exam16', 'star', 'عدد 16 أو أكثر', 'Note ≥ 16', function () { return bestExam() >= 16; }],
    ['exam20', 'trophy', 'عدد 20/20', '20/20', function () { return bestExam() >= 20; }],
    ['speed15', 'zap', '15 في تحدّي السرعة', '15 au défi rapidité', function () { return TR.P.speed >= 15; }],
    ['cards50', 'cards', '50 بطاقة', '50 cartes', function () { return TR.P.cards >= 50; }],
    ['streak3', 'flame', '3 أيام متتالية', '3 jours d’affilée', function () { return TR.streak() >= 3; }],
    ['streak7', 'flame', '7 أيام متتالية', '7 jours d’affilée', function () { return TR.streak() >= 7; }],
    ['xp1000', 'star', '1000 نقطة', '1000 points', function () { return TR.P.xp >= 1000; }]
  ];
  function checkBadges() {
    BADGES.forEach(function (b) {
      if (!TR.P.badges[b[0]] && b[4]()) { TR.P.badges[b[0]] = today(); TR.saveP(); setTimeout(function () { TR.toast('🏅 ' + T('newBadge') + ': ' + (TR.lang === 'fr' ? b[3] : b[2])); }, 1600); }
    });
  }

  /* ---------- question rendering ---------- */
  function txt(v, fr) { if (v == null) return ''; if (typeof v === 'string') return TR.fig.expand(v); return TR.fig.expand((fr ? v.fr : v.ar) || v.fr || v.ar || ''); }
  function both(v) { if (v == null) return ''; if (typeof v === 'string') return TR.fig.expand(v); return TR.fig.expand(v.fr || '') + (v.ar ? '<div class="arb" dir="rtl" lang="ar">' + TR.fig.expand(v.ar) + '</div>' : ''); }
  function N(s) { return TR.norm(s).replace(/[.,;:!?«»"()\[\]]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function first(a) { return Array.isArray(a) ? a[0] : a; }

  TR.qBody = function (q, fr) {
    var h = '', i;
    switch (q.t) {
      case 'mcq': h = '<div class="opts">' + q.o.map(function (o, i) { return '<button type="button" class="opt" data-v="' + i + '"><span class="ol">' + String.fromCharCode(65 + i) + '</span><span>' + txt(o, fr) + '</span></button>'; }).join('') + '</div>'; break;
      case 'tf': h = '<div class="opts two"><button type="button" class="opt" data-v="1">' + icon('check') + T('tru', fr) + '</button><button type="button" class="opt" data-v="0">' + icon('x') + T('fals', fr) + '</button></div>'; break;
      case 'num': h = '<div class="numrow"><input class="fin" inputmode="decimal" autocomplete="off" aria-label="' + T('yourAns', fr) + '">' + (q.unit ? '<span class="unit">' + esc(q.unit) + '</span>' : '') + '</div>'; break;
      case 'match':
        var rights = TR.shuffle(q.pairs.map(function (p) { return p[1]; }));
        h = '<div class="match">' + q.pairs.map(function (p, j) { return '<label class="mrow"><span>' + txt(p[0], fr) + '</span><select class="fin" data-k="' + j + '"><option value="">—</option>' + rights.map(function (r) { return '<option>' + esc(r) + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div>'; break;
      case 'order':
        var it = q.items.map(function (x, j) { return j; }); do { it = TR.shuffle(it); } while (it.length > 1 && it.every(function (v, j) { return v === j; }));
        h = '<ol class="ord">' + it.map(function (j) { return '<li data-k="' + j + '"><span>' + txt(q.items[j], fr) + '</span><span class="mv"><button type="button" data-mv="-1" aria-label="up">▲</button><button type="button" data-mv="1" aria-label="down">▼</button></span></li>'; }).join('') + '</ol>'; break;
      case 'table':
        h = '<div class="tablewrap"><table class="t qt"><thead><tr>' + q.head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          q.rows.map(function (r, ri) { return '<tr>' + r.map(function (c, ci) { return typeof c === 'object' && c ? '<td><input class="fin" data-k="' + ri + '-' + ci + '" autocomplete="off"></td>' : '<td>' + TR.fig.expand(esc(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; break;
      case 'short': h = '<textarea class="fin" rows="3" aria-label="' + T('yourAns', fr) + '"></textarea>'; break;
    }
    return h;
  };
  function qStem(q, fr) {
    if (q.t === 'fill') { var k = 0, s = txt(q.q, fr); if (s.indexOf('___') < 0) s += ' ___'; return s.replace(/_{3,}/g, function () { return '<input class="fin blank" data-k="' + (k++) + '" autocomplete="off" aria-label="' + T('yourAns', fr) + '">'; }); }
    return txt(q.q, fr);
  }
  TR.qCard = function (q, n, fr, pts) {
    return '<div class="qcard" data-t="' + q.t + '"><div class="qh"><span class="qn">' + n + '</span><div class="qq">' + qStem(q, fr) + '</div>' +
      (pts ? '<span class="qpts">' + pts + ' ' + T('pts', fr) + '</span>' : q.d ? '<span class="dots" aria-hidden="true">' + '●●●'.slice(0, q.d) + '</span>' : '') + '</div>' +
      TR.qBody(q, fr) + (q.h ? '<details class="hint"><summary>' + icon('bulb') + T('hint', fr) + '</summary>' + txt(q.h, fr) + '</details>' : '') + '<div class="qfb" aria-live="polite"></div></div>';
  };
  TR.qBind = function (card) {
    $$('.opt', card).forEach(function (b) { b.onclick = function () { if (card.classList.contains('graded')) return; $$('.opt', card).forEach(function (x) { x.classList.toggle('sel', x === b); }); }; });
    $$('[data-mv]', card).forEach(function (b) {
      b.onclick = function () { if (card.classList.contains('graded')) return; var li = b.closest('li'), d = +b.getAttribute('data-mv'); if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); };
    });
  };
  /* returns score 0..1 and the HTML of the correct answer */
  TR.qGrade = function (q, card, fr) {
    var s = 0, right = '', sel = $('.opt.sel', card), ins = $$('.fin', card);
    function accept(v, list) { v = N(v); return v !== '' && (Array.isArray(list) ? list : [list]).some(function (a) { return N(a) === v; }); }
    switch (q.t) {
      case 'mcq': s = sel && +sel.getAttribute('data-v') === q.a ? 1 : 0; right = txt(q.o[q.a], fr);
        $$('.opt', card).forEach(function (b) { if (+b.getAttribute('data-v') === q.a) b.classList.add('good'); else if (b === sel) b.classList.add('wrong'); }); break;
      case 'tf': s = sel && (sel.getAttribute('data-v') === '1') === !!q.a ? 1 : 0; right = q.a ? T('tru', fr) : T('fals', fr);
        $$('.opt', card).forEach(function (b) { if ((b.getAttribute('data-v') === '1') === !!q.a) b.classList.add('good'); else if (b === sel) b.classList.add('wrong'); }); break;
      case 'fill': var ok = 0; ins.forEach(function (inp, j) { var g = accept(inp.value, q.a[j] || []); inp.classList.add(g ? 'good' : 'wrong'); if (g) ok++; }); s = ins.length ? ok / ins.length : 0;
        right = q.a.map(function (a) { return esc(first(a)); }).join(' · '); break;
      case 'num': var v = TR.parseNum(ins[0].value), tol = q.tol != null ? q.tol : Math.max(1e-9, Math.abs(q.a) * 0.01); s = !isNaN(v) && Math.abs(v - q.a) <= tol ? 1 : 0; ins[0].classList.add(s ? 'good' : 'wrong');
        right = String(q.a).replace('.', ',') + (q.unit ? ' ' + esc(q.unit) : ''); break;
      case 'match': var m = 0; ins.forEach(function (se, j) { var g = se.value === q.pairs[j][1]; se.classList.add(g ? 'good' : 'wrong'); if (g) m++; }); s = m / q.pairs.length;
        right = q.pairs.map(function (p) { return txt(p[0], fr) + ' ⟵ ' + esc(p[1]); }).join('<br>'); break;
      case 'order': var lis = $$('.ord li', card), c = 0; lis.forEach(function (li, j) { var g = +li.getAttribute('data-k') === j; li.classList.add(g ? 'good' : 'wrong'); if (g) c++; }); s = c / lis.length;
        right = '<ol>' + q.items.map(function (x) { return '<li>' + txt(x, fr) + '</li>'; }).join('') + '</ol>'; break;
      case 'table': var tt = 0, rr = []; ins.forEach(function (inp) { var k = inp.getAttribute('data-k').split('-'), cell = q.rows[+k[0]][+k[1]]; var g = accept(inp.value, cell.a); inp.classList.add(g ? 'good' : 'wrong'); if (g) tt++; rr.push(esc(q.rows[+k[0]][0]) + ' : ' + esc(first(cell.a))); }); s = ins.length ? tt / ins.length : 0; right = rr.join('<br>'); break;
      case 'short': var val = N(ins[0].value), hit = 0; (q.kw || []).forEach(function (g) { if (g.some(function (w) { return val.indexOf(N(w)) >= 0; })) hit++; }); s = Math.min(1, hit / (q.need || (q.kw || []).length || 1));
        right = '<i>' + T('model', fr) + ':</i> ' + txt(q.model, fr); break;
    }
    ins.forEach(function (x) { x.disabled = true; });
    card.classList.add('graded', s >= .999 ? 'isok' : s > 0 ? 'ispart' : 'isbad');
    var fb = $('.qfb', card);
    fb.innerHTML = '<div class="verdict">' + icon(s >= .999 ? 'check' : s > 0 ? 'alert' : 'x') + (s >= .999 ? T('good', fr) : s > 0 ? T('part', fr) : T('bad', fr)) + '</div>' +
      (s < .999 || q.t === 'short' ? '<div class="corr"><b>' + T('right', fr) + ':</b> ' + right + '</div>' : '') + (q.e ? '<div class="why"><b>' + T('why', fr) + ':</b> ' + both(q.e) + '</div>' : '');
    return s;
  };

  /* ---------- practice block inside a lesson ---------- */
  TR.practiceHTML = function (lv, x) {
    var fr = x.lang === 'fr', list = TR.exOf(lv, x.id), h = '';
    if (list.length) {
      h += '<section class="lsec exsec" id="s-ex"><h2>' + icon('pen') + T('exT', fr) + ' <small class="hsub">' + list.length + ' ' + T('exCount', fr) + '</small></h2><p class="muted">' + T('exP', fr) + '</p>' +
        list.map(function (q, i) { return '<div class="qwrap" data-i="' + i + '">' + TR.qCard(q, i + 1, fr) + '<div class="qact"><button class="btn sm" data-chk type="button">' + T('check', fr) + '</button></div></div>'; }).join('') + '</section>';
    }
    var done = TR.P.read[lv + '/' + x.id];
    h += '<div class="donebar"><button class="btn ' + (done ? 'ghost' : '') + '" id="doneBtn" type="button"' + (done ? ' disabled' : '') + '>' + icon('check') + T(done ? 'doneLessonOk' : 'doneLesson', fr) + (done ? '' : ' <small>+20</small>') + '</button>' +
      '<a class="btn ghost" href="#/x/' + lv + '/' + (x.subj || 'tech') + '">' + icon('pen') + T('practice', fr) + '</a></div>';
    return h;
  };
  TR.bindPractice = function (root, lv, x) {
    var fr = x.lang === 'fr', list = TR.exOf(lv, x.id);
    $$('.qwrap', root).forEach(function (w) {
      var i = +w.getAttribute('data-i'), q = list[i], card = $('.qcard', w), btn = $('[data-chk]', w);
      TR.qBind(card);
      btn.onclick = function () {
        if (card.classList.contains('graded')) { var fresh = document.createElement('div'); fresh.innerHTML = TR.qCard(q, i + 1, fr); card.replaceWith(fresh.firstChild); card = $('.qcard', w); TR.qBind(card); btn.textContent = T('check', fr); return; }
        var s = TR.qGrade(q, card, fr); btn.textContent = T('retry', fr);
        var key = lv + '/' + x.id + '/' + i; if (s >= .999 && !TR.P.ok[key]) { TR.P.ok[key] = 1; TR.gain(5 * (q.d || 1)); }
      };
    });
    var d = $('#doneBtn', root);
    if (d && !d.disabled) d.onclick = function () { TR.P.read[lv + '/' + x.id] = Date.now(); TR.gain(20); d.disabled = true; d.classList.add('ghost'); d.innerHTML = icon('check') + T('doneLessonOk', fr); };
  };

  /* ---------- helpers ---------- */
  function L(lv) { return TR.LEVELS.filter(function (x) { return x.id === lv; })[0]; }
  function crumbs(items) { return '<nav class="crumbs">' + items.map(function (it, i) { return (i ? '<span class="sep">' + icon('chev') + '</span>' : '') + (it[1] ? '<a href="' + it[1] + '">' + esc(it[0]) + '</a>' : '<span aria-current="page">' + esc(it[0]) + '</span>'); }).join('') + '</nav>'; }
  function subjLessons(lv, k) { return TR.lessonOrder(lv, k).map(function (id) { return TR.lesson(lv, id); }).filter(Boolean); }
  function pool(lv, k, tri) {
    var out = []; subjLessons(lv, k).forEach(function (x) { var c = TR.chapterOf(lv, x.id); if (tri && c && c.tri !== tri) return; TR.exOf(lv, x.id).forEach(function (q) { out.push({ q: q, x: x }); }); });
    return out;
  }
  function mention(n) { var m = T('mention'); return n >= 18 ? m[5] : n >= 15 ? m[4] : n >= 12 ? m[3] : n >= 10 ? m[2] : n >= 8 ? m[1] : m[0]; }
  function subjFr(lv, k) { var p = TR.PROG[lv][k]; return p && p.lang === 'fr'; }

  /* ---------- hub: exercises, devoirs, tests, games ---------- */
  TR.route(/^\/x\/([0-9])\/([a-z]+)$/, function (app, lv, k) {
    var l = L(lv), s = TR.SUBJECTS[k]; if (!l || !s) throw new Error('hub');
    app.innerHTML = '<p class="loading">' + t('loading') + '</p>';
    TR.need(lv, function () {
      var exams = (TR.EXAMS[lv] || []).filter(function (e) { return (e.subj || 'tech') === k; });
      var html = '<section class="page hub" style="--c:' + s.color + '">' + crumbs([[t('home'), '#/'], [TR.nm(l), '#/n/' + lv], [TR.nm(s), '#/n/' + lv + '/' + k], [T('practice')]]) +
        '<header class="phead">' + TR.subjIcon(k, 64) + '<div><h1>' + T('practice') + ' — ' + esc(TR.nm(s)) + '</h1><p class="muted">' + esc(TR.nm(l)) + ' · ' + T('practiceP') + '</p></div></header>';
      var all = pool(lv, k);
      if (!all.length && !exams.length) { app.innerHTML = html + '<p class="note">' + icon('alert') + ' ' + T('noEx') + '</p></section>'; TR.retitle(); return; }
      [1, 2, 3].forEach(function (tri) {
        var ex = exams.filter(function (e) { return e.tri === tri; }), pl = pool(lv, k, tri);
        if (!ex.length && pl.length < 5) return;
        html += '<h2 class="trih"><span class="trin">' + tri + '</span>' + t('tri' + tri) + '</h2><div class="hgrid">';
        ex.forEach(function (e) {
          var b = TR.P.exams[lv + '/' + e.id];
          html += '<a class="hcard ' + (e.kind === 's' ? 'syn' : 'ctl') + '" href="#/exam/' + lv + '/' + e.id + '"><span class="hk">' + icon(e.kind === 's' ? 'trophy' : 'pen') + (e.kind === 's' ? T('devS') : T('devC')) + '</span><b dir="auto">' + esc(e.title) + '</b><small>' + icon('clock') + e.dur + ' ' + T('min') + (b ? ' · ' + T('best') + ': <b dir="ltr">' + b.best + '/20</b>' : '') + '</small></a>';
        });
        if (pl.length >= 5) html += '<a class="hcard mock" href="#/mock/' + lv + '/' + k + '/' + tri + '"><span class="hk">' + icon('refresh') + T('mock') + '</span><b>' + T('mock') + ' — ' + t('tri' + tri) + '</b><small>' + T('mockP') + '</small></a>';
        html += '</div>';
      });
      if (all.length >= 8) {
        html += '<h2 class="trih"><span class="trin">' + icon('game') + '</span>' + T('games') + '</h2><div class="hgrid">' +
          '<a class="hcard game" href="#/game/' + lv + '/' + k + '/speed"><span class="hk">' + icon('zap') + T('speed') + '</span><b>' + T('speed') + '</b><small>' + T('speedP') + (TR.P.speed ? ' · ' + T('best') + ': ' + TR.P.speed : '') + '</small></a>' +
          '<a class="hcard game" href="#/game/' + lv + '/' + k + '/cards"><span class="hk">' + icon('cards') + T('cardsG') + '</span><b>' + T('cardsG') + '</b><small>' + T('cardsP') + '</small></a></div>';
      }
      app.innerHTML = html + '</section>'; TR.retitle();
    });
  });

  /* ---------- exam / mock runner ---------- */
  function runPaper(app, lv, k, paper, storeKey) {
    var fr = subjFr(lv, k), l = L(lv), s = TR.SUBJECTS[k];
    var qs = []; var body = paper.parts.map(function (p) {
      return '<section class="part"><h2 dir="auto">' + esc(p.h) + '</h2>' + (p.ctx ? '<div class="ctx prose">' + both(p.ctx) + '</div>' : '') +
        p.qs.map(function (q) { qs.push(q); return '<div class="qwrap" data-i="' + (qs.length - 1) + '">' + TR.qCard(q, qs.length, fr, q.pts || 1) + '</div>'; }).join('') + '</section>';
    }).join('');
    app.innerHTML = '<section class="page paper" style="--c:' + s.color + '">' + crumbs([[t('home'), '#/'], [TR.nm(l), '#/n/' + lv], [T('practice'), '#/x/' + lv + '/' + k], [paper.title]]) +
      '<header class="phead"><div><span class="kick">' + esc(paper.kindLabel) + '</span><h1 dir="auto">' + esc(paper.title) + '</h1><p class="muted">' + esc(TR.nm(l)) + ' · ' + esc(TR.nm(s)) + ' · ' + paper.dur + ' ' + T('min') + '</p></div></header>' +
      '<div class="pbar" id="pbar"><span id="timer">' + icon('clock') + '<b dir="ltr"></b></span><button class="btn" id="submitBtn" type="button">' + icon('check') + T('submit') + '</button></div>' +
      '<div id="resbox"></div><div class="paperbody" dir="' + (fr ? 'ltr' : 'rtl') + '" lang="' + (fr ? 'fr' : 'ar') + '">' + body + '</div>' +
      '<div class="donebar"><button class="btn" id="submit2" type="button">' + icon('check') + T('submit') + '</button></div></section>';
    TR.retitle();
    $$('.qcard', app).forEach(TR.qBind);
    var end = Date.now() + paper.dur * 60000, done = false, tm = $('#timer b');
    function tick() {
      if (done || !document.body.contains(tm)) return clearInterval(iv);
      var r = Math.max(0, Math.round((end - Date.now()) / 1000)); tm.textContent = Math.floor(r / 60) + ':' + ('0' + r % 60).slice(-2);
      if (r <= 60) tm.parentNode.classList.add('low'); if (r === 0) finish(true);
    }
    var iv = setInterval(tick, 1000); tick();
    function finish(auto) {
      if (done) return; done = true; clearInterval(iv);
      var got = 0, max = 0;
      $$('.qwrap', app).forEach(function (w) { var q = qs[+w.getAttribute('data-i')], p = q.pts || 1; max += p; got += p * TR.qGrade(q, $('.qcard', w), fr); });
      var note = Math.round(got / max * 20 * 4) / 4, prev = TR.P.exams[storeKey];
      var xp = 0;
      if (storeKey) { if (!prev) xp = Math.round(note * 5); else if (note > prev.best) xp = Math.round((note - prev.best) * 5); TR.P.exams[storeKey] = { best: Math.max(note, prev ? prev.best : 0), n: (prev ? prev.n : 0) + 1 }; }
      else { TR.P.mocks++; xp = Math.round(note * 3); }
      TR.saveP();
      $('#resbox').innerHTML = '<div class="result ' + (note >= 10 ? 'pass' : 'fail') + '"><div class="ring" style="--p:' + (note * 5) + '"><b dir="ltr">' + String(note).replace('.', ',') + '</b><small>/20</small></div><div><h2>' + T('result') + ': ' + mention(note) + '</h2>' +
        (auto ? '<p>' + T('timeUp') + '</p>' : '') + '<p class="muted">' + T('best') + ': <b dir="ltr">' + (storeKey ? TR.P.exams[storeKey].best : note) + '/20</b></p><div class="row"><a class="btn" href="#/x/' + lv + '/' + k + '">' + T('backHub') + '</a><button class="btn ghost" id="againBtn" type="button">' + icon('refresh') + T('again') + '</button></div></div></div>';
      $('#againBtn').onclick = function () { TR.render(); };
      $$('#submitBtn, #submit2', app).forEach(function (b) { b.disabled = true; });
      $('#resbox').scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (xp) TR.gain(xp); else checkBadges();
    }
    $('#submitBtn').onclick = function () { finish(false); }; $('#submit2').onclick = function () { finish(false); };
  }
  TR.route(/^\/exam\/([0-9])\/([a-z0-9]+)$/, function (app, lv, id) {
    app.innerHTML = '<p class="loading">' + t('loading') + '</p>';
    TR.need(lv, function () {
      var e = (TR.EXAMS[lv] || []).filter(function (x) { return x.id === id; })[0]; if (!e) { app.innerHTML = '<section class="empty"><h1>' + t('notFound') + '</h1></section>'; return; }
      var k = e.subj || 'tech';
      runPaper(app, lv, k, { title: e.title, dur: e.dur, parts: e.parts, kindLabel: (e.kind === 's' ? T('devS') : T('devC')) + ' · ' + t('tri' + e.tri) }, lv + '/' + e.id);
    });
  });
  TR.route(/^\/mock\/([0-9])\/([a-z]+)\/([1-3])$/, function (app, lv, k, tri) {
    app.innerHTML = '<p class="loading">' + t('loading') + '</p>';
    TR.need(lv, function () {
      var pl = TR.shuffle(pool(lv, k, +tri)).slice(0, 10); if (pl.length < 5) { app.innerHTML = '<section class="empty"><h1>' + T('noEx') + '</h1></section>'; return; }
      var qs = pl.map(function (o) { return Object.assign({}, o.q, { pts: 2 }); });
      runPaper(app, lv, k, { title: T('mock') + ' — ' + t('tri' + tri), dur: 20, parts: [{ h: T('mock') + ' (' + qs.length + ' ' + T('q') + ')', qs: qs }], kindLabel: T('mock') }, null);
    });
  });

  /* ---------- game: speed challenge ---------- */
  TR.route(/^\/game\/([0-9])\/([a-z]+)\/speed$/, function (app, lv, k) {
    app.innerHTML = '<p class="loading">' + t('loading') + '</p>';
    TR.need(lv, function () {
      var fr = subjFr(lv, k), l = L(lv);
      var deck = TR.shuffle(pool(lv, k).filter(function (o) { return o.q.t === 'mcq' || o.q.t === 'tf'; }));
      app.innerHTML = '<section class="page game">' + crumbs([[t('home'), '#/'], [TR.nm(l), '#/n/' + lv], [T('practice'), '#/x/' + lv + '/' + k], [T('speed')]]) +
        '<div class="gbox" id="gbox"><div class="gintro">' + icon('zap') + '<h1>' + T('speed') + '</h1><p>' + T('speedP') + '</p><button class="btn lg" id="gstart" type="button">' + icon('play') + T('start') + '</button></div></div></section>';
      TR.retitle();
      $('#gstart').onclick = function () {
        var score = 0, combo = 0, i = 0, end = Date.now() + 60000, box = $('#gbox');
        box.innerHTML = '<div class="ghud"><span>' + icon('clock') + '<b id="gt" dir="ltr">60</b></span><span>' + T('score') + ': <b id="gs">0</b></span><span>' + icon('flame') + T('combo') + ': <b id="gc">0</b></span></div><div class="gq" id="gq" dir="' + (fr ? 'ltr' : 'rtl') + '"></div>';
        function next() {
          if (i >= deck.length) { deck = TR.shuffle(deck); i = 0; }
          var q = deck[i++].q, gq = $('#gq');
          gq.innerHTML = '<div class="qq">' + txt(q.q, fr) + '</div>' + TR.qBody(q, fr);
          $$('.opt', gq).forEach(function (b) {
            b.onclick = function () {
              var v = b.getAttribute('data-v'), ok = q.t === 'mcq' ? +v === q.a : (v === '1') === !!q.a;
              b.classList.add(ok ? 'good' : 'wrong'); if (ok) { score++; combo++; } else combo = 0;
              $('#gs').textContent = score; $('#gc').textContent = combo; setTimeout(next, ok ? 250 : 700);
            };
          });
        }
        next();
        var iv = setInterval(function () {
          var gt = $('#gt'); if (!gt) return clearInterval(iv);
          var r = Math.max(0, Math.ceil((end - Date.now()) / 1000)); gt.textContent = r;
          if (r === 0) {
            clearInterval(iv); var best = score > TR.P.speed; if (best) { TR.P.speed = score; TR.saveP(); }
            box.innerHTML = '<div class="gintro">' + icon('trophy') + '<h1>' + T('finished') + '</h1><p class="big">' + T('score') + ': <b>' + score + '</b></p><p class="muted">' + T('best') + ': ' + TR.P.speed + '</p><div class="row"><button class="btn" id="gagain" type="button">' + icon('refresh') + T('again') + '</button><a class="btn ghost" href="#/x/' + lv + '/' + k + '">' + T('backHub') + '</a></div></div>';
            $('#gagain').onclick = function () { TR.render(); };
            TR.gain(score * 2);
          }
        }, 250);
      };
    });
  });

  /* ---------- game: flashcards ---------- */
  TR.route(/^\/game\/([0-9])\/([a-z]+)\/cards$/, function (app, lv, k) {
    app.innerHTML = '<p class="loading">' + t('loading') + '</p>';
    TR.need(lv, function () {
      var l = L(lv), cards = [];
      subjLessons(lv, k).forEach(function (x) {
        (x.glossary || []).forEach(function (g) { cards.push({ f: g[0], b: (x.lang === 'fr' ? '<span dir="rtl">' + esc(g[1]) + '</span><br>' : '') + esc(g[2] || g[1]), d: x.lang === 'fr' ? 'ltr' : 'rtl' }); });
      });
      (TR.FLASH[lv] || []).forEach(function (c) { var x = TR.lesson(lv, c[0]); if (x && (x.subj || 'tech') === k) cards.push({ f: c[1], b: esc(c[2]), d: x.lang === 'fr' ? 'ltr' : 'rtl' }); });
      cards = TR.shuffle(cards);
      app.innerHTML = '<section class="page game">' + crumbs([[t('home'), '#/'], [TR.nm(l), '#/n/' + lv], [T('practice'), '#/x/' + lv + '/' + k], [T('cardsG')]]) + '<div class="gbox" id="gbox"></div></section>';
      TR.retitle();
      var box = $('#gbox'), known = 0;
      function show() {
        if (!cards.length) { box.innerHTML = '<div class="gintro">' + icon('trophy') + '<h1>' + T('finished') + '</h1><p class="big">' + known + ' ' + T('know') + '</p><a class="btn" href="#/x/' + lv + '/' + k + '">' + T('backHub') + '</a></div>'; TR.gain(Math.min(40, known)); return; }
        var c = cards[0];
        box.innerHTML = '<p class="muted center">' + cards.length + ' ' + T('cardsLeft') + '</p><button class="flash" id="fc" type="button" dir="' + c.d + '"><span class="fa">' + esc(c.f) + '</span><span class="fb">' + c.b + '</span></button>' +
          '<div class="row center"><button class="btn ghost" id="fagain" type="button">' + icon('refresh') + T('again2') + '</button><button class="btn" id="fknow" type="button">' + icon('check') + T('know') + '</button></div>';
        $('#fc').onclick = function () { this.classList.toggle('flip'); };
        $('#fknow').onclick = function () { cards.shift(); known++; TR.P.cards++; TR.saveP(); show(); };
        $('#fagain').onclick = function () { cards.push(cards.shift()); show(); };
      }
      show();
    });
  });

  /* ---------- profile ---------- */
  TR.route(/^\/me$/, function (app) {
    var lvl = TR.lvlOf(TR.P.xp), fr = TR.lang === 'fr';
    var stats = [['book', nRead(), T('lRead')], ['check', nOk(), T('exOk')], ['pen', nExams(), T('exDone')], ['zap', TR.P.speed, T('bestSpeed')], ['flame', TR.streak(), T('streak')]];
    var prog = TR.LEVELS.map(function (l) {
      var ids = []; Object.keys(TR.PROG[l.id]).forEach(function (k) { ids = ids.concat(TR.lessonOrder(l.id, k)); });
      var r = ids.filter(function (id) { return TR.P.read[l.id + '/' + id]; }).length, p = ids.length ? Math.round(r * 100 / ids.length) : 0;
      return '<a class="pgrow" href="#/n/' + l.id + '"><b>' + esc(TR.nm(l)) + '</b><span class="pgbar"><i style="width:' + p + '%"></i></span><small dir="ltr">' + r + '/' + ids.length + '</small></a>';
    }).join('');
    app.innerHTML = '<section class="page me">' + crumbs([[t('home'), '#/'], [T('me')]]) +
      '<header class="mehead"><div class="ring big" style="--p:' + lvl.pct + '"><b>' + lvl.n + '</b><small>' + T('lvl') + '</small></div><div><h1>' + esc(lvl.name) + '</h1><p class="xpline"><b dir="ltr">' + TR.P.xp + '</b> ' + T('xp') + (lvl.next > lvl.cur ? ' · <span dir="ltr">' + (lvl.next - TR.P.xp) + '</span> → ' + T('lvl') + ' ' + (lvl.n + 1) : '') + '</p><span class="pgbar"><i style="width:' + lvl.pct + '%"></i></span><p class="muted small">' + icon('alert') + ' ' + T('meP') + '</p></div></header>' +
      '<div class="stats">' + stats.map(function (s) { return '<div class="stat">' + icon(s[0]) + '<b>' + s[1] + '</b><small>' + s[2] + '</small></div>'; }).join('') + '</div>' +
      '<h2>' + T('badges') + '</h2><div class="badges">' + BADGES.map(function (b) { var on = TR.P.badges[b[0]]; return '<div class="badge ' + (on ? 'on' : '') + '" title="' + (on ? '' : T('locked')) + '">' + icon(b[1]) + '<span>' + (fr ? b[3] : b[2]) + '</span></div>'; }).join('') + '</div>' +
      '<h2>' + T('progLv') + '</h2><div class="pglist">' + prog + '</div>' +
      '<p class="center"><button class="btn ghost danger" id="resetBtn" type="button">' + icon('x') + T('reset') + '</button></p></section>';
    TR.retitle();
    $('#resetBtn').onclick = function () { if (confirm(T('resetQ'))) { TR.P = blank(); TR.saveP(); TR.updXP(); TR.render(); } };
  });
})();
