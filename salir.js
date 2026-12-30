/* Aparca2 · Controles flotantes v19.5 · Salir · Actualizar · Reparar */
(function () {
  if (window.__aparcaControls195) return;
  window.__aparcaControls195 = true;

  var CSS = ''
    + '.axf{position:fixed;right:12px;z-index:80;display:inline-flex;align-items:center;gap:7px;padding:10px 14px;'
    + 'border-radius:99px;font-family:"Space Grotesk",system-ui,sans-serif;font-weight:700;font-size:.8rem;'
    + 'letter-spacing:-.1px;cursor:pointer;border:1px solid transparent;box-shadow:0 10px 26px rgba(0,0,0,.5);'
    + 'transition:transform .18s cubic-bezier(.2,.8,.2,1),filter .18s;text-decoration:none}'
    + '.axf:hover{transform:translateY(-2px);filter:brightness(1.07)}'
    + '.axf:active{transform:scale(.96)}'
    + '.axf svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
    + '#axFab{bottom:44px;background:linear-gradient(120deg,#FF4D6D,#FF7A3D);color:#12060A;border-color:rgba(255,77,109,.5)}'
    + '#axRefresh{bottom:92px;background:linear-gradient(120deg,#4CC3FF,#3DDC84);color:#071018;border-color:rgba(76,195,255,.5)}'
    + '#axFix{bottom:140px;background:linear-gradient(120deg,#FFB020,#9D7CFF);color:#12060A;border-color:rgba(255,176,32,.5)}'
    + '#axFab.ax-hello{animation:axHello 1.1s ease-out 3}'
    + '@keyframes axHello{0%,100%{box-shadow:0 10px 26px rgba(0,0,0,.5)}50%{box-shadow:0 10px 26px rgba(0,0,0,.5),0 0 0 12px rgba(255,77,109,.16)}}'
    + '.ax-power{color:#FF6B85!important}'
    + '.ax-power svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}'
    + '#axLayer{position:fixed;inset:0;z-index:400;display:none;place-items:center;padding:16px;background:rgba(3,6,12,.82);backdrop-filter:blur(7px)}'
    + '#axLayer.ax-on{display:grid}'
    + '.ax-box{width:100%;max-width:440px;max-height:88vh;overflow-y:auto;background:#0D1420;border:1px solid rgba(130,165,220,.22);'
    + 'border-radius:19px;padding:22px;box-shadow:0 30px 80px rgba(0,0,0,.65);animation:axPop .26s cubic-bezier(.2,.8,.2,1)}'
    + '@keyframes axPop{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}'
    + '.ax-box::-webkit-scrollbar{width:8px}'
    + '.ax-box::-webkit-scrollbar-track{background:#131C2C;border-radius:5px}'
    + '.ax-box::-webkit-scrollbar-thumb{background:#2A3B57;border-radius:5px}'
    + '.ax-box::-webkit-scrollbar-thumb:hover{background:#4CC3FF}'
    + '.ax-h{display:flex;align-items:center;gap:12px;margin-bottom:13px}'
    + '.ax-h .ax-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;flex-shrink:0;'
    + 'background:linear-gradient(135deg,rgba(255,77,109,.24),rgba(255,122,61,.18));border:1px solid rgba(255,77,109,.42)}'
    + '.ax-h .ax-ic svg{width:20px;height:20px;stroke:#FF6B85;fill:none;stroke-width:2;stroke-linecap:round}'
    + '.ax-h b{font-family:"Space Grotesk",system-ui,sans-serif;font-size:1.06rem;color:#EAF1FB;display:block;letter-spacing:-.2px}'
    + '.ax-h small{font-family:"JetBrains Mono",monospace;font-size:.57rem;letter-spacing:.13em;color:#8CA0BE;text-transform:uppercase}'
    + '.ax-p{font-size:.85rem;color:#8CA0BE;line-height:1.6;margin-bottom:13px}'
    + '.ax-list{list-style:none;margin:0 0 16px;padding:0;display:flex;flex-direction:column;gap:7px}'
    + '.ax-list li{position:relative;padding-left:23px;font-size:.8rem;color:#8CA0BE;line-height:1.5}'
    + '.ax-list li::before{content:"✓";position:absolute;left:0;top:0;color:#3DDC84;font-weight:700}'
    + '.ax-list li b{color:#EAF1FB;font-weight:600}'
    + '.ax-acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}'
    + '.ax-btn{padding:11px 15px;border-radius:11px;border:1px solid rgba(130,165,220,.22);background:#131C2C;color:#EAF1FB;'
    + 'font-family:inherit;font-size:.82rem;font-weight:600;cursor:pointer;transition:.18s}'
    + '.ax-btn:hover{border-color:#4CC3FF;transform:translateY(-1px)}'
    + '.ax-btn.ax-danger{background:linear-gradient(120deg,#FF4D6D,#FF7A3D);color:#12060A;border:none}'
    + '.ax-btn.ax-safe{background:linear-gradient(120deg,#4CC3FF,#3DDC84);color:#071018;border:none}'
    + '.ax-gest{margin:4px 0 15px;border:1px solid rgba(130,165,220,.18);border-radius:15px;'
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
    + '.ax-steps li{display:flex;gap:10px;align-items:flex-start;font-size:.83rem;color:#8CA0BE;line-height:1.5}'
    + '.ax-steps li i{flex-shrink:0;width:21px;height:21px;border-radius:7px;background:#131C2C;border:1px solid rgba(130,165,220,.22);color:#4CC3FF;'
    + 'font-family:"JetBrains Mono",monospace;font-style:normal;font-size:.62rem;display:grid;place-items:center;margin-top:1px}'
    + '.ax-steps li b{color:#EAF1FB;font-weight:600}'
    + '.ax-note{font-size:.7rem;color:#54657F;margin-top:13px;line-height:1.55}'
    + '.ax-tag{font-family:"JetBrains Mono",monospace;font-size:.55rem;color:#3DDC84;letter-spacing:.1em;margin-top:12px;text-align:center;opacity:.85}'
    + '#axToast{position:fixed;left:50%;bottom:196px;transform:translateX(-50%) translateY(20px);z-index:500;background:#131C2C;'
    + 'border:1px solid #4CC3FF;color:#EAF1FB;border-radius:11px;padding:11px 16px;font-size:.82rem;opacity:0;transition:.3s;pointer-events:none;max-width:90vw;text-align:center}'
    + '#axToast.ax-on{opacity:1;transform:translateX(-50%)}'
    + '@media(max-width:620px){.axf{right:10px;padding:9px 12px;font-size:.76rem}#axFab{bottom:42px}#axRefresh{bottom:86px}#axFix{bottom:130px}.ax-box{padding:19px}#axToast{bottom:180px}}'
    + '@media(prefers-reduced-motion:reduce){.axf,.ax-phone .ax-app,.ax-finger,.ax-box{animation:none!important;transition:none!important}}';

  var st = document.createElement('style');
  st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  var POWER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/></svg>';
  var REFRESH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/></svg>';
  var FIX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-2.6z"/></svg>';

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
  function attachLayer() { if (!document.getElementById('axLayer')) document.body.appendChild(layer); }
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
  function ver() { var v = document.getElementById('verChip'); return v ? v.textContent : 'versión no detectada'; }

  function ask() {
    attachLayer();
    box.innerHTML = '<div class="ax-h"><span class="ax-ic">' + POWER + '</span><span><b>Salir de Aparca2</b><small>Todo queda guardado</small></span></div>'
      + '<p class="ax-p">Antes de cerrar, la app guarda tus borradores y detiene la brújula y el GPS.</p>'
      + '<ul class="ax-list"><li><b>Tus datos no se borran:</b> siguen en este móvil.</li>'
      + '<li><b>Sin conexión</b> también podrás volver a entrar.</li>'
      + '<li>La próxima vez abrirá donde lo dejaste.</li></ul>'
      + '<div class="ax-acts"><button class="ax-btn" id="axNo" type="button">Cancelar</button>'
      + '<button class="ax-btn ax-safe" id="axCopy" type="button">⬇️ Copia y salir</button>'
      + '<button class="ax-btn ax-danger" id="axYes" type="button">Salir</button></div>'
      + '<p class="ax-tag">✓ CONTROLES v19.5 · ' + ver() + '</p>';
    layer.classList.add('ax-on');
    box.querySelector('#axNo').onclick = close;
    box.querySelector('#axYes').onclick = function () { tidy(); chime(); attempt(); };
    box.querySelector('#axCopy').onclick = function () {
      var b = document.getElementById('expJson'); if (b) { try { b.click(); } catch (e) {} }
      tidy(); chime(); setTimeout(attempt, 700);
    };
    setTimeout(function () { var y = box.querySelector('#axYes'); if (y) y.focus(); }, 60);
  }

  function attempt() {
    try { window.close(); } catch (e) {}
    setTimeout(function () {
      var gone = false; try { gone = document.hidden || window.closed; } catch (e) {}
      if (!gone) guide();
    }, 450);
  }

  function guide() {
    attachLayer();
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
      + '<p class="ax-note">Los móviles no permiten que una web se cierre sola por seguridad; por eso te mostramos el gesto exacto de tu dispositivo. Todo lo que apuntaste queda guardado.</p>'
      + '<div class="ax-acts"><button class="ax-btn" id="axBack" type="button">← Volver a Aparcar</button>'
      + '<button class="ax-btn ax-safe" id="axOk" type="button">Entendido</button></div>'
      + '<p class="ax-tag">✓ CONTROLES v19.5 · ' + ver() + '</p>';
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
    var p = Promise.resolve();
    try { if ('caches' in window) p = caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }); } catch (e) {}
    p.then(go, go);
  }

  function mount() {
    if (!document.body) return;
    attachLayer();

    if (!document.getElementById('axFix')) {
      var x = el('<a class="axf" id="axFix" href="reparar.html" title="Diagnóstico y reparación">' + FIX + '<span>Reparar</span></a>');
      document.body.appendChild(x);
    }
    if (!document.getElementById('axRefresh')) {
      var r = el('<button class="axf" id="axRefresh" type="button" title="Forzar actualización">' + REFRESH + '<span>Actualizar</span></button>');
      r.addEventListener('click', refresh);
      document.body.appendChild(r);
    }
    if (!document.getElementById('axFab')) {
      var f = el('<button class="axf" id="axFab" type="button" title="Salir de Aparca2">' + POWER + '<span>Salir</span></button>');
      f.addEventListener('click', ask);
      document.body.appendChild(f);
      f.classList.add('ax-hello');
      setTimeout(function () { f.classList.remove('ax-hello'); }, 3600);
    }

    var hr = document.querySelector('.h-right');
    if (hr && !hr.querySelector('.ax-power')) {
      var b = el('<button class="ibtn ax-power" type="button" title="Salir de la app" aria-label="Salir de la app">' + POWER + '</button>');
      b.addEventListener('click', ask);
      hr.appendChild(b);
    }

    var dr = document.getElementById('drawer');
    if (dr && !dr.querySelector('#axExitRow')) {
      var sec = el('<div class="set-section"><h3>🚪 Salir y mantener</h3><div class="set-btns">'
        + '<button class="s-btn" id="axExitRow" type="button">⏻ Cerrar Aparca2</button>'
        + '<button class="s-btn" id="axRefRow" type="button">🔄 Forzar actualización</button>'
        + '<a class="s-btn" id="axFixRow" href="reparar.html" style="text-decoration:none">🩹 Diagnóstico y reparación</a></div>'
        + '<p style="font-size:.68rem;color:var(--dim);margin-top:8px">Guardar borradores y detener brújula/GPS antes de cerrar. Los datos permanecen en este dispositivo.</p></div>');
      var about = dr.querySelector('.about');
      if (about) dr.insertBefore(sec, about); else dr.appendChild(sec);
      sec.querySelector('#axExitRow').addEventListener('click', function () {
        try { if (typeof closeDrawer === 'function') closeDrawer(); } catch (e) {}
        var d = document.getElementById('drawer'); if (d) d.classList.remove('show');
        var o = document.getElementById('overlay'); if (o) o.classList.remove('show');
        ask();
      });
      sec.querySelector('#axRefRow').addEventListener('click', refresh);
    }
  }

  mount();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  addEventListener('load', mount);
  var n = 0, t = setInterval(function () { mount(); if (++n > 20) clearInterval(t); }, 500);
})();
