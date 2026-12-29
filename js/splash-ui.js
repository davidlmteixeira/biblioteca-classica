(function () {
  var _order = ['classic', 'tolkien', 'lewis', 'potter', 'noir'];
  var _idx = 0, _timer = null, _reset = null, _base = null, _ready = false;
  var _sx = 0, _sy = 0, _hideT = null;
  function g(id) { return document.getElementById(id); }
  function EW() { return window.ExWorlds; }
  function buildSlides() {
    if (_ready) return; var box = g('splashBg'), ew = EW(); if (!box || !ew) return;
    box.innerHTML = _order.map(function (w) { return '<img class="splash-slide" data-sw="' + w + '" alt="" src="' + (ew.WORLD_BGS[w] || '') + '">'; }).join('');
    box.querySelectorAll('img').forEach(function (im) { if (im.decode) im.decode().catch(function () {}); });
    _ready = true;
  }
  function dots(i) {
    var ew = EW(), b = g('splashDots'), l = g('splashWorldLabel');
    if (l && ew) { var w = ew.getWorld(_order[i]); l.textContent = w.icon + ' ' + w.name; }
    if (b) b.innerHTML = _order.map(function (k, j) { return '<span class="splash-dot' + (j === i ? ' active' : '') + '"></span>'; }).join('');
  }
  function show(i, imm) {
    buildSlides(); var box = g('splashBg'); if (!box) return;
    _idx = (i + _order.length) % _order.length;
    var nxt = box.querySelector('img[data-sw="' + _order[_idx] + '"]'); if (!nxt) return;
    if (_reset) { clearTimeout(_reset); _reset = null; }
    if (imm || !_base || _base === nxt) {
      box.querySelectorAll('.splash-slide').forEach(function (el) { el.classList.remove('is-base', 'is-top'); });
      nxt.classList.add('is-base'); _base = nxt;
    } else {
      _base.classList.remove('is-top'); _base.classList.add('is-base');
      nxt.classList.remove('is-base'); nxt.classList.add('is-top');
      _reset = setTimeout(function () {
        box.querySelectorAll('.splash-slide').forEach(function (el) { if (el !== nxt) el.classList.remove('is-base', 'is-top'); });
        nxt.classList.remove('is-top'); nxt.classList.add('is-base'); _base = nxt; _reset = null;
      }, 2550);
    }
    dots(_idx);
  }
  function startShow() {
    if (_timer) clearInterval(_timer);
    var ew = EW(), si = ew ? _order.indexOf(ew.state.world) : 0;
    show(si >= 0 ? si : 0, true);
    _timer = setInterval(function () { var sc = g('splashCover'); if (sc && !sc.classList.contains('hidden') && !sc.classList.contains('splash-out')) show(_idx + 1, false); }, 5800);
  }
  function open() {
    var sc = g('splashCover'); if (!sc) return;
    if (_hideT) { clearTimeout(_hideT); _hideT = null; }
    document.body.classList.add('splash-open'); sc.classList.remove('hidden', 'splash-out'); startShow();
  }
  function close() {
    var sc = g('splashCover'); if (!sc || sc.classList.contains('hidden') || sc.classList.contains('splash-out')) return;
    if (_timer) { clearInterval(_timer); _timer = null; }
    if (window.ExAudio) window.ExAudio.unlockSilent();
    sc.classList.add('splash-out'); document.body.classList.remove('splash-open');
    _hideT = setTimeout(function () { sc.classList.add('hidden'); _hideT = null; if (window.ExAmbient) window.ExAmbient.resetIdle(); }, 1600);
  }
  window.ExSplash = { open: open, close: close, startShow: startShow };
  window.addEventListener('DOMContentLoaded', function () {
    var be = g('btnSplashEnter'), sc = g('splashCover'), bz = g('btnZen'), bm = g('btnMusic'), bl = g('brandLogo');
    if (be) be.onclick = close;
    if (bl) bl.onclick = open;
    if (bz) bz.onclick = function (e) { e.stopPropagation(); if (window.ExAmbient) window.ExAmbient.setZen(!document.documentElement.classList.contains('zen-mode')); };
    if (bm) bm.onclick = function () { if (window.ExAudio) window.ExAudio.toggle(); };
    if (sc) {
      sc.addEventListener('touchstart', function (e) { if (e.touches && e.touches[0]) { _sx = e.touches[0].clientX; _sy = e.touches[0].clientY; } }, { passive: true });
      sc.addEventListener('touchend', function (e) { if (!e.changedTouches || !e.changedTouches[0]) return; if (e.changedTouches[0].clientX - _sx < -48 || e.changedTouches[0].clientY - _sy < -48) close(); }, { passive: true });
    }
    ['touchstart', 'pointerdown', 'scroll', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { if (!document.documentElement.classList.contains('zen-mode') && window.ExAmbient) window.ExAmbient.resetIdle(); }, { passive: true }); });
    document.addEventListener('click', function (e) { if (!document.documentElement.classList.contains('zen-mode')) return; if (e.target && e.target.closest && e.target.closest('#btnZen')) return; if (window.ExAmbient) window.ExAmbient.setZen(false); });
    if (window.ExAmbient) { window.ExAmbient.initAmbience(); window.ExAmbient.applyWorld(EW().state.world); window.ExAmbient.resetIdle(); }
    document.body.classList.add('splash-open'); startShow();
  });
})();
