(function () {
  var _wa = { ctx: null, gain: null, src: null, bufCache: {}, wid: null, token: 0 };
  var _elAudio = null;
  function g(id) { return document.getElementById(id); }
  function st() { return window.ExWorlds && window.ExWorlds.state ? window.ExWorlds.state : {}; }
  function getVol() { var v = st().musicVol; return Math.max(0, Math.min(1, v == null ? 0.55 : v)); }
  function ensureWaCtx() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_wa.ctx) {
      _wa.ctx = new AC();
      _wa.gain = _wa.ctx.createGain();
      _wa.gain.gain.value = getVol();
      _wa.gain.connect(_wa.ctx.destination);
    }
    return _wa.ctx;
  }
  function syncBtn() {
    var b = g('btnMusic'); if (!b) return;
    b.setAttribute('aria-pressed', st().musicOn ? 'true' : 'false');
    b.style.opacity = st().musicOn ? '1' : '0.68';
  }
  function stopWa() {
    if (_wa.src) { try { _wa.src.stop(0); } catch (e) {} try { _wa.src.disconnect(); } catch (e) {} _wa.src = null; }
    if (_elAudio) { try { _elAudio.pause(); } catch (e) {} }
  }
  function stop() { _wa.token++; stopWa(); st().musicOn = false; syncBtn(); }
  function loadBuf(wid, url) {
    if (_wa.bufCache[wid]) return Promise.resolve(_wa.bufCache[wid]);
    var ctx = ensureWaCtx(); if (!ctx) return Promise.reject(new Error('no-wa'));
    return fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      return new Promise(function (res, rej) {
        var p = ctx.decodeAudioData(ab, function (b) { _wa.bufCache[wid] = b; res(b); }, rej);
        if (p && p.then) p.then(function (b) { _wa.bufCache[wid] = b; res(b); }).catch(rej);
      });
    });
  }
  function start() {
    var s = st(), url = window.ExWorlds && window.ExWorlds.WORLD_AUDIO[s.world];
    if (!url || s.userMuted) return;
    var tok = ++_wa.token;
    var ctx = ensureWaCtx();
    if (!ctx) {
      if (!_elAudio) { _elAudio = new Audio(); _elAudio.loop = true; }
      _elAudio.src = url; _elAudio.volume = getVol();
      _elAudio.play().then(function () { if (tok === _wa.token) { s.musicOn = true; syncBtn(); } }).catch(function () {});
      return;
    }
    var playBuf = function (buf) {
      if (tok !== _wa.token || s.userMuted) return;
      stopWa();
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      src.loopStart = 0; src.loopEnd = Math.min(buf.duration, 72.0);
      src.connect(_wa.gain);
      var now = ctx.currentTime;
      _wa.gain.gain.cancelScheduledValues(now);
      _wa.gain.gain.setValueAtTime(0.0001, now);
      _wa.gain.gain.linearRampToValueAtTime(getVol(), now + 0.8);
      src.start(0); _wa.src = src; _wa.wid = s.world; s.musicOn = true; syncBtn();
    };
    var go = function () { loadBuf(s.world, url).then(playBuf).catch(function () {}); };
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume().then(go).catch(function () {});
    else go();
  }
  function unlockSilent() {
    try {
      var ctx = ensureWaCtx();
      if (ctx) {
        if (ctx.state === 'suspended' && ctx.resume) ctx.resume().catch(function () {});
        var b0 = ctx.createBuffer(1, 1, 22050), s0 = ctx.createBufferSource();
        s0.buffer = b0; s0.connect(ctx.destination); if (s0.start) s0.start(0);
      }
      var s = st(), url = window.ExWorlds && window.ExWorlds.WORLD_AUDIO[s.world];
      if (url) loadBuf(s.world, url).catch(function () {});
    } catch (e) {}
    document.removeEventListener('pointerdown', unlockSilent);
    document.removeEventListener('touchend', unlockSilent);
    document.removeEventListener('click', unlockSilent);
  }
  document.addEventListener('pointerdown', unlockSilent, { passive: true });
  document.addEventListener('touchend', unlockSilent, { passive: true });
  document.addEventListener('click', unlockSilent, { passive: true });
  window.ExAudio = {
    start: start, stop: stop, unlockSilent: unlockSilent,
    toggle: function () { var s = st(); if (s.musicOn) { s.userMuted = true; stop(); } else { s.userMuted = false; start(); } localStorage.setItem('exlibris_muted', s.userMuted ? '1' : '0'); },
    setVolume: function (v) { var s = st(); s.musicVol = Math.max(0, Math.min(1, Number(v))); localStorage.setItem('exlibris_mvol', String(s.musicVol)); if (_wa.gain && _wa.ctx) _wa.gain.gain.setTargetAtTime(s.musicVol, _wa.ctx.currentTime, 0.04); if (_elAudio) _elAudio.volume = s.musicVol; }
  };
})();
