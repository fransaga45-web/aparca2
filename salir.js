/* Aparca2 · Controles v20 · un solo Salir en cabecera · mantenimiento en Ajustes */
(function () {
  if (window.__aparcaV20) return;
  window.__aparcaV20 = true;

  var CSS = ''
    + '.ax-power{color:#FF6B85!important;border-color:rgba(255,77,109,.4)!important}'
    + '.ax-power:hover{border-color:#FF4D6D!important;color:#FF4D6D!important;background:rgba(255,77,109,.08)!important}'
    + '.ax-power svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}'
    + '#axLayer{position:fixed;inset:0;z-index:400;display:none;place-items:center;padding:16px;background:rgba(3,6,12,.82);backdrop-filter:blur(7px)}'
    + '#axLayer.ax-on{display:grid}'
    + '.ax-box{width:100%;max-width:440px;max-height:88vh;overflow-y:auto;background:#0D1420;border:1px solid rgba(130,165,220,.22);border-radius:19px;padding:22px;box-shadow:0 30px 80px rgba(0,0,0,.65);animation:axPop .26s cubic-bezier(.2,.8,.2,1)}'
    + '@keyframes axPop{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}'
    + '.ax-box::-webkit-scrollbar{width:8px}.ax-box::-webkit-scrollbar-track{background:#131C2C;border-radius:5px}'
    + '.ax-box::-webkit-scrollbar-thumb{background:#2A3B57;border-radius:5px}.ax-box::-webkit-scrollbar-thumb:hover{background:#4CC3FF}'
    + '.ax-h{display:flex;align-items:center;gap:12px;margin-bottom:13px}'
    + '.ax-h .ax-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;flex-shrink:0;background:linear-gradient(135deg,rgba(255,77,109,.24),rgba(255,122,61,.18));border:1px solid rgba(255,77,109,.42)}'
    + '.ax-h .ax-ic svg{width:20px;height:20px;stroke:#FF6B85;fill:none;stroke-width:2;stroke-linecap:round}'
    + '.ax-h b{font-family:"Space Grotesk",system-ui,sans-serif;font-size:1.06rem;color:#EAF1FB;display:block;letter-spacing:-.2px}'
    + '.ax-h small{font-family:"JetBrains Mono",monospace;font-size:.57rem;letter-spacing:.13em;color:#8CA0BE;text-transform:uppercase}'
    + '.ax-p{font-size:.85rem;color:#8CA0BE;line-height:1.6;margin-bottom:13px}'
    + '.ax-gest{margin:4px 0 15px;border:1px solid rgba(130,165,220,.18);border-radius:15px;background:radial-gradient(70% 60% at 50% 0%,rgba(76,195,255,.09),transparent 70%),#0A1018;padding:18px 16px 14px;text-align:center;position:relative;overflow:hidden}'
    + '.ax-phone{width:110px;height:148px;margin:0 auto 8px;border-radius:20px;border:2px solid #2A3B57;background:linear-gradient(180deg,#131C2C,#0A1018);position:relative;overflow:hidden}'
    + '.ax-phone .ax-app{position:absolute;inset:8px;border-radius:14px;background:linear-gradient(160deg,rgba(76,195,255,.22),rgba(61,220,132,.14));border:1px solid rgba(76,195,255,.32);animation:axAway 2.8s cubic-bezier(.4,0,.2,1) infinite}'
    + '@keyframes axAway{0%,30%{transform:none;opacity:1}62%,100%{transform:translateY(-120%) scale(.85);opacity:0}}'
    + '.ax-phone .ax-bar{position:absolute;left:50%;bottom:6px;width:42px;height:4px;margin-left:-21px;border-radius:3px;background:#8CA0BE}'
    + '.ax-finger{position:absolute;left:50%;bottom:26px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:rgba(255,176,32,.92);box-shadow:0 0 0 7px rgba(255,176,32,.16);animation:axSwipe 2.8s cubic-bezier(.4,0,.2,1) infinite}'
    + '@keyframes axSwipe{0%{transform:translateY(16px);opacity:0}18%{opacity:1}62%{transform:translateY(-92px);opacity:1}82%,100%{transform:translateY(-108px);opacity:0}}'
    + '.ax-steps{list-style:none;margin:0;padding:0;text-align:left;display:flex;flex-direction:column;gap:9px}'
    + '.ax-steps li{display:flex;gap:10px;align-items:flex-start;font-size:.83rem;color:#8CA0BE;line-height:1.5}'
    + '.ax-steps li i{flex-shrink:0;width:21px;height:21px;border-radius:7px;background:#131C2C;border:1px solid rgba(130,165,220,.22);color:#4CC3FF;font-family:"JetBrains Mono",monospace;font-style:normal;font-size:.62rem;display:grid;place-items:center;margin-top:1px}'
    + '.ax-steps li b{color:#EAF1FB;font-weight:600}'
    + '.ax-note{font-size:.7rem;color:#54657F;margin-top:13px;line-height:1.55}'
    + '.ax-acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px}'
    + '.ax-btn{padding:11px 15px;border-radius:11px;border:1px solid rgba(130,165,220,.22);background:#131C2C;color:#EAF1FB;font-family:inherit;font-size:.82rem;font-weight:600;cursor:pointer;transition:.18s}'
    + '.ax-btn:hover{border-color:#4CC3FF;transform:translateY(-1px)}'
    + '.ax-btn.ax-safe{background:linear-gradient(120deg,#4CC3FF,#3DDC84);color:#071018;border:none}'
    + '.ax-btn.ax-danger{background:linear-gradient(120deg,#FF4D6D,#FF7A3D);color:#12060A;border:none}'
    + '.ax-tag{font-family:"JetBrains Mono",monospace;font-size:.55rem;color:#3DDC84;letter-spacing:.1em;margin-top:12px;text-align:center;opacity:.85}'
    + '#axToast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);z-index:500;background:#131C2C;border:1px solid #4CC3FF;color:#EAF1FB;border-radius:11px;padding:11px 16px;font-size:.82rem;opacity:0;transition:.3s;pointer-events:none;max-width:90vw;text-align:center}'
    + '#axToast.ax-on{opacity:1;transform:translateX(-50%)}'
    + '@media(prefers-reduced-motion:reduce){.ax-phone .ax-app,.ax-finger,.ax-box{animation:none!important;transition:none!important}}';

  var st = document.createElement('style'); st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  var POWER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/></svg>';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; }
  function purge() {
    ['axFab', 'axRefresh', 'axFix', 'galFab'].forEach(function (id) {
      var n = document.getElementById(id); if (n) n.remove();
    });
    document.querySelectorAll('.ax-power').forEach(function (n) { if (!n.dataset.v20) n.remove(); });
    document.querySelectorAll('#axLayer').forEach(function (n) { if (n !== layer) n.remove(); });
  }

  var ua = navigator.userAgent || '';
  var IOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var AND = /Android/.test(ua);
  var installed = false;
  try { installed = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true || document.referrer.indexOf('android-app://') === 0; } catch (e) {}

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

  function exitNow() {
    tidy(); chime();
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
      + '<p class="ax-tag">✓ CONTROLES v20 · ' + ver() + '</p>';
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

  function mount() {
    if (!document.body) return;
    purge();
    if (!document.getElementById('axLayer')) document.body.appendChild(layer);

    var hr = document.querySelector('.h-right');
    if (hr && !hr.querySelector('.ax-power[data-v20]')) {
      var b = el('<button class="ibtn ax-power" data-v20="1" type="button" title="Salir de la app" aria-label="Salir de la app">' + POWER + '</button>');
      b.addEventListener('click', exitNow);
      hr.appendChild(b);
    }

    var dr = document.getElementById('drawer');
    if (dr && !dr.querySelector('#axV20Sec')) {
      dr.querySelectorAll('.set-section').forEach(function (s) { if (s.querySelector('#axExitRow,#axRefRow,#axFixRow')) s.remove(); });
      var sec = el('<div class="set-section" id="axV20Sec"><h3>🧰 Mantener y salir</h3><div class="set-btns">'
        + '<a class="s-btn" href="galeria.html" style="text-decoration:none">📚 Galería de modelos</a>'
        + '<a class="s-btn" href="reparar.html" style="text-decoration:none">🩹 Diagnóstico y reparación</a>'
        + '<button class="s-btn" id="axRefRow" type="button">🔄 Forzar actualización</button>'
        + '<button class="s-btn" id="axExitRow" type="button">⏻ Salir de Aparca2</button></div>'
        + '<p style="font-size:.68rem;color:var(--dim);margin-top:8px">Salir guarda los borradores y detiene brújula y GPS. Tus datos permanecen en este dispositivo.</p></div>');
      var about = dr.querySelector('.about');
      if (about) dr.insertBefore(sec, about); else dr.appendChild(sec);
      sec.querySelector('#axRefRow').addEventListener('click', refresh);
      sec.querySelector('#axExitRow').addEventListener('click', function () {
        try { if (typeof closeDrawer === 'function') closeDrawer(); } catch (e) {}
        var d = document.getElementById('drawer'); if (d) d.classList.remove('show');
        var o = document.getElementById('overlay'); if (o) o.classList.remove('show');
        exitNow();
      });
    }
  }

  mount();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  addEventListener('load', mount);
  var n = 0, t = setInterval(function () { mount(); if (++n > 20) clearInterval(t); }, 500);
  try { new MutationObserver(function () { purge(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
