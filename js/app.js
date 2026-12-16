/* Durus Revision — pages */
(function () {
  var t = TR.t, esc = TR.esc, icon = TR.icon;
  var KS = { site: 'https://kosay-studio.vercel.app', yt: 'https://www.youtube.com/@KosayStudio' };
  var KS_MARK = '<svg class="ks-mark" viewBox="0 0 120 120" aria-hidden="true"><rect x="10" y="10" width="100" height="100" rx="28" fill="#0F0F12"/><path d="M44 34V86M78 34 50 60M58 54l22 32" stroke="#FFF8E8" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M98 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#FFDA35"/><circle cx="88" cy="88" r="5" fill="#FF4747"/></svg>';
  TR.LOGO = '<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="var(--brand)"/><path d="M24 7l4.2 6.6 7.8-1.6-1.6 7.8L41 24l-6.6 4.2 1.6 7.8-7.8-1.6L24 41l-4.2-6.6-7.8 1.6 1.6-7.8L7 24l6.6-4.2-1.6-7.8 7.8 1.6z" fill="none" stroke="var(--brand-ink)" stroke-width="2" opacity=".45"/><path d="M14 17.5c3.5-1.6 7-1.6 10 .8 3-2.4 6.5-2.4 10-.8v14c-3.5-1.6-7-1.6-10 .8-3-2.4-6.5-2.4-10-.8z" fill="var(--brand-ink)"/><path d="M24 18.3v14" stroke="var(--brand)" stroke-width="1.6"/></svg>';

  function L(lv) { return TR.LEVELS.filter(function (x) { return x.id === lv; })[0]; }
  function readyCount(lv, k) { return TR.lessonOrder(lv, k).length; }
  function levelReady(lv) { var n = 0; Object.keys(TR.PROG[lv]).forEach(function (k) { n += readyCount(lv, k); }); return n; }
  function chapTitle(p, c) { return typeof c === 'string' ? c : c[0]; }
  function crumbs(items) {
    return '<nav class="crumbs" aria-label="breadcrumb">' + items.map(function (it, i) {
      return (i ? '<span class="sep">' + icon('chev') + '</span>' : '') + (it[1] ? '<a href="' + it[1] + '">' + esc(it[0]) + '</a>' : '<span aria-current="page">' + esc(it[0]) + '</span>');
    }).join('') + '</nav>';
  }
  /* bilingual value: string, or {fr, ar} for French lessons */
  function V(v) {
    if (v == null) return '';
    if (typeof v === 'string') return TR.fig.expand(v);
    return TR.fig.expand(v.fr || '') + (v.ar ? '<div class="arb" dir="rtl" lang="ar">' + TR.fig.expand(v.ar) + '</div>' : '');
  }
  function plain(v) { return typeof v === 'string' ? v : v ? v.fr || v.ar || '' : ''; }

  /* ---------- header / footer ---------- */
  TR.chrome = function () {
    var nav = TR.LEVELS.map(function (l) { return '<a data-nav="#/n/' + l.id + '" href="#/n/' + l.id + '">' + esc(TR.nm(l)) + '</a>'; }).join('');
    TR.$('#top').innerHTML =
      '<a class="skip" href="#app">' + t('skip') + '</a>' +
      '<div class="in"><a class="brand" href="#/" aria-label="Durus Revision">' + TR.LOGO + '<span><b>Durus Revision</b><small>' + t('brandSub') + '</small></span></a>' +
      '<nav class="nav" aria-label="' + t('levels') + '">' + nav + '</nav>' +
      '<form class="sbox" id="sform" role="search"><span class="sic">' + icon('search') + '</span><input id="q" type="search" autocomplete="off" placeholder="' + t('search') + '" aria-label="' + t('search') + '"><div class="sdrop" id="sdrop" role="listbox"></div></form>' +
      '<div class="tools"><a class="xpchip" id="xpchip" href="#/me" aria-label="' + t('me') + '"></a><button class="tbtn" id="langBtn" type="button" title="' + t('lang') + '" aria-label="' + t('lang') + '"><span class="lg">' + (TR.lang === 'ar' ? 'FR' : 'ع') + '</span></button>' +
      '<button class="tbtn" id="themeBtn" type="button" title="' + t('theme') + '" aria-label="' + t('theme') + '">' + icon(TR.theme === 'dark' ? 'sun' : 'moon') + '</button>' +
      '<button class="tbtn only-m" id="menuBtn" type="button" aria-label="' + t('levels') + '" aria-expanded="false">' + icon('menu') + '</button></div></div>' +
      '<div class="drawer" id="drawer">' + TR.LEVELS.map(function (l) { return '<a href="#/n/' + l.id + '"><span class="lvnum">' + l.short + '</span>' + esc(TR.nm(l)) + '</a>'; }).join('') + '<a href="#/me">' + icon('star') + t('me') + '</a><a href="#/about">' + icon('book') + t('about') + '</a></div>';
    TR.$('#foot').innerHTML =
      '<div class="in"><div class="fcol"><a class="brand" href="#/">' + TR.LOGO + '<span><b>Durus Revision</b><small>' + t('brandSub') + '</small></span></a><p class="muted">' + t('footAbout') + '</p>' +
      '<p class="fl"><a href="#/about">' + t('about') + '</a> · <a href="#/me">' + t('me') + '</a></p></div>' +
      '<div class="fcol ks">' + '<div class="ksh">' + KS_MARK + '<div><b>Kosay Studio</b><small>' + t('dev') + ' · ' + t('studio') + '</small></div></div>' +
      '<ul class="klinks"><li><a href="' + KS.site + '" target="_blank" rel="noopener">' + icon('globe') + '<span>' + t('site') + '<small dir="ltr">kosay-studio.vercel.app</small></span>' + icon('ext', 'xs') + '</a></li>' +
      '<li><a href="' + KS.yt + '" target="_blank" rel="noopener">' + icon('youtube') + '<span>' + t('channel') + '<small dir="ltr">@KosayStudio</small></span>' + icon('ext', 'xs') + '</a></li></ul></div></div>' +
      '<div class="copy">© 2026 Kosay Studio. ' + t('rights') + '</div>';
    bindChrome(); TR.updXP();
  };

  function bindChrome() {
    TR.$('#langBtn').onclick = function () { TR.setLang(TR.lang === 'ar' ? 'fr' : 'ar'); };
    TR.$('#themeBtn').onclick = function () { TR.theme = TR.theme === 'dark' ? 'light' : 'dark'; TR.pref('theme', TR.theme); TR.applyTheme(TR.theme); this.innerHTML = icon(TR.theme === 'dark' ? 'sun' : 'moon'); };
    var dr = TR.$('#drawer'), mb = TR.$('#menuBtn');
    mb.onclick = function () { var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); };
    dr.onclick = function (e) { if (e.target.closest('a')) { dr.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } };
    var q = TR.$('#q'), drop = TR.$('#sdrop'), sel = -1;
    function show() {
      var v = q.value.trim(); sel = -1;
      if (v.length < 2) { drop.classList.remove('open'); drop.innerHTML = ''; return; }
      var r = TR.search(v).slice(0, 7);
      drop.innerHTML = r.length ? r.map(resultRow).join('') + '<a class="sall" href="#/search/' + encodeURIComponent(v) + '">' + t('results') + ' ←</a>' : '<div class="none">' + t('noResults') + '</div>';
      drop.classList.add('open');
    }
    q.oninput = show; q.onfocus = show;
    q.onkeydown = function (e) {
      var items = TR.$$('a', drop); if (!items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach(function (a, i) { a.classList.toggle('hl', i === sel); }); }
      else if (e.key === 'Escape') { drop.classList.remove('open'); q.blur(); }
      else if (e.key === 'Enter' && sel >= 0) { e.preventDefault(); location.hash = items[sel].getAttribute('href'); drop.classList.remove('open'); q.blur(); }
    };
    TR.$('#sform').onsubmit = function (e) { e.preventDefault(); var v = q.value.trim(); if (v.length >= 2) { location.hash = '#/search/' + encodeURIComponent(v); drop.classList.remove('open'); q.blur(); } };
    document.addEventListener('click', function (e) { if (!e.target.closest('#sform')) drop.classList.remove('open'); });
    drop.addEventListener('click', function (e) { if (e.target.closest('a')) { drop.classList.remove('open'); q.value = ''; } });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/input|textarea/i.test((document.activeElement || {}).tagName)) { e.preventDefault(); var q = TR.$('#q'); if (q) q.focus(); }
  });

  /* ---------- search ---------- */
  TR.search = function (query) {
    var words = TR.norm(query).split(' ').filter(function (w) { return w.length > 1; });
    if (!words.length) return [];
    var out = [];
    function score(txt, title) {
      var s = 0; for (var i = 0; i < words.length; i++) { var w = words[i]; if (title.indexOf(w) >= 0) s += 10; else if (txt.indexOf(w) >= 0) s += 2; else return 0; } return s;
    }
    (TR.INDEX || []).forEach(function (e) { // lessons
      var sc = score(e.n, e.nt); if (sc) out.push({ sc: sc + 5, kind: 'lesson', lv: e.lv, href: '#/d/' + e.lv + '/' + e.id, title: e.t, sub: e.ch, subj: e.s || 'tech', lang: e.lang });
    });
    TR.LEVELS.forEach(function (l) {
      Object.keys(TR.PROG[l.id]).forEach(function (k) {
        var p = TR.PROG[l.id][k], s = TR.SUBJECTS[k];
        var ns = TR.norm(s.ar + ' ' + s.fr);
        p.ch.forEach(function (c, i) {
          var title = chapTitle(p, c), nt = TR.norm(title); var sc = score(nt + ' ' + ns, nt);
          if (sc) out.push({ sc: sc, kind: 'chapter', lv: l.id, href: '#/n/' + l.id + '/' + k + '?c=' + i, title: title, sub: TR.nm(s), subj: k, lang: p.lang });
        });
      });
    });
    out.sort(function (a, b) { return b.sc - a.sc; });
    return out;
  };
  function resultRow(r) {
    return '<a class="res" href="' + r.href + '">' + TR.subjIcon(r.subj, 30) + '<span class="rt"><b dir="auto">' + esc(r.title) + '</b><small>' + esc(TR.nm(L(r.lv))) + ' · ' + esc(r.sub) + '</small></span>' +
      '<span class="tag ' + (r.kind === 'lesson' ? 'ok' : '') + '">' + (r.kind === 'lesson' ? t('lesson') : t('chapter')) + '</span></a>';
  }

  /* ---------- home ---------- */
  TR.route(/^\/$/, function (app) {
    var cards = TR.LEVELS.map(function (l, i) {
      var subs = Object.keys(TR.PROG[l.id]);
      var nCh = 0; subs.forEach(function (k) { nCh += TR.PROG[l.id][k].ch.length; });
      return '<a class="lvcard" href="#/n/' + l.id + '" style="--d:' + (i * 70) + 'ms"><span class="lvbig">' + l.short + '<sup>' + (l.id === '1' ? (TR.lang === 'fr' ? 'ère' : '') : (TR.lang === 'fr' ? 'ème' : '')) + '</sup></span>' +
        '<span class="lvtx"><small>' + esc(TR.nm(l.cycle)) + '</small><b>' + esc(TR.nm(l)) + '</b><span class="lvmeta">' + subs.length + ' ' + t('subjects') + ' · ' + nCh + ' ' + t('chapters') + '</span></span>' +
        '<span class="lvicons">' + subs.slice(0, 5).map(function (k) { return TR.subjIcon(k, 26); }).join('') + '</span></a>';
    }).join('');
    var ready = '';
    TR.LEVELS.forEach(function (l) { Object.keys(TR.PROG[l.id]).forEach(function (k) { var n = readyCount(l.id, k); if (!n) return;
      ready += '<a class="rcard" href="#/n/' + l.id + '/' + k + '">' + TR.subjIcon(k, 40) + '<span><b>' + esc(TR.nm(TR.SUBJECTS[k])) + '</b><small>' + esc(TR.nm(l)) + ' · ' + n + ' ' + t('lessonsReady') + '</small></span>' + icon('chev', 'go') + '</a>'; }); });
    var feats = [['heart', 'f1'], ['quote', 'f2'], ['pen', 'f4'], ['trophy', 'f5'], ['zap', 'f3']].map(function (f) {
      return '<div class="feat">' + icon(f[0]) + '<b>' + t(f[1]) + '</b><span>' + t(f[1] + 'p') + '</span></div>';
    }).join('');
    app.innerHTML =
      '<section class="hero"><div class="hero-in"><div class="hero-tx"><span class="eyebrow">' + icon('book') + ' <span dir="ltr">7 · 8 · 9 · 1</span></span><h1>' + t('heroT') + '</h1><p>' + t('heroP') + '</p>' +
      '<form class="hsearch" id="hform" role="search">' + icon('search') + '<input id="hq" type="search" placeholder="' + t('search') + '" aria-label="' + t('search') + '"><button class="btn" type="submit">' + t('searchBtn') + '</button></form></div>' +
      '<div class="hero-art" aria-hidden="true">' + heroArt() + '</div></div></section>' +
      progStrip() + '<section class="sec"><div class="sech"><h2>' + t('start') + '</h2></div><div class="lvgrid">' + cards + '</div></section>' +
      '<section class="sec"><div class="sech"><h2>' + t('readyNow') + '</h2><p class="muted">' + t('readyNowP') + '</p></div><div class="rgrid">' + ready + '</div></section>' +
      '<section class="sec feats">' + feats + '</section>';
    TR.$('#hform').onsubmit = function (e) { e.preventDefault(); var v = TR.$('#hq').value.trim(); if (v.length >= 2) location.hash = '#/search/' + encodeURIComponent(v); };
  });
  function progStrip() {
    var l = TR.lvlOf(TR.P.xp);
    return '<a class="pstrip" href="#/me"><span class="ring" style="--p:' + l.pct + '"><b>' + l.n + '</b></span><span class="pst"><b>' + esc(l.name) + ' · <span dir="ltr">' + TR.P.xp + '</span> ' + t('xp') + '</b><small>' + Object.keys(TR.P.read).length + ' ' + t('lRead') + ' · ' + Object.keys(TR.P.ok).length + ' ' + t('exOk') + ' · ' + TR.streak() + ' ' + t('streak') + '</small></span>' + icon('chev', 'go') + '</a>';
  }
  function heroArt() {
    var tiles = ['math', 'phys', 'svt', 'tech', 'info', 'ar', 'fr', 'en', 'hg'];
    return '<div class="tilegrid">' + tiles.map(function (k, i) { return '<span class="tile" style="--d:' + (i * 90) + 'ms">' + TR.subjIcon(k, 44) + '<small>' + esc(TR.nm(TR.SUBJECTS[k])) + '</small></span>'; }).join('') + '</div>';
  }

  /* ---------- level ---------- */
  TR.route(/^\/n\/([0-9])$/, function (app, lv) {
    var l = L(lv); if (!l) throw new Error('level');
    var subs = Object.keys(TR.PROG[lv]);
    app.innerHTML = '<section class="page">' + crumbs([[t('home'), '#/'], [TR.nm(l)]]) +
      '<header class="phead"><span class="lvbadge">' + l.short + '</span><div><h1>' + esc(TR.nm(l)) + '</h1><p class="muted">' + esc(TR.nm(l.cycle)) + ' · ' + subs.length + ' ' + t('subjects') + ' · ' + levelReady(lv) + ' ' + t('lessonsReady') + '</p></div></header>' +
      '<div class="sgrid">' + subs.map(function (k, i) {
        var p = TR.PROG[lv][k], s = TR.SUBJECTS[k], n = readyCount(lv, k);
        return '<a class="scard" href="#/n/' + lv + '/' + k + '" style="--c:' + s.color + ';--d:' + (i * 40) + 'ms">' + TR.subjIcon(k, 48) + '<span class="st"><b>' + esc(TR.nm(s)) + '</b><small>' + (p.ch.length ? p.ch.length + ' ' + t('chapters') : t('soon')) + '</small></span>' +
          (n ? '<span class="tag ok">' + n + ' ' + t('lessonsReady') + '</span>' : '<span class="tag">' + t('soon') + '</span>') + '</a>';
      }).join('') + '</div></section>';
  });

  /* ---------- subject (chapters by trimester) ---------- */
  TR.route(/^\/n\/([0-9])\/([a-z]+)(?:\?c=(\d+))?$/, function (app, lv, k, focus) {
    var l = L(lv), p = TR.PROG[lv] && TR.PROG[lv][k], s = TR.SUBJECTS[k]; if (!l || !p) throw new Error('subject');
    TR.need(lv, function () {
      var groups = { 1: [], 2: [], 3: [], 0: [] };
      p.ch.forEach(function (c, i) { groups[TR.triOf(p, i)].push(i); });
      var tabs = [1, 2, 3, 0].filter(function (g) { return groups[g].length; });
      var note = !p.ch.length ? t('civNote') : p.year ? t('yearNote') : p.auto ? t('autoNote') : '';
      var srcUrl = s.gb ? TR.SRC.gobac + '/cours/' + l.gb + '/' + s.gb : '';
      var html = '<section class="page" style="--c:' + s.color + '">' + crumbs([[t('home'), '#/'], [TR.nm(l), '#/n/' + lv], [TR.nm(s)]]) +
        '<header class="phead">' + TR.subjIcon(k, 64) + '<div><h1>' + esc(TR.nm(s)) + '</h1><p class="muted">' + esc(TR.nm(l)) + ' · ' + p.ch.length + ' ' + t('chapters') + (readyCount(lv, k) ? ' · ' + readyCount(lv, k) + ' ' + t('lessonsReady') : '') + '</p></div></header>';
      if (readyCount(lv, k)) html += '<a class="pcta" href="#/x/' + lv + '/' + k + '">' + icon('pen') + '<span><b>' + t('practice') + '</b><small>' + t('practiceP') + '</small></span>' + icon('chev', 'go') + '</a>';
      if (tabs.length > 1) html += '<div class="tabs" role="tablist">' + '<button class="tab on" data-g="all" role="tab">' + t('all') + '</button>' + tabs.map(function (g) { return '<button class="tab" data-g="' + g + '" role="tab">' + t(g ? 'tri' + g : 'year') + '</button>'; }).join('') + '</div>';
      if (note) html += '<p class="note">' + icon('alert') + ' ' + note + '</p>';
      html += tabs.map(function (g) {
        return '<div class="trig" data-g="' + g + '"><h2 class="trih"><span class="trin">' + (g || '∞') + '</span>' + t(g ? 'tri' + g : 'year') + '</h2><ol class="chlist">' + groups[g].map(function (i) {
          var c = p.ch[i], ids = TR.chIds(lv, k, i), title = chapTitle(p, c);
          var les = ids.map(function (id) { var x = TR.lesson(lv, id); return x ? '<a class="lesson-link" href="#/d/' + lv + '/' + id + '">' + icon('book') + '<span dir="auto">' + esc(x.lang === 'fr' ? plain(x.fr) : x.ar) + '</span>' + icon('chev', 'go') + '</a>' : ''; }).join('');
          return '<li class="chap' + (ids.length ? ' has' : '') + (String(i) === focus ? ' focus' : '') + '" id="c' + i + '"><div class="chh"><span class="chn">' + (i + 1) + '</span><b dir="auto" lang="' + p.lang + '">' + esc(title) + '</b>' + (ids.length ? '' : '<span class="tag">' + t('soon') + '</span>') + '</div>' + (les ? '<div class="les">' + les + '</div>' : '') + '</li>';
        }).join('') + '</ol></div>';
      }).join('');
      if (srcUrl) html += '<p class="srcline">' + icon('link') + ' ' + t('src') + ': <a href="' + srcUrl + '" target="_blank" rel="noopener" dir="ltr">' + srcUrl.replace('https://', '') + '</a></p>';
      app.innerHTML = html + '</section>'; TR.retitle();
      TR.$$('.tab', app).forEach(function (b) {
        b.onclick = function () {
          TR.$$('.tab', app).forEach(function (x) { x.classList.toggle('on', x === b); });
          var g = b.getAttribute('data-g'); TR.$$('.trig', app).forEach(function (d) { d.hidden = g !== 'all' && d.getAttribute('data-g') !== g; });
        };
      });
      if (focus) { var el = TR.$('#c' + focus); if (el) setTimeout(function () { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60); }
    });
  });

  /* ---------- lesson ---------- */
  TR.route(/^\/d\/([0-9])\/([a-z0-9]+)$/, function (app, lv, id) {
    app.innerHTML = '<p class="loading">' + t('loading') + '</p>';
    TR.need(lv, function () {
      var x = TR.lesson(lv, id), l = L(lv); if (!x) { app.innerHTML = '<section class="empty"><h1>' + t('notFound') + '</h1><a class="btn" href="#/n/' + lv + '">' + t('back') + '</a></section>'; return; }
      var fr = x.lang === 'fr', ch = TR.chapterOf(lv, id), sk = (ch && ch.k) || x.subj || 'tech', order = TR.lessonOrder(lv, sk), pos = order.indexOf(id); x.subj = sk;
      var title = fr ? plain(x.fr) : x.ar, sub = fr ? x.ar : x.fr;
      var toc = [], body = '';
      function sec(idk, label, ic, inner, cls) { toc.push([idk, label]); return '<section class="lsec ' + (cls || '') + '" id="' + idk + '"><h2>' + icon(ic) + label + '</h2>' + inner + '</section>'; }
      var LT = function (k) { return fr ? TR.I18N.fr[k] : TR.I18N.ar[k]; }; // content language labels
      if (x.goals && x.goals.length) body += sec('s-goals', LT('goals'), 'target', '<ul class="goals">' + x.goals.map(function (g) { return '<li>' + icon('check') + '<span>' + V(g) + '</span></li>'; }).join('') + '</ul>');
      if (x.intro) body += sec('s-intro', LT('intro'), 'bulb', '<div class="lead">' + V(x.intro) + '</div>');
      (x.concepts || []).forEach(function (c, i) {
        var inner = '<div class="prose">' + V(c.body) + '</div>';
        if (c.simple) inner += '<div class="box tn"><h4>' + icon('quote') + TR.I18N.ar.simple + '</h4><div dir="rtl" lang="ar">' + (typeof c.simple === 'string' ? TR.fig.expand(c.simple) : TR.fig.expand(c.simple.ar || c.simple.fr)) + '</div></div>';
        if (c.ex) inner += '<div class="box ex"><h4>' + icon('shapes') + LT('example') + '</h4><p class="exq">' + V(c.ex.q) + '</p>' + (c.ex.steps && c.ex.steps.length ? '<ol class="steps">' + c.ex.steps.map(function (s) { return '<li>' + V(s) + '</li>'; }).join('') + '</ol>' : '') + '</div>';
        if (c.memo) inner += '<div class="box memo"><h4>' + icon('bulb') + LT('remember') + '</h4>' + V(c.memo) + '</div>';
        if (c.err && c.err.length) inner += '<div class="box err"><h4>' + icon('alert') + LT('mistakes') + '</h4><ul>' + c.err.map(function (e) { return '<li>' + V(e) + '</li>'; }).join('') + '</ul></div>';
        var h = plain(c.h), hs = c.fr ? '<small class="hsub" dir="auto">' + esc(c.fr) + '</small>' : '';
        toc.push(['s-c' + i, h]);
        body += '<section class="lsec concept" id="s-c' + i + '"><h2><span class="cnum">' + (i + 1) + '</span><span>' + esc(h) + hs + '</span></h2>' + inner + '</section>';
      });
      if (x.rules && x.rules.length) body += sec('s-rules', LT('rules'), 'list', '<ul class="rules">' + x.rules.map(function (r) { return '<li>' + V(r) + '</li>'; }).join('') + '</ul>');
      if (x.glossary && x.glossary.length) body += sec('s-gloss', LT('glossary'), 'table', '<div class="tablewrap"><table class="t"><thead><tr><th>' + LT('term') + '</th><th>' + (fr ? 'بالعربية' : LT('trans')) + '</th><th>' + LT('def') + '</th></tr></thead><tbody>' +
        x.glossary.map(function (g) { return '<tr><td><b>' + esc(g[0]) + '</b></td><td dir="auto">' + esc(g[1]) + '</td><td>' + esc(g[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>');
      if (x.errors && x.errors.length && !(x.concepts || []).some(function (c) { return c.err && c.err.length; })) body += sec('s-err', LT('mistakes'), 'alert', '<ul>' + x.errors.map(function (e) { return '<li>' + V(e) + '</li>'; }).join('') + '</ul>', 'boxed err');
      if (x.summary && x.summary.length) body += sec('s-sum', LT('summary'), 'feather', '<ul class="sum">' + x.summary.map(function (s) { return '<li>' + V(s) + '</li>'; }).join('') + '</ul>' + (x.arSummary ? '<div class="arb" dir="rtl" lang="ar"><b>' + t('arSummary') + ':</b> ' + esc(x.arSummary) + '</div>' : ''), 'sumsec');
      if (TR.exOf(lv, id).length) toc.push(['s-ex', LT('exT')]);
      var prev = pos > 0 ? TR.lesson(lv, order[pos - 1]) : null, next = pos < order.length - 1 ? TR.lesson(lv, order[pos + 1]) : null;
      function nl(o, cls, lab) { return o ? '<a class="pn ' + cls + '" href="#/d/' + lv + '/' + o.id + '"><small>' + lab + '</small><b dir="auto">' + esc(o.lang === 'fr' ? plain(o.fr) : o.ar) + '</b></a>' : '<span></span>'; }
      var fs = TR.pref('fs') || '1';
      app.innerHTML = '<div class="progress" id="prog"><i></i></div><section class="page lesson-page">' +
        crumbs([[t('home'), '#/'], [TR.nm(l), '#/n/' + lv], [TR.nm(TR.SUBJECTS[sk]), '#/n/' + lv + '/' + sk], [title]]) +
        '<div class="lgrid"><article class="lesson' + (fr ? ' ltr' : '') + '" dir="' + (fr ? 'ltr' : 'rtl') + '" lang="' + (x.tl || x.lang) + '" style="--fs:' + fs + '">' +
        '<header class="lhead">' + TR.subjIcon(sk, 52) + '<div><span class="kick" dir="auto">' + (ch ? esc((fr ? TR.I18N.fr : TR.I18N.ar)['tri' + ch.tri]) + ' · ' + esc(ch.title) : '') + '</span><h1>' + esc(title) + '</h1>' + (sub ? '<p class="lsub" dir="auto">' + esc(sub) + '</p>' : '') + '</div></header>' +
        '<div class="ltools" dir="' + TR.dirOf(TR.lang) + '">' + (fr ? '<button class="chipbtn" id="arT" type="button" aria-pressed="false">' + icon('globe') + ' ' + t('arHelp') + '</button>' : '') +
        '<span class="fsz" role="group" aria-label="' + t('fontSize') + '"><button type="button" data-fs="-1" aria-label="A-">A−</button><button type="button" data-fs="1" aria-label="A+">A+</button></span></div>' +
        body + TR.practiceHTML(lv, x) + '<nav class="pnav" dir="' + TR.dirOf(TR.lang) + '">' + nl(prev, 'prev', t('prev')) + nl(next, 'next', t('next')) + '</nav></article>' +
        '<aside class="toc" dir="' + (fr ? 'ltr' : 'rtl') + '"><details open><summary>' + icon('list') + (fr ? 'Sommaire' : 'محتوى الدرس') + '</summary><ol>' + toc.map(function (s) { return '<li><a href="#' + s[0] + '" data-sec="' + s[0] + '">' + esc(s[1]) + '</a></li>'; }).join('') + '</ol></details></aside></div></section>';
      TR.retitle(); bindLesson(app); TR.bindPractice(app, lv, x);
    });
  });
  function bindLesson(app) {
    var art = TR.$('.lesson', app), ar = TR.$('#arT', app);
    if (ar) ar.onclick = function () { var on = art.classList.toggle('show-ar'); ar.setAttribute('aria-pressed', on); ar.innerHTML = icon('globe') + ' ' + (on ? t('arHide') : t('arHelp')); };
    TR.$$('[data-fs]', app).forEach(function (b) {
      b.onclick = function () { var v = Math.max(.9, Math.min(1.3, (parseFloat(TR.pref('fs')) || 1) + .1 * b.getAttribute('data-fs'))); v = Math.round(v * 10) / 10; TR.pref('fs', v); art.style.setProperty('--fs', v); };
    });
    TR.$$('.toc a', app).forEach(function (a) {
      a.onclick = function (e) { e.preventDefault(); var el = document.getElementById(a.getAttribute('data-sec')); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (innerWidth < 960) a.closest('details').open = false; };
    });
    if (innerWidth < 960) { var d = TR.$('.toc details', app); if (d) d.open = false; }
    var bar = TR.$('#prog i'), secs = TR.$$('.lsec', app), links = TR.$$('.toc a', app);
    function onScroll() {
      if (!bar || !document.body.contains(bar)) { window.removeEventListener('scroll', onScroll); return; }
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight; bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
      var cur = null; secs.forEach(function (s) { if (s.getBoundingClientRect().top < 140) cur = s.id; });
      links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-sec') === cur); });
    }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- search page ---------- */
  TR.route(/^\/search\/(.+)$/, function (app, q) {
    var r = TR.search(q);
    app.innerHTML = '<section class="page">' + crumbs([[t('home'), '#/'], [t('results')]]) + '<header class="phead"><div><h1>' + t('results') + ': «' + esc(q) + '»</h1><p class="muted">' + r.length + '</p></div></header>' +
      (r.length ? '<div class="reslist">' + r.slice(0, 60).map(resultRow).join('') + '</div>' : '<p class="note">' + t(q.length < 2 ? 'typeMore' : 'noResults') + '</p>') + '</section>';
  });

  /* ---------- about ---------- */
  TR.route(/^\/about$/, function (app) {
    var fr = TR.lang === 'fr';
    var srcs = TR.LEVELS.map(function (l) { return '<li><a href="' + TR.SRC.gobac + '/programme/' + l.gb + '" target="_blank" rel="noopener" dir="ltr">gobac.tn/programme/' + l.gb + '</a> — ' + esc(TR.nm(l)) + '</li>'; }).join('');
    app.innerHTML = '<section class="page prosepage">' + crumbs([[t('home'), '#/'], [t('aboutT')]]) + '<h1>' + t('aboutT') + '</h1>' + (fr ?
      '<p><b>Durus Revision</b> est une plateforme éducative tunisienne <b>gratuite</b>, développée par <b>Kosay Studio</b>. Elle réunit les cours de la 7ème, 8ème et 9ème année de base et de la 1ère année secondaire, classés par matière et par trimestre.</p>' +
      '<h2>Ce que contient chaque cours</h2><ul><li>Une explication détaillée et une version simplifiée (en dialecte tunisien).</li><li>Des exemples expliqués étape par étape, des tableaux et des schémas.</li><li>Les règles et définitions, le vocabulaire et un résumé.</li></ul>' +
      '<h2>Exercices, devoirs et jeux</h2><ul><li>Exercices interactifs à la fin de chaque cours, avec correction et explication.</li><li>Devoirs de contrôle et de synthèse par trimestre, chronométrés et corrigés automatiquement (note sur 20).</li><li>Tests blancs tirés au hasard, défi rapidité et cartes de révision.</li><li>Points, niveaux et succès pour suivre ta progression.</li></ul>' +
      '<h2>Avancement</h2><p>La <b>technologie</b> est complète pour les quatre niveaux (cours, exercices et devoirs). Les <b>mathématiques</b>, les <b>sciences physiques</b>, les <b>SVT</b>, l’<b>histoire-géographie</b> et l’<b>informatique</b> sont aussi complètes pour les quatre niveaux (cours et exercices). En <b>arabe</b>, <b>français</b> et <b>anglais</b>, les chapitres de langue (grammaire, conjugaison, méthodes d’écriture, prosodie, rhétorique) sont en ligne ; les chapitres liés aux textes du manuel (axes thématiques, oral, lecture d’œuvres) restent en préparation. Pour les autres matières, la liste officielle des chapitres est en ligne et les cours sont ajoutés progressivement. Un chapitre sans cours affiche « En préparation » : nous ne publions pas de cours incomplet.</p>' +
      '<h2>Sources du programme</h2><ul>' + srcs + '<li><a href="' + TR.SRC.mourajaa + '" target="_blank" rel="noopener" dir="ltr">college.mourajaa.com</a> — liste des matières du collège</li></ul><p class="note">' + icon('alert') + ' Ces sources ne donnent pas toujours le trimestre de chaque chapitre : quand il n’est pas confirmé, la répartition suit l’ordre du programme et peut varier selon les établissements.</p>' +
      '<h2>Vie privée</h2><p>Aucun compte, aucune publicité, aucun outil de suivi. Le site enregistre seulement sur ton appareil ta langue, le thème, la taille du texte et ta progression (points, cours terminés, notes). Rien n’est envoyé ailleurs ; tu peux tout effacer depuis « Ma progression ».</p>'
      :
      '<p><b>Durus Revision</b> منصّة تعليمية تونسية <b>مجانية</b> من تطوير <b>Kosay Studio</b>. تجمع دروس السابعة والثامنة والتاسعة أساسي والأولى ثانوي، مرتّبة حسب المادة والثلاثي.</p>' +
      '<h2>شنوّة فيه كل درس</h2><ul><li>شرح مفصّل، وتفسير مبسّط باللهجة التونسية.</li><li>أمثلة محلولة خطوة بخطوة، وجداول ورسومات.</li><li>القواعد والتعريفات، وجدول المصطلحات، وملخّص.</li></ul>' +
      '<h2>تمارين وفروض وألعاب</h2><ul><li>تمارين تفاعلية في آخر كل درس، مع الإصلاح والتفسير.</li><li>فروض مراقبة وفروض تأليفية لكل ثلاثي، بالوقت، تتصحّح وحدها (عدد على 20).</li><li>اختبارات تجريبية عشوائية، تحدّي السرعة، وبطاقات المراجعة.</li><li>نقاط ومستويات وإنجازات باش تتبّع تقدّمك.</li></ul>' +
      '<h2>تقدّم العمل</h2><p><b>التربية التكنولوجية</b> مكتملة للمستويات الأربعة (دروس وتمارين وفروض). و<b>الرياضيات</b> و<b>العلوم الفيزيائية</b> و<b>علوم الحياة والأرض</b> و<b>التاريخ والجغرافيا</b> و<b>الإعلامية</b> مكتملة زادة للمستويات الأربعة (دروس وتمارين). وفي <b>العربية</b> و<b>الفرنسية</b> و<b>الإنقليزية</b>: دروس اللغة (القواعد، الصرف، التصريف، منهجية الكتابة، العروض، البلاغة) منشورة، وفصول المحاور والتواصل الشفوي والمطالعة قيد الإعداد لأنّها مرتبطة بنصوص الكتاب المدرسي. في بقية المواد، قائمة الفصول الرسمية موجودة، والدروس تتزاد بالتدريج. الفصل اللي ما عندوش درس يظهر عليه «قيد الإعداد»: ما ننشروش دروس ناقصة.</p>' +
      '<h2>مصادر البرنامج</h2><ul>' + srcs + '<li><a href="' + TR.SRC.mourajaa + '" target="_blank" rel="noopener" dir="ltr">college.mourajaa.com</a> — قائمة مواد المرحلة الإعدادية</li></ul><p class="note">' + icon('alert') + ' المصادر هاذي ما تذكرش دائمًا الثلاثي متاع كل فصل. وقت اللي ما يكونش مؤكّد، التوزيع يتبع ترتيب البرنامج، وينجم يختلف شوية من مدرسة لأخرى.</p>' +
      '<h2>الخصوصية</h2><p>لا حساب، لا إشهار، لا أدوات تتبّع. الموقع يحفظ على جهازك فقط اللغة والوضع الليلي وحجم الخط وتقدّمك (النقاط، الدروس المكتملة، الأعداد). حتى حاجة ما تتبعث لبرّا، وتنجم تمسح الكل من صفحة «تقدّمي».</p>') + '</section>';
  });

  /* ---------- boot ---------- */
  document.documentElement.lang = TR.lang; document.documentElement.dir = TR.dirOf(TR.lang);
  TR.chrome(); TR.render();
})();
