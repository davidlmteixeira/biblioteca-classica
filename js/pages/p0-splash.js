/* Ex Libris — Página 0 (Capa & Login) | Design Freeze — Paridade 1:1 com Canvas */
(function () {
  var P0_W = [
    { id: 'tolkien', n: 'Bosque Antigo', q: '“Tudo o que temos de decidir é o que fazer com o tempo que nos é dado.”' },
    { id: 'lewis', n: 'Inverno & Lareira', q: '“Algum dia você terá idade suficiente para voltar a ler contos de fadas.”' },
    { id: 'potter', n: 'Salão Escarlate', q: '“As palavras são nossa fonte mais inesgotável de magia.”' },
    { id: 'classic', n: 'Edição Clássica', q: '“Ler é viajar sem sair do lugar.”' },
    { id: 'noir', n: 'Névoa Noturna', q: '“A beleza salvará o mundo.”' }
  ];
  var si = 0;
  var spAuto = null;

  function p0Toast(msg) {
    var t = document.getElementById('p0Toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'p0Toast';
      t.className = 'p0-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function applyWorldToApp(wid) {
    document.documentElement.setAttribute('data-world', wid);
    try { localStorage.setItem('exlibris_world', wid); } catch (e) {}
    if (window.ExLibrisWorlds && typeof window.ExLibrisWorlds.setWorld === 'function') {
      try { window.ExLibrisWorlds.setWorld(wid); } catch (e) {}
    }
  }

  function rSplash(smooth) {
    var w = P0_W[si];
    document.documentElement.setAttribute('data-world', w.id);
    var bgs = document.querySelectorAll('#splash .sp-bg');
    for (var i = 0; i < bgs.length; i++) bgs[i].classList.remove('on');
    var bg = document.getElementById('spBg-' + w.id);
    if (bg) bg.classList.add('on');
    var mid = document.querySelector('#splash .sp-mid');
    var wEl = document.getElementById('spWorld');
    var qEl = document.getElementById('spQuote');
    var red = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (smooth && mid) {
      mid.classList.add('fade');
      setTimeout(function () {
        if (wEl) wEl.textContent = w.n;
        if (qEl) qEl.textContent = w.q;
        mid.classList.remove('fade');
      }, 240);
    } else {
      if (wEl) wEl.textContent = w.n;
      if (qEl) qEl.textContent = w.q;
    }
    var dots = document.getElementById('spDots');
    if (dots) {
      dots.innerHTML = P0_W.map(function (_, k) {
        return '<button type="button" class="sp-dot-hit' + (k === si ? ' on' : '') + '" aria-label="Mundo ' + (k + 1) + '" onclick="window.p0SelectWorld(' + k + ')"><span class="sp-dot"></span></button>';
      }).join('');
    }
  }

  function resetSpAuto() {
    clearInterval(spAuto);
    spAuto = setInterval(function () {
      var sp = document.getElementById('splash');
      var f = document.getElementById('spForm');
      var formOpen = f && f.style.display === 'flex';
      if (!sp || sp.classList.contains('hide') || formOpen) return;
      si = (si + 1) % P0_W.length;
      rSplash(true);
    }, 7000);
  }

  window.p0SelectWorld = function (k) {
    si = k;
    rSplash(true);
    resetSpAuto();
  };

  window.clrSpMsg = function () {
    var e = document.getElementById('spErr');
    var o = document.getElementById('spOk');
    var em = document.getElementById('spEmail');
    var pw = document.getElementById('spPass');
    if (e) e.classList.remove('show');
    if (o) o.classList.remove('show');
    if (em) em.classList.remove('err');
    if (pw) pw.classList.remove('err');
  };

  function showSpErr(m, fieldId) {
    window.clrSpMsg();
    var e = document.getElementById('spErr');
    if (e) { e.textContent = m; e.classList.add('show'); }
    var f = fieldId && document.getElementById(fieldId);
    if (f) { f.classList.add('err'); f.focus(); }
  }

  function showSpOk(m) {
    window.clrSpMsg();
    var o = document.getElementById('spOk');
    if (o) { o.textContent = m; o.classList.add('show'); }
  }

  window.toggleSpMode = function (saved) {
    window.clrSpMsg();
    var lg = document.getElementById('spLogged');
    var fm = document.getElementById('spForm');
    if (lg) lg.style.display = saved ? 'flex' : 'none';
    if (fm) fm.style.display = saved ? 'none' : 'flex';
    resetSpAuto();
  };

  window.togglePass = function () {
    var p = document.getElementById('spPass');
    var b = document.getElementById('spEye');
    if (!p || !b) return;
    var show = p.type === 'password';
    p.type = show ? 'text' : 'password';
    b.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
    b.style.color = show ? 'var(--gold)' : 'rgba(212,200,174,.78)';
  };

  window.setAuthTab = function (m) {
    window.clrSpMsg();
    var tL = document.getElementById('stLogin');
    var tR = document.getElementById('stReg');
    var fw = document.getElementById('spForgotWrap');
    var pw = document.getElementById('spPass');
    var sb = document.getElementById('spSubmit');
    if (tL) tL.classList.toggle('on', m === 'login');
    if (tR) tR.classList.toggle('on', m === 'reg');
    if (fw) fw.style.display = m === 'login' ? 'flex' : 'none';
    if (pw) pw.setAttribute('autocomplete', m === 'login' ? 'current-password' : 'new-password');
    if (sb) sb.textContent = m === 'login' ? 'Entrar na Estante' : 'Criar conta';
  };

  window.doSpReset = function () {
    var em = (document.getElementById('spEmail').value || '').trim();
    if (!em || em.indexOf('@') < 1 || em.indexOf('.') < 3) {
      showSpErr('Digite um e-mail válido acima para receber o link.', 'spEmail');
      return;
    }
    showSpOk('Link de redefinição enviado para ' + em + '.');
  };

  window.enterApp = function () {
    applyWorldToApp(P0_W[si].id);
    var sp = document.getElementById('splash');
    if (sp) sp.classList.add('hide');
  };

  window.openSplash = function () {
    var sp = document.getElementById('splash');
    if (sp) sp.classList.remove('hide');
    rSplash(false);
    resetSpAuto();
  };

  window.doSpAuth = function () {
    var em = (document.getElementById('spEmail').value || '').trim();
    var pw = document.getElementById('spPass').value || '';
    if (!em || em.indexOf('@') < 1 || em.indexOf('.') < 3) { showSpErr('Informe um e-mail válido.', 'spEmail'); return; }
    if (pw.length < 6) { showSpErr('A senha precisa ter pelo menos 6 caracteres.', 'spPass'); return; }
    window.clrSpMsg();
    var btn = document.getElementById('spSubmit');
    var orig = btn ? btn.textContent : 'Entrar na Estante';
    if (btn) { btn.disabled = true; btn.textContent = 'Verificando…'; }
    setTimeout(function () {
      if (btn) { btn.disabled = false; btn.textContent = orig; }
      window.enterApp();
      p0Toast('Bem-vindo! Sessão ativa.');
    }, 550);
  };

  window.doOAuth = function (provider) {
    window.enterApp();
    p0Toast('Conectado via ' + provider + ' (Supabase OAuth).');
  };

  window.openLegal = function (k) {
    var bg = document.getElementById('p0LegalBg');
    if (!bg) {
      bg = document.createElement('div');
      bg.id = 'p0LegalBg';
      bg.onclick = function (ev) { if (ev.target === bg) bg.classList.remove('open'); };
      document.body.appendChild(bg);
    }
    var title = k === 'termos' ? 'Termos de Uso' : 'Privacidade';
    var body = k === 'termos'
      ? 'Ao criar conta no Ex Libris, você concorda em manter respeito no Clube e não publicar conteúdo impróprio ou spoilers sem aviso. Recursos do plano Ex Libris Pro seguem as regras da Google Play e App Store.'
      : 'Seus livros, anotações e progresso ficam protegidos no Supabase (RLS). Nunca vendemos seus dados, e você pode exportar ou excluir sua conta a qualquer momento na aba Nuvem &amp; Conta.';
    bg.innerHTML =
      '<div class="p0-legal-card">' +
      '<div class="p0-legal-hd"><strong>' + title + '</strong>' +
      '<button type="button" class="p0-legal-close" aria-label="Fechar" id="p0LegalX">✕</button></div>' +
      '<div class="p0-legal-bd">' + body + '</div>' +
      '<button type="button" class="p0-legal-ok" id="p0LegalOk">Entendi</button>' +
      '</div>';
    document.getElementById('p0LegalX').onclick = function () { bg.classList.remove('open'); };
    document.getElementById('p0LegalOk').onclick = function () { bg.classList.remove('open'); };
    bg.classList.add('open');
  };

  function initP0() {
    var sp = document.getElementById('splash');
    if (!sp) return;
    try {
      var saved = localStorage.getItem('exlibris_world');
      if (saved) {
        for (var i = 0; i < P0_W.length; i++) {
          if (P0_W[i].id === saved) { si = i; break; }
        }
      }
    } catch (e) {}
    rSplash(false);
    resetSpAuto();

    var sx = 0, sy = 0;
    sp.addEventListener('touchstart', function (ev) {
      if (ev.target.closest && ev.target.closest('.sp-card')) return;
      sx = ev.touches[0].clientX;
      sy = ev.touches[0].clientY;
    }, { passive: true });
    sp.addEventListener('touchend', function (ev) {
      if (!sx) return;
      var dx = ev.changedTouches[0].clientX - sx;
      var dy = ev.changedTouches[0].clientY - sy;
      sx = 0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        si = (si + (dx < 0 ? 1 : -1) + P0_W.length) % P0_W.length;
        rSplash(true);
        resetSpAuto();
      }
    }, { passive: true });

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var cv = document.getElementById('spFx');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), parts = [], w = 0, h = 0, lastW = '';
    function resize() { w = cv.width = window.innerWidth; h = cv.height = window.innerHeight; }
    function seed(wid) {
      lastW = wid; parts = [];
      var n = wid === 'noir' ? 38 : (wid === 'lewis' ? 34 : 24);
      for (var i = 0; i < n; i++) {
        parts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: wid === 'noir' ? 1 : (0.8 + Math.random() * 2.1),
          vx: wid === 'noir' ? -0.35 : (Math.random() - 0.5) * 0.32,
          vy: wid === 'lewis' ? (0.45 + Math.random() * 0.8) : (wid === 'noir' ? (2.8 + Math.random() * 2.4) : (-0.18 - Math.random() * 0.38)),
          a: 0.25 + Math.random() * 0.55
        });
      }
    }
    resize();
    window.addEventListener('resize', resize);
    function tick() {
      var curSp = document.getElementById('splash');
      if (curSp && !curSp.classList.contains('hide')) {
        var wid = document.documentElement.getAttribute('data-world') || 'tolkien';
        if (wid !== lastW) seed(wid);
        ctx.clearRect(0, 0, w, h);
        for (var i = 0; i < parts.length; i++) {
          var p = parts[i];
          p.x += p.vx; p.y += p.vy;
          if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
          if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
          if (p.x < -8) { p.x = w + 8; p.x = Math.random() * w; }
          if (p.x > w + 8) { p.x = -8; }
          ctx.globalAlpha = p.a;
          if (wid === 'noir') {
            ctx.strokeStyle = 'rgba(217,203,168,.55)';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 1.5, p.y + 9); ctx.stroke();
          } else {
            ctx.fillStyle = wid === 'lewis' ? '#eef5ff' : (wid === 'potter' ? '#f6d27a' : (wid === 'classic' ? '#ecd3a0' : '#fbdf7a'));
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initP0);
  else initP0();
})();
