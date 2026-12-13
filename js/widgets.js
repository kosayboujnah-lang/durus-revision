/* Techno Révision TN — interactive widgets: circuit simulator, 3D viewer + orthographic views,
   resistor calculator, unit converter, scale calculator, A-0 builder, assembly drawing */
(function () {
  var W = TR.widgets = {};
  var F = TR.fig;
  TR.inst = {}; // widget instances used by exercises: id -> {check(), reveal()}
  function after(fn) { setTimeout(fn, 0); }

  /* ======================= circuit simulator ======================= */
  W.circuitSim = function (mode) {
    mode = mode || 'basic';
    var id = 'sim' + TR.uid();
    var st = { k: false, flip: false, blown: false };
    function comps() {
      if (mode === 'led') return [
        { type: 'battery', side: 'left', pos: .5 },
        { type: st.k ? 'switchClosed' : 'switchOpen', side: 'top', pos: .3, label: 'K', cls: 'clk', act: 'k' },
        { type: 'resistor', side: 'top', pos: .72, label: 'R' },
        { type: 'led', side: 'right', pos: .5, label: st.flip ? 'D (مقلوب)' : 'D', on: st.k && !st.flip, labels: !st.flip, act: 'flip', cls: 'clk', flip: st.flip }];
      if (mode === 'fuse') return [
        { type: 'battery', side: 'left', pos: .5 },
        { type: st.blown ? 'switchOpen' : 'fuse', side: 'top', pos: .28, label: st.blown ? 'F (منصهرة)' : 'F' },
        { type: st.k ? 'switchClosed' : 'switchOpen', side: 'top', pos: .72, label: 'K', cls: 'clk', act: 'k' },
        { type: 'lamp', side: 'right', pos: .5, label: 'L', on: st.k && !st.blown }];
      return [
        { type: 'battery', side: 'left', pos: .5 },
        { type: st.k ? 'switchClosed' : 'switchOpen', side: 'top', pos: .5, label: 'K', cls: 'clk', act: 'k' },
        { type: 'lamp', side: 'right', pos: .5, label: 'L', on: st.k }];
    }
    function flowing() { if (!st.k) return false; if (mode === 'led') return !st.flip; if (mode === 'fuse') return !st.blown; return true; }
    function status() {
      if (mode === 'fuse' && st.blown) return ['bad', 'الصهيرة انصهرت ⇐ الدارة مفتوحة ⇐ لا يمرّ التيار. أصلح سبب القصر ثم عوّض الصهيرة بأخرى من نفس القيمة.'];
      if (!st.k) return ['warn', 'القاطع مفتوح ⇐ دارة مفتوحة ⇐ التيار لا يمرّ. (Circuit ouvert)'];
      if (mode === 'led' && st.flip) return ['warn', 'القاطع مغلق لكن الصمام مقلوب (المهبط جهة +) ⇐ الاتجاه المانع ⇐ لا يمرّ التيار.'];
      return ['ok', 'القاطع مغلق ⇐ دارة مغلقة ⇐ التيار يمرّ من + إلى − خارج المولّد ⇐ ' + (mode === 'led' ? 'LED يضيء.' : 'المصباح يضيء.') + ' (Circuit fermé)'];
    }
    function draw() {
      var root = document.getElementById(id); if (!root) return;
      var cs = comps();
      var svg = F.loop(cs, { w: 440, h: 250, flow: flowing(), wc: flowing() ? '#e8930c' : '#1d2433' });
      TR.$('.sv', root).innerHTML = svg;
      // tag clickable groups
      var gs = TR.$$('.sv g.clk', root);
      cs.filter(function (c) { return c.cls === 'clk'; }).forEach(function (c, i) { if (gs[i]) { gs[i].setAttribute('data-a', c.act); if (c.act === 'flip' && st.flip) { var bb = gs[i]; bb.setAttribute('transform', 'rotate(180 380 125)'); } } });
      var s = status();
      var stEl = TR.$('.status', root); stEl.className = 'status box ' + (s[0] === 'ok' ? 'memo' : s[0] === 'bad' ? 'err' : 'tip'); stEl.textContent = s[1];
      var kb = TR.$('[data-b=k]', root); if (kb) kb.textContent = st.k ? '🔌 افتح القاطع' : '🔌 أغلق القاطع';
    }
    after(function () {
      var root = document.getElementById(id); if (!root) return;
      root.addEventListener('click', function (e) {
        var g = e.target.closest('[data-a]'), b = e.target.closest('[data-b]');
        var a = g ? g.getAttribute('data-a') : b ? b.getAttribute('data-b') : null; if (!a) return;
        if (a === 'k') st.k = !st.k;
        if (a === 'flip') st.flip = !st.flip;
        if (a === 'short') { if (!st.k) { TR.toast('أغلق القاطع أوّلًا'); return; } st.blown = true; TR.toast('⚡ قصر دارة! تيار كبير جدًا…'); }
        if (a === 'repair') st.blown = false;
        draw();
      });
      draw();
    });
    var btns = '<button class="btn sm" data-b="k">🔌 أغلق القاطع</button>';
    if (mode === 'led') btns += '<button class="btn sm ghost" data-b="flip">🔄 اقلب الصمام LED</button>';
    if (mode === 'fuse') btns += '<button class="btn sm bad" data-b="short">⚡ أحدث قصر دارة</button><button class="btn sm ghost" data-b="repair">🔧 عوّض الصهيرة</button>';
    return '<div id="' + id + '" class="fig"><div class="small muted">' + TR.icon('zap') + ' محاكاة: اضغط على القاطع K في الرسم أو على الأزرار' + (mode === 'led' ? '، واضغط على الصمام لقلبه' : '') + '</div><div class="sv sim"></div><div class="row" style="justify-content:center;margin-top:8px">' + btns + '</div><div class="status box"></div></div>';
  };

  /* ======================= voxel shapes & views ======================= */
  var SH = W.shapes = {
    L: { n: 'Pièce en L', d: [4, 2, 3], f: function (x, y, z) { return z < 1 || x < 2; } },
    step: { n: 'Pièce en escalier', d: [3, 2, 3], f: function (x, y, z) { return z < 3 - x; } },
    T: { n: 'Pièce en T renversé', d: [5, 2, 3], f: function (x, y, z) { return z < 1 || (x >= 2 && x < 3); } },
    U: { n: 'Pièce en U (rainure)', d: [5, 2, 3], f: function (x, y, z) { return z < 1 || x < 1 || x >= 4; } }
  };
  function filled(s, x, y, z) { var d = s.d; if (x < 0 || y < 0 || z < 0 || x >= d[0] || y >= d[1] || z >= d[2]) return false; return !!s.f(x, y, z); }
  /* grid for a view: cells[r][c] = array of occupancy along viewing depth (nearest first) */
  function viewGrid(s, view) {
    var X = s.d[0], Y = s.d[1], Z = s.d[2], rows, cols, get;
    if (view === 'face') { cols = X; rows = Z; get = function (r, c) { var a = []; for (var y = 0; y < Y; y++) a.push(filled(s, c, y, Z - 1 - r)); return a; }; }
    else if (view === 'top') { cols = X; rows = Y; get = function (r, c) { var a = []; for (var z = Z - 1; z >= 0; z--) a.push(filled(s, c, Y - 1 - r, z)); return a; }; }
    else { cols = Y; rows = Z; get = function (r, c) { var a = []; for (var x = 0; x < X; x++) a.push(filled(s, x, Y - 1 - c, Z - 1 - r)); return a; }; }
    var g = []; for (var r = 0; r < rows; r++) { g[r] = []; for (var c = 0; c < cols; c++) g[r][c] = get(r, c); }
    return { rows: rows, cols: cols, g: g };
  }
  function fd(a) { if (!a) return -1; for (var i = 0; i < a.length; i++) if (a[i]) return i; return -1; }
  function same(a, b) { if (!a && !b) return true; a = a || []; b = b || []; var n = Math.max(a.length, b.length); for (var i = 0; i < n; i++) if (!!a[i] !== !!b[i]) return false; return true; }
  /* returns svg of an orthographic view; mirror flips horizontally (used for distractors) */
  W.viewSVG = function (shape, view, o) {
    o = o || {}; var s = SH[shape], G = viewGrid(s, view), u = o.u || 22, pad = 8;
    var Wd = G.cols * u + 2 * pad, Hd = G.rows * u + 2 * pad, vis = '', hid = '';
    function cell(r, c) { if (r < 0 || c < 0 || r >= G.rows || c >= G.cols) return null; return G.g[r][o.mirror ? G.cols - 1 - c : c]; }
    function seg(x1, y1, x2, y2, visible) { var l = '<line x1="' + (pad + x1 * u) + '" y1="' + (pad + y1 * u) + '" x2="' + (pad + x2 * u) + '" y2="' + (pad + y2 * u) + '"/>'; if (visible) vis += l; else hid += l; }
    for (var r = 0; r < G.rows; r++) for (var c = 0; c <= G.cols; c++) { var a = cell(r, c - 1), b = cell(r, c); if (fd(a) !== fd(b)) seg(c, r, c, r + 1, true); else if (!same(a, b)) seg(c, r, c, r + 1, false); }
    for (var c2 = 0; c2 < G.cols; c2++) for (var r2 = 0; r2 <= G.rows; r2++) { var a2 = cell(r2 - 1, c2), b2 = cell(r2, c2); if (fd(a2) !== fd(b2)) seg(c2, r2, c2 + 1, r2, true); else if (!same(a2, b2)) seg(c2, r2, c2 + 1, r2, false); }
    return '<svg viewBox="0 0 ' + Wd + ' ' + Hd + '" width="' + Wd + '" xmlns="http://www.w3.org/2000/svg"><g stroke="#4b5568" stroke-width="1.4" stroke-dasharray="5 3.5">' + hid + '</g><g stroke="#1d2433" stroke-width="3" stroke-linecap="round">' + vis + '</g></svg>';
  };
  W.viewKey = function (shape, view, mirror) { return W.viewSVG(shape, view, { mirror: mirror }); };

  /* 3D painter render of voxel shape */
  function render3d(s, yaw, pitch, size) {
    var X = s.d[0], Y = s.d[1], Z = s.d[2], cx = X / 2, cy = Y / 2, cz = Z / 2;
    var sc = (size || 300) / (Math.max(X, Y, Z) * 1.9), oxs = (size || 300) / 2, oys = (size || 300) * 0.52;
    var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    function P(x, y, z) { x -= cx; y -= cy; z -= cz; var X1 = x * cyw - y * syw, Y1 = x * syw + y * cyw; var Z2 = Y1 * sp + z * cp, Y2 = Y1 * cp - z * sp; return [oxs + X1 * sc, oys - Z2 * sc, Y2]; }
    function rotN(n) { var X1 = n[0] * cyw - n[1] * syw, Y1 = n[0] * syw + n[1] * cyw; return [X1, Y1 * cp - n[2] * sp, Y1 * sp + n[2] * cp]; } // [x, depth, up]
    var NORM = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    var faces = [];
    for (var x = 0; x < X; x++) for (var y = 0; y < Y; y++) for (var z = 0; z < Z; z++) {
      if (!filled(s, x, y, z)) continue;
      NORM.forEach(function (n) {
        if (filled(s, x + n[0], y + n[1], z + n[2])) return;
        var rn = rotN(n); if (rn[1] > -1e-6) return; // back-facing (depth axis points away)
        // face corners
        var ax = n[0] !== 0 ? 0 : n[1] !== 0 ? 1 : 2, o = [x, y, z]; o[ax] += n[ax] > 0 ? 1 : 0;
        var t1 = [0, 0, 0], t2 = [0, 0, 0], a1 = (ax + 1) % 3, a2 = (ax + 2) % 3; t1[a1] = 1; t2[a2] = 1;
        var c = [o, add(o, t1), add(add(o, t1), t2), add(o, t2)];
        var pts = c.map(function (q) { return P(q[0], q[1], q[2]); });
        var depth = (pts[0][2] + pts[1][2] + pts[2][2] + pts[3][2]) / 4;
        // feature edges
        var edges = '';
        [[0, 1, t2, -1], [1, 2, t1, 1], [2, 3, t2, 1], [3, 0, t1, -1]].forEach(function (e) {
          var dir = e[2].map(function (v) { return v * e[3]; });
          var nb = [x + dir[0], y + dir[1], z + dir[2]];
          var cont = filled(s, nb[0], nb[1], nb[2]) && !filled(s, nb[0] + n[0], nb[1] + n[1], nb[2] + n[2]);
          if (!cont) edges += 'M' + pts[e[0]][0].toFixed(1) + ' ' + pts[e[0]][1].toFixed(1) + 'L' + pts[e[1]][0].toFixed(1) + ' ' + pts[e[1]][1].toFixed(1);
        });
        var light = Math.max(0, -rn[1] * 0.45 + rn[2] * 0.4 + rn[0] * 0.15) ;
        var base = n[1] === -1 ? [207, 224, 255] : n[2] === 1 ? [236, 242, 255] : n[0] === -1 ? [182, 202, 240] : [196, 212, 245];
        var col = 'rgb(' + base.map(function (v) { return Math.round(Math.min(255, v * (0.82 + light * 0.3))); }).join(',') + ')';
        faces.push({ d: depth, poly: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), col: col, edges: edges });
      });
    }
    function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
    faces.sort(function (a, b) { return b.d - a.d; });
    var out = faces.map(function (f) { return '<polygon points="' + f.poly + '" fill="' + f.col + '" stroke="' + f.col + '" stroke-width="0.6"/>' + (f.edges ? '<path d="' + f.edges + '" stroke="#1d2433" stroke-width="2.2" stroke-linecap="round" fill="none"/>' : ''); }).join('');
    // direction-of-view arrows legend
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="100%" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  W.viewer3d = function (shape) {
    shape = SH[shape] ? shape : 'L'; var s = SH[shape];
    var id = 'v3' + TR.uid(), yaw = 0.62, pitch = 0.42, anim = null;
    function draw() { var r = document.getElementById(id); if (!r) return; TR.$('.stage', r).innerHTML = render3d(s, yaw, pitch, 320); }
    function goTo(y2, p2) {
      cancelAnimationFrame(anim); var y0 = yaw, p0 = pitch, t0 = performance.now();
      (function step(t) { var k = Math.min(1, (t - t0) / 450); k = k * (2 - k); yaw = y0 + (y2 - y0) * k; pitch = p0 + (p2 - p0) * k; draw(); if (k < 1) anim = requestAnimationFrame(step); })(t0);
    }
    after(function () {
      var r = document.getElementById(id); if (!r) return; var stage = TR.$('.stage', r), drag = null;
      stage.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY, yaw, pitch]; stage.setPointerCapture(e.pointerId); });
      stage.addEventListener('pointermove', function (e) { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) * 0.01; pitch = Math.max(-1.55, Math.min(1.57, drag[3] + (e.clientY - drag[1]) * 0.01)); draw(); });
      stage.addEventListener('pointerup', function () { drag = null; });
      stage.addEventListener('pointercancel', function () { drag = null; });
      r.addEventListener('click', function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return; var v = b.getAttribute('data-v');
        if (v === 'face') goTo(0, 0); else if (v === 'top') goTo(0, Math.PI / 2); else if (v === 'left') goTo(Math.PI / 2, 0); else goTo(0.62, 0.42);
        TR.$$('.v', r).forEach(function (el) { el.style.outline = el.getAttribute('data-vv') === v ? '3px solid #e8930c' : ''; });
      });
      draw();
    });
    var vb = function (v, ar, fr) { return '<div class="v" data-vv="' + v + '" style="border-radius:8px;padding:4px">' + W.viewSVG(shape, v, { u: 16 }) + '<div>' + ar + ' — <span class="fr">' + fr + '</span></div></div>'; };
    return '<div id="' + id + '" class="fig"><div class="small muted">' + TR.icon('cube') + ' اسحب الجسم لتدويره، أو اختر اتجاه النظر — <span class="fr">' + s.n + '</span></div>' +
      '<div class="viewer"><div><div class="stage">' + '</div><div class="row" style="justify-content:center;margin-top:8px">' +
      '<button class="btn sm" data-v="face">من الأمام · Face</button><button class="btn sm" data-v="top">من الأعلى · Dessus</button><button class="btn sm" data-v="left">من اليسار · Gauche</button><button class="btn sm ghost" data-v="iso">3D</button></div></div>' +
      '<div><div class="views">' + vb('face', 'من الأمام', 'Vue de face') + vb('left', 'من اليسار', 'Vue de gauche') + vb('top', 'من الأعلى', 'Vue de dessus') + '<div class="v small" style="font-weight:600;color:#5d6779;align-self:center">الترتيب الأوروبي:<br>الأعلى تحت، اليسار على اليمين.<br><span style="color:#2f6fed">— trait fort : vu<br>- - - interrompu : caché</span></div></div></div></div></div>';
  };

  W.viewer3dStatic = function (shape) {
    var s = SH[shape] || SH.L;
    return '<div class="small muted">' + TR.icon('cube') + ' الجسم بالمنظور: الوجه الأمامي (Face) هو الظاهر على اليمين، والوجه الأيسر (Gauche) على اليسار</div><div class="stage" style="cursor:default">' + render3d(s, 0.62, 0.42, 260) + '</div>';
  };
  /* ======================= resistor colour calculator ======================= */
  W.resCalc = function () {
    var id = 'rc' + TR.uid();
    function sel(i, def, mult) {
      var h = '<select class="in" data-i="' + i + '">';
      F.COLORS.forEach(function (c, k) { h += '<option value="' + k + '"' + (k === def ? ' selected' : '') + '>' + c[0] + ' (' + k + ')</option>'; });
      if (i === 3) h = '<select class="in" data-i="3"><option value="gold" selected>ذهبي ±5%</option><option value="silver">فضّي ±10%</option></select>';
      return h + (i === 3 ? '' : '</select>');
    }
    function upd() {
      var r = document.getElementById(id); if (!r) return; var v = TR.$$('select', r).map(function (s) { return s.value; });
      var a = +v[0], b = +v[1], m = +v[2], val = (a * 10 + b) * Math.pow(10, m);
      var txt = val >= 1e6 ? TR.round2(val / 1e6) + ' MΩ' : val >= 1000 ? TR.round2(val / 1000) + ' kΩ' : val + ' Ω';
      TR.$('.rv', r).innerHTML = F.resistor([a, b, m, v[3]], { nums: 1 });
      TR.$('.rr', r).innerHTML = '<b>R = ' + (a * 10 + b) + ' × 10<sup>' + m + '</sup> = ' + val.toLocaleString('fr-FR') + ' Ω = ' + txt.replace('.', ',') + '</b> ' + (v[3] === 'gold' ? '±5%' : '±10%') + '<div class="small muted">«' + a + '» ثم «' + b + '» ثم نضيف ' + m + ' صفر/أصفار.</div>';
    }
    after(function () { var r = document.getElementById(id); if (!r) return; r.addEventListener('change', upd); upd(); });
    return '<div id="' + id + '" class="fig"><div class="row" style="justify-content:center">' + ['الحلقة 1', 'الحلقة 2', 'الحلقة 3 (المضاعف)', 'الحلقة 4'].map(function (l, i) { return '<label class="small">' + l + '<br>' + sel(i, [2, 2, 1][i]) + '</label>'; }).join('') + '</div><div class="rv"></div><div class="rr" style="font-size:1.1rem;direction:ltr"></div></div>';
  };

  /* ======================= unit converter ======================= */
  W.convTable = function () {
    var id = 'cv' + TR.uid();
    var Q = { 'التوتّر (V)': { mV: 1e-3, V: 1, kV: 1e3 }, 'شدّة التيار (A)': { mA: 1e-3, A: 1 }, 'المقاومة (Ω)': { 'Ω': 1, 'kΩ': 1e3, 'MΩ': 1e6 }, 'الطول (m)': { mm: 1e-3, cm: 1e-2, m: 1, km: 1e3 } };
    function opts(q) { return Object.keys(Q[q]).map(function (u) { return '<option>' + u + '</option>'; }).join(''); }
    function upd(changedQ) {
      var r = document.getElementById(id); if (!r) return; var q = TR.$('[data-q]', r).value;
      if (changedQ) { TR.$('[data-f]', r).innerHTML = opts(q); TR.$('[data-t]', r).innerHTML = opts(q); TR.$('[data-t]', r).selectedIndex = 1; }
      var v = TR.parseNum(TR.$('[data-v]', r).value), f = TR.$('[data-f]', r).value, t = TR.$('[data-t]', r).value;
      if (isNaN(v)) { TR.$('.res', r).textContent = 'اكتب عددًا'; return; }
      var k = Q[q][f] / Q[q][t], res = v * k;
      var rule = k > 1 ? 'من وحدة كبيرة إلى صغيرة ⇐ نضرب في ' + TR.round2(k).toLocaleString('fr-FR') : k < 1 ? 'من وحدة صغيرة إلى كبيرة ⇐ نقسم على ' + TR.round2(1 / k).toLocaleString('fr-FR') : 'نفس الوحدة';
      TR.$('.res', r).innerHTML = '<b style="direction:ltr;display:inline-block">' + String(v).replace('.', ',') + ' ' + f + ' = ' + String(parseFloat(res.toPrecision(10))).replace('.', ',') + ' ' + t + '</b><div class="small muted">' + rule + '</div>';
    }
    after(function () { var r = document.getElementById(id); if (!r) return; r.addEventListener('input', function (e) { upd(e.target.hasAttribute('data-q')); }); r.addEventListener('change', function (e) { upd(e.target.hasAttribute('data-q')); }); upd(true); });
    return '<div id="' + id + '" class="fig" style="text-align:start"><b>' + TR.icon('refresh') + ' محوّل الوحدات</b><div class="row" style="margin-top:8px"><select class="in" data-q>' + Object.keys(Q).map(function (q) { return '<option>' + q + '</option>'; }).join('') + '</select><input class="in" data-v value="350" inputmode="decimal" style="width:7em"><select class="in" data-f></select><span>⇐</span><select class="in" data-t></select></div><div class="res box" style="margin-top:8px"></div></div>';
  };

  /* ======================= scale calculator ======================= */
  W.scaleCalc = function () {
    var id = 'sc' + TR.uid();
    function upd() {
      var r = document.getElementById(id); if (!r) return;
      var real = TR.parseNum(TR.$('[data-r]', r).value), e = TR.$('[data-e]', r).value.split(':').map(Number);
      if (isNaN(real)) { TR.$('.res', r).textContent = '—'; return; }
      var d = real * e[0] / e[1];
      TR.$('.res', r).innerHTML = '<b>Dessin = réel × ' + e[0] + '/' + e[1] + ' = ' + String(TR.round2(d)).replace('.', ',') + ' mm</b> — ' + (e[0] < e[1] ? 'réduction (تصغير)' : e[0] > e[1] ? 'agrandissement (تكبير)' : 'grandeur nature') + '<br><span class="small">La cote écrite reste <b>' + String(real).replace('.', ',') + '</b> (dimension réelle).</span>';
    }
    after(function () { var r = document.getElementById(id); if (!r) return; r.addEventListener('input', upd); r.addEventListener('change', upd); upd(); });
    return '<div id="' + id + '" class="fig frb"><b>Calculateur d’échelle</b><div class="row" style="margin-top:8px">Dimension réelle (mm) <input class="in" data-r value="80" inputmode="decimal" style="width:6em"> Échelle <select class="in" data-e><option>1:1</option><option selected>1:2</option><option>1:5</option><option>2:1</option><option>5:1</option></select></div><div class="res box"></div></div>';
  };

  /* ======================= assembly drawing (étau) ======================= */
  F.assembly = function () {
    var I = '#1d2433', b = '';
    var hatch = '<defs><pattern id="hx" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#4b5568" stroke-width="1"/></pattern></defs>';
    b += '<g class="hot" data-part="p1"><path d="M40 150 H440 V200 H40 Z M40 60 H100 V150 H40 Z M400 70 H440 V150 H400 Z" fill="#e6eeff" stroke="' + I + '" stroke-width="2.5"/><path d="M40 150 H440 V200 H40 Z" fill="url(#hx)" opacity=".35"/></g>';
    b += '<g class="hot" data-part="p2"><rect x="100" y="60" width="30" height="90" fill="#fde8c8" stroke="' + I + '" stroke-width="2.5"/></g>';
    b += '<g class="hot" data-part="p3"><rect x="250" y="60" width="60" height="90" fill="#dff3ea" stroke="' + I + '" stroke-width="2.5"/></g>';
    b += '<g class="hot" data-part="p4"><rect x="310" y="96" width="200" height="14" fill="#efe8fd" stroke="' + I + '" stroke-width="2"/><rect x="505" y="60" width="10" height="86" rx="4" fill="#efe8fd" stroke="' + I + '" stroke-width="2"/></g>';
    b += '<line x1="300" y1="103" x2="520" y2="103" stroke="#4b5568" stroke-width="1" stroke-dasharray="14 4 2 4"/>';
    [[1, 70, 180, 70, 240], [2, 115, 100, 150, 20], [3, 280, 80, 280, 20], [4, 460, 103, 460, 30]].forEach(function (r) {
      b += '<line x1="' + r[1] + '" y1="' + r[2] + '" x2="' + r[3] + '" y2="' + r[4] + '" stroke="' + I + '" stroke-width="1"/><circle cx="' + r[1] + '" cy="' + r[2] + '" r="3" fill="' + I + '"/>';
      b += '<circle cx="' + r[3] + '" cy="' + (r[4] + (r[4] > 200 ? 12 : -2)) + '" r="13" fill="#fff" stroke="' + I + '" stroke-width="1.5"/><text x="' + r[3] + '" y="' + (r[4] + (r[4] > 200 ? 17 : 3)) + '" text-anchor="middle" font-size="14" font-weight="700">' + r[0] + '</text>';
    });
    return '<svg viewBox="0 0 540 270" width="540" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,Segoe UI,sans-serif" direction="ltr">' + hatch + b + '<text x="270" y="265" text-anchor="middle" font-size="12" fill="#2f6fed" font-weight="700">Étau de serrage — dessin d’ensemble simplifié (vue de face)</text></svg>';
  };
  F.assemblyParts = {
    p1: ['Corps (rep 1)', 'Corps', 'Pièce principale en fonte (EN-GJL-250) : supporte les autres pièces.'],
    p2: ['Mors fixe (rep 2)', 'Mors fixe', 'Mâchoire fixe en acier S235 : la pièce à serrer s’appuie contre lui.'],
    p3: ['Mors mobile (rep 3)', 'Mors mobile', 'Mâchoire mobile en acier S235 : poussée par la vis, elle serre la pièce.'],
    p4: ['Vis de manœuvre (rep 4)', 'Vis de manœuvre', 'En acier C35 : en tournant la poignée, elle déplace le mors mobile.']
  };
  TR.FIGS.assembly = function () { return F.explore(F.assembly(), F.assemblyParts); };
  TR.FIGS.scaleCalc = function () { return W.scaleCalc(); };

})();
