(function () {
  function g(id) { return document.getElementById(id); }
  function loadState() { try { return JSON.parse(localStorage.getItem('exlibris_state_v1') || '{}'); } catch (e) { return {}; } }
  function calcStreak(st) {
    var byD = {}; (st.sessions || []).forEach(function (l) { if (l && l.d && +l.p > 0) byD[l.d] = 1; });
    var d = new Date(), iso = function (x) { return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    if (!byD[iso(d)]) d.setDate(d.getDate() - 1);
    var n = 0; while (byD[iso(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function render() {
    var tab = g('tabLevels'); if (!tab || tab.classList.contains('pager-ghost') || tab.classList.contains('pager-active')) return;
    var st = loadState(), books = st.books || [], done = books.filter(function (b) { return b.status === 'done'; }).length, streak = calcStreak(st);
    var classicDone = books.filter(function (b) { return b.status === 'done' && (+b.level || 1) >= 3; }).length;
    var items = [
      { id: 'fundador', icon: '🏅', name: 'Fundador', desc: '1º livro concluído', ok: done >= 1, cur: Math.min(1, done), max: 1 },
      { id: 'fogo', icon: '🔥', name: 'Chama 7d', desc: '7 dias seguidos', ok: streak >= 7, cur: Math.min(7, streak), max: 7 },
      { id: 'escriba', icon: '📜', name: 'Escriba', desc: '1 clássico (N3/N4)', ok: classicDone >= 1, cur: Math.min(1, classicDone), max: 1 },
      { id: 'mestre', icon: '👑', name: 'Mestre', desc: '10 livros lidos', ok: done >= 10, cur: Math.min(10, done), max: 10 }
    ];
    var unlocked = items.filter(function (x) { return x.ok; });
    var badges = unlocked.map(function (x) { return x.icon; });
    var sig = done + ':' + streak + ':' + classicDone;
    if (window.ExClub && ExClub.ses && ExClub.ses() && ExClub.saveStats && window._exRewSig !== sig) {
      window._exRewSig = sig;
      ExClub.saveStats({ done: done, streak: streak, classic: classicDone, badges: badges }).catch(function () {});
    }
    var box = g('rewardsBox');
    if (!box) { box = document.createElement('section'); box.id = 'rewardsBox'; box.className = 'rounded-2xl bg-parchment-50/85 dark:bg-mahogany-900/85 border border-gold-500/35 p-3.5 space-y-3'; tab.appendChild(box); }
    var pctAll = Math.round(unlocked.length / items.length * 100);
    var grid = items.map(function (it) {
      var pc = Math.min(100, Math.round(it.cur / it.max * 100));
      var cardCls = it.ok
        ? 'border-gold-400/70 bg-gradient-to-br from-gold-500/20 via-parchment-50/80 to-gold-500/10 dark:from-gold-500/20 dark:via-mahogany-950/90 dark:to-gold-500/5 shadow-md'
        : 'border-gold-500/20 bg-parchment-100/70 dark:bg-mahogany-950/60 opacity-85';
      var iconCls = it.ok
        ? 'bg-gold-500/25 border-gold-400 shadow-inner'
        : 'bg-black/10 dark:bg-white/5 border-white/15 grayscale';
      return '<div class="rounded-2xl border p-3 flex flex-col items-center text-center gap-1.5 ' + cardCls + '">' +
        '<div class="w-12 h-12 rounded-full border-2 flex items-center justify-center text-2xl ' + iconCls + '">' + it.icon + '</div>' +
        '<div class="font-display text-sm font-bold leading-tight">' + it.name + '</div>' +
        '<div class="text-xs opacity-75 leading-tight">' + it.desc + '</div>' +
        (it.ok
          ? '<span class="mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold-500/25 text-gold-700 dark:text-gold-300 border border-gold-400/40">Conquistado</span>'
          : '<div class="w-full pt-1 space-y-0.5"><div class="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden"><div class="h-full bg-gold-500 rounded-full" style="width:' + pc + '%"></div></div><div class="text-xs font-semibold opacity-75">' + it.cur + '/' + it.max + '</div></div>') +
        '</div>';
    }).join('');
    box.innerHTML = '<div class="flex items-center justify-between gap-2"><div><div class="font-display text-base font-bold">Medalheiro &amp; Conquistas</div><div class="text-xs opacity-75">' + unlocked.length + ' de ' + items.length + ' desbloqueadas (' + pctAll + '%)</div></div><span class="px-2.5 py-1 rounded-full text-xs font-bold bg-gold-500/20 text-gold-700 dark:text-gold-300 border border-gold-400/35">' + (unlocked.length ? unlocked.length + ' ★' : 'Comece') + '</span></div>' +
      '<div class="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden"><div class="h-full bg-gradient-to-r from-gold-500 to-amber-300 rounded-full" style="width:' + pctAll + '%"></div></div>' +
      '<div class="grid grid-cols-2 gap-2.5">' + grid + '</div>';
  }
  window.ExRewards = { render: render };
  window.addEventListener('DOMContentLoaded', function () { setTimeout(render, 60); });
  document.addEventListener('click', function () { setTimeout(render, 150); });
})();
