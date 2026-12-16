/* Study assistant launcher (Kozi, Kosay Studio). Tiny: the assistant itself (js/chat/chat.js + css/chat.css)
   loads only when a student opens it, so the lessons stay as fast as before and keep working offline. */
(function () {
  var TR = window.TR || {}, V = TR.VERSION || '1', mod = null, btn;
  function fr() { return document.documentElement.lang === 'fr'; }
  function css() {
    if (document.getElementById('kz-css')) return;
    var l = document.createElement('link'); l.id = 'kz-css'; l.rel = 'stylesheet'; l.href = '/css/chat.css?v=' + V; document.head.appendChild(l);
  }
  function open() {
    css();
    btn.setAttribute('aria-busy', 'true');
    (mod || (mod = import('/js/chat/chat.js?v=' + V))).then(function (m) { btn.removeAttribute('aria-busy'); m.open(btn); })
      .catch(function (e) { mod = null; btn.removeAttribute('aria-busy'); console.warn('[assistant]', e); if (TR.toast) TR.toast(fr() ? 'Pas de connexion Internet. Reconnecte-toi pour utiliser l’assistant d’étude.' : 'لا يوجد اتصال بالإنترنت. يرجى إعادة الاتصال لاستخدام المساعد التعليمي.'); });
  }
  function label() { return fr() ? 'Assistant d’étude' : 'المساعد التعليمي'; }
  function init() {
    btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'kz-launch'; btn.setAttribute('aria-label', label()); btn.title = label();
    btn.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M37 13c3-6 7-8 11-9" stroke="#1B1C24" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 0l1.6 4.4L56 6l-4.4 1.6L50 12l-1.6-4.4L44 6l4.4-1.6z" fill="#FFDA35" stroke="#7a5a00" stroke-width=".8"/><rect x="3" y="27" width="6" height="15" rx="2.5" fill="#FF4747"/><rect x="55" y="27" width="6" height="15" rx="2.5" fill="#FF4747"/><rect x="6" y="13" width="52" height="45" rx="12" fill="#1B1C24"/><rect x="8" y="14.5" width="48" height="41" rx="10.5" fill="#FFF8E8"/><rect x="12" y="18.5" width="40" height="33" rx="7" fill="#0F0F12"/><path class="kz-eye" d="M22 31a4 4 0 0 1 8 0M34 31a4 4 0 0 1 8 0" stroke="#FFF8E8" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M26 39q6 5 12 0" stroke="#FFF8E8" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="47" cy="47" r="1.8" fill="#FF4747"/></svg><span>' + label() + '</span>';
    btn.addEventListener('click', open);
    document.body.appendChild(btn);
    var css0 = document.createElement('style');
    css0.textContent = '.kz-launch{position:fixed;bottom:max(16px,env(safe-area-inset-bottom));inset-inline-end:16px;z-index:70;display:flex;align-items:center;gap:8px;padding:6px 16px 6px 6px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--text);font:inherit;font-weight:700;font-size:.92rem;box-shadow:var(--sh2);cursor:pointer;transition:transform .2s var(--ease),box-shadow .2s}' +
      '[dir=rtl] .kz-launch{padding:6px 6px 6px 16px}.kz-launch svg{width:44px;height:44px;flex:none;animation:kzBob 3.2s ease-in-out infinite}.kz-launch:hover{transform:translateY(-2px)}.kz-launch:focus-visible{outline:3px solid var(--pri);outline-offset:2px}' +
      '.kz-launch[aria-busy=true] svg{animation:kzSpin 1s linear infinite}@keyframes kzBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes kzSpin{to{transform:rotate(360deg)}}' +
      '@media (max-width:640px){.kz-launch span{display:none}.kz-launch,[dir=rtl] .kz-launch{padding:5px}}@media (prefers-reduced-motion:reduce){.kz-launch svg{animation:none}}@media print{.kz-launch{display:none}}' +
      'html.kz-lock .kz-launch{display:none}';
    document.head.appendChild(css0);
    new MutationObserver(function () { btn.setAttribute('aria-label', label()); btn.title = label(); btn.querySelector('span').textContent = label(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
