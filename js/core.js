/* Durus Revision — core: helpers, icons, language, theme, router, lazy data */
var TR = window.TR || (window.TR = {});
TR.lessons = {};   // TR.lessons[level] = [lesson…]
TR.loaded = {};

/* ---------- helpers ---------- */
TR.$ = function (s, r) { return (r || document).querySelector(s); };
TR.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
TR.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
TR.uid = function () { return Math.random().toString(36).slice(2, 9); };
TR.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
TR.parseNum = function (s) {
  s = String(s == null ? '' : s).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }).replace(/\s/g, '').replace(',', '.');
  var m = s.match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN;
};
TR.toast = function (msg) {
  var t = TR.$('#toast'); if (!t) return; t.textContent = msg; t.classList.add('show');
  clearTimeout(TR._tt); TR._tt = setTimeout(function () { t.classList.remove('show'); }, 2300);
};
TR.celebrate = function () { };
/* Arabic-insensitive normalisation for search */
TR.norm = function (s) {
  return String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[ً-ْـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[’'`]/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
};

/* ---------- icons (stroke icons drawn inline) ---------- */
TR.ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V4.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  shapes: '<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  cube: '<path d="m21 16-9 5-9-5V8l9-5 9 5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  chev: '<path d="m15 18-6-6 6-6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
  quote: '<path d="M7 7h4v4c0 3-2 5-4 6M15 7h4v4c0 3-2 5-4 6"/>',
  type: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  feather: '<path d="M20 4a7 7 0 0 0-10 0L5 9v10h10l5-5a7 7 0 0 0 0-10z"/><path d="M16 8 2 22M17.5 15H9"/>'
};
TR.icon = function (n, cls) { return '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (TR.ICONS[n] || '') + '</svg>'; };

/* subject icons (filled glyphs on coloured tiles) */
TR.SUBJ_ICONS = {
  math: '<path d="M5 7h6M8 4v6M14 7h5M5 16l5 5M10 16l-5 5M14 16h5M14 20h5"/>',
  phys: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
  svt: '<path d="M5 19c9 0 14-6 14-15-9 0-14 5-14 14"/><path d="M5 19 13 11"/>',
  tech: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  info: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 9l-2 1.5L9 12M15 9l2 1.5-2 1.5"/>',
  ar: '<path d="M4 15c3 0 4-2 4-5M8 10c0 3 1.5 5 4 5h8M16 7v8"/><circle cx="12" cy="5" r=".6"/><circle cx="6" cy="19" r=".6"/>',
  fr: '<path d="M5 4h14v12H9l-4 4z"/><path d="M9 8h6M9 11h4"/>',
  en: '<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M10 13V8h3M10 10.5h2.5"/>',
  hg: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9"/>',
  civ: '<path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  isl: '<path d="M16 4a8 8 0 1 0 4 12.5A7 7 0 0 1 16 4z"/><path d="m17 8 .9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>'
};
TR.subjIcon = function (k, size) {
  var s = TR.SUBJECTS[k];
  return '<span class="sicon" style="--c:' + s.color + (size ? ';--s:' + size + 'px' : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + TR.SUBJ_ICONS[k] + '</svg></span>';
};

/* ---------- language (interface) ---------- */
TR.I18N = {
  ar: {
    brandSub: 'دروس مجانية حسب البرنامج التونسي', search: 'ابحث عن درس…', searchBtn: 'بحث', levels: 'المستويات', home: 'الرئيسية', about: 'حول المنصّة',
    heroT: 'افهم دروسك بسهولة، من السابعة أساسي حتى الأولى ثانوي', heroP: 'شروح مفصّلة وتفسير بالتونسي، تمارين تفاعلية وفروض بالإصلاح، مرتّبة حسب المستوى والمادة والثلاثي. مجانًا ومن غير تسجيل.',
    start: 'اختر مستواك', readyNow: 'دروس جاهزة الآن', readyNowP: 'التربية التكنولوجية مكتملة للمستويات الأربعة. والرياضيات والعلوم الفيزيائية وعلوم الحياة والأرض والتاريخ والجغرافيا والإعلامية مكتملة للمستويات الأربعة. وفي اللغات الثلاث، دروس القواعد والكتابة جاهزة. بقية المواد تتزاد بالتدريج.',
    f1: 'مجاني ومفتوح للجميع', f1p: 'ما يلزمك لا حساب ولا كلمة سرّ.', f2: 'شرح بالتونسي', f2p: 'كل فكرة صعيبة عندها تفسير مبسّط.', f3: 'خفيف وسريع', f3p: 'يخدم حتى على تليفون قديم وكونيكسيون ضعيفة.', f4: 'تمارين وفروض بالإصلاح', f4p: 'تمارين تفاعلية، فروض مراقبة وتأليفية، واختبارات تجريبية تتصحّح وحدها.', f5: 'نقاط وإنجازات', f5p: 'اربح نقاط، طلّع مستواك، واجمع الإنجازات. تقدّمك محفوظ على جهازك.',
    subjects: 'مواد', chapters: 'فصل', lessonsReady: 'درس جاهز', soon: 'قيد الإعداد', tri: 'الثلاثي', tri1: 'الثلاثي الأول', tri2: 'الثلاثي الثاني', tri3: 'الثلاثي الثالث', year: 'على امتداد السنة', all: 'الكل',
    autoNote: 'توزيع الفصول على الثلاثيات هنا تقريبي حسب ترتيب البرنامج، وقد يختلف قليلًا من مدرسة لأخرى.',
    yearNote: 'فصول هذه المادة مهارات تُدرَّس على امتداد السنة.', civNote: 'قائمة دروس هذه المادة لم نتحقّق منها بعد من مصدر موثوق، لذلك لم نضفها. ستُضاف قريبًا.',
    chapterSoon: 'هذا الدرس قيد الإعداد', chapterSoonP: 'الفصل موجود في البرنامج الرسمي، والشرح متاعو باش يتزاد قريبًا. ما نحبّوش نحطّو درس ناقص.',
    src: 'مصدر قائمة الفصول', goals: 'أهداف الدرس', intro: 'مدخل', explain: 'الشرح المفصّل', simple: 'بالتونسي، باختصار', example: 'مثال توضيحي', remember: 'تذكّر', mistakes: 'انتبه من هذه الأخطاء',
    rules: 'القواعد والتعريفات', summary: 'ملخّص الدرس', glossary: 'جدول المصطلحات', term: 'المصطلح', trans: 'بالفرنسية', def: 'التعريف', contents: 'محتوى الدرس', prev: 'الدرس السابق', next: 'الدرس الموالي',
    arHelp: 'شرح بالعربية', arHide: 'إخفاء الشرح بالعربية', arSummary: 'الملخّص بالعربية', fontSize: 'حجم الخط', results: 'نتائج البحث', noResults: 'ما لقيناش نتائج. جرّب كلمة أخرى.', typeMore: 'اكتب كلمتين على الأقل.',
    lesson: 'درس', chapter: 'فصل', back: 'رجوع', loading: 'جارٍ التحميل…', notFound: 'الصفحة غير موجودة', toTop: 'للأعلى', theme: 'الوضع الليلي / النهاري', lang: 'Français',
    footAbout: 'منصّة تعليمية تونسية مجانية من تطوير Kosay Studio.', dev: 'المطوّر', studio: 'الاستوديو', channel: 'قناة اليوتيوب', site: 'الموقع الرسمي', rights: 'جميع الحقوق محفوظة.', skip: 'انتقل إلى المحتوى',
    aboutT: 'حول المنصّة', step: 'الخطوات'
  },
  fr: {
    brandSub: 'Cours gratuits selon le programme tunisien', search: 'Rechercher un cours…', searchBtn: 'Rechercher', levels: 'Niveaux', home: 'Accueil', about: 'À propos',
    heroT: 'Comprendre ses cours facilement, de la 7ème de base à la 1ère secondaire', heroP: 'Explications détaillées et simplifiées, exercices interactifs et devoirs corrigés, classés par niveau, matière et trimestre. Gratuit, sans inscription.',
    start: 'Choisis ton niveau', readyNow: 'Cours disponibles', readyNowP: 'La technologie est complète pour les quatre niveaux. Mathématiques, sciences physiques, SVT, histoire-géographie et informatique complètes ; en langues, la grammaire et l’écriture sont en ligne pour les quatre niveaux. Les autres matières arrivent progressivement.',
    f1: 'Gratuit et ouvert à tous', f1p: 'Aucun compte, aucun mot de passe.', f2: 'Explications simples', f2p: 'Chaque notion difficile a sa version simplifiée.', f3: 'Léger et rapide', f3p: 'Fonctionne même sur un vieux téléphone.', f4: 'Exercices et devoirs corrigés', f4p: 'Exercices interactifs, devoirs de contrôle et de synthèse, tests blancs corrigés automatiquement.', f5: 'Points et succès', f5p: 'Gagne des points, monte de niveau, débloque des succès. Progression enregistrée sur ton appareil.',
    subjects: 'matières', chapters: 'chapitres', lessonsReady: 'cours prêts', soon: 'En préparation', tri: 'Trimestre', tri1: '1er trimestre', tri2: '2e trimestre', tri3: '3e trimestre', year: 'Toute l’année', all: 'Tout',
    autoNote: 'La répartition par trimestre est approximative (ordre du programme) et peut varier selon les établissements.',
    yearNote: 'Les chapitres de cette matière sont des compétences travaillées toute l’année.', civNote: 'La liste des cours de cette matière n’a pas encore été vérifiée auprès d’une source fiable. Elle sera ajoutée bientôt.',
    chapterSoon: 'Ce cours est en préparation', chapterSoonP: 'Le chapitre fait partie du programme officiel ; son explication sera ajoutée bientôt. Pas de cours incomplet ici.',
    src: 'Source de la liste des chapitres', goals: 'Objectifs', intro: 'Introduction', explain: 'Explication détaillée', simple: 'En bref, simplement', example: 'Exemple', remember: 'À retenir', mistakes: 'Erreurs fréquentes',
    rules: 'Règles et définitions', summary: 'Résumé du cours', glossary: 'Vocabulaire', term: 'Terme', trans: 'Traduction', def: 'Définition', contents: 'Sommaire', prev: 'Cours précédent', next: 'Cours suivant',
    arHelp: 'شرح بالعربية', arHide: 'إخفاء الشرح بالعربية', arSummary: 'الملخّص بالعربية', fontSize: 'Taille du texte', results: 'Résultats', noResults: 'Aucun résultat. Essaie un autre mot.', typeMore: 'Tape au moins deux lettres.',
    lesson: 'Cours', chapter: 'Chapitre', back: 'Retour', loading: 'Chargement…', notFound: 'Page introuvable', toTop: 'Haut de page', theme: 'Mode sombre / clair', lang: 'العربية',
    footAbout: 'Plateforme éducative tunisienne gratuite, développée par Kosay Studio.', dev: 'Développeur', studio: 'Studio', channel: 'Chaîne YouTube', site: 'Site officiel', rights: 'Tous droits réservés.', skip: 'Aller au contenu',
    aboutT: 'À propos', step: 'Étapes'
  }
};
TR.pref = function (k, v) {
  try { if (v === undefined) return localStorage.getItem('tr.' + k); localStorage.setItem('tr.' + k, v); } catch (e) { return null; }
};
TR.lang = TR.pref('lang') === 'fr' ? 'fr' : 'ar';
TR.t = function (k) { return (TR.I18N[TR.lang] || TR.I18N.ar)[k] || TR.I18N.ar[k] || k; };
TR.nm = function (o) { return o ? (TR.lang === 'fr' ? o.fr : o.ar) : ''; };
TR.dirOf = function (lang) { return lang === 'ar' ? 'rtl' : 'ltr'; };
TR.setLang = function (l) {
  TR.lang = l; TR.pref('lang', l);
  document.documentElement.lang = l; document.documentElement.dir = TR.dirOf(l);
  TR.chrome(); TR.render();
};

/* ---------- theme ---------- */
TR.applyTheme = function (th) {
  document.documentElement.setAttribute('data-theme', th);
  var m = TR.$('meta[name=theme-color]'); if (m) m.content = th === 'dark' ? '#0e1424' : '#f6f4ef';
};
TR.theme = TR.pref('theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
TR.applyTheme(TR.theme);

/* ---------- lessons data (lazy) ---------- */
TR.add = function (lv, list) { var a = TR.lessons[lv] || (TR.lessons[lv] = []); list.forEach(function (l) { l.level = lv; a.push(l); }); };
TR.need = function (lv, cb) {
  if (TR.loaded[lv] === true) return cb();
  if (TR.loaded[lv]) return TR.loaded[lv].push(cb);
  var files = TR.FILES[lv] || [], left = files.length, q = TR.loaded[lv] = [cb];
  if (!left) { TR.loaded[lv] = true; return cb(); }
  files.forEach(function (f) {
    var s = document.createElement('script'); s.src = 'data/' + f + '.js?v=' + TR.VERSION; s.async = false;
    s.onload = s.onerror = function () { if (--left === 0) { TR.loaded[lv] = true; q.forEach(function (fn) { fn(); }); } };
    document.head.appendChild(s);
  });
};
TR.lesson = function (lv, id) { return (TR.lessons[lv] || []).filter(function (l) { return l.id === id; })[0]; };
/* lesson ids of chapter i of subject k: technology lists them in the catalog, other subjects in TR.LES */
TR.chIds = function (lv, k, i) {
  var p = TR.PROG[lv] && TR.PROG[lv][k]; if (!p) return [];
  if (k === 'tech') return (p.ch[i] && p.ch[i][2]) || [];
  return ((TR.LES[lv] || {})[k] || {})[i] || [];
};
/* ordered lesson ids of a subject (default: technology) */
TR.lessonOrder = function (lv, k) {
  k = k || 'tech'; var p = TR.PROG[lv] && TR.PROG[lv][k]; if (!p) return [];
  var out = []; p.ch.forEach(function (c, i) { TR.chIds(lv, k, i).forEach(function (id) { out.push(id); }); }); return out;
};
TR.allLessonIds = function (lv) { var o = []; Object.keys(TR.PROG[lv] || {}).forEach(function (k) { o = o.concat(TR.lessonOrder(lv, k)); }); return o; };
TR.chapterOf = function (lv, id) {
  var r = null;
  Object.keys(TR.PROG[lv] || {}).forEach(function (k) {
    var p = TR.PROG[lv][k];
    p.ch.forEach(function (c, i) { if (!r && TR.chIds(lv, k, i).indexOf(id) >= 0) r = { k: k, i: i, title: typeof c === 'string' ? c : c[0], tri: TR.triOf(p, i) }; });
  });
  return r;
};
TR.triOf = function (prog, i) { if (prog.year) return 0; if (prog.auto) return Math.min(3, Math.floor(i * 3 / prog.ch.length) + 1); return prog.ch[i][1]; };

/* ---------- router ---------- */
TR.routes = [];
TR.route = function (re, fn) { TR.routes.push([re, fn]); };
TR.render = function () {
  var h = decodeURIComponent(location.hash.replace(/^#/, '')) || '/';
  var app = TR.$('#app');
  for (var i = 0; i < TR.routes.length; i++) {
    var m = h.match(TR.routes[i][0]);
    if (m) {
      try { TR.routes[i][1].apply(null, [app].concat(m.slice(1))); }
      catch (err) { console.error(err); app.innerHTML = '<section class="empty"><h1>' + TR.t('notFound') + '</h1><a class="btn" href="#/">' + TR.t('home') + '</a></section>'; }
      TR.afterRender(); return;
    }
  }
  app.innerHTML = '<section class="empty"><h1>' + TR.t('notFound') + '</h1><a class="btn" href="#/">' + TR.t('home') + '</a></section>';
  TR.afterRender();
};
TR.afterRender = function () {
  var app = TR.$('#app'); app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
  if (!TR._keepScroll) window.scrollTo(0, 0); TR._keepScroll = false;
  TR.$$('.nav a[data-nav]').forEach(function (a) { a.classList.toggle('on', location.hash.indexOf(a.getAttribute('data-nav')) === 0); });
  TR.retitle();
};
TR.retitle = function () { var t = TR.$('#app h1'); document.title = (t && location.hash && location.hash !== '#/' ? t.textContent.trim() + ' — ' : '') + 'Durus Revision — ' + TR.t('brandSub'); };
window.addEventListener('hashchange', TR.render);

/* table helper for lesson data: TR.tb(['h1','h2'], [['a','b'], …]) */
TR.tb = function (head, rows) {
  return '<div class="tablewrap"><table class="t"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
};
/* figure helper: TR.svg(viewBox, inner, caption) */
TR.svg = function (vb, inner, cap) {
  return '<div class="fig"><svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,sans-serif" style="max-width:' + vb.split(' ')[2] + 'px">' + inner + '</svg>' + (cap ? '<div class="cap">' + cap + '</div>' : '') + '</div>';
};
TR.round2 = function (x) { return Math.round(x * 100) / 100; };
