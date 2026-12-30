/* Aparca2 · Controles v22 · Salir destacado · enlaces de mantenimiento legibles */
(function () {
  if (window.__aparcaV22) return;
  window.__aparcaV22 = true;

  var CSS = ''
    /* el tema desaparece de la portada; el nodo sigue existiendo para applyTheme() */
    + '#themeBtn{display:none!important}'
    + 'header{flex-wrap:nowrap}'
    + '.brand{min-width:0;flex:1}'
    + '.brand h1{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.h-right{flex-shrink:0}'

    /* --- enlaces con aspecto y contraste de botón (antes salían en azul de navegador) --- */
    + '#drawer a.s-btn,.set-section a.s-btn{color:var(--text,#EAF1FB);text-decoration:none;-webkit-text-fill-color:currentColor}'
    + '#drawer a.s-btn:visited,.set-section a.s-btn:visited{color:var(--text,#EAF1FB)}'
    + '#drawer a.s-btn:hover,.set-section a.s-btn:hover{color:var(--accent,#4CC3FF);border-color:var(--accent,#4CC3FF);'
    + 'background:rgba(76,195,255,.08);background:color-mix(in srgb,var(--accent,#4CC3FF) 9%,var(--surface2,#131C2C))}'
    + '#drawer a.s-btn:focus-visible,.set-section a.s-btn:focus-visible{outline:2px solid var(--accent,#4CC3FF);outline-offset:2px}'
    + '.set-section button.s-btn{color:var(--text,#EAF1FB)}'
    + 'a.s-btn .ax-go{margin-left:auto;font-size:.92rem;line-height:1;color:var(--muted,#8CA0BE);transition:transform .18s,color .18s}'
    + 'a.s-btn:hover .ax-go{color:var(--accent,#4CC3FF);transform:translateX(3px)}'
    + 'a.s-btn .ax-ico{width:22px;text-align:center;flex-shrink:0}'

    /* --- botón Salir visible en cabecera --- */
    + '.ax-exit{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 15px;border-radius:99px;'
    + 'border:1px solid rgba(255,77,109,.6);background:linear-gradient(120deg,#FF4D6D,#FF7A3D);color:#170609;'
    + 'font-family:"Space Grotesk",system-ui,sans-serif;font-weight:700;font-size:.84rem;letter-spacing:-.1px;'
    + 'cursor:pointer;box-shadow:0 6px 18px rgba(255,77,109,.3);transition:transform .18s cubic-bezier(.2,.8,.2,1),filter .18s;flex-shrink:0}'
    + '.ax-exit:hover{transform:translateY(-1px);filter:brightness(1.08)}'
    + '.ax-exit:active{transform:scale(.96)}'
    + '.ax-exit:focus-visible{outline:2px solid #FFB020;outline-offset:2px}'
    + '.ax-exit svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.3;stroke-linecap:round}'
    + '.ax-exit.ax-hello{animation:axHello 1.15s ease-out 3}'
    + '@keyframes axHello{0%,100%{box-shadow:0 6px 18px rgba(255,77,109,.3)}50%{box-shadow:0 6px 18px rgba(255,77,109,.3),0 0 0 10px rgba(255,77,109,.18)}}'
    + '.ax-exit-fab{position:fixed;right:14px;bottom:52px;z-index:80;height:46px;padding:0 18px;font-size:.88rem}'
    + '@media(max-width:620px){header{gap:8px;padding-left:11px;padding-right:11px}'
    + '.logo-svg{width:34px;height:34px}.brand h1{font-size:1rem}.brand h1 .two{width:19px;height:19px;font-size:.82rem}'
    + '.h-right{gap:5px}.h-right .ibtn{width:33px;height:33px;font-size:.88rem;border-radius:9px}'
    + '.ver-chip{display:none}.ax-exit{height:34px;padding:0 12px;font-size:.78rem;gap:5px}.ax-exit svg{width:15px;height:15px}}'
    + '@media(max-width:400px){header{gap:6px;padding-left:9px;padding-right:9px}'
    + '.logo-svg{width:30px;height:30px}.brand h1{font-size:.94rem}.h-right{gap:4px}'
    + '.h-right .ibtn{width:31px;height:31px;font-size:.82rem}.prochip{font-size:.5rem;padding:3px 6px}'
    + '.ax-exit{height:32px;padding:0 10px;font-size:.74rem}}'
    + '@media(max-width:340px){.brand small{display:none}.ax-exit{padding:0 9px}}'

    /* --- diálogo de salida --- */
    + '#axLayer{position:fixed;inset:0;z-index:400;display:none;place-items:center;padding:16px;background:rgba(3,6,12,.82);backdrop-filter:blur(7px)}'
    + '#axLayer.ax-on{display:grid}'
    + '.ax-box{width:100%;max-width:440px;max-height:88vh;overflow-y:auto;background:var(--surface,#0D1420);border:1px solid var(--border,rgba(130,165,220,.22));'
    + 'border-radius:19px;padding:22px;box-shadow:0 30px 80px rgba(0,0,0,.65);animation:axPop .26s cubic-bezier(.2,.8,.2,1)}'
    + '@keyframes axPop{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}'
    + '.ax-box::-webkit-scrollbar{width:9px}'
    + '.ax-box::-webkit-scrollbar-track{background:var(--surface2,#131C2C);border-radius:5px}'
    + '.ax-box::-webkit-scrollbar-thumb{background:#2A3B57;border-radius:5px;border:2px solid var(--surface2,#131C2C)}'
    + '.ax-box::-webkit-scrollbar-thumb:hover{background:var(--accent,#4CC3FF)}'
    + '.ax-h{display:flex;align-items:center;gap:12px;margin-bottom:13px}'
    + '.ax-h .ax-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;flex-shrink:0;'
    + 'background:linear-gradient(135deg,rgba(255,77,109,.24),rgba(255,122,61,.18));border:1px solid rgba(255,77,109,.42)}'
    + '.ax-h .ax-ic svg{width:20px;height:20px;stroke:#FF6B85;fill:none;stroke-width:2;stroke-linecap:round}'
    + '.ax-h b{font-family:"Space Grotesk",system-ui,sans-serif;font-size:1.06rem;color:var(--text,#EAF1FB);display:block;letter-spacing:-.2px}'
    + '.ax-h small{font-family:"JetBrains Mono",monospace;font-size:.57rem;letter-spacing:.13em;color:var(--muted,#8CA0BE);text-transform:uppercase}'
    + '.ax-gest{margin:4px 0 15px;border:1px solid var(--border,rgba(130,165,220,.18));border-radius:15px;'
    + 'background:radial-gradient(70% 60% at 50% 0%,rgba(76,195,255,.09),transparent 70%),#0A1018;padding:18px 16px 14px;text-align:center;position:relative;overflow:hidden}'
    + '.ax-phone{width:110px;height:148px;margin:0 auto 8px;border-radius:20px;border:2px solid #2A3B57;background:linear-gradient(180deg,#131C2C,#0A1018);position:relative;overflow:hidden}'
    + '.ax-phone .ax-app{position:absolute;inset:8px;border-radius:14px;background:linear-gradient(160deg,rgba(76,195,255,.22),rgba(61,220,132,.14));'
    + 'border:1px solid rgba(76,195,255,.32);animation:axAway 2.8s cubic-bezier(.4,0,.2,1) infinite}'
    + '@keyframes axAway{0%,30%{transform:none;opacity:1}62%,100%{transform:translateY(-120%) scale(.85);opacity:0}}'
    + '.ax-phone .ax-bar{position:absolute;left:50%;bottom:6px;width:42px;height:4px;margin-left:-21px;border-radius:3px;background:#8CA0BE}'
    + '.ax-finger{position:absolute;left:50%;bottom:26px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:rgba(255,176,32,.92);'
    + 'box-shadow:0 0 0 7px rgba(255,176,32,.16);animation:axSwipe 2.8s cubic-bezier(.4,0,.2,1) infinite}'
    + '@keyframes axSwipe{0%{transform:translateY(16px);opacity:0}18%{opacity:1}62%{transform:translateY(-92px);opacity:1}82%,100%{transform:translateY(-108px);opacity:0}}'
    + '.ax-steps{list-style:none;margin:0;padding:0;text-align:left;display:flex;flex-direction:column;gap:9px}'
    + '.ax-steps li{display:flex;gap:10px;align-items:flex-start;font-size:.83rem;color:var(--muted,#8CA0BE);line-height:1.5}'
    + '.ax-steps li i{flex-shrink:0;width:21px;height:21px;border-radius:7px;background:var(--surface2,#131C2C);border:1px solid var(--border,rgba(130,165,220,.22));'
    + 'color:var(--accent,#4CC3FF);font-family:"JetBrains Mono",monospace;font-style:normal;font-size:.62rem;display:grid;place-items:center;margin-top:1px}'
    + '.ax-steps li b{color:var(--text,#EAF1FB);font-weight:600}'
    + '.ax-note{font-size:.7rem;color:var(--dim,#54657F);margin-top:13px;line-height:1.55}'
    + '.ax-acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px}'
    + '.ax-btn{padding:11px 15px;border-radius:11px;border:1px solid var(--border,rgba(130,165,220,.22));background:var(--surface2,#131C2C);'
    + 'color:var(--text,#EAF1FB);font-family:inherit;font-size:.82rem;font-weight:600;cursor:pointer;transition:.18s}'
    + '.ax-btn:hover{border-color:var(--accent,#4CC3FF);transform:translateY(-1px)}'
    + '.ax-btn.ax-safe{background:linear-gradient(120deg,#4CC3FF,#3DDC84);color:#071018;border:none}'
    + '.ax-tag{font-family:"JetBrains Mono",monospace;font-size:.55rem;color:#3DDC84;letter-spacing:.1em;margin-top:12px;text-align:center;opacity:.85}'
    + '#axToast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);z-index:500;background:var(--surface2,#131C2C);'
    + 'border:1px solid var(--accent,#4CC3FF);color:var(--text,#EAF1FB);border-radius:11px;padding:11px 16px;font-size:.82rem;opacity:0;transition:.3s;pointer-events:none;max-width:90vw;text-align:center}'
    + '#axToast.ax-on{opacity:1;transform:translateX(-50%)}'
    + '@media(prefers-reduced-motion:reduce){.ax-exit,.ax-phone .ax-app,.ax-finger,.ax-box{animation:none!important;transition:none!important}}';

  var st = document.createElement('style');
  st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  var POWER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/></svg>';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; }

  var ua = navigator.userAgent || '';
  var IOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var AND = /Android/.test(ua);
  var installed = false;
  try {
    installed = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches
      || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true
      || document.referrer.indexOf('android-app://') === 0;
  } catch (e) {}

  var toastT;
  function show(m) {
    var t = document.getElementById('axToast');
    if (!t) { t = el('<div id="axToast" role="status"></div>'); document.body.appendChild(t); }
    t.textContent = m; t.classList.add('ax-on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('ax-on'); }, 2600);
  }

  var layer = el('<div id="axLayer" role="dialog" aria-modal="true" aria-label="Salir de Aparca2"><div class="ax-box" id="axBox"></div></div>');
  var box = layer.querySelector('#axBox');
  function close() { layer.classList.remove('ax-on'); }
  layer.addEventListener('click', function (e) { if (e.target === layer) close(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && layer.classList.contains('ax-on')) close(); });

  function tidy() {
    try { if (typeof saveDraft === 'function') saveDraft(); } catch (e) {}
    try { if (typeof persistAll === 'function') persistAll(); } catch (e) {}
    try { if (typeof stopCompass === 'function') stopCompass(); } catch (e) {}
    try { if (typeof meWatch !== 'undefined' && meWatch != null && navigator.geolocation) navigator.geolocation.clearWatch(meWatch); } catch (e) {}
    try { if (typeof wakeLock !== 'undefined' && wakeLock && wakeLock.release) wakeLock.release(); } catch (e) {}
  }
  function chime() { try { if (typeof settings !== 'undefined' && settings.sound && typeof beep === 'function') beep([520, 392]); } catch (e) {} }
  function ver() { var v = document.getElementById('verChip'); return v ? v.textContent : 'app'; }
  function shutDrawer() {
    try { if (typeof closeDrawer === 'function') closeDrawer(); } catch (e) {}
    var d = document.getElementById('drawer'); if (d) d.classList.remove('show');
    var o = document.getElementById('overlay'); if (o) o.classList.remove('show');
  }

  function exitNow() {
    shutDrawer(); tidy(); chime();
    try { window.close(); } catch (e) {}
    setTimeout(function () {
      var gone = false; try { gone = document.hidden || window.closed; } catch (e) {}
      if (!gone) guide();
    }, 400);
  }

  function guide() {
    if (!document.getElementById('axLayer')) document.body.appendChild(layer);
    var title, steps;
    if (IOS && installed) {
      title = 'Cierra la app con un gesto';
      steps = '<li><i>1</i><span><b>Desliza hacia arriba</b> desde el borde inferior de la pantalla.</span></li>'
        + '<li><i>2</i><span>Si tu iPhone tiene botón de inicio, <b>púlsalo una vez</b>.</span></li>'
        + '<li><i>3</i><span>Para cerrarla del todo: abre las apps recientes y <b>desliza Aparca2 hacia arriba</b>.</span></li>';
    } else if (IOS) {
      title = 'Cierra la pestaña en Safari';
      steps = '<li><i>1</i><span>Pulsa el botón de <b>pestañas</b> (los dos cuadrados).</span></li>'
        + '<li><i>2</i><span>Desliza la pestaña de Aparca2 a la izquierda o toca la <b>✕</b>.</span></li>'
        + '<li><i>3</i><span>Instálala con Compartir → <b>Añadir a pantalla de inicio</b>.</span></li>';
    } else if (AND && installed) {
      title = 'Cierra la app con un gesto';
      steps = '<li><i>1</i><span>Pulsa el <b>botón o gesto de atrás</b> de tu móvil.</span></li>'
        + '<li><i>2</i><span>O abre <b>apps recientes</b> (cuadrado / deslizar y mantener).</span></li>'
        + '<li><i>3</i><span><b>Desliza Aparca2 hacia arriba</b> para cerrarla del todo.</span></li>';
    } else if (AND) {
      title = 'Cierra la pestaña en Chrome';
      steps = '<li><i>1</i><span>Pulsa el <b>botón atrás</b> o el cuadrado de pestañas.</span></li>'
        + '<li><i>2</i><span>Toca la <b>✕</b> de la pestaña de Aparca2.</span></li>'
        + '<li><i>3</i><span>Menú ⋮ → <b>Instalar aplicación</b> para tenerla como app.</span></li>';
    } else {
      title = 'Cierra la pestaña del navegador';
      steps = '<li><i>1</i><span>Pulsa la <b>✕</b> de la pestaña de Aparca2.</span></li>'
        + '<li><i>2</i><span>O usa <b>Ctrl + W</b> (en Mac, <b>Cmd + W</b>).</span></li>'
        + '<li><i>3</i><span>Tus datos siguen guardados en este navegador.</span></li>';
    }
    box.innerHTML = '<div class="ax-h"><span class="ax-ic">' + POWER + '</span><span><b>' + title + '</b><small>Datos guardados ✓</small></span></div>'
      + '<div class="ax-gest"><div class="ax-phone"><div class="ax-app"></div><div class="ax-bar"></div></div><div class="ax-finger"></div></div>'
      + '<ul class="ax-steps">' + steps + '</ul>'
      + '<p class="ax-note">Este dispositivo no permite que una web se cierre sola; por eso te mostramos el gesto exacto. Todo lo que apuntaste queda guardado.</p>'
      + '<div class="ax-acts"><button class="ax-btn" id="axBack" type="button">← Volver a Aparcar</button>'
      + '<button class="ax-btn ax-safe" id="axOk" type="button">Entendido</button></div>'
      + '<p class="ax-tag">✓ CONTROLES v22 · ' + ver() + '</p>';
    layer.classList.add('ax-on');
    box.querySelector('#axOk').onclick = close;
    box.querySelector('#axBack').onclick = function () {
      close();
      try { if (typeof setView === 'function') setView('park'); } catch (e) {}
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
    };
  }

  function refresh() {
    show('🔄 Limpiando caché y recargando…');
    var go = function () { setTimeout(function () { location.replace(location.pathname + '?v=' + Date.now()); }, 350); };
    var p1 = Promise.resolve(), p2 = Promise.resolve();
    try { if ('caches' in window) p1 = caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }); } catch (e) {}
    try { if ('serviceWorker' in navigator) p2 = navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); }); } catch (e) {}
    Promise.all([p1, p2]).then(go, go);
  }

  function purge() {
    ['axFab', 'axRefresh', 'axFix', 'galFab'].forEach(function (id) {
      var n = document.getElementById(id); if (n) n.remove();
    });
    document.querySelectorAll('.ax-power').forEach(function (n) { n.remove(); });
    document.querySelectorAll('#axLayer').forEach(function (n) { if (n !== layer) n.remove(); });
    var th = document.getElementById('themeBtn');
    if (th && th.style.display !== 'none') th.style.display = 'none';
  }

  function mount() {
    if (!document.body) return;
    purge();
    if (!document.getElementById('axLayer')) document.body.appendChild(layer);

    var hr = document.querySelector('.h-right');
    if (hr) {
      if (!hr.querySelector('.ax-exit')) {
        var b = el('<button class="ax-exit" type="button" title="Salir de Aparca2" aria-label="Salir de Aparca2">' + POWER + '<span>Salir</span></button>');
        b.addEventListener('click', exitNow);
        hr.appendChild(b);
        b.classList.add('ax-hello');
        setTimeout(function () { b.classList.remove('ax-hello'); }, 3600);
      }
    } else if (!document.querySelector('.ax-exit')) {
      var f = el('<button class="ax-exit ax-exit-fab" type="button" title="Salir de Aparca2" aria-label="Salir de Aparca2">' + POWER + '<span>Salir</span></button>');
      f.addEventListener('click', exitNow);
      document.body.appendChild(f);
    }

    var dr = document.getElementById('drawer');
    if (dr) {
      dr.querySelectorAll('.set-section').forEach(function (s) {
        if (s.id !== 'axV22Sec' && s.querySelector('#axExitRow,#axRefRow,#axFixRow')) s.remove();
      });
      if (!dr.querySelector('#axV22Sec')) {
        var sec = el('<div class="set-section" id="axV22Sec"><h3>🧰 Mantener y salir</h3><div class="set-btns">'
          + '<a class="s-btn" href="galeria.html"><span class="ax-ico">📚</span><span>Galería de modelos</span><span class="ax-go">→</span></a>'
          + '<a class="s-btn" href="reparar.html"><span class="ax-ico">🩹</span><span>Diagnóstico y reparación</span><span class="ax-go">→</span></a>'
          + '<button class="s-btn" id="axRefRow" type="button"><span class="ax-ico">🔄</span><span>Forzar actualización</span></button>'
          + '<button class="s-btn" id="axExitRow" type="button"><span class="ax-ico">⏻</span><span>Salir de Aparca2</span></button></div>'
          + '<p style="font-size:.68rem;color:var(--dim);margin-top:8px">El tema se cambia arriba, en 🎨 Tema. Salir guarda los borradores y detiene brújula y GPS; tus datos permanecen en este dispositivo.</p></div>');
        var about = dr.querySelector('.about');
        if (about) dr.insertBefore(sec, about); else dr.appendChild(sec);
        sec.querySelector('#axRefRow').addEventListener('click', refresh);
        sec.querySelector('#axExitRow').addEventListener('click', exitNow);
      }
    }
  }

  mount();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  addEventListener('load', mount);
  var n = 0, t = setInterval(function () { mount(); if (++n > 20) clearInterval(t); }, 500);
  try { new MutationObserver(function () { purge(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
