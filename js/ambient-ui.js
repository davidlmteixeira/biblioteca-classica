(function () {
  var _zenTimer = null, _zenOn = false, _zenX = 0, _zenPan = 0;
  var _spOrder = ['classic', 'tolkien', 'lewis', 'potter', 'noir'];
  var _spIdx = 0, _spTimer = null, _spBase = null, _spReset = null, _spReady = false;
  function g(id) { return document.getElementById(id); }
  function EW() { return window.ExWorlds; }
  function applyWorld(wid) {
    var ew = EW(); if (!ew) return;
    var w = ew.getWorld(wid); ew.state.world = w.id;
    localStorage.setItem('exlibris_world', w.id);
    document.documentElement.setAttribute('data-world', w.id);
    document.documentElement.classList.toggle('bg-anim', !!ew.state.bgAnimOn);
    var bgL = g('worldBgLayer'), bgS = g('worldBgScrim'), bgM = g('worldBgMotion');
    var uri = ew.WORLD_BGS[w.id];
    if (bgM && uri) { bgM.style.backgroundImage = 'url("' + uri + '")'; }
    if (bgL) bgL.classList.toggle('has-img', !!uri);
    if (bgS) bgS.classList.toggle('has-img', !!uri);
    var bw = g('btnWorld'); if (bw) bw.textContent = w.icon;
  }
  function panToTab(tab, dur) {
    var ew = EW(), bgM = g('worldBgMotion'); if (!ew || !bgM) return;
    bgM.style.transition = 'background-position ' + (dur || '1.0s') + ' cubic-bezier(.22, 1, .36, 1)';
    void bgM.offsetWidth;
    bgM.style.backgroundPosition = ew.getTabPanX(tab) + '% 38%';
  }
  function initAmbience() {
    var pts = [[5,68,4,11,-1],[11,28,3,15,-6],[17,78,5,13,-3],[23,44,3,17,-9],[29,18,4,12,-2],[35,82,5,16,-7],[41,36,3,14,-11],[46,66,4,18,-4],[52,24,5,13,-8],[58,74,3,15,-1],[63,48,4,19,-10],[69,20,3,11,-5],[74,84,5,16,-2],[79,38,4,14,-12],[85,62,3,17,-6],[90,26,4,12,-3],[94,72,5,15,-9],[14,54,4,13,-14],[32,60,3,18,-5],[55,86,4,12,-13],[71,56,3,14,-7],[88,44,5,16,-11]];
    var html = pts.map(function (p) { return '<span class="amb-p" style="left:'+p[0]+'%;top:'+p[1]+'%;width:'+p[2]+'px;height:'+p[2]+'px;animation-duration:'+p[3]+'s;animation-delay:'+p[4]+'s"></span>'; }).join('');
    ['worldAmbience','splashAmbience'].forEach(function (id) { var el = g(id); if (el && !el.childNodes.length) el.innerHTML = html; });
  }
  function setZen(on) {
    var was = _zenOn; _zenOn = !!on;
    document.documentElement.classList.toggle('zen-mode', _zenOn);
    var bz = g('btnZen'); if (bz) bz.setAttribute('aria-pressed', _zenOn ? 'true' : 'false');
    if (window.ExAudio) { if (_zenOn && !was) window.ExAudio.start(); else if (!_zenOn && was) window.ExAudio.stop(); }
    if (!_zenOn) resetIdle();
  }
  function resetIdle() {
    if (_zenTimer) { clearTimeout(_zenTimer); _zenTimer = null; }
    var ew = EW(); if (!ew || !ew.state.idleZenOn || _zenOn) return;
    _zenTimer = setTimeout(function () {
      var mb = g('modalBg'), sp = g('splashCover');
      if ((mb && !mb.classList.contains('hidden')) || (sp && !sp.classList.contains('hidden'))) { resetIdle(); return; }
      var ae = document.activeElement; if (ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) { resetIdle(); return; }
      setZen(true);
    }, 120000);
  }
  window.ExAmbient = { applyWorld: applyWorld, panToTab: panToTab, initAmbience: initAmbience, setZen: setZen, resetIdle: resetIdle, _spOrder: _spOrder };
})();
