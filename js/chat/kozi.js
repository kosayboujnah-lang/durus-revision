// Kozi, the official Kosay Studio mascot, as a live 2D head for the study assistant.
// The screen face is the same drawing as the mascot's 3D model (kozi-intro/src/engine/kozi.ts, drawKoziFace),
// so every expression looks exactly like in the videos. Animation runs only while the assistant is open.
const K = { NIGHT: '#0F0F12', HEAD: '#1B1C24', CREAM: '#FFF8E8', YELLOW: '#FFDA35', RED: '#FF4747' };

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); }
function starPath(ctx, cx, cy, R) {
  const k = R / 16, p = [[0, -16], [4, -4], [16, 0], [4, 4], [0, 16], [-4, 4], [-16, 0], [-4, -4]];
  ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(cx + x * k, cy + y * k) : ctx.moveTo(cx + x * k, cy + y * k))); ctx.closePath();
}
function heart(ctx, cx, cy, s) {
  ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.9);
  ctx.bezierCurveTo(cx - s * 1.4, cy - s * 0.1, cx - s * 0.7, cy - s * 1.2, cx, cy - s * 0.45);
  ctx.bezierCurveTo(cx + s * 0.7, cy - s * 1.2, cx + s * 1.4, cy - s * 0.1, cx, cy + s * 0.9); ctx.closePath();
}

/** Screen face in a 640x480 box (port of drawKoziFace). f: {expr, blink, lookX, lookY, talk, time} */
export function drawFace(ctx, f) {
  const W = 640, H = 480, { CREAM, YELLOW, RED, NIGHT } = K;
  ctx.save();
  ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.7);
  g.addColorStop(0, 'rgba(40,44,70,0.9)'); g.addColorStop(1, 'rgba(15,15,18,1)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,248,232,0.035)'; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);
  const lx = f.lookX * 34, ly = f.lookY * 26, eyeY = 205 + ly, eL = 215 + lx, eR = 425 + lx, bl = 1 - Math.min(1, f.blink);
  ctx.shadowColor = 'rgba(255,248,232,0.9)'; ctx.shadowBlur = 22;
  ctx.fillStyle = CREAM; ctx.strokeStyle = CREAM; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pill = (cx, cy, w, h) => { const hh = Math.max(10, h * bl); rr(ctx, cx - w / 2, cy - hh / 2, w, hh, w / 2); ctx.fill(); };
  const arc = (cx, cy, r, lw = 22) => { ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy + r * 0.45, r, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); };
  const mouthY = 345 + ly * 0.5, mx = 320 + lx * 0.5;
  const talkMouth = (base) => {
    const o = Math.max(base, f.talk);
    if (o < 0.15) { ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(mx, mouthY - 40, 62, Math.PI * 0.28, Math.PI * 0.72); ctx.stroke(); return; }
    const mh = 22 + 70 * o, top = mouthY - 26;
    ctx.beginPath(); ctx.moveTo(mx - 66, top); ctx.lineTo(mx + 66, top); ctx.bezierCurveTo(mx + 66, top + mh * 1.25, mx - 66, top + mh * 1.25, mx - 66, top); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.shadowBlur = 0; ctx.fillStyle = RED; ctx.beginPath(); ctx.ellipse(mx, top + mh * 0.98, 40, 12 + 16 * o, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.fillStyle = CREAM; ctx.shadowBlur = 22;
  };
  switch (f.expr) {
    case 'happy': arc(eL, eyeY, 50); arc(eR, eyeY, 50); talkMouth(f.talk > 0.15 ? 0 : 0.35); break;
    case 'laugh':
      ctx.lineWidth = 20;
      for (const [cx, d] of [[eL, 1], [eR, -1]]) { ctx.beginPath(); ctx.moveTo(cx - 36 * d, eyeY - 34); ctx.lineTo(cx + 30 * d, eyeY); ctx.lineTo(cx - 36 * d, eyeY + 34); ctx.stroke(); }
      talkMouth(0.85); break;
    case 'wow':
      ctx.lineWidth = 18;
      for (const cx of [eL, eR]) { ctx.beginPath(); ctx.arc(cx, eyeY, 52 * Math.max(0.2, bl), 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, eyeY, 18 * Math.max(0.2, bl), 0, Math.PI * 2); ctx.fill(); }
      ctx.beginPath(); ctx.ellipse(mx, mouthY + 6, 30 + 10 * f.talk, 38 + 14 * f.talk, 0, 0, Math.PI * 2); ctx.fill(); break;
    case 'wink': pill(eL, eyeY, 66, 112); arc(eR, eyeY, 46); talkMouth(0.3); break;
    case 'love': {
      ctx.fillStyle = RED; ctx.shadowColor = 'rgba(255,71,71,0.9)'; const s = 46 + Math.sin(f.time * 12) * 5;
      heart(ctx, eL, eyeY, s); ctx.fill(); heart(ctx, eR, eyeY, s); ctx.fill();
      ctx.fillStyle = CREAM; ctx.shadowColor = 'rgba(255,248,232,0.9)'; talkMouth(0.3); break;
    }
    case 'star':
      ctx.fillStyle = YELLOW; ctx.shadowColor = 'rgba(255,218,53,1)'; starPath(ctx, eL, eyeY, 66); ctx.fill(); starPath(ctx, eR, eyeY, 66); ctx.fill();
      ctx.fillStyle = CREAM; ctx.shadowColor = 'rgba(255,248,232,0.9)'; talkMouth(0.55); break;
    case 'think':
      pill(eL + 20, eyeY - 18, 60, 96); pill(eR + 20, eyeY - 18, 60, 96);
      ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(eL - 16, eyeY - 92); ctx.lineTo(eL + 50, eyeY - 80); ctx.stroke();
      if (f.talk > 0.15) talkMouth(0); else { ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(mx - 50, mouthY + 6); ctx.quadraticCurveTo(mx + 10, mouthY - 6, mx + 58, mouthY + 12); ctx.stroke(); }
      ctx.fillStyle = YELLOW; for (let i = 0; i < 3; i++) { ctx.globalAlpha = (Math.floor(f.time * 3) % 4) > i ? 1 : 0.25; ctx.beginPath(); ctx.arc(520 + i * 34, 90, 11, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1; break;
    case 'sleepy':
      ctx.lineWidth = 18; for (const cx of [eL, eR]) { ctx.beginPath(); ctx.moveTo(cx - 36, eyeY + 10); ctx.lineTo(cx + 36, eyeY + 10); ctx.stroke(); }
      ctx.beginPath(); ctx.ellipse(mx, mouthY + 10, 18, 12, 0, 0, Math.PI * 2); ctx.fill(); break;
    default: pill(eL, eyeY, 66, 112); pill(eR, eyeY, 66, 112); talkMouth(0);
  }
  ctx.shadowColor = 'rgba(255,71,71,1)'; ctx.shadowBlur = 18; ctx.fillStyle = RED; ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.arc(W - 62, H - 58, 17, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** Whole head (cream frame, screen, red ears, antenna with the yellow star) in a 200x200 box. */
function drawHead(ctx, f, bob) {
  ctx.clearRect(0, 0, 200, 200);
  ctx.save(); ctx.translate(100, 112 + bob); ctx.rotate(f.tilt || 0); ctx.translate(-100, -112);
  // antenna + star
  ctx.strokeStyle = K.HEAD; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(112, 44); ctx.quadraticCurveTo(118, 26 + Math.sin(f.time * 3) * 2, 130, 16); ctx.stroke();
  ctx.save(); ctx.translate(132, 14); ctx.rotate(Math.sin(f.time * 2.2) * 0.25); ctx.fillStyle = K.YELLOW; ctx.strokeStyle = '#7a5a00'; ctx.lineWidth = 2;
  starPath(ctx, 0, 0, 13); ctx.fill(); ctx.stroke(); ctx.restore();
  // ears
  ctx.fillStyle = K.RED; ctx.strokeStyle = K.HEAD; ctx.lineWidth = 3;
  rr(ctx, 10, 86, 18, 44, 7); ctx.fill(); ctx.stroke(); rr(ctx, 172, 86, 18, 44, 7); ctx.fill(); ctx.stroke();
  // frame
  ctx.fillStyle = K.HEAD; rr(ctx, 20, 42, 160, 136, 34); ctx.fill();
  ctx.fillStyle = K.CREAM; rr(ctx, 26, 46, 148, 126, 30); ctx.fill();
  // screen
  ctx.save(); rr(ctx, 38, 58, 124, 102, 20); ctx.clip(); ctx.translate(38, 58); ctx.scale(124 / 640, 102 / 480); drawFace(ctx, f); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.16)'; rr(ctx, 48, 64, 46, 9, 5); ctx.fill();
  ctx.restore();
}

/** Mount a live Kozi on a <canvas>. Returns controls: set({expr}), talk(level 0..1), start(), stop(). */
export function mountKozi(canvas) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 200 * dpr; canvas.height = 200 * dpr;
  const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
  const f = { expr: 'happy', blink: 0, lookX: 0, lookY: 0, talk: 0, time: 0, tilt: 0 };
  let target = 0, raf = 0, t0 = 0, nextBlink = 2, speaking = false, mood = 'happy';
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame(ts) {
    if (!t0) t0 = ts;
    f.time = (ts - t0) / 1000;
    // blink every few seconds
    if (f.time > nextBlink) { f.blink = Math.min(1, (f.time - nextBlink) * 10); if (f.time > nextBlink + 0.18) { f.blink = 0; nextBlink = f.time + 2.5 + Math.random() * 3; } }
    // mouth: follow the voice level, or a soft syllable rhythm when only "speaking" is known
    const want = speaking && target < 0 ? 0.35 + 0.35 * Math.abs(Math.sin(f.time * 11)) * Math.abs(Math.sin(f.time * 4.3)) : Math.max(0, target);
    f.talk += (want - f.talk) * 0.45;
    f.lookX = mood === 'think' ? 0.5 : Math.sin(f.time * 0.6) * 0.25; f.lookY = mood === 'think' ? -0.5 : 0;
    f.tilt = mood === 'think' ? -0.08 : mood === 'wave' ? Math.sin(f.time * 6) * 0.06 : Math.sin(f.time * 1.2) * 0.02;
    drawHead(ctx, f, reduce ? 0 : Math.sin(f.time * 2) * 2.5);
    raf = requestAnimationFrame(frame);
  }
  const api = {
    set(expr) { mood = expr; f.expr = expr === 'wave' ? 'happy' : expr; if (!raf) drawHead(ctx, f, 0); },
    talk(level) { target = level; speaking = level !== 0; },
    start() { if (!raf && !reduce) raf = requestAnimationFrame(frame); else if (reduce) drawHead(ctx, f, 0); },
    stop() { cancelAnimationFrame(raf); raf = 0; },
  };
  drawHead(ctx, f, 0);
  return api;
}
