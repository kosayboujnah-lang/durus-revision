/* Techno Révision TN — SVG figures (all drawn in code, no external images) */
(function () {
  var F = TR.fig = {};
  var INK = '#1d2433', THIN = '#4b5568', BLUE = '#2f6fed', FILL = '#e6eeff';
  function svg(w, h, body, extra) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,Segoe UI,Tahoma,sans-serif" ' + (extra || '') + '>' + body + '</svg>'; }
  function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 13) + '" text-anchor="' + (o.a || 'middle') + '" fill="' + (o.c || INK) + '"' + (o.b ? ' font-weight="700"' : '') + (o.ltr ? ' direction="ltr"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, o) { o = o || {}; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (o.c || INK) + '" stroke-width="' + (o.w || 2) + '"' + (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + ' stroke-linecap="round"/>'; }
  F.wrap = function (s, cap) { return '<div class="fig">' + s + (cap ? '<div class="cap">' + cap + '</div>' : '') + '</div>'; };
  var arrowDef = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + INK + '"/></marker><marker id="ahb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + BLUE + '"/></marker></defs>';
  F.arrowDef = arrowDef;

  /* ---------- electrical symbols (horizontal, centred on cx,cy, length 60) ---------- */
  F.sym = function (type, cx, cy, vertical, o) {
    o = o || {}; var g = '', L = cx - 30, R = cx + 30, c = o.c || INK;
    function l(a, b, d, e, w) { return ln(a, b, d, e, { c: c, w: w || 2 }); }
    switch (type) {
      case 'battery': // + long thin, - short thick
        g = l(L, cy, cx - 5, cy) + l(cx + 5, cy, R, cy) + l(cx - 5, cy - 16, cx - 5, cy + 16) + l(cx + 5, cy - 8, cx + 5, cy + 8, 5) + t(cx - 14, cy - 10, '+', { fs: 14, b: 1, c: c }) + t(cx + 16, cy - 10, '−', { fs: 14, b: 1, c: c }); break;
      case 'lamp':
        g = l(L, cy, cx - 13, cy) + l(cx + 13, cy, R, cy) + '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + (o.on ? '#ffe27a' : '#fff') + '" stroke="' + c + '" stroke-width="2"/>' + l(cx - 9, cy - 9, cx + 9, cy + 9) + l(cx - 9, cy + 9, cx + 9, cy - 9); break;
      case 'switchOpen':
        g = l(L, cy, cx - 14, cy) + l(cx + 14, cy, R, cy) + '<circle cx="' + (cx - 14) + '" cy="' + cy + '" r="2.5" fill="' + c + '"/>' + l(cx - 14, cy, cx + 12, cy - 14); break;
      case 'switchClosed':
        g = l(L, cy, cx - 14, cy) + l(cx + 14, cy, R, cy) + '<circle cx="' + (cx - 14) + '" cy="' + cy + '" r="2.5" fill="' + c + '"/>' + l(cx - 14, cy, cx + 14, cy - 2); break;
      case 'push':
        g = l(L, cy, cx - 14, cy) + l(cx + 14, cy, R, cy) + l(cx - 14, cy, cx - 14, cy - 6) + l(cx + 14, cy, cx + 14, cy - 6) + l(cx - 16, cy - 10, cx + 16, cy - 10) + l(cx, cy - 10, cx, cy - 22) + l(cx - 6, cy - 22, cx + 6, cy - 22); break;
      case 'resistor':
        g = l(L, cy, cx - 18, cy) + l(cx + 18, cy, R, cy) + '<rect x="' + (cx - 18) + '" y="' + (cy - 7) + '" width="36" height="14" fill="#fff" stroke="' + c + '" stroke-width="2"/>'; break;
      case 'fuse':
        g = l(L, cy, cx - 18, cy) + l(cx + 18, cy, R, cy) + '<rect x="' + (cx - 18) + '" y="' + (cy - 7) + '" width="36" height="14" fill="#fff" stroke="' + c + '" stroke-width="2"/>' + l(cx - 18, cy, cx + 18, cy, 1.5); break;
      case 'diode': case 'led': // anode left, cathode right (current flows left -> right)
        g = l(L, cy, cx - 9, cy) + l(cx + 9, cy, R, cy) + '<path d="M' + (cx - 9) + ' ' + (cy - 10) + 'L' + (cx + 9) + ' ' + cy + 'L' + (cx - 9) + ' ' + (cy + 10) + 'Z" fill="' + (o.on ? '#ff6b6b' : '#fff') + '" stroke="' + c + '" stroke-width="2"/>' + l(cx + 9, cy - 10, cx + 9, cy + 10);
        if (type === 'led') g += ln(cx - 1, cy - 13, cx + 7, cy - 23, { c: c, w: 1.5 }) + ln(cx + 6, cy - 11, cx + 14, cy - 21, { c: c, w: 1.5 }) + '<path d="M' + (cx + 7) + ' ' + (cy - 23) + 'l-5 1 3 3z M' + (cx + 14) + ' ' + (cy - 21) + 'l-5 1 3 3z" fill="' + c + '"/>';
        if (o.labels) g += t(cx - 16, cy + 26, 'A', { fs: 12, b: 1, c: BLUE }) + t(cx + 16, cy + 26, 'K', { fs: 12, b: 1, c: BLUE });
        break;
      case 'motor':
        g = l(L, cy, cx - 14, cy) + l(cx + 14, cy, R, cy) + '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="#fff" stroke="' + c + '" stroke-width="2"/>' + t(cx, cy + 5, 'M', { fs: 14, b: 1, c: c }); break;
      case 'buzzer':
        g = l(L, cy, cx - 12, cy) + l(cx + 12, cy, R, cy) + '<path d="M' + (cx - 12) + ' ' + (cy) + 'v-12 h24 v12" fill="none" stroke="' + c + '" stroke-width="2"/><path d="M' + (cx - 12) + ' ' + (cy - 12) + 'a12 12 0 0 1 24 0" fill="#fff" stroke="' + c + '" stroke-width="2"/>'; break;
      case 'wire':
        g = l(L, cy, R, cy); break;
    }
    if (vertical) g = '<g transform="rotate(90 ' + cx + ' ' + cy + ')">' + g + '</g>';
    return '<g' + (o.id ? ' id="' + o.id + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + '>' + g + '</g>';
  };
  /* a rectangular loop circuit with components placed on its sides */
  F.loop = function (comps, o) {
    o = o || {}; var W = o.w || 420, H = o.h || 240, x0 = 60, y0 = 50, x1 = W - 60, y1 = H - 50, out = '';
    var sides = { top: [x0, y0, x1, y0], bottom: [x0, y1, x1, y1], left: [x0, y0, x0, y1], right: [x1, y0, x1, y1] };
    Object.keys(sides).forEach(function (sd) {
      var s = sides[sd], horiz = s[1] === s[3], len = horiz ? s[2] - s[0] : s[3] - s[1];
      var cs = comps.filter(function (c) { return c.side === sd; }).map(function (c) { return s[horiz ? 0 : 1] + c.pos * len; }).sort(function (a, b) { return a - b; });
      var cur = horiz ? s[0] : s[1];
      cs.forEach(function (p) { out += horiz ? ln(cur, s[1], p - 30, s[1], { c: o.wc || INK, cls: o.flow ? 'flow' : '' }) : ln(s[0], cur, s[0], p - 30, { c: o.wc || INK, cls: o.flow ? 'flow' : '' }); cur = p + 30; });
      var end = horiz ? s[2] : s[3];
      out += horiz ? ln(cur, s[1], end, s[1], { c: o.wc || INK, cls: o.flow ? 'flow' : '' }) : ln(s[0], cur, s[0], end, { c: o.wc || INK, cls: o.flow ? 'flow' : '' });
    });
    comps.forEach(function (c) {
      var s = sides[c.side], horiz = s[1] === s[3], len = horiz ? s[2] - s[0] : s[3] - s[1];
      var cx = horiz ? s[0] + c.pos * len : s[0], cy = horiz ? s[1] : s[1] + c.pos * len;
      out += F.sym(c.type, cx, cy, !horiz, c);
      if (c.label) { out += horiz ? t(cx, cy + (c.side === 'top' ? -24 : 36), c.label, { fs: 13, b: 1, c: BLUE }) : t(cx + (c.side === 'left' ? -40 : 44), cy + 5, c.label, { fs: 13, b: 1, c: BLUE }); }
    });
    return svg(W, H, arrowDef + out);
  };

  /* table of symbols */
  F.symbolsTable = function (lang) {
    var rows = [['battery', 'مولّد (بطارية / عمود)', 'Pile / générateur'], ['lamp', 'مصباح', 'Lampe'], ['switchOpen', 'قاطع مفتوح', 'Interrupteur ouvert'], ['switchClosed', 'قاطع مغلق', 'Interrupteur fermé'], ['push', 'زر ضاغط', 'Bouton poussoir'], ['resistor', 'مقاومة', 'Résistance'], ['diode', 'صمام ثنائي', 'Diode'], ['led', 'صمام ثنائي مشعّ', 'DEL / LED'], ['fuse', 'صهيرة', 'Fusible'], ['motor', 'محرّك', 'Moteur']];
    var h = '<div class="tablewrap"><table class="t"><tr><th>الرمز</th><th>الاسم بالعربية</th><th>Nom en français</th></tr>';
    rows.forEach(function (r) { h += '<tr><td style="text-align:center;background:#fff">' + svg(110, 50, F.sym(r[0], 55, 30)) + '</td><td>' + r[1] + '</td><td><span class="fr">' + r[2] + '</span></td></tr>'; });
    return h + '</table></div>';
  };

  /* ---------- resistor colour code ---------- */
  F.COLORS = [['أسود', 'noir', '#111'], ['بنّي', 'marron', '#7b4a24'], ['أحمر', 'rouge', '#d62828'], ['برتقالي', 'orange', '#f28c28'], ['أصفر', 'jaune', '#f4d03f'], ['أخضر', 'vert', '#2e9e49'], ['أزرق', 'bleu', '#2f5fd6'], ['بنفسجي', 'violet', '#8e44ad'], ['رمادي', 'gris', '#8d939b'], ['أبيض', 'blanc', '#f7f7f7']];
  F.GOLD = '#c9a227'; F.SILVER = '#b8bec6';
  F.resistor = function (bands, o) { // bands: array of colour hex or index numbers; last may be 'gold'/'silver'
    o = o || {}; var W = o.w || 260, H = 90, body = '';
    body += ln(10, 45, 60, 45, { c: '#888', w: 4 }) + ln(W - 60, 45, W - 10, 45, { c: '#888', w: 4 });
    body += '<rect x="60" y="22" width="' + (W - 120) + '" height="46" rx="20" fill="#e9d3a6" stroke="#9c7b45" stroke-width="2"/>';
    var xs = [86, 112, 138, W - 90];
    bands.forEach(function (b, i) {
      var col = b === 'gold' ? F.GOLD : b === 'silver' ? F.SILVER : typeof b === 'number' ? F.COLORS[b][2] : b;
      if (b === '?') col = '#fff';
      body += '<rect x="' + (xs[i] - 7) + '" y="22" width="14" height="46" fill="' + col + '" stroke="#555" stroke-width="1"/>';
      if (b === '?') body += t(xs[i], 52, '?', { fs: 16, b: 1 });
      if (o.nums) body += t(xs[i], 86, String(i + 1), { fs: 11, c: THIN });
    });
    return svg(W, H, body);
  };
  F.colorTable = function () {
    var h = '<div class="tablewrap"><table class="t" style="max-width:640px;margin:auto"><tr><th>اللون</th><th>Couleur</th><th>الحلقة 1<br>(رقم)</th><th>الحلقة 2<br>(رقم)</th><th>الحلقة 3<br>(عدد الأصفار / المضاعف)</th></tr>';
    F.COLORS.forEach(function (c, i) { h += '<tr><td><span style="display:inline-block;width:18px;height:18px;border-radius:4px;vertical-align:middle;border:1px solid #999;background:' + c[2] + '"></span> ' + c[0] + '</td><td><span class="fr">' + c[1] + '</span></td><td>' + i + '</td><td>' + i + '</td><td>' + (i === 0 ? 'لا شيء (×1)' : i + ' أصفار (×10<sup>' + i + '</sup>)') + '</td></tr>'; });
    h += '<tr><td colspan="5"><b>الحلقة 4 (التفاوت / الدقة – tolérance):</b> ذهبي <span class="fr">or</span> = ±5% ، فضي <span class="fr">argent</span> = ±10% ، بنّي = ±1% ، أحمر = ±2%</td></tr></table></div>';
    return h;
  };

  /* ---------- need-expression tool (أداة التعبير عن الحاجة / bête à cornes) ---------- */
  F.bete = function (o) {
    o = o || {}; var b = '';
    var u = o.user == null ? '' : o.user, m = o.matter == null ? '' : o.matter, g = o.goal == null ? '' : o.goal;
    var fr = o.fr;
    var Q1 = fr ? 'À qui rend-il service ?' : 'لمن يقدّم الخدمة؟', Q2 = fr ? 'Sur quoi agit-il ?' : 'على ماذا يؤثّر؟', Q3 = fr ? 'Dans quel but ?' : 'لأيّ هدف؟';
    // RTL convention used in Tunisian 7ème: user ellipse at right, matter at left
    var ux = fr ? 120 : 400, mx = fr ? 400 : 120;
    b += '<ellipse cx="' + ux + '" cy="60" rx="95" ry="30" fill="#ffe1c2" stroke="' + INK + '" stroke-width="2"/>';
    b += '<ellipse cx="' + mx + '" cy="60" rx="95" ry="30" fill="#ffe1c2" stroke="' + INK + '" stroke-width="2"/>';
    b += t(ux, 22, Q1, { fs: 13, b: 1 }) + t(mx, 22, Q2, { fs: 13, b: 1 });
    b += t(ux, 66, u || '……………', { fs: 14, b: 1, c: u ? BLUE : '#888' }) + t(mx, 66, m || '……………', { fs: 14, b: 1, c: m ? BLUE : '#888' });
    b += '<path d="M' + (ux + (fr ? 40 : -40)) + ' 88 Q 260 200 ' + (mx + (fr ? -40 : 40)) + ' 88" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    b += '<circle cx="260" cy="150" r="50" fill="#fbe0cf" stroke="' + INK + '" stroke-width="2"/>' + t(260, 140, fr ? 'Produit' : 'المنتج', { fs: 13 }) + t(260, 162, o.product || '', { fs: 14, b: 1 });
    b += ln(260, 200, 260, 238, { w: 2 }).replace('/>', ' marker-end="url(#ah)"/>');
    b += '<rect x="130" y="242" width="260" height="46" rx="6" fill="#ffd9b3" stroke="' + INK + '" stroke-width="2"/>' + t(260, 260, Q3, { fs: 12, b: 1 }) + t(260, 280, g || '……………', { fs: 13, b: 1, c: g ? BLUE : '#888' });
    return svg(520, 300, arrowDef + b);
  };

  /* ---------- line types ---------- */
  F.lines = function (lang) {
    var fr = lang === 'fr';
    var rows = fr ? [
      ['Trait continu fort', 'Arêtes et contours vus', {}, 3.2],
      ['Trait continu fin', 'Lignes de cote, lignes d\'attache, hachures', {}, 1.2],
      ['Trait interrompu fin', 'Arêtes et contours cachés', { d: '10 6' }, 1.4],
      ['Trait mixte fin', 'Axes et plans de symétrie', { d: '22 5 3 5' }, 1.2]
    ] : [
      ['خط متواصل غليظ', 'الحروف (الحواف) والمحيطات المرئية', {}, 3.2],
      ['خط متواصل رقيق', 'خطوط الأبعاد وخطوط الامتداد والتهشير', {}, 1.2],
      ['خط متقطع رقيق', 'الحروف (الحواف) والمحيطات المخفية', { d: '10 6' }, 1.4],
      ['خط مختلط رقيق', 'المحاور ومستويات التناظر', { d: '22 5 3 5' }, 1.2]
    ];
    var b = '';
    rows.forEach(function (r, i) {
      var y = 34 + i * 58;
      b += ln(fr ? 20 : 400, y, fr ? 200 : 580, y, { w: r[3], d: r[2].d });
      b += t(fr ? 220 : 380, y - 4, r[0], { fs: 15, b: 1, a: fr ? 'start' : 'end' }) + t(fr ? 220 : 380, y + 17, r[1], { fs: 12, c: THIN, a: fr ? 'start' : 'end' });
    });
    return svg(600, 240, b);
  };

  /* ---------- European view layout ---------- */
  F.viewLayout = function (lang) {
    var fr = lang === 'fr', b = '';
    function box(x, y, l1, l2, col) { return '<rect x="' + x + '" y="' + y + '" width="130" height="80" rx="6" fill="' + (col || FILL) + '" stroke="' + INK + '" stroke-width="2"/>' + t(x + 65, y + 38, l1, { fs: 13, b: 1 }) + t(x + 65, y + 58, l2, { fs: 11, c: THIN }); }
    b += box(195, 30, fr ? 'Vue de face' : 'المنظر من الأمام', fr ? '(vue principale)' : 'Vue de face', '#cfe0ff');
    b += box(370, 30, fr ? 'Vue de gauche' : 'المنظر من اليسار', fr ? 'à DROITE de la face' : 'Vue de gauche');
    b += box(20, 30, fr ? 'Vue de droite' : 'المنظر من اليمين', fr ? 'à GAUCHE de la face' : 'Vue de droite');
    b += box(195, 150, fr ? 'Vue de dessus' : 'المنظر من الأعلى', fr ? 'SOUS la face' : 'Vue de dessus');
    b += ln(260, 110, 260, 150, { c: THIN, w: 1, d: '4 4' }) + ln(325, 70, 370, 70, { c: THIN, w: 1, d: '4 4' }) + ln(150, 70, 195, 70, { c: THIN, w: 1, d: '4 4' });
    b += t(260, 258, fr ? 'Disposition européenne des vues (méthode utilisée en Tunisie)' : 'الترتيب الأوروبي للمناظر (Méthode européenne)', { fs: 12, c: BLUE, b: 1 });
    return svg(520, 270, b);
  };

  /* ---------- perspective cavalière of an L block ---------- */
  F.cavaliere = function (o) {
    o = o || {}; var k = 0.5, a = Math.PI / 4, s = 40;
    function P(x, y, z) { return [80 + x * s + y * s * k * Math.cos(a), 220 - z * s - y * s * k * Math.sin(a)]; }
    // L-shape: base 4x? depth 3, height: left part 3, right part 1
    var pts = { A: [0, 0, 0], B: [4, 0, 0], C: [4, 0, 1], D: [2, 0, 1], E: [2, 0, 3], G: [0, 0, 3] };
    function poly(arr, fill) { return '<polygon points="' + arr.map(function (p) { var q = P(p[0], p[1], p[2]); return q[0] + ',' + q[1]; }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>'; }
    var d = 3, b = '';
    b += poly([[0, 0, 3], [2, 0, 3], [2, d, 3], [0, d, 3]], '#dfe8fb');        // top of tall part
    b += poly([[2, 0, 1], [4, 0, 1], [4, d, 1], [2, d, 1]], '#dfe8fb');        // top of low part
    b += poly([[2, 0, 1], [2, 0, 3], [2, d, 3], [2, d, 1]], '#c4d4f5');        // step wall
    b += poly([[4, 0, 0], [4, d, 0], [4, d, 1], [4, 0, 1]], '#b5c7ee');        // right side
    b += poly([[0, 0, 0], [4, 0, 0], [4, 0, 1], [2, 0, 1], [2, 0, 3], [0, 0, 3]], '#eef3ff'); // front face
    // hidden edges
    var h1 = P(0, d, 0), h2 = P(4, d, 0), h3 = P(0, d, 3), h0 = P(0, 0, 0);
    b += ln(h1[0], h1[1], h2[0], h2[1], { w: 1.4, d: '7 5', c: THIN }) + ln(h1[0], h1[1], h3[0], h3[1], { w: 1.4, d: '7 5', c: THIN }) + ln(h0[0], h0[1], h1[0], h1[1], { w: 1.4, d: '7 5', c: THIN });
    var q = P(4, 0, 0), r = P(4, d, 0);
    b += t((q[0] + r[0]) / 2 + 30, (q[1] + r[1]) / 2 + 8, '45°', { fs: 12, c: BLUE, b: 1 });
    b += t(250, 245, o.fr ? 'Perspective cavalière : fuyantes à 45°, coefficient de réduction k = 0,5' : 'المنظور الفارس: خطوط العمق مائلة بزاوية 45° وتُختصر إلى النصف (k = 0,5)', { fs: 12, c: BLUE, b: 1 });
    return svg(500, 255, b);
  };

  /* ---------- actigram A-0 ---------- */
  F.actigram = function (o) {
    o = o || {}; var b = arrowDef, L = function (s, ph) { return s == null ? (ph || '…………') : s; };
    var bx = 210, by = 90, bw = 230, bh = 110;
    b += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    b += t(bx + bw / 2, by + 50, L(o.fn, 'Fonction globale'), { fs: 15, b: 1, c: o.fn ? BLUE : INK });
    b += t(bx + bw - 22, by + bh - 8, 'A-0', { fs: 12, b: 1 });
    // MOE
    b += ln(30, by + 55, bx, by + 55, { w: 2.2 }).replace('/>', ' marker-end="url(#ah)"/>') + t(105, by + 45, L(o.moe, 'MOE'), { fs: 13, b: 1, c: o.moe ? BLUE : INK });
    // MOS
    b += ln(bx + bw, by + 45, bx + bw + 180, by + 45, { w: 2.2 }).replace('/>', ' marker-end="url(#ah)"/>') + t(bx + bw + 90, by + 35, L(o.mos, 'MOS'), { fs: 13, b: 1, c: o.mos ? BLUE : INK });
    // secondary outputs
    b += ln(bx + bw, by + 85, bx + bw + 180, by + 85, { w: 1.6 }).replace('/>', ' marker-end="url(#ah)"/>') + t(bx + bw + 90, by + 105, L(o.ss, 'Sorties secondaires'), { fs: 11, c: o.ss ? BLUE : THIN });
    // control data
    var ctrl = o.ctrl || ['W', 'C', 'R', 'E'];
    ctrl.forEach(function (c, i) { var x = bx + 40 + i * 50; b += ln(x, 30, x, by, { w: 1.8 }).replace('/>', ' marker-end="url(#ah)"/>') + t(x, 24, c, { fs: 13, b: 1 }); });
    if (o.ctrlLabel !== false) b += t(bx + bw / 2, 12, 'Données de contrôle', { fs: 11, c: THIN });
    // processor
    b += ln(bx + bw / 2, by + bh + 50, bx + bw / 2, by + bh, { w: 2 }).replace('/>', ' marker-end="url(#ah)"/>') + t(bx + bw / 2, by + bh + 66, L(o.proc, 'Processeur (support)'), { fs: 13, b: 1, c: o.proc ? BLUE : INK });
    return svg(650, 280, b, 'direction="ltr"');
  };

  /* ---------- system & boundary ---------- */
  F.frontiere = function () {
    var b = arrowDef;
    b += '<rect x="170" y="40" width="260" height="150" rx="16" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="10 7"/>' + t(300, 32, 'Frontière d\'étude (limite du système)', { fs: 12, b: 1, c: BLUE });
    b += '<rect x="215" y="80" width="170" height="70" rx="10" fill="' + FILL + '" stroke="' + INK + '" stroke-width="2"/>' + t(300, 112, 'Système technique', { fs: 14, b: 1 }) + t(300, 132, '(ex : presse-agrumes)', { fs: 11, c: THIN });
    b += ln(30, 115, 215, 115, { w: 2 }).replace('/>', ' marker-end="url(#ah)"/>') + t(100, 105, 'MOE : oranges', { fs: 12, b: 1 });
    b += ln(385, 105, 570, 105, { w: 2 }).replace('/>', ' marker-end="url(#ah)"/>') + t(480, 95, 'MOS : jus + écorces', { fs: 12, b: 1 });
    b += t(300, 220, 'Utilisateur, énergie, milieu extérieur = ce qui est HORS de la frontière', { fs: 12, c: THIN });
    return svg(600, 235, b, 'direction="ltr"');
  };

  /* ---------- cotation ---------- */
  F.cotation = function () {
    var b = arrowDef;
    b += '<rect x="120" y="70" width="240" height="120" fill="#eef3ff" stroke="' + INK + '" stroke-width="3"/>';
    b += '<circle cx="240" cy="130" r="25" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ln(205, 130, 275, 130, { w: 1, d: '14 4 2 4', c: THIN }) + ln(240, 95, 240, 165, { w: 1, d: '14 4 2 4', c: THIN });
    // horizontal dimension 60
    b += ln(120, 190, 120, 232, { w: 1, c: THIN }) + ln(360, 190, 360, 232, { w: 1, c: THIN });
    b += '<line x1="122" y1="225" x2="358" y2="225" stroke="' + INK + '" stroke-width="1.2" marker-start="url(#ah)" marker-end="url(#ah)"/>' + t(240, 219, '60', { fs: 15, b: 1 });
    // vertical dimension 30
    b += ln(360, 70, 402, 70, { w: 1, c: THIN }) + ln(360, 190, 402, 190, { w: 1, c: THIN });
    b += '<line x1="395" y1="72" x2="395" y2="188" stroke="' + INK + '" stroke-width="1.2" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="388" y="134" font-size="15" font-weight="700" text-anchor="middle" transform="rotate(-90 388 134)">30</text>';
    // diameter
    b += '<line x1="258" y1="112" x2="300" y2="60" stroke="' + INK + '" stroke-width="1.2" marker-start="url(#ah)"/>' + ln(300, 60, 340, 60, { w: 1.2 }) + t(320, 55, 'Ø20', { fs: 14, b: 1 });
    // callouts
    b += t(470, 228, 'ligne de cote', { fs: 12, c: BLUE, b: 1 }) + ln(420, 224, 360, 226, { w: 1, c: BLUE });
    b += t(60, 214, 'ligne d\'attache', { fs: 12, c: BLUE, b: 1 }) + ln(85, 205, 118, 205, { w: 1, c: BLUE });
    b += t(240, 260, 'cote = 60 (mm, sans unité)', { fs: 12, c: BLUE, b: 1 });
    return svg(540, 270, b, 'direction="ltr"');
  };

  /* ---------- cartouche + nomenclature (HTML) ---------- */
  F.cartouche = function (o) {
    o = o || {};
    var n = '<div class="tablewrap frb"><table class="t" style="max-width:640px;margin:auto">';
    (o.rows || [[4, 1, 'Vis de manœuvre', 'C35', ''], [3, 1, 'Mors mobile', 'S235', ''], [2, 1, 'Mors fixe', 'S235', ''], [1, 1, 'Corps', 'EN-GJL-250', 'Fonte']]).forEach(function (r) { n += '<tr><td>' + r.join('</td><td>') + '</td></tr>'; });
    n += '<tr><th>Rep</th><th>Nb</th><th>Désignation</th><th>Matière</th><th>Observation</th></tr>';
    n += '<tr><td colspan="2">Échelle : ' + (o.ech || '1:1') + '</td><td colspan="2" style="text-align:center"><b style="font-size:1.1em">' + (o.title || 'ÉTAU DE SERRAGE') + '</b></td><td>Format A4</td></tr>';
    n += '<tr><td colspan="2">Nom : ……</td><td colspan="2">Lycée ……… — Classe 1ère S</td><td>Date : ……</td></tr>';
    n += '</table></div>';
    return n;
  };

  /* ---------- multimeter (explorable) ---------- */
  F.multimeter = function (o) {
    o = o || {}; var b = '';
    b += '<rect x="20" y="10" width="200" height="300" rx="22" fill="#f3c623" stroke="#8a6d00" stroke-width="2"/>';
    b += '<g class="hot" data-part="display"><rect x="45" y="30" width="150" height="56" rx="6" fill="#cfe3c8" stroke="#333" stroke-width="2"/><text x="120" y="70" text-anchor="middle" font-size="30" font-family="monospace" fill="#222">' + (o.val || '3.70') + '</text></g>';
    b += '<g class="hot" data-part="selector"><circle cx="120" cy="170" r="52" fill="#333"/><circle cx="120" cy="170" r="22" fill="#555"/><rect x="116" y="118" width="8" height="40" rx="3" fill="#eee" transform="rotate(' + (o.rot == null ? -40 : o.rot) + ' 120 170)"/></g>';
    var zones = [['V⎓', 60, 128], ['V~', 180, 128], ['A', 190, 196], ['Ω', 50, 196], ['•)))', 120, 240]];
    zones.forEach(function (z) { b += t(z[1], z[2], z[0], { fs: 14, b: 1, c: '#222', ltr: 1 }); });
    b += '<g class="hot" data-part="com"><circle cx="70" cy="280" r="11" fill="#111"/><text x="70" y="303" text-anchor="middle" font-size="11" font-weight="700">COM</text></g>';
    b += '<g class="hot" data-part="vohm"><circle cx="120" cy="280" r="11" fill="#d62828"/><text x="120" y="303" text-anchor="middle" font-size="11" font-weight="700">VΩ</text></g>';
    b += '<g class="hot" data-part="amp"><circle cx="170" cy="280" r="11" fill="#d62828"/><text x="170" y="303" text-anchor="middle" font-size="11" font-weight="700">A</text></g>';
    return svg(240, 320, b, 'direction="ltr"');
  };

  /* ---------- flashlight cutaway (explorable) ---------- */
  F.flashlight = function () {
    var b = '';
    b += '<g class="hot" data-part="body"><rect x="120" y="60" width="330" height="80" rx="14" fill="#cfd8e6" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="reflector"><path d="M450 40 L530 20 L530 180 L450 160 Z" fill="#e5e9f0" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="glass"><rect x="530" y="20" width="10" height="160" fill="#bfe6ff" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="lamp"><circle cx="472" cy="100" r="14" fill="#fff3a6" stroke="' + INK + '" stroke-width="2"/><rect x="452" y="94" width="10" height="12" fill="#999"/></g>';
    b += '<g class="hot" data-part="battery"><rect x="190" y="75" width="110" height="50" rx="6" fill="#4caf50" stroke="' + INK + '" stroke-width="2"/><rect x="300" y="88" width="8" height="24" fill="#888"/><rect x="315" y="75" width="110" height="50" rx="6" fill="#4caf50" stroke="' + INK + '" stroke-width="2"/><rect x="425" y="88" width="8" height="24" fill="#888"/><text x="245" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">1,5 V</text><text x="370" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">1,5 V</text></g>';
    b += '<g class="hot" data-part="spring"><path d="M130 100 l8 -14 l8 28 l8 -28 l8 28 l8 -28 l8 28 l8 -14" fill="none" stroke="#555" stroke-width="2.5"/></g>';
    b += '<g class="hot" data-part="switch"><rect x="260" y="44" width="50" height="18" rx="6" fill="#d62828" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="cap"><rect x="100" y="66" width="22" height="68" rx="6" fill="#9fb0c8" stroke="' + INK + '" stroke-width="2"/></g>';
    return svg(560, 200, b, 'direction="ltr"');
  };
  F.flashlightParts = {
    body: ['الغلاف (الجسم)', 'Corps', 'يحمي المكوّنات الداخلية ويسمح بمسك المصباح بسهولة.'],
    reflector: ['العاكس', 'Réflecteur', 'سطح لامع يعكس الضوء ويجمّعه في اتجاه واحد لتكون الإنارة أقوى.'],
    glass: ['الزجاج الواقي', 'Verre de protection', 'يحمي المصباح والعاكس من الغبار والصدمات ويترك الضوء يمرّ.'],
    lamp: ['المصباح (أو الصمام المشعّ LED)', 'Lampe / LED', 'المستقبل: يحوّل الطاقة الكهربائية إلى ضوء.'],
    battery: ['البطاريات (المولّد)', 'Piles', 'المولّد: تعطي الطاقة الكهربائية للدارة. بطاريتان 1,5 V على التوالي = 3 V.'],
    spring: ['النابض', 'Ressort', 'يضغط على البطاريات لتبقى متلامسة ويضمن مرور التيار.'],
    switch: ['القاطع', 'Interrupteur', 'عنصر التحكّم: يفتح الدارة أو يغلقها لإطفاء المصباح أو تشغيله.'],
    cap: ['الغطاء الخلفي', 'Bouchon', 'يُفتح لتغيير البطاريات.']
  };
  F.multimeterParts = {
    display: ['الشاشة', 'Afficheur', 'تعرض القيمة المقيسة (مثلًا 3.70 فولط).'],
    selector: ['المبدّل الدوّار (اختيار العيار)', 'Sélecteur / calibre', 'نختار به نوع القيس (V، A، Ω، اختبار الصوت) والعيار المناسب: أكبر من القيمة المنتظرة وأقربها إليها.'],
    com: ['المدخل COM', 'Borne COM', 'المدخل المشترك: يُربط به السلك الأسود دائمًا.'],
    vohm: ['المدخل VΩ', 'Borne V/Ω', 'يُربط به السلك الأحمر لقيس التوتر (الجهد) أو المقاومة أو اختبار الاستمرارية.'],
    amp: ['المدخل A', 'Borne A', 'يُربط به السلك الأحمر لقيس شدّة التيار فقط (الجهاز يُركّب على التوالي).']
  };

  /* ---------- otoscope (explorable) ---------- */
  F.otoscope = function () {
    var b = '';
    b += '<g class="hot" data-part="speculum"><path d="M60 70 L170 52 L170 108 L60 90 Z" fill="#e9eef6" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="head"><rect x="170" y="40" width="90" height="80" rx="12" fill="#3b4252" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="lens"><rect x="258" y="50" width="16" height="60" rx="5" fill="#bfe6ff" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="led"><circle cx="190" cy="80" r="9" fill="#fff59d" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="handle"><rect x="190" y="120" width="54" height="170" rx="12" fill="#2b2f38" stroke="' + INK + '" stroke-width="2"/><rect x="200" y="160" width="34" height="110" rx="6" fill="#4caf50" opacity=".85"/><text x="217" y="222" text-anchor="middle" font-size="11" fill="#fff" transform="rotate(-90 217 222)">3,7 V</text></g>';
    b += '<g class="hot" data-part="switch"><rect x="242" y="135" width="12" height="26" rx="3" fill="#d62828" stroke="' + INK + '" stroke-width="1.5"/></g>';
    b += '<g class="hot" data-part="res"><rect x="207" y="128" width="20" height="10" rx="3" fill="#e9d3a6" stroke="#555"/></g>';
    return svg(320, 300, b, 'direction="ltr"');
  };
  F.otoscopeParts = {
    speculum: ['القمع (الخارجي القابل للتغيير)', 'Spéculum', 'يدخل في قناة الأذن ويوجّه الضوء والنظر. يُغيَّر لكل مريض للنظافة.'],
    head: ['الرأس', 'Tête', 'يحمل العدسة والصمام المشعّ.'],
    lens: ['عدسة التكبير', 'Lentille grossissante', 'تكبّر صورة قناة الأذن وطبلة الأذن ليراها الطبيب بوضوح.'],
    led: ['الصمام الثنائي المشعّ LED', 'DEL', 'يُنير داخل الأذن (يحوّل الطاقة الكهربائية إلى ضوء).'],
    handle: ['المقبض + البطارية', 'Manche + batterie', 'يُمسك به الطبيب، وبداخله البطارية (3,7 V) التي تغذّي الدارة.'],
    switch: ['القاطع', 'Interrupteur', 'يشغّل الإنارة أو يطفئها.'],
    res: ['المقاومة الكهربائية', 'Résistance', 'تحدّ من شدّة التيار لحماية الصمام المشعّ من التلف.']
  };

  /* ---------- simple fan (explorable) ---------- */
  F.fan = function () {
    var b = '';
    b += '<g class="hot" data-part="grille"><circle cx="150" cy="110" r="90" fill="none" stroke="#7b8494" stroke-width="3"/><circle cx="150" cy="110" r="60" fill="none" stroke="#b0b7c3" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="blades"><path d="M150 110 C 130 50, 180 40, 160 100 Z M150 110 C 210 100, 220 150, 160 125 Z M150 110 C 120 170, 80 140, 135 115 Z" fill="#7fb2ff" stroke="' + INK + '" stroke-width="1.5"/></g>';
    b += '<g class="hot" data-part="motor"><circle cx="150" cy="110" r="16" fill="#555" stroke="' + INK + '" stroke-width="2"/></g>';
    b += '<g class="hot" data-part="stand"><rect x="142" y="200" width="16" height="60" fill="#9aa3b2" stroke="' + INK + '" stroke-width="1.5"/><rect x="90" y="258" width="120" height="16" rx="6" fill="#6b7280" stroke="' + INK + '" stroke-width="1.5"/></g>';
    b += '<g class="hot" data-part="buttons"><rect x="105" y="262" width="14" height="9" fill="#d62828"/><rect x="123" y="262" width="14" height="9" fill="#f4d03f"/><rect x="163" y="262" width="14" height="9" fill="#2e9e49"/></g>';
    b += '<g class="hot" data-part="plug"><path d="M210 266 C 250 266, 250 230, 280 230" fill="none" stroke="#333" stroke-width="3"/><rect x="278" y="222" width="18" height="16" rx="3" fill="#222"/></g>';
    return svg(310, 285, b, 'direction="ltr"');
  };
  F.fanParts = {
    grille: ['الشبكة الواقية', 'Grille', 'تحمي اليد من الشفرات الدوّارة (عنصر سلامة).'],
    blades: ['المروحة (الشفرات)', 'Hélice / pales', 'تدفع الهواء فتُحدث تيارًا هوائيًا منعشًا.'],
    motor: ['المحرّك الكهربائي', 'Moteur', 'يحوّل الطاقة الكهربائية إلى حركة دوران.'],
    stand: ['الحامل والقاعدة', 'Pied et socle', 'يحمل المروحة ويضمن توازنها.'],
    buttons: ['أزرار التحكّم', 'Boutons de commande', 'لتشغيل المروحة واختيار السرعة (عنصر تحكّم).'],
    plug: ['السلك والقابس', 'Câble et fiche', 'يوصل الطاقة الكهربائية من المأخذ (220 V) إلى المروحة.']
  };

  /* explorable figure wrapper: click part -> show name + function */
  F.explore = function (svgStr, parts, fr) {
    var id = 'ex' + TR.uid();
    setTimeout(function () {
      var root = document.getElementById(id); if (!root) return;
      root.addEventListener('click', function (e) {
        var g = e.target.closest('[data-part]'); if (!g) return;
        TR.$$('.hot', root).forEach(function (h) { h.classList.remove('on'); }); g.classList.add('on');
        var p = parts[g.getAttribute('data-part')]; if (!p) return;
        TR.$('.info', root).innerHTML = '<h4 style="margin:0">' + p[0] + ' — <span class="fr">' + p[1] + '</span></h4><p style="margin:.3em 0 0">' + p[2] + '</p>';
      });
    }, 0);
    return '<div id="' + id + '" class="fig"><div class="small muted">' + TR.icon('target') + ' اضغط على أي جزء من الرسم لمعرفة اسمه ووظيفته</div>' + svgStr + '<div class="info box" style="text-align:start">👆 اختر جزءًا…</div></div>';
  };

  /* simple bar chart for stats */
  F.bars = function (items) { // [{label, v(0..100)}]
    var h = '<div style="display:grid;gap:8px">';
    items.forEach(function (it) { var col = it.v >= 70 ? 'var(--acc)' : it.v >= 40 ? 'var(--warn)' : 'var(--bad)'; h += '<div><div class="row small" style="justify-content:space-between"><span>' + it.label + '</span><b>' + it.v + '%</b></div><div class="bar"><i style="width:' + it.v + '%;background:' + col + '"></i></div></div>'; });
    return h + '</div>';
  };

  /* resolve figure tokens inside content: {{fig:name|arg}} */
  F.expand = function (html) {
    return String(html || '').replace(/\{\{fig:([a-zA-Z0-9]+)(?:\|([^}]*))?\}\}/g, function (m, name, arg) {
      try { var fn = TR.FIGS[name]; return fn ? fn(arg) : m; } catch (e) { console.error(e); return ''; }
    });
  };
})();

/* named figures usable from lesson text with {{fig:name}} */
TR.FIGS = {
  symbols: function () { return TR.fig.wrap(TR.fig.symbolsTable(), 'الرموز الكهربائية المقنّنة'); },
  circuitOpen: function () { return TR.fig.wrap(TR.fig.loop([{ type: 'battery', side: 'left', pos: .5, vertical: true }, { type: 'switchOpen', side: 'top', pos: .5, label: 'K' }, { type: 'lamp', side: 'right', pos: .5, label: 'L' }]), 'دارة مفتوحة: القاطع مفتوح ⇐ التيار لا يمرّ ⇐ المصباح مطفأ'); },
  circuitClosed: function () { return TR.fig.wrap(TR.fig.loop([{ type: 'battery', side: 'left', pos: .5 }, { type: 'switchClosed', side: 'top', pos: .5, label: 'K' }, { type: 'lamp', side: 'right', pos: .5, label: 'L', on: true }]), 'دارة مغلقة: القاطع مغلق ⇐ التيار يمرّ ⇐ المصباح مضيء'); },
  circuitFuse: function () { return TR.fig.wrap(TR.fig.loop([{ type: 'battery', side: 'left', pos: .5 }, { type: 'fuse', side: 'top', pos: .3, label: 'F' }, { type: 'switchClosed', side: 'top', pos: .72, label: 'K' }, { type: 'lamp', side: 'right', pos: .5, label: 'L', on: true }]), 'دارة محميّة بصهيرة F'); },
  ledCircuit: function () { return TR.fig.wrap(TR.fig.loop([{ type: 'battery', side: 'left', pos: .5 }, { type: 'switchClosed', side: 'top', pos: .3, label: 'K' }, { type: 'resistor', side: 'top', pos: .72, label: 'R' }, { type: 'led', side: 'right', pos: .5, label: 'D', on: true, labels: true }], { w: 440 }), 'دارة منظار الأذن: بطارية + قاطع + مقاومة حامية + صمام مشعّ (A: المصعد، K: المهبط)'); },
  diodeSym: function () { return TR.fig.wrap('<svg viewBox="0 0 300 80" width="300">' + TR.fig.sym('diode', 75, 45, false, { labels: true }) + TR.fig.sym('led', 225, 45, false, { labels: true }) + '<text x="75" y="76" font-size="12" text-anchor="middle">صمام ثنائي</text><text x="225" y="76" font-size="12" text-anchor="middle">صمام ثنائي مشعّ (LED)</text></svg>', 'A = المصعد (Anode) ، K = المهبط (Cathode) — السهم يشير إلى اتجاه مرور التيار'); },
  colorTable: function () { return TR.fig.colorTable(); },
  res220: function () { return TR.fig.wrap(TR.fig.resistor([2, 2, 1, 'gold'], { nums: 1 }), 'أحمر – أحمر – بنّي – ذهبي = 220 Ω ±5%'); },
  res10k: function () { return TR.fig.wrap(TR.fig.resistor([1, 0, 3, 'silver'], { nums: 1 }), 'بنّي – أسود – برتقالي – فضي = 10 kΩ ±10%'); },
  beteOto: function () { return TR.fig.wrap(TR.fig.bete({ product: 'منظار الأذن', user: 'الطبيب', matter: 'أذن المريض', goal: 'فحص الأذن ورؤية داخلها بوضوح' }), 'أداة التعبير عن الحاجة لمنظار الأذن'); },
  beteLamp: function () { return TR.fig.wrap(TR.fig.bete({ product: 'المصباح اليدوي', user: 'المستعمل', matter: 'الظلام (المحيط)', goal: 'الإنارة في الظلام' }), 'أداة التعبير عن الحاجة للمصباح اليدوي'); },
  beteEmpty: function () { return TR.fig.wrap(TR.fig.bete({ product: '؟' }), 'أداة التعبير عن الحاجة: ثلاثة أسئلة'); },
  lines: function () { return TR.fig.wrap(TR.fig.lines('ar'), 'أنواع الخطوط في الرسم التقني'); },
  linesFr: function () { return TR.fig.wrap(TR.fig.lines('fr'), 'Les principaux types de traits'); },
  viewLayout: function () { return TR.fig.wrap(TR.fig.viewLayout('ar')); },
  viewLayoutFr: function () { return TR.fig.wrap(TR.fig.viewLayout('fr')); },
  cavaliere: function () { return TR.fig.wrap(TR.fig.cavaliere({})); },
  cavaliereFr: function () { return TR.fig.wrap(TR.fig.cavaliere({ fr: 1 })); },
  actigram: function () { return TR.fig.wrap(TR.fig.actigram({}), 'Actigramme de niveau A-0 (modèle général)'); },
  actiOrange: function () { return TR.fig.wrap(TR.fig.actigram({ fn: 'Extraire le jus', moe: 'Oranges', mos: 'Jus + écorces', ss: 'Bruit, pépins', proc: 'Presse-agrumes', ctrl: ['We', 'C', 'R', 'E'] }), 'Actigramme A-0 du presse-agrumes électrique'); },
  actiWash: function () { return TR.fig.wrap(TR.fig.actigram({ fn: 'Laver le linge', moe: 'Linge sale', mos: 'Linge propre', ss: 'Eau sale, bruit', proc: 'Machine à laver', ctrl: ['We', 'C', 'R', 'E'] }), 'Actigramme A-0 de la machine à laver'); },
  frontiere: function () { return TR.fig.wrap(TR.fig.frontiere()); },
  cotation: function () { return TR.fig.wrap(TR.fig.cotation(), 'Éléments d\'une cotation'); },
  cartouche: function () { return TR.fig.cartouche({}); },
  flashExplore: function () { return TR.fig.explore(TR.fig.flashlight(), TR.fig.flashlightParts); },
  otoExplore: function () { return TR.fig.explore(TR.fig.otoscope(), TR.fig.otoscopeParts); },
  fanExplore: function () { return TR.fig.explore(TR.fig.fan(), TR.fig.fanParts); },
  multiExplore: function () { return TR.fig.explore(TR.fig.multimeter({}), TR.fig.multimeterParts); },
  sim: function (a) { return TR.widgets.circuitSim(a); },
  viewer: function (a) { return TR.widgets.viewer3d(a); },
  resCalc: function () { return TR.widgets.resCalc(); },
  convTable: function () { return TR.widgets.convTable(); }
};
