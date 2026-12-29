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
    var badges = []; if (done >= 1) badges.push('🏅'); if (streak >= 7) badges.push('🔥'); if (classicDone >= 1) badges.push('📜'); if (done >= 10) badges.push('👑');
    var sig = done + ':' + streak + ':' + classicDone;
    if (window.ExClub && ExClub.ses && ExClub.ses() && ExClub.saveStats && window._exRewSig !== sig) { window._exRewSig = sig; ExClub.saveStats({ done: done, streak: streak, classic: classicDone, badges: badges }).catch(function () {}); }
    var box = g('rewardsBox');
    if (!box) { box = document.createElement('details'); box.id = 'rewardsBox'; box.className = 'rounded-2xl bg-parchment-50/85 dark:bg-mahogany-900/85 border border-gold-500/25 p-3.5 text-xs'; tab.appendChild(box); }
    var row = function (lbl, ok, prog) {
      return '<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-parchment-100/80 dark:bg-mahogany-950/80 border border-gold-500/20"><span>' + lbl + '</span><span class="font-bold shrink-0 ' + (ok ? 'text-gold-600 dark:text-gold-400' : 'opacity-70') + '">' + (ok ? 'Liberado' : prog) + '</span></div>';
    };
    box.innerHTML = '<summary class="font-display text-sm font-bold flex items-center justify-between select-none"><span class="flex items-center gap-2"><span class="chev text-gold-500">▸</span>Recompensas &amp; Desbloqueáveis</span><span class="font-sans text-xs text-gold-600 dark:text-gold-400 font-bold">' + ((done >= 1 ? 1 : 0) + (streak >= 7 ? 1 : 0) + (classicDone >= 1 ? 1 : 0) + (done >= 10 ? 1 : 0)) + '/4</span></summary>' +
      '<div class="space-y-2 pt-3">' +
      row('🏅 1º livro concluído → Selo Fundador', done >= 1, done + '/1') +
      row('🔥 7 dias seguidos → Moldura Dourada', streak >= 7, Math.min(7, streak) + '/7') +
      row('📜 1 clássico (N3/N4) → Escriba Clássico', classicDone >= 1, classicDone + '/1') +
      row('👑 10 livros lidos → Mestre da Estante', done >= 10, Math.min(10, done) + '/10') +
      '</div>';
  }
  window.ExRewards = { render: render };
  window.addEventListener('DOMContentLoaded', function () { setTimeout(render, 60); });
  document.addEventListener('click', function () { setTimeout(render, 150); });
})();
