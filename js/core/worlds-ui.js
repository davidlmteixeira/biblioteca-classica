(function () {
  var WORLDS = [
    { id: 'classic', name: 'Edição Clássica' },
    { id: 'tolkien', name: 'Bosque Antigo' },
    { id: 'lewis', name: 'Inverno & Lareira' },
    { id: 'potter', name: 'Salão Escarlate' },
    { id: 'noir', name: 'Névoa Noturna' }
  ];
  var TAB_BG = {
    shelf: 'bg-p1-estante.webp',
    read: 'bg-p2-leitura.webp',
    stats: 'bg-p3-evolucao.webp',
    levels: 'bg-p4-niveis.webp',
    club: 'bg-p5-clube.webp',
    cloud: 'bg-p6-nuvem.webp'
  };
  var currentTab = 'shelf';
  var bgCache = {};
  var bgReqId = 0;
  var fadeTimer = null;
  function g(id) { return document.getElementById(id); }
  function getWorld(id) { return WORLDS.find(function (w) { return w.id === id; }) || WORLDS[1]; }
  var wState = { world: localStorage.getItem('exlibris_world') || 'tolkien' };
  function preloadWorld(worldId) {
    Object.keys(TAB_BG).forEach(function (k) {
      var url = './assets/worlds/' + worldId + '/' + TAB_BG[k];
      if (!bgCache[url]) { var im = new Image(); im.src = url; if (im.decode) im.decode().catch(function () {}); bgCache[url] = im; }
    });
  }
  function applyTabBg(tab) {
    if (tab && TAB_BG[tab]) currentTab = tab;
    var w = getWorld(wState.world);
    var file = TAB_BG[currentTab] || 'bg-p1-estante.webp';
    var url = './assets/worlds/' + w.id + '/' + file;
    var bgL = g('worldBgLayer'), bgM = g('worldBgMotion'), bgN = g('worldBgNext');
    if (!bgM) return;
    if (bgM.dataset.bgUrl === url) return;
    var req = ++bgReqId;
    var im = bgCache[url] || new Image();
    bgCache[url] = im;
    function commit() {
      if (req !== bgReqId) return;
      if (bgL) bgL.classList.add('has-img');
      if (!bgN || !bgM.dataset.bgUrl) {
        bgM.dataset.bgUrl = url;
        bgM.style.backgroundImage = 'url("' + url + '")';
        return;
      }
      if (fadeTimer) { clearTimeout(fadeTimer); fadeTimer = null; }
      bgN.style.transition = 'none';
      bgN.style.opacity = '0';
      bgN.style.backgroundImage = 'url("' + url + '")';
      void bgN.offsetWidth;
      bgN.style.transition = 'opacity .38s cubic-bezier(.22,1,.36,1)';
      bgN.style.opacity = '1';
      fadeTimer = setTimeout(function () {
        if (req !== bgReqId) return;
        bgM.dataset.bgUrl = url;
        bgM.style.backgroundImage = 'url("' + url + '")';
        bgN.style.transition = 'none';
        bgN.style.opacity = '0';
        fadeTimer = null;
      }, 400);
    }
    if (im.complete && im.naturalWidth > 0) { commit(); }
    else { im.onload = commit; im.src = url; }
  }
  function applyWorld(id) {
    var w = getWorld(id);
    wState.world = w.id;
    document.documentElement.setAttribute('data-world', w.id);
    var bw = g('btnWorld'); if (bw) bw.title = 'Coleção: ' + w.name;
    preloadWorld(w.id);
    applyTabBg(currentTab);
    if (window.ExAmbient && ExAmbient.applyParticles) ExAmbient.applyParticles();
  }
  function setWorld(id) {
    var w = getWorld(id);
    try { localStorage.setItem('exlibris_world', w.id); } catch (e) {}
    applyWorld(w.id);
  }
  function wireBtn() {
    var bw = g('btnWorld'); if (!bw || bw.dataset.wired) return;
    bw.dataset.wired = '1';
    bw.onclick = function () {
      var mt = g('modalTitle'), mb = g('modalBody'), mbg = g('modalBg');
      if (!mt || !mb || !mbg) return;
      mt.textContent = 'Escolher Coleção';
      mb.innerHTML = '<div class="grid grid-cols-1 gap-2">' + WORLDS.map(function (w) {
        var act = wState.world === w.id;
        return '<button type="button" data-pick-world="' + w.id + '" class="w-pick-btn bg-parchment-100 dark:bg-mahogany-800 font-semibold"><span class="w-thumb" style="background-image:url(./assets/worlds/' + w.id + '/bg-tall.webp)"></span><span class="flex-1 min-w-0">' + w.name + '</span><span class="text-xs opacity-65">' + (act ? 'Ativo' : 'Usar') + '</span></button>';
      }).join('') + '</div>';
      mbg.classList.remove('hidden');
      mb.querySelectorAll('[data-pick-world]').forEach(function (b) {
        b.onclick = function () { setWorld(b.dataset.pickWorld); mbg.classList.add('hidden'); };
      });
    };
  }
  window.ExWorlds = { applyWorld: applyWorld, applyTabBg: applyTabBg, setWorld: setWorld, getWorld: getWorld };
  window.addEventListener('DOMContentLoaded', function () { applyWorld(wState.world); wireBtn(); });
})();
