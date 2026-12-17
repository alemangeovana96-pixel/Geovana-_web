/* Wrapped 2026: se abre solo en la primera visita al inicio y luego queda como colilla al borde.
   Para que deje de abrirse solo, cambia la fecha de HASTA. Para quitar todo, borra la última línea de script.js y script-en.js.
   Aquí también se cambia el avatar del botón de WhatsApp: si quitas este archivo, vuelve assets/wa-avatar.png. */
(function () {
  var HASTA = new Date(2027, 0, 31, 23, 59), LLAVE = 'wrapped2026';
  var en = document.documentElement.lang === 'en';
  var T = en ? { tab: 'My 2026', cerrar: 'View the site', abrir: 'Open my 2026 Wrapped (in Spanish)' }
             : { tab: 'Mi 2026', cerrar: 'Ver el sitio', abrir: 'Abrir mi Wrapped 2026' };
  var visto = false;
  try { visto = !!localStorage.getItem(LLAVE); } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '.wr-tab,.wr-x{font:700 14px/1 Manrope,Arial,sans-serif;color:#fff;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.wr-tab{position:fixed;right:0;top:46%;z-index:79;display:flex;align-items:center;gap:9px;writing-mode:vertical-rl;padding:14px 9px;border-radius:14px 0 0 14px;background:#7B3FF2;box-shadow:0 8px 24px rgba(28,20,86,.32);transform:translate(110%,-50%);transition:transform .5s cubic-bezier(.3,1.4,.5,1),background .2s}' +
    '.wr-tab.on{transform:translate(0,-50%)}.wr-tab:hover{background:#5F28CF}.wr-tab img{width:17px;height:auto;display:block}' +
    '.wr{position:fixed;inset:0;z-index:10000;background:#120C3A;opacity:0;transform:scale(.08);transform-origin:100% 46%;border-radius:40px;overflow:hidden;outline:0;transition:transform .55s cubic-bezier(.6,0,.2,1),opacity .4s,border-radius .55s}' +
    '.wr.on{opacity:1;transform:none;border-radius:0}.wr iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '.wr-x{position:absolute;z-index:1;top:calc(20px + env(safe-area-inset-top));right:14px;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:99px;background:#1C1456;box-shadow:0 4px 16px rgba(18,12,58,.35)}.wr-x:hover{background:#2E1C86}' +
    '.wr-x svg{width:13px;height:13px;stroke:#fff;stroke-width:2.6;stroke-linecap:round}.wr-tab:focus-visible,.wr-x:focus-visible{outline:3px solid #B79BFF;outline-offset:2px}' +
    '.wa-avatar-btn{background:#E4DAFF}.wa-avatar-btn img{content:url(/2026/av/8.webp);width:168%;height:auto;max-width:none;position:absolute;left:50%;top:5%;transform:translateX(-50%);border:0;border-radius:0}.wa-avatar-btn::after{content:"";position:absolute;inset:0;border:3px solid #fff;border-radius:50%}' +
    '@media(max-width:700px){.wr-tab{padding:12px 5px;gap:7px;font-size:12px;border-radius:10px 0 0 10px}.wr-tab img{width:13px}}' +
    '@media(prefers-reduced-motion:reduce){.wr,.wr-tab{transition:opacity .2s;transform:none}.wr-tab{transform:translate(0,-50%);opacity:0}.wr-tab.on{opacity:1}}@media print{.wr-tab{display:none}}';
  document.head.appendChild(css);

  var tab = document.createElement('button');
  tab.type = 'button'; tab.className = 'wr-tab'; tab.setAttribute('aria-label', T.abrir);
  tab.innerHTML = '<img src="/2026/g-blanco.png" alt="">' + T.tab;
  document.body.appendChild(tab);

  var caja = null;
  function tecla(e) { if (e.key === 'Escape') cerrar(); }
  function abrir() {
    if (caja) return;
    try { localStorage.setItem(LLAVE, '1'); } catch (e) {}
    caja = document.createElement('div');
    caja.className = 'wr'; caja.tabIndex = -1; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true'); caja.setAttribute('aria-label', 'Wrapped 2026');
    caja.innerHTML = '<iframe src="/2026/" title="Wrapped 2026" allow="web-share; clipboard-write"></iframe><button type="button" class="wr-x">' + T.cerrar +
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></button>';
    document.body.appendChild(caja);
    caja.querySelector('iframe').addEventListener('load', function () {
      try {
        this.contentWindow.addEventListener('keydown', tecla);
        this.contentDocument.querySelectorAll('a[href^="http"]').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener'; });
      } catch (e) {}
    });
    caja.querySelector('button').addEventListener('click', cerrar);
    document.addEventListener('keydown', tecla);
    document.documentElement.style.overflow = 'hidden';
    tab.classList.remove('on');
    history.pushState({ wr: 1 }, '');
    caja.offsetWidth; caja.classList.add('on');
    caja.focus({ preventScroll: true });
  }
  function quitar() {
    if (!caja) return;
    var c = caja; caja = null;
    document.removeEventListener('keydown', tecla);
    document.documentElement.style.overflow = '';
    c.classList.remove('on');
    setTimeout(function () { c.remove(); }, 560);
    setTimeout(function () { tab.classList.add('on'); }, 380);
  }
  function cerrar() {
    if (!caja) return;
    var mio = history.state && history.state.wr;
    quitar();
    if (mio) history.back();
  }
  window.addEventListener('popstate', quitar);
  tab.addEventListener('click', abrir);

  var inicio = /^\/(index(\.html)?)?$/.test(location.pathname);
  if (inicio && !visto && new Date() < HASTA) setTimeout(abrir, document.getElementById('loader') ? 2500 : 600);
  else setTimeout(function () { tab.classList.add('on'); }, 900);
})();
