(function () {
  var MAP = { shelf: 'tabShelf', read: 'tabRead', stats: 'tabStats', levels: 'tabLevels', club: 'tabClub', cloud: 'tabCloud' };
  var KEYS = ['shelf', 'read', 'stats', 'levels', 'club', 'cloud'];
  var EASE = 'cubic-bezier(.22, 1, .36, 1)';
  var _pg = { active: false, anim: false, ignore: false, mode: '', dir: 0, x0: 0, y0: 0, t0: 0, dx: 0, w: 360, cur: null, nxt: null, nxtK: '', curK: '' };
  function g(id) { return document.getElementById(id); }
  function avail() { return KEYS.filter(function (k) { return !!g(MAP[k]); }); }
  function activeKey() {
    var list = avail();
    for (var i = 0; i < list.length; i++) {
      var el = g(MAP[list[i]]);
      if (el && !el.classList.contains('hidden')) return list[i];
    }
    return list[0] || 'shelf';
  }
  function panX(k) { var m = window.ExWorlds && window.ExWorlds.TAB_PAN_X; return (m && m[k] != null) ? m[k] : 0; }
  function clr(el) {
    if (!el) return;
    el.style.transition = ''; el.style.transform = ''; el.style.opacity = '';
    el.style.top = ''; el.style.left = ''; el.style.right = ''; el.style.width = '';
    el.classList.remove('pager-active', 'pager-ghost');
  }
  function cleanup(keepNext) {
    var main = document.querySelector('main');
    if (main) main.classList.remove('pager-dragging');
    clr(_pg.cur); clr(_pg.nxt);
    if (_pg.nxt && !keepNext) _pg.nxt.classList.add('hidden');
    _pg.cur = null; _pg.nxt = null; _pg.nxtK = ''; _pg.curK = '';
    _pg.active = false; _pg.mode = ''; _pg.dir = 0; _pg.dx = 0; _pg.anim = false;
  }
  function mountNext(dir) {
    if (_pg.dir === dir && _pg.nxt) return true;
    if (_pg.nxt) { clr(_pg.nxt); _pg.nxt.classList.add('hidden'); _pg.nxt = null; _pg.nxtK = ''; }
    var list = avail(), idx = list.indexOf(_pg.curK) + dir;
    if (idx < 0 || idx >= list.length) { _pg.dir = 0; return false; }
    var nk = list[idx], nel = g(MAP[nk]), main = document.querySelector('main');
    if (!nel || !main || !_pg.cur) { _pg.dir = 0; return false; }
    var cr = _pg.cur.getBoundingClientRect(), mr = main.getBoundingClientRect();
    nel.style.top = (cr.top - mr.top) + 'px';
    nel.style.left = (cr.left - mr.left) + 'px';
    nel.style.right = 'auto';
    nel.style.width = cr.width + 'px';
    nel.style.transition = 'none';
    nel.classList.remove('hidden');
    nel.classList.add('pager-ghost');
    _pg.dir = dir; _pg.nxt = nel; _pg.nxtK = nk;
    return true;
  }
  function triggerTab(k) {
    var btn = document.querySelector('#mobileBottomNav button[data-tab="' + k + '"], #desktopTabs button[data-tab="' + k + '"]');
    if (btn) btn.click();
    else if (window.ExAmbient && window.ExAmbient.panToTab) window.ExAmbient.panToTab(k);
  }
  window.addEventListener('DOMContentLoaded', function () {
    var main = document.querySelector('main');
    if (!main) return;
    main.addEventListener('touchstart', function (e) {
      if (_pg.anim) return;
      _pg.ignore = false; _pg.mode = ''; _pg.dx = 0;
      var tg = e.target;
      if (tg && tg.closest && tg.closest('input,textarea,select,[data-noswipe]')) { _pg.ignore = true; return; }
      var mb = g('modalBg'), sp = g('splashCover');
      if ((mb && !mb.classList.contains('hidden')) || (sp && !sp.classList.contains('hidden'))) { _pg.ignore = true; return; }
      if (!e.touches || !e.touches[0]) { _pg.ignore = true; return; }
      _pg.x0 = e.touches[0].clientX; _pg.y0 = e.touches[0].clientY; _pg.t0 = Date.now();
      _pg.w = Math.max(260, main.clientWidth || window.innerWidth || 360);
      _pg.curK = activeKey(); _pg.cur = g(MAP[_pg.curK]);
    }, { passive: true });
    main.addEventListener('touchmove', function (e) {
      if (_pg.ignore || _pg.anim || !_pg.cur || !e.touches || !e.touches[0]) return;
      var dx = e.touches[0].clientX - _pg.x0, dy = e.touches[0].clientY - _pg.y0;
      if (!_pg.mode) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.05) { _pg.mode = 'v'; return; }
        _pg.mode = 'h'; _pg.active = true; main.classList.add('pager-dragging');
        _pg.cur.classList.add('pager-active'); _pg.cur.style.transition = 'none';
      }
      if (_pg.mode !== 'h') return;
      if (e.cancelable) e.preventDefault();
      _pg.dx = dx;
      var dir = dx < 0 ? 1 : -1, hasN = mountNext(dir), w = _pg.w;
      if (!hasN) { _pg.cur.style.transform = 'translate3d(' + (dx * 0.28).toFixed(1) + 'px,0,0)'; return; }
      var p = Math.min(1, Math.abs(dx) / w);
      _pg.cur.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,0,0)';
      _pg.cur.style.opacity = (1 - p * 0.35).toFixed(3);
      if (_pg.nxt) {
        _pg.nxt.style.transform = 'translate3d(' + (dir * w + dx).toFixed(1) + 'px,0,0)';
        _pg.nxt.style.opacity = Math.min(1, Math.max(0, (p - 0.08) / 0.58)).toFixed(3);
      }
      var bgM = g('worldBgMotion');
      if (bgM) {
        bgM.style.transition = 'none';
        var cx = panX(_pg.curK), nx = _pg.nxtK ? panX(_pg.nxtK) : cx;
        bgM.style.backgroundPosition = (cx + (nx - cx) * p).toFixed(2) + '% 38%';
      }
    }, { passive: false });
    function finish() {
      if (!_pg.active || _pg.mode !== 'h' || _pg.anim) { _pg.mode = ''; return; }
      var w = _pg.w, dx = _pg.dx, dt = Math.max(1, Date.now() - _pg.t0), vel = Math.abs(dx) / dt;
      var commit = !!(_pg.nxt && (Math.abs(dx) > w * 0.36 || (vel > 0.36 && Math.abs(dx) > 44)));
      var dir = _pg.dir, cur = _pg.cur, nxt = _pg.nxt, nk = _pg.nxtK, ck = _pg.curK;
      _pg.anim = true;
      var dur = commit ? '1.0s ' : '0.78s ';
      cur.style.transition = 'transform ' + dur + EASE + ', opacity ' + dur + EASE;
      if (nxt) nxt.style.transition = 'transform ' + dur + EASE + ', opacity ' + dur + EASE;
      if (commit && nxt) {
        cur.style.transform = 'translate3d(' + (-dir * w) + 'px,0,0)'; cur.style.opacity = '0.35';
        nxt.style.transform = 'translate3d(0,0,0)'; nxt.style.opacity = '1';
        if (window.ExAmbient && window.ExAmbient.panToTab) window.ExAmbient.panToTab(nk);
        setTimeout(function () { triggerTab(nk); cleanup(true); }, 1020);
      } else {
        cur.style.transform = 'translate3d(0,0,0)'; cur.style.opacity = '1';
        if (nxt) { nxt.style.transform = 'translate3d(' + (dir * w) + 'px,0,0)'; nxt.style.opacity = '0'; }
        if (window.ExAmbient && window.ExAmbient.panToTab) window.ExAmbient.panToTab(ck);
        setTimeout(function () { cleanup(false); }, 800);
      }
    }
    main.addEventListener('touchend', finish, { passive: true });
    main.addEventListener('touchcancel', finish, { passive: true });
  });
})();
