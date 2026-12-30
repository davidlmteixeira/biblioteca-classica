(function () {
  var _sub = 'feed';
  function g(id) { return document.getElementById(id); }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function dt(i) { try { return new Date(i).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); } catch (e) { return ''; } }
  function api(p, o) {
    o = o || {};
    var c = window.EXLIBRIS_CONFIG || {};
    return (window.ExCloud && ExCloud.getToken ? ExCloud.getToken() : Promise.resolve((window.ExCloud && ExCloud.getSession && ExCloud.getSession() || {}).accessToken || '')).then(function (tok) {
      return fetch(c.supabaseUrl + '/rest/v1/' + p, Object.assign({}, o, { headers: Object.assign({ apikey: c.supabaseKey, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, o.headers || {}) }));
    }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.status === 204 ? null : r.json().catch(function () { return null; }); });
  }
  function getBooks() { try { return (JSON.parse(localStorage.getItem('exlibris_state_v1') || '{}').books) || []; } catch (e) { return []; } }
  function navHtml() {
    var subs = [['feed', 'Feed'], ['chat', 'Chat'], ['members', 'Membros'], ['challenges', 'Desafios']];
    return '<div class="grid grid-cols-4 gap-1 bg-parchment-200/80 dark:bg-mahogany-900 p-1 rounded-2xl border border-[#DED8CC] dark:border-gold-500/20">' +
      subs.map(function (s) {
        var act = _sub === s[0];
        return '<button type="button" data-csub="' + s[0] + '" class="py-2 rounded-xl text-xs font-bold ' + (act ? 'bg-wine-600 text-white' : 'text-[#5A4E40] dark:text-[#CFC3B2]') + '">' + s[1] + '</button>';
      }).join('') + '</div>';
  }
  function render() {
    var box = g('tabClub'); if (!box) return;
    if (!window.ExClub || !ExClub.ses || !ExClub.ses()) {
      box.innerHTML = navHtml() + '<div class="p-6 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-gold-500/25 text-center space-y-2"><div class="font-display text-lg font-bold">Clube do Livro</div><p class="text-xs opacity-80">Entre na aba <b>Nuvem</b> com seu login para ver o Feed, Chat, Membros e Desafios.</p></div>';
      wireNav(box); return;
    }
    var me = ExClub.ses().userId;
    box.innerHTML = navHtml() + '<div class="p-5 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-gold-500/20 text-center text-xs opacity-70">Carregando...</div>';
    wireNav(box);
    if (_sub === 'challenges') { loadChallenges(box, me); return; }
    Promise.all([ExClub.getName().catch(function () { return 'Leitor'; }), ExClub.feed().catch(function () { return []; }), ExClub.likes().catch(function () { return []; }), ExClub.comments().catch(function () { return []; }), (ExClub.profiles ? ExClub.profiles().catch(function () { return []; }) : Promise.resolve([]))]).then(function (res) {
      var name = res[0], posts = res[1] || [], likes = res[2] || [], comms = res[3] || [], profs = res[4] || [];
      var body = '';
      if (_sub === 'feed') body = buildFeed(me, name, posts, likes, comms);
      else if (_sub === 'chat') body = buildChat(me, name, posts);
      else body = buildMembers(posts, comms, profs);
      box.innerHTML = navHtml() + body;
      wireNav(box); wireActions(box, me, name);
    });
  }
  function buildFeed(me, name, posts, likes, comms) {
    var books = getBooks(), opts = '<option value="">— Livro da estante —</option>' + books.map(function (b, i) { return '<option value="' + i + '">' + esc(b.title) + '</option>'; }).join('');
    var lkM = {}, cmM = {};
    likes.forEach(function (l) { lkM[l.post_id] = lkM[l.post_id] || []; lkM[l.post_id].push(l.user_id); });
    comms.forEach(function (c) { cmM[c.post_id] = cmM[c.post_id] || []; cmM[c.post_id].push(c); });
    var KL = { progresso: 'Progresso', citacao: 'Citação', resenha: 'Resenha', indicacao: 'Indicação', aprendizado: 'Aprendizado', debate: 'Debate' };
    var form = '<details class="p-3 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-gold-500/35 text-xs"><summary class="font-bold text-gold-600 dark:text-gold-400 flex justify-between"><span>+ Nova publicação</span><span class="chev">▸</span></summary><div class="space-y-2 pt-2"><div class="flex gap-2"><select id="ctBk" class="flex-1 min-w-0 p-2 rounded-xl border bg-transparent">' + opts + '</select><select id="ctKd" class="p-2 rounded-xl border bg-transparent"><option value="progresso">Progresso</option><option value="citacao">Citação</option><option value="resenha">Resenha</option><option value="indicacao">Indicação</option><option value="debate">Debate (spoiler)</option></select></div><textarea id="ctTx" rows="2" placeholder="Compartilhe uma reflexão ou avanço..." class="w-full p-2 rounded-xl border bg-transparent"></textarea><button id="ctPb" type="button" class="w-full py-2 rounded-xl bg-wine-600 text-white font-bold">Publicar no Clube</button></div></details>';
    var cards = posts.filter(function (p) { return p.kind !== 'chat'; }).map(function (p) {
      var arr = lkM[p.id] || [], liked = arr.indexOf(me) >= 0, cs = cmM[p.id] || [];
      var sp = p.kind === 'debate' || String(p.body || '').indexOf('[SPOILER]') >= 0;
      var cHtml = cs.map(function (c) { return '<div class="text-xs bg-black/5 dark:bg-white/5 rounded-lg px-2 py-1"><b>' + esc(c.author_name) + '</b>: ' + esc(c.body) + '</div>'; }).join('');
      return '<article class="p-3 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-gold-500/20 space-y-2"><div class="flex justify-between text-xs"><span class="font-bold">' + esc(p.author_name) + ' <span class="opacity-60 font-normal">· ' + dt(p.created_at) + '</span></span><span class="px-2 py-0.5 rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400 font-semibold">' + (KL[p.kind] || 'Nota') + '</span></div>' +
        (p.book_title ? '<div class="font-display text-sm font-bold truncate">' + esc(p.book_title) + '</div>' : '') +
        '<p class="text-xs whitespace-pre-wrap' + (sp ? ' blur-sm select-none' : '') + '">' + esc(p.body) + '</p>' +
        (sp ? '<button type="button" data-sp="1" class="text-xs font-bold text-gold-500">Mostrar spoiler</button>' : '') +
        '<div class="flex gap-3 text-xs"><button type="button" data-ctlk="' + p.id + '" data-on="' + (liked ? 0 : 1) + '" class="font-semibold ' + (liked ? 'text-wine-500' : 'opacity-75') + '">' + (liked ? '♥' : '♡') + ' ' + arr.length + '</button>' + (p.user_id === me ? '<button type="button" data-ctdp="' + p.id + '" class="text-red-400 ml-auto">Excluir</button>' : '') + '</div>' +
        '<div class="space-y-1">' + cHtml + '</div><div class="flex gap-1.5"><input data-ctci="' + p.id + '" placeholder="Comentar..." class="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border bg-transparent text-xs"><button type="button" data-ctcb="' + p.id + '" class="px-3 py-1.5 rounded-lg bg-wine-600 text-white text-xs font-bold">OK</button></div></article>';
    }).join('') || '<p class="text-center text-xs opacity-70 py-6">Nenhuma publicação ainda.</p>';
    return form + '<div class="space-y-3">' + cards + '</div>';
  }
  function buildChat(me, name, posts) {
    var msgs = posts.filter(function (p) { return p.kind === 'chat'; }).slice().reverse();
    var list = msgs.map(function (m) {
      var mine = m.user_id === me;
      return '<div class="flex ' + (mine ? 'justify-end' : 'justify-start') + '"><div class="max-w-[82%] px-3 py-2 rounded-2xl text-xs ' + (mine ? 'bg-wine-600 text-white' : 'bg-parchment-200 dark:bg-mahogany-800') + '"><div class="font-bold opacity-85">' + esc(m.author_name) + ' · ' + dt(m.created_at) + '</div><div class="pt-0.5 whitespace-pre-wrap">' + esc(m.body) + '</div></div></div>';
    }).join('') || '<p class="text-center text-xs opacity-70 py-6">Nenhuma mensagem no chat ainda.</p>';
    return '<div class="p-3 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-gold-500/20 space-y-3"><div class="max-h-80 overflow-y-auto space-y-2">' + list + '</div><div class="flex gap-1.5"><input id="ctChatIn" placeholder="Escreva para o clube..." class="flex-1 min-w-0 px-3 py-2 rounded-xl border bg-transparent text-xs"><button id="ctChatBt" type="button" class="px-4 py-2 rounded-xl bg-wine-600 text-white text-xs font-bold">Enviar</button></div></div>';
  }
  function buildMembers(posts, comms, profs) {
    var map = {};
    (profs || []).forEach(function (pr) { var k = pr.user_id || pr.display_name; if (k && !map[k]) map[k] = { n: pr.display_name || 'Convidado', p: 0, b: '', st: pr.stats || {} }; });
    posts.forEach(function (p) { var k = p.user_id || p.author_name; if (!map[k]) map[k] = { n: p.author_name || 'Leitor', p: 0, b: p.book_title || '', st: {} }; map[k].p++; if (!map[k].b && p.book_title) map[k].b = p.book_title; });
    comms.forEach(function (c) { var k = c.user_id || c.author_name; if (!map[k]) map[k] = { n: c.author_name || 'Leitor', p: 0, b: '', st: {} }; map[k].p++; });
    var arr = Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.p - a.p; });
    var rows = arr.map(function (m, i) {
      var st = m.st || {}, lb = { '🏅': 'Fundador', '🔥': 'Chama 7d', '📜': 'Escriba', '👑': 'Mestre' }, bArr = Array.isArray(st.badges) ? st.badges : [], medal = i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : (i + 1) + 'º')), ring = i === 0 ? 'border-gold-400 bg-gold-500/20' : (i === 1 ? 'border-slate-300/70 bg-white/10' : 'border-gold-500/30 bg-black/10'); var pills = bArr.map(function (ic) { return '<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border border-gold-400/50 bg-gold-500/20 text-gold-700 dark:text-gold-300">' + ic + ' ' + (lb[ic] || 'Selo') + '</span>'; }).join(''); return '<div class="p-3.5 rounded-2xl bg-parchment-50/85 dark:bg-mahogany-900/85 border border-gold-500/30 space-y-2.5 text-xs"><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2.5 min-w-0"><div class="w-10 h-10 rounded-full border-2 flex items-center justify-center text-base font-bold shrink-0 ' + ring + '">' + medal + '</div><div class="min-w-0"><div class="font-display text-sm font-bold truncate">' + esc(m.n) + '</div><div class="flex flex-wrap gap-1.5 pt-0.5">' + (st.done != null ? '<span class="px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10 font-semibold">📚 ' + st.done + ' lidos</span>' : '') + (st.streak ? '<span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-300 font-semibold">🔥 ' + st.streak + 'd</span>' : '') + '</div></div></div><span class="px-2.5 py-1 rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400 font-bold shrink-0">' + m.p + ' ativ.</span></div>' + (pills ? '<div class="flex flex-wrap gap-1.5 pt-2 border-t border-gold-500/20">' + pills + '</div>' : '<div class="text-xs opacity-65 pt-1 border-t border-gold-500/15">Ainda sem medalhas desbloqueadas</div>') + '</div>';
    }).join('') || '<p class="text-center text-xs opacity-70 py-6">Nenhum membro ativo ainda.</p>';
    return '<div class="space-y-2">' + rows + '</div>';
  }
  function loadChallenges(box, me) {
    Promise.all([ExClub.getName().catch(function () { return 'Leitor'; }), api('club_challenges?select=*&order=created_at.desc'), api('club_challenge_progress?select=*')]).then(function (r) {
      var meN = r[0], chs = r[1] || [], progs = r[2] || [];
      var cards = chs.map(function (ch) {
        var arr = progs.filter(function (x) { return x.challenge_id === ch.id; }).sort(function (a, b) { return b.done - a.done; });
        var mine = arr.find(function (x) { return x.user_id === me; }), mv = mine ? +mine.done : 0;
        var rows = arr.map(function (m, i) { var pc = Math.min(100, Math.round(m.done / ch.target * 100)); return '<div><div class="flex justify-between text-xs"><span><b>' + (i + 1) + 'º</b> ' + esc(m.author_name) + '</span><span>' + Math.min(m.done, ch.target) + '/' + ch.target + ' ' + esc(ch.unit) + '</span></div><div class="h-1.5 bg-black/10 dark:bg-white/10 rounded-full"><div class="h-full ' + (i === 0 ? 'bg-gold-500' : 'bg-forest-400') + ' rounded-full" style="width:' + pc + '%"></div></div></div>'; }).join('') || '<div class="text-xs opacity-75">Ninguém pontuou ainda.</div>';
        return '<div class="p-3 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-gold-500/20 space-y-2 text-xs"><div class="flex justify-between"><b>' + esc(ch.title) + '</b><span class="opacity-70">' + esc(ch.ends_at) + '</span></div>' + rows + '<div class="flex gap-1.5"><button type="button" data-ctcp="' + ch.id + '" data-v="' + Math.min(ch.target, mv + 10) + '" class="flex-1 py-1.5 rounded-lg border">+10</button><button type="button" data-ctcp="' + ch.id + '" data-v="' + Math.min(ch.target, mv + 25) + '" class="flex-1 py-1.5 rounded-lg border">+25</button><span class="flex-1 py-1.5 rounded-lg bg-wine-600/20 text-center font-bold">Meu: ' + mv + '</span></div></div>';
      }).join('') || '<p class="text-center text-xs opacity-70 py-6">Nenhum desafio criado ainda.</p>';
      box.innerHTML = navHtml() + '<div class="space-y-2.5">' + cards + '<div class="flex gap-1.5"><input id="ctChT" placeholder="Novo desafio..." class="flex-1 min-w-0 p-2 rounded-xl border bg-transparent text-xs"><input id="ctChM" type="number" value="300" class="w-16 p-2 rounded-xl border bg-transparent text-xs"><button id="ctChB" type="button" class="px-3.5 py-2 rounded-xl bg-forest-600 text-white text-xs font-bold">+</button></div></div>';
      wireNav(box);
      var cb = g('ctChB'); if (cb) cb.onclick = function () { var t = g('ctChT').value.trim(); if (!t) return; api('club_challenges', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ title: t, target: +g('ctChM').value || 300, unit: 'p.', ends_at: 'Em aberto', created_by: me }) }).then(render); };
      box.querySelectorAll('[data-ctcp]').forEach(function (b) { b.onclick = function () { api('club_challenge_progress', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ challenge_id: b.dataset.ctcp, user_id: me, author_name: meN, done: +b.dataset.v, updated_at: new Date().toISOString() }) }).then(render); }; });
    }).catch(function (e) { box.innerHTML = navHtml() + '<p class="text-xs text-red-400 p-4">' + esc(e.message || e) + '</p>'; wireNav(box); });
  }
  function wireNav(box) { box.querySelectorAll('[data-csub]').forEach(function (b) { b.onclick = function () { _sub = b.dataset.csub; render(); }; }); }
  function wireActions(box, me, name) {
    var pb = g('ctPb'); if (pb) pb.onclick = function () { var body = g('ctTx').value.trim(); if (!body) return; var idx = g('ctBk').value, books = getBooks(), bk = idx !== '' ? books[+idx] : null, pct = bk && bk.pages ? Math.min(100, Math.round((bk.currentPage || 0) / bk.pages * 100)) : 0; ExClub.post({ author_name: name, book_title: bk ? bk.title : '', book_cover: bk ? bk.coverUrl || '' : '', kind: g('ctKd').value, progress_pct: pct, body: body }).then(render); };
    var ch = g('ctChatBt'); if (ch) ch.onclick = function () { var t = g('ctChatIn').value.trim(); if (!t) return; ExClub.post({ author_name: name, book_title: '', book_cover: '', kind: 'chat', progress_pct: 0, body: t }).then(render); };
    box.querySelectorAll('[data-sp]').forEach(function (b) { b.onclick = function () { var p = b.previousElementSibling; if (!p) return; var h = p.classList.toggle('blur-sm'); p.classList.toggle('select-none', h); b.textContent = h ? 'Mostrar spoiler' : 'Ocultar spoiler'; }; });
    box.querySelectorAll('[data-ctlk]').forEach(function (b) { b.onclick = function () { ExClub.like(b.dataset.ctlk, b.dataset.on === '1').then(render); }; });
    box.querySelectorAll('[data-ctdp]').forEach(function (b) { b.onclick = function () { if (confirm('Excluir publicação?')) ExClub.delPost(b.dataset.ctdp).then(render); }; });
    box.querySelectorAll('[data-ctcb]').forEach(function (b) { b.onclick = function () { var inp = box.querySelector('[data-ctci="' + b.dataset.ctcb + '"]'); if (!inp || !inp.value.trim()) return; ExClub.comment(b.dataset.ctcb, name, inp.value.trim()).then(render); }; });
  }
  window.ExClubTab = { render: render };
  window.addEventListener('DOMContentLoaded', function () { setTimeout(render, 120); });
})();
