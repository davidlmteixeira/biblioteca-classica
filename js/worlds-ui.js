(function () {
  var WORLDS = [
    { id: 'classic', name: 'Clássico', icon: '📚' },
    { id: 'tolkien', name: 'Terra-média', icon: '💍' },
    { id: 'lewis', name: 'Nárnia', icon: '🦁' },
    { id: 'potter', name: 'Hogwarts', icon: '⚡' },
    { id: 'noir', name: 'São Petersburgo', icon: '🕯️' }
  ];
  var TAB_PAN_X = { shelf: 0, read: 25, stats: 50, levels: 75, club: 87.5, cloud: 100 };
  var WORLD_BGS = {
    classic: './assets/bgs/classic-mural.jpg',
    tolkien: './assets/bgs/tolkien-mural.jpg',
    lewis: './assets/bgs/lewis-mural.jpg',
    potter: './assets/bgs/potter-mural.jpg',
    noir: './assets/bgs/noir-mural.jpg'
  };
  var WORLD_AUDIO = { tolkien: './assets/audio/tolkien-hearth-loop.mp3' };
  function g(id) { return document.getElementById(id); }
  function getWorld(id) { return WORLDS.find(function (w) { return w.id === id; }) || WORLDS[0]; }
  function getTabPanX(tab) { return (typeof TAB_PAN_X[tab] === 'number') ? TAB_PAN_X[tab] : 0; }
  var wState = {
    world: localStorage.getItem('exlibris_world') || 'tolkien',
    bgAnimOn: localStorage.getItem('exlibris_bganim') !== '0',
    idleZenOn: localStorage.getItem('exlibris_idlezen') !== '0',
    musicVol: Number(localStorage.getItem('exlibris_mvol') || 0.55),
    userMuted: localStorage.getItem('exlibris_muted') === '1',
    musicOn: false
  };
  function applyWorld(id) {
    var w = getWorld(id);
    wState.world = w.id;
    document.documentElement.setAttribute('data-world', w.id);
    var bw = g('btnWorld'); if (bw) { bw.textContent = w.icon; bw.title = 'Mundo: ' + w.name; }
    var bgL = g('worldBgLayer'), bgM = g('worldBgMotion');
    if (bgM && WORLD_BGS[w.id]) {
      bgM.style.backgroundImage = 'url("' + WORLD_BGS[w.id] + '")';
      if (bgL) bgL.classList.add('has-img');
    }
    if (window.ExAmbient && ExAmbient.applyParticles) ExAmbient.applyParticles();
    if (window.ExAudio && ExAudio.syncWorld) ExAudio.syncWorld();
  }
  function setWorld(id) {
    var w = getWorld(id);
    try { localStorage.setItem('exlibris_world', w.id); } catch (e) {}
    applyWorld(w.id);
  }
  window.ExWorlds = { WORLDS: WORLDS, WORLD_BGS: WORLD_BGS, WORLD_AUDIO: WORLD_AUDIO, TAB_PAN_X: TAB_PAN_X, state: wState, getWorld: getWorld, getTabPanX: getTabPanX, setWorld: setWorld, applyWorld: applyWorld };
  function wireBtn() { var bw = g('btnWorld'); if (!bw || bw.dataset.wired) return; bw.dataset.wired = '1'; bw.onclick = function () { var mt = g('modalTitle'), mb = g('modalBody'), mbg = g('modalBg'); if (!mt || !mb || !mbg) return; mt.textContent = 'Escolher Mundo'; mb.innerHTML = '<div class="grid grid-cols-1 gap-2">' + WORLDS.map(function (w) { var act = wState.world === w.id; return '<button type="button" data-pick-world="' + w.id + '" class="flex items-center justify-between px-4 py-3 rounded-xl border border-gold-500/25 bg-parchment-100 dark:bg-mahogany-800 font-semibold"><span>' + w.icon + ' ' + w.name + '</span><span class="text-xs opacity-65">' + (act ? 'Ativo' : 'Usar') + '</span></button>'; }).join('') + '</div>'; mbg.classList.remove('hidden'); mb.querySelectorAll('[data-pick-world]').forEach(function (b) { b.onclick = function () { setWorld(b.dataset.pickWorld); mbg.classList.add('hidden'); }; }); }; }
  window.addEventListener('DOMContentLoaded', function () { applyWorld(wState.world); wireBtn(); });
})();
