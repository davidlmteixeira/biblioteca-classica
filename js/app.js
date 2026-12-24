(()=>{
const SK='exlibris_state_v1';
const LV={1:{label:'I · Introdutório',short:'Nível I',mult:1,b:'bg-forest-600/15 text-forest-600 dark:text-forest-400'},2:{label:'II · Intermediário',short:'Nível II',mult:1.3,b:'bg-gold-600/15 text-gold-600 dark:text-gold-400'},3:{label:'III · Clássico Denso',short:'Nível III',mult:1.7,b:'bg-wine-600/15 text-wine-600 dark:text-wine-400'},4:{label:'IV · Obra-Prima',short:'Nível IV',mult:2.2,b:'bg-[#3C2415]/25 text-gold-700 dark:text-gold-400'}};
const SM={reading:{l:'Lendo',c:'bg-gold-500/20 text-gold-700 dark:text-gold-400'},want:{l:'Quero ler',c:'bg-parchment-200 dark:bg-mahogany-800 text-[#5C4E3E] dark:text-[#C8B9A6]'},done:{l:'Lido',c:'bg-forest-600/20 text-forest-700 dark:text-forest-400'},paused:{l:'Pausa',c:'bg-wine-600/15 text-wine-600 dark:text-wine-400'}};
const PALS=['from-[#5C1D24] to-[#340E13]','from-[#243B31] to-[#13221C]','from-[#2C2440] to-[#181326]','from-[#4A351E] to-[#291C0E]','from-[#1F3442] to-[#101C24]'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const fmtD=i=>{if(!i)return'—';const[y,m,d]=i.split('-');return d+'/'+m+'/'+y;};
const def=()=>({activeTab:'shelf',filter:'all',q:'',goal:12,books:[],sessions:[],notes:[],monthly:{}});
let st;try{st={...def(),...(JSON.parse(localStorage.getItem(SK)||'null')||{})};}catch{st=def();}
let c1=null,c2=null,pt=null;
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(st));}catch{}clearTimeout(pt);pt=setTimeout(()=>{if(window.ExCloud&&ExCloud.getSession())ExCloud.push(st).catch(()=>{});},350);};
const toast=(m,t='ok')=>{const b=document.getElementById('toastBox'),e=document.createElement('div');e.className='px-3.5 py-2 rounded-xl shadow-xl text-xs font-bold text-white '+(t==='err'?'bg-wine-600':t==='info'?'bg-gold-600':'bg-forest-600');e.textContent=m;b.appendChild(e);setTimeout(()=>e.remove(),2600);};
const modal=(t,h)=>{document.getElementById('modalTitle').textContent=t;document.getElementById('modalBody').innerHTML=h;document.getElementById('modalBg').classList.remove('hidden');};
const closeM=()=>document.getElementById('modalBg').classList.add('hidden');
document.getElementById('btnCloseModal').onclick=closeM;
const cover=(b,h='h-40')=>b.coverUrl?`<div class="${h} w-full rounded-lg overflow-hidden book-spine bg-mahogany-800"><img src="${esc(b.coverUrl)}" class="w-full h-full object-cover" loading="lazy"/></div>`:`<div class="${h} w-full rounded-lg bg-gradient-to-br ${PALS[(b.p||0)%PALS.length]} book-spine p-2.5 flex flex-col justify-between border border-gold-500/35"><div class="text-[9px] uppercase text-gold-400 font-semibold">${LV[b.level]?.short||'Obra'}</div><div class="font-display text-xs font-bold text-[#F5ECE0] line-clamp-3">${esc(b.title)}</div><div class="text-[9px] text-[#D7C9B4] truncate border-t border-gold-500/25 pt-1">${esc(b.author)}</div></div>`;
const TABS=[['shelf','Estante'],['read','Leitura'],['stats','Evolução'],['levels','Níveis'],['cloud','Nuvem']];
function rNav(){
 const m=document.getElementById('mobileBottomNav'),d=document.getElementById('desktopTabs');
 m.innerHTML=TABS.map(([id,lb])=>`<button data-tab="${id}" class="py-2 rounded-xl text-[11px] font-bold ${st.activeTab===id?'text-wine-600 dark:text-gold-400 bg-wine-600/10':'text-[#6B5D4D] dark:text-[#A69784]'}">${lb}</button>`).join('');
 d.innerHTML=TABS.map(([id,lb])=>`<button data-tab="${id}" class="px-3 py-1.5 rounded-lg text-xs font-semibold ${st.activeTab===id?'bg-wine-600 text-white':'text-[#5C4E3E] dark:text-[#C0B29F] hover:bg-parchment-200 dark:hover:bg-mahogany-800'}">${lb}</button>`).join('');
 document.querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>{st.activeTab=x.dataset.tab;rAll();});
 const s=window.ExCloud&&ExCloud.getSession(),cd=document.getElementById('cloudDot');
 if(cd)cd.textContent=s?'● Nuvem':'● Local';
}
function rShelf(){
 const q=st.q.trim().toLowerCase(),ls=st.books.filter(b=>(st.filter==='all'||b.status===st.filter)&&(!q||b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q)||String(b.isbn||'').includes(q)));
 document.getElementById('tabShelf').innerHTML=`<input id="sQ" value="${esc(st.q)}" placeholder="Buscar por título, autor ou ISBN..." class="w-full min-h-[44px] px-3 rounded-xl bg-parchment-50 dark:bg-mahogany-900 border border-[#D4C6AA] dark:border-gold-500/25"/><div class="flex gap-1.5 overflow-x-auto pb-1">${[['all','Todos ('+st.books.length+')'],['reading','Lendo'],['want','Quero ler'],['done','Lidos'],['paused','Pausa']].map(([k,l])=>`<button data-sf="${k}" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold ${st.filter===k?'bg-wine-600 text-white':'bg-parchment-200 dark:bg-mahogany-900'}">${l}</button>`).join('')}</div><div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${ls.map(b=>{const p=b.pages?Math.min(100,Math.round(b.currentPage/b.pages*100)):0,sm=SM[b.status]||SM.want;return`<div data-bk="${b.id}" class="cursor-pointer rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#D9CEB7] dark:border-gold-500/20 p-2.5 flex flex-col gap-2">${cover(b,'h-44')}<div class="flex justify-between text-[10px]"><span class="px-1.5 py-0.5 rounded font-bold ${sm.c}">${sm.l}</span><span>${p}%</span></div><div class="font-display text-xs font-bold line-clamp-2">${esc(b.title)}</div><div class="text-[10px] text-[#6B5D4D] dark:text-[#A69784] truncate">${esc(b.author)}</div></div>`;}).join('')}</div>${ls.length?'':'<p class="text-center text-xs text-[#6B5D4D] dark:text-[#A69784] py-8">Sua estante está vazia. Toque em <b>+ Livro</b> para buscar pelo ISBN.</p>'}`;
 document.getElementById('sQ').oninput=e=>{st.q=e.target.value;rShelf();};
 document.querySelectorAll('[data-sf]').forEach(x=>x.onclick=()=>{st.filter=x.dataset.sf;rShelf();});
 document.querySelectorAll('[data-bk]').forEach(x=>x.onclick=()=>openBook(x.dataset.bk));
}
window.openBook=function(id){
const b=st.books.find(x=>x.id===id);if(!b)return;
const g=k=>document.getElementById(k);
const oS=Object.keys(SM).map(k=>`<option value="${k}"${b.status===k?' selected':''}>${SM[k].l}</option>`).join('');
const oL=[1,2,3,4].map(n=>`<option value="${n}"${+b.level===n?' selected':''}>Nível ${LV[n-1].r} — ${LV[n-1].t}</option>`).join('');
modal(`<div class="flex gap-3 mb-3">${cover(b,'w-14 h-20')}<div><div class="serif text-base font-bold">${esc(b.title)}</div><div class="text-xs opacity-70">${esc(b.author||'')}</div><div class="text-[11px] opacity-50">ISBN: ${esc(b.isbn||'—')}</div></div></div>
<div class="grid grid-cols-2 gap-2 text-xs mb-2">
<label>Status<select id="eSt" class="w-full mt-1 p-2 rounded border bg-transparent">${oS}</select></label>
<label>Nível<select id="eLv" class="w-full mt-1 p-2 rounded border bg-transparent">${oL}</select></label>
<label>Atual<input id="eCur" type="number" value="${b.cur||0}" class="w-full mt-1 p-2 rounded border bg-transparent"></label>
<label>Páginas<input id="ePg" type="number" value="${b.pages||0}" class="w-full mt-1 p-2 rounded border bg-transparent"></label>
</div>
<label class="text-xs block mb-3">Nota<textarea id="eNt" rows="2" class="w-full mt-1 p-2 rounded border bg-transparent">${esc(b.note||'')}</textarea></label>
<div class="flex gap-2"><button id="bSv" class="flex-1 py-2 rounded font-semibold bg-[#C9A255] text-[#1a1614]">Salvar</button><button id="bDl" class="px-3 py-2 rounded border border-red-500/40 text-red-400">Excluir</button></div>`);
g('bSv').onclick=()=>{b.status=g('eSt').value;b.level=+g('eLv').value;b.cur=Math.max(0,+g('eCur').value||0);b.pages=Math.max(0,+g('ePg').value||0);b.note=g('eNt').value.trim();if(b.status==='done'&&b.pages)b.cur=b.pages;save();closeM();rAll();toast('Salvo');};
g('bDl').onclick=()=>{if(confirm('Excluir este livro?')){st.books=st.books.filter(x=>x.id!==id);save();closeM();rAll();toast('Removido');}};
};
window.openAddBook=function(){
const g=k=>document.getElementById(k);
const oL=[1,2,3,4].map(n=>`<option value="${n}">Nível ${LV[n-1].r}</option>`).join('');
modal(`<div class="serif text-lg font-bold mb-2">Adicionar livro</div>
<div class="flex gap-2 mb-2"><input id="sq" placeholder="Título ou ISBN" class="flex-1 p-2 rounded border bg-transparent text-xs"><button id="bSr" class="px-3 py-2 rounded bg-[#C9A255] text-[#1a1614] text-xs font-semibold">Buscar</button></div>
<div id="sr" class="space-y-1 max-h-36 overflow-y-auto mb-3 text-xs"></div>
<div class="grid grid-cols-2 gap-2 text-xs mb-3">
<input id="mT" placeholder="Título *" class="col-span-2 p-2 rounded border bg-transparent">
<input id="mA" placeholder="Autor" class="col-span-2 p-2 rounded border bg-transparent">
<input id="mP" type="number" placeholder="Páginas" class="p-2 rounded border bg-transparent">
<input id="mI" placeholder="ISBN" class="p-2 rounded border bg-transparent">
<select id="mL" class="p-2 rounded border bg-transparent">${oL}</select>
<input id="mC" placeholder="URL capa" class="p-2 rounded border bg-transparent">
</div>
<button id="bAdd" class="w-full py-2 rounded font-semibold bg-[#C9A255] text-[#1a1614] text-sm">Salvar na estante</button>`);
g('bSr').onclick=async()=>{
const q=g('sq').value.trim();if(!q)return;const box=g('sr');box.textContent='Buscando...';
try{
let items=[];
const r=await fetch('https://openlibrary.org/search.json?q='+encodeURIComponent(q)+'&limit=5');
if(r.ok){const d=await r.json();items=(d.docs||[]).map(x=>({t:x.title||'',a:(x.author_name||[]).join(', '),p:x.number_of_pages_median||0,i:(x.isbn||[])[0]||'',c:x.cover_i?`https://covers.openlibrary.org/b/id/${x.cover_i}-M.jpg`:''}));}
if(!items.length){const r2=await fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=5');if(r2.ok){const d2=await r2.json();items=(d2.items||[]).map(v=>{const i=v.volumeInfo||{};return{t:i.title||'',a:(i.authors||[]).join(', '),p:i.pageCount||0,i:((i.industryIdentifiers||[])[0]||{}).identifier||'',c:((i.imageLinks||{}).thumbnail||'').replace('http:','https:')};});}}
if(!items.length){box.textContent='Nada encontrado.';return;}
box.innerHTML=items.map((x,idx)=>`<button data-i="${idx}" class="w-full text-left p-2 rounded border hover:border-[#C9A255]"><b>${esc(x.t)}</b> — <span class="opacity-70">${esc(x.a)}</span></button>`).join('');
box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{const x=items[+btn.dataset.i];g('mT').value=x.t;g('mA').value=x.a;g('mP').value=x.p||'';g('mI').value=x.i;g('mC').value=x.c;});
}catch(e){box.textContent='Sem conexão para busca.';}
};
g('bAdd').onclick=()=>{const t=g('mT').value.trim();if(!t)return toast('Informe o título');st.books.unshift({id:'b'+Date.now(),title:t,author:g('mA').value.trim(),pages:+g('mP').value||0,cur:0,isbn:g('mI').value.trim(),level:+g('mL').value||1,status:'tbr',cover:g('mC').value.trim(),note:'',added:today()});save();closeM();rAll();toast('Livro adicionado');};
};
window.openAddBook=function(){
const g=k=>document.getElementById(k);
const oL=[1,2,3,4].map(n=>`<option value="${n}">Nível ${LV[n-1].r}</option>`).join('');
modal(`<div class="serif text-lg font-bold mb-2">Adicionar livro</div>
<div class="flex gap-2 mb-2"><input id="sq" placeholder="Título ou ISBN" class="flex-1 p-2 rounded border bg-transparent text-xs"><button id="bSr" class="px-3 py-2 rounded bg-[#C9A255] text-[#1a1614] text-xs font-semibold">Buscar</button></div>
<div id="sr" class="space-y-1 max-h-36 overflow-y-auto mb-3 text-xs"></div>
<div class="grid grid-cols-2 gap-2 text-xs mb-3">
<input id="mT" placeholder="Título *" class="col-span-2 p-2 rounded border bg-transparent">
<input id="mA" placeholder="Autor" class="col-span-2 p-2 rounded border bg-transparent">
<input id="mP" type="number" placeholder="Páginas" class="p-2 rounded border bg-transparent">
<input id="mI" placeholder="ISBN" class="p-2 rounded border bg-transparent">
<select id="mL" class="p-2 rounded border bg-transparent">${oL}</select>
<input id="mC" placeholder="URL capa" class="p-2 rounded border bg-transparent">
</div>
<button id="bAdd" class="w-full py-2 rounded font-semibold bg-[#C9A255] text-[#1a1614] text-sm">Salvar na estante</button>`);
g('bSr').onclick=async()=>{
const q=g('sq').value.trim();if(!q)return;const box=g('sr');box.textContent='Buscando...';
try{
let items=[];
const r=await fetch('https://openlibrary.org/search.json?q='+encodeURIComponent(q)+'&limit=5');
if(r.ok){const d=await r.json();items=(d.docs||[]).map(x=>({t:x.title||'',a:(x.author_name||[]).join(', '),p:x.number_of_pages_median||0,i:(x.isbn||[])[0]||'',c:x.cover_i?`https://covers.openlibrary.org/b/id/${x.cover_i}-M.jpg`:''}));}
if(!items.length){const r2=await fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=5');if(r2.ok){const d2=await r2.json();items=(d2.items||[]).map(v=>{const i=v.volumeInfo||{};return{t:i.title||'',a:(i.authors||[]).join(', '),p:i.pageCount||0,i:((i.industryIdentifiers||[])[0]||{}).identifier||'',c:((i.imageLinks||{}).thumbnail||'').replace('http:','https:')};});}}
if(!items.length){box.textContent='Nada encontrado.';return;}
box.innerHTML=items.map((x,idx)=>`<button data-i="${idx}" class="w-full text-left p-2 rounded border hover:border-[#C9A255]"><b>${esc(x.t)}</b> — <span class="opacity-70">${esc(x.a)}</span></button>`).join('');
box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{const x=items[+btn.dataset.i];g('mT').value=x.t;g('mA').value=x.a;g('mP').value=x.p||'';g('mI').value=x.i;g('mC').value=x.c;});
}catch(e){box.textContent='Sem conexão para busca.';}
};
g('bAdd').onclick=()=>{const t=g('mT').value.trim();if(!t)return toast('Informe o título');st.books.unshift({id:'b'+Date.now(),title:t,author:g('mA').value.trim(),pages:+g('mP').value||0,cur:0,isbn:g('mI').value.trim(),level:+g('mL').value||1,status:'tbr',cover:g('mC').value.trim(),note:'',added:today()});save();closeM();rAll();toast('Livro adicionado');};
};
function rStats(){
const el=document.getElementById('tabStats');if(!el)return;
const done=st.books.filter(b=>b.status==='done').length;
const pgs=(st.logs||[]).reduce((s,l)=>s+l.p,0);
const goal=st.goal||12;
const gp=Math.min(100,Math.round(done/goal*100));
el.innerHTML=`<div class="grid grid-cols-3 gap-2 mb-3 text-center">
<div class="card p-3 rounded-xl border"><div class="text-xl serif font-bold">${done}</div><div class="text-[11px] opacity-70">Concluídos</div></div>
<div class="card p-3 rounded-xl border"><div class="text-xl serif font-bold">${pgs}</div><div class="text-[11px] opacity-70">Páginas</div></div>
<div class="card p-3 rounded-xl border"><div class="text-xl serif font-bold">${gp}%</div><div class="text-[11px] opacity-70">Meta (${goal})</div></div>
</div>
<div class="card p-3 rounded-xl border mb-3"><div class="text-xs font-semibold mb-2">Páginas por mês</div><canvas id="cM" height="140"></canvas></div>
<div class="card p-3 rounded-xl border"><div class="text-xs font-semibold mb-2">Obras por nível</div><canvas id="cL" height="140"></canvas></div>`;
if(!window.Chart)return;
const byM={};(st.logs||[]).forEach(l=>{const m=(l.d||'').slice(0,7);byM[m]=(byM[m]||0)+l.p;});
const mk=Object.keys(byM).sort().slice(-6);
if(window._cM)window._cM.destroy();
window._cM=new Chart(document.getElementById('cM'),{type:'bar',data:{labels:mk,datasets:[{data:mk.map(k=>byM[k]),backgroundColor:'#C9A255'}]},options:{plugins:{legend:{display:false}}}});
const lc=[1,2,3,4].map(n=>st.books.filter(b=>+b.level===n).length);
if(window._cL)window._cL.destroy();
window._cL=new Chart(document.getElementById('cL'),{type:'doughnut',data:{labels:LV.map(x=>x.r),datasets:[{data:lc,backgroundColor:['#497A64','#C9A255','#9E3A47','#6B212A']}]},options:{plugins:{legend:{position:'bottom'}}}});
}
function rLevels(){
const el=document.getElementById('tabLevels');if(!el)return;
const xp=st.books.filter(b=>b.status==='done').reduce((s,b)=>s+(+b.level||1)*100,0)+((st.logs||[]).reduce((s,l)=>s+l.p,0));
const tier=xp>=2500?'Erudito':xp>=1200?'Bibliófilo':xp>=500?'Leitor Assíduo':'Iniciante';
const lv=LV.map((x,i)=>`<div class="card p-2.5 rounded-xl border text-xs flex justify-between"><span><b>${x.r}</b> — ${x.t}</span><span class="opacity-70">${st.books.filter(b=>+b.level===i+1).length} obras</span></div>`).join('');
const qs=(st.quotes||[]).map(q=>`<div class="card p-2.5 rounded-xl border text-xs"><div class="italic">"${esc(q.t)}"</div><div class="flex justify-between opacity-60 mt-1"><span>${esc(q.src||'')}</span><button onclick="delQ('${q.id}')" class="text-red-400">×</button></div></div>`).join('');
el.innerHTML=`<div class="card p-3 rounded-xl border mb-3 flex justify-between items-center"><div><div class="text-[11px] opacity-70">Patente</div><div class="serif text-lg font-bold">${tier}</div></div><div class="text-right"><div class="text-[11px] opacity-70">Experiência</div><div class="serif text-lg font-bold text-[#C9A255]">${xp} XP</div></div></div>
<div class="space-y-1.5 mb-4">${lv}</div>
<div class="flex justify-between items-center mb-2"><div class="serif text-sm font-bold">Caderno de citações</div><button onclick="addQ()" class="text-xs px-2.5 py-1 rounded bg-[#C9A255] text-[#1a1614] font-semibold">+ Citação</button></div>
<div class="space-y-2">${qs||'<div class="text-xs opacity-60">Nenhuma citação salva.</div>'}</div>`;
}
window.addQ=()=>{const t=prompt('Digite a citação ou anotação:');if(!t)return;const src=prompt('Livro / autor (opcional):')||'';(st.quotes=st.quotes||[]).unshift({id:'q'+Date.now(),t:t.trim(),src:src.trim(),d:today()});save();rAll();};
window.delQ=id=>{st.quotes=(st.quotes||[]).filter(q=>q.id!==id);save();rAll();};
function setDot(ok){const d=document.getElementById('cloudDot');if(d)d.className='w-2.5 h-2.5 rounded-full '+(ok?'bg-emerald-400':'bg-amber-400');}
function rCloud(){
const el=document.getElementById('tabCloud');if(!el)return;
const sess=window.ExCloud&&ExCloud.getSession();
el.innerHTML=`<div class="card p-3 rounded-xl border mb-3 text-xs">
<div class="serif text-base font-bold mb-2">Sincronização Supabase</div>
${sess?`<div class="mb-2 opacity-80">Conectado: <b>${esc(sess.email||'usuário')}</b></div><div class="flex gap-2"><button id="cPull" class="flex-1 py-2 rounded border">Baixar</button><button id="cPush" class="flex-1 py-2 rounded bg-[#C9A255] text-[#1a1614] font-semibold">Enviar</button><button id="cOut" class="px-3 py-2 rounded border text-red-400">Sair</button></div>`:`<input id="cEm" placeholder="E-mail" class="w-full p-2 rounded border bg-transparent mb-2"><input id="cPw" type="password" placeholder="Senha" class="w-full p-2 rounded border bg-transparent mb-2"><button id="cIn" class="w-full py-2 rounded bg-[#C9A255] text-[#1a1614] font-semibold">Entrar</button>`}
</div>
<div class="card p-3 rounded-xl border mb-3 text-xs flex justify-between items-center"><span>Meta anual de leitura</span><input id="cGoal" type="number" value="${st.goal||12}" class="w-20 p-1.5 rounded border bg-transparent text-right"></div>
<div class="card p-3 rounded-xl border text-xs flex gap-2"><button id="cExp" class="flex-1 py-2 rounded border">Exportar JSON</button><label class="flex-1 py-2 rounded border text-center cursor-pointer">Importar<input id="cImp" type="file" accept=".json" class="hidden"></label></div>`;
const g=k=>document.getElementById(k);
if(g('cIn'))g('cIn').onclick=async()=>{try{await ExCloud.signIn(g('cEm').value.trim(),g('cPw').value);toast('Conectado');setDot(true);await doPull();rAll();}catch(e){toast('Erro no login');}};
if(g('cOut'))g('cOut').onclick=()=>{ExCloud.clearSession();setDot(false);rAll();};
if(g('cPull'))g('cPull').onclick=doPull;
if(g('cPush'))g('cPush').onclick=async()=>{try{await ExCloud.push(st);toast('Enviado');setDot(true);}catch(e){toast('Erro ao enviar');}};
g('cGoal').onchange=e=>{st.goal=Math.max(1,+e.target.value||12);save();rStats();};
g('cExp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(st,null,2)],{type:'application/json'}));a.download='exlibris-backup.json';a.click();};
g('cImp').onchange=e=>{const f=e.target.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>{try{st=Object.assign(def(),JSON.parse(fr.result));save();rAll();toast('Importado');}catch(x){toast('Arquivo inválido');}};fr.readAsText(f);};
}
async function doPull(){if(!window.ExCloud||!ExCloud.getSession())return;try{const d=await ExCloud.pull();if(d&&d.books){st=Object.assign(def(),d);localStorage.setItem(SK,JSON.stringify(st));setDot(true);rAll();}}catch(e){setDot(false);}}
function rAll(){rNav();rShelf();rRead();rStats();rLevels();rCloud();}
const bt=document.getElementById('btnThemeToggle');
if(bt)bt.onclick=()=>{const r=document.documentElement;const cur=r.dataset.theme==='light'?'dark':'light';r.dataset.theme=cur;localStorage.setItem('exlibris_theme',cur);};
document.documentElement.dataset.theme=localStorage.getItem('exlibris_theme')||'dark';
document.addEventListener('visibilitychange',()=>{if(!document.hidden)doPull();});
window.addEventListener('online',doPull);
setDot(!!(window.ExCloud&&ExCloud.getSession()));
rAll();
doPull();
})();
