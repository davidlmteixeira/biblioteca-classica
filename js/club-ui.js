(()=>{
const g=k=>document.getElementById(k);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dt=i=>{try{return new Date(i).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});}catch{return'';}};
const KL={progresso:'Progresso',citacao:'Citação',resenha:'Resenha',indicacao:'Indicação'};
const getBooks=()=>{try{return(JSON.parse(localStorage.getItem('exlibris_state_v1')||'{}').books)||[];}catch{return[];}};
function ensureBtn(){return;
 const t=g('btnAddBookTop');if(!t||g('btnClubTop'))return;
 const b=document.createElement('button');b.id='btnClubTop';b.type='button';
 b.className='h-9 px-3 rounded-full text-xs font-bold border border-gold-500/40 text-gold-600 dark:text-gold-400 hover:bg-gold-500/10';
 b.textContent='Clube';b.onclick=openClub;t.parentElement.insertBefore(b,t);
}
async function openClub(){
 let ov=g('clubOv');
 if(!ov){
  ov=document.createElement('div');ov.id='clubOv';
  ov.className='fixed inset-0 z-50 bg-parchment-100 dark:bg-mahogany-950 overflow-y-auto overflow-x-hidden p-3 sm:p-5';
  document.body.appendChild(ov);
 }
 ov.classList.remove('hidden');
 if(!window.ExClub||!ExClub.ses()){
  ov.innerHTML='<div class="max-w-xl mx-auto pt-10 text-center space-y-3"><h2 class="font-display text-2xl font-bold">Clube do Livro</h2><p class="text-xs opacity-70">Entre na aba <b>Nuvem</b> com seu login convidado para acessar o clube.</p><button onclick="document.getElementById(\'clubOv\').classList.add(\'hidden\')" class="px-4 py-2 rounded-lg bg-wine-600 text-white text-xs font-bold">Voltar</button></div>';
  return;
 }
 await render(ov);
}
async function render(ov){
 ov.innerHTML='<div class="max-w-xl mx-auto text-center text-xs opacity-60 py-10">Carregando clube...</div>';
 const me=ExClub.ses().userId,name=await ExClub.getName().catch(()=>'Leitor');
 const[posts,likes,comms]=await Promise.all([ExClub.feed(),ExClub.likes(),ExClub.comments()]).catch(()=>[[],[],[]]);
 const books=getBooks();
 const bOpts='<option value="">— Escolher livro da estante —</option>'+books.map((b,i)=>`<option value="${i}">${esc(b.title)}</option>`).join('');
 const lkMap={};(likes||[]).forEach(l=>{lkMap[l.post_id]=lkMap[l.post_id]||[];lkMap[l.post_id].push(l.user_id);});
 const cmMap={};(comms||[]).forEach(c=>{cmMap[c.post_id]=cmMap[c.post_id]||[];cmMap[c.post_id].push(c);});
 const cards=(posts||[]).map(p=>{
  const arr=lkMap[p.id]||[],liked=arr.includes(me),cs=cmMap[p.id]||[];
  const cov=p.book_cover?`<img src="${esc(p.book_cover)}" class="w-11 h-16 object-cover rounded shrink-0 border border-gold-500/30">`:'';
  const cHtml=cs.map(c=>`<div class="text-[11px] bg-black/5 dark:bg-white/5 rounded-lg px-2 py-1"><b>${esc(c.author_name)}</b>: ${esc(c.body)}</div>`).join('');
  return`<article class="p-3 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#D9CEB7] dark:border-gold-500/20 space-y-2"><div class="flex justify-between text-[11px]"><span class="font-bold">${esc(p.author_name)} <span class="opacity-50 font-normal">· ${dt(p.created_at)}</span></span><span class="px-2 py-0.5 rounded-full bg-gold-500/15 text-gold-600 dark:text-gold-400 font-semibold">${KL[p.kind]||'Nota'}</span></div>${p.book_title?`<div class="flex gap-2.5 items-center">${cov}<div class="min-w-0 flex-1"><div class="font-display text-sm font-bold truncate">${esc(p.book_title)}</div><div class="h-1.5 bg-black/10 dark:bg-white/10 rounded mt-1"><div class="h-full bg-gold-500 rounded" style="width:${Math.min(100,+p.progress_pct||0)}%"></div></div><div class="text-[10px] opacity-60">${+p.progress_pct||0}% lido</div></div></div>`:''}<p class="text-xs whitespace-pre-wrap">${esc(p.body)}</p><div class="flex gap-3 text-xs pt-1"><button data-lk="${p.id}" data-on="${liked?0:1}" class="font-semibold ${liked?'text-wine-500':'opacity-70'}">${liked?'♥':'♡'} ${arr.length}</button>${p.user_id===me?`<button data-dp="${p.id}" class="text-red-400 ml-auto">Excluir</button>`:''}</div><div class="space-y-1">${cHtml}</div><div class="flex gap-1.5"><input data-ci="${p.id}" placeholder="Comentar..." class="flex-1 px-2.5 py-1.5 rounded-lg border bg-transparent text-[11px]"><button data-cb="${p.id}" class="px-2.5 py-1.5 rounded-lg bg-wine-600 text-white text-[11px] font-bold">OK</button></div></article>`;
 }).join('')||'<p class="text-center text-xs opacity-60 py-6">Nenhuma publicação ainda. Seja o primeiro!</p>';
 ov.innerHTML=`<div class="max-w-xl mx-auto space-y-3 pb-10"><div class="flex flex-wrap items-center justify-between gap-2"><h2 class="font-display text-xl font-bold">Clube do Livro</h2><div class="flex gap-1.5 text-xs"><button id="cbNm" class="px-2.5 py-1.5 rounded-lg border">${esc(name)}</button><button id="cbRf" class="px-2.5 py-1.5 rounded-lg border">↻</button><button id="cbCl" class="px-2.5 py-1.5 rounded-lg bg-wine-600 text-white font-bold">✕</button></div></div><details class="p-3 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-gold-500/35 text-xs"><summary class="font-bold text-gold-600 dark:text-gold-400 flex justify-between items-center"><span>+ Nova publicação</span><span class="chev">▸</span></summary><div class="space-y-2 pt-2.5"><div class="flex flex-col sm:flex-row gap-2"><select id="cbBk" class="w-full min-w-0 sm:flex-1 p-2.5 rounded-xl border bg-transparent">${bOpts}</select><select id="cbKd" class="w-full sm:w-auto p-2.5 rounded-xl border bg-transparent"><option value="progresso">Progresso</option><option value="citacao">Citação</option><option value="resenha">Resenha</option><option value="indicacao">Indicação</option></select></div><textarea id="cbTx" rows="2" placeholder="Compartilhe uma reflexão, trecho ou avanço..." class="w-full p-2 rounded-lg border bg-transparent"></textarea><button id="cbPb" class="w-full py-2 rounded-lg bg-wine-600 text-white font-bold">Publicar no Clube</button></div></details><div class="space-y-3">${cards}</div></div>`;
 g('cbCl').onclick=()=>ov.classList.add('hidden');
 g('cbRf').onclick=()=>render(ov);
 g('cbNm').onclick=async()=>{const n=prompt('Seu nome no clube:',name);if(n&&n.trim()){await ExClub.saveName(n.trim());render(ov);}};
 g('cbPb').onclick=async()=>{const body=g('cbTx').value.trim();if(!body)return;const idx=g('cbBk').value,bk=idx!==''?books[+idx]:null,pct=bk&&bk.pages?Math.min(100,Math.round((bk.currentPage||0)/bk.pages*100)):0;await ExClub.post({author_name:name,book_title:bk?bk.title:'',book_cover:bk?bk.coverUrl||'':'',kind:g('cbKd').value,progress_pct:pct,body});render(ov);};
 ov.querySelectorAll('[data-lk]').forEach(b=>b.onclick=async()=>{await ExClub.like(b.dataset.lk,b.dataset.on==='1');render(ov);});
 ov.querySelectorAll('[data-dp]').forEach(b=>b.onclick=async()=>{if(confirm('Excluir publicação?')){await ExClub.delPost(b.dataset.dp);render(ov);}});
 ov.querySelectorAll('[data-cb]').forEach(b=>b.onclick=async()=>{const id=b.dataset.cb,inp=ov.querySelector('[data-ci="'+id+'"]'),tx=inp.value.trim();if(!tx)return;await ExClub.comment(id,name,tx);render(ov);});
}
ensureBtn();
setTimeout(ensureBtn,800);
})();
