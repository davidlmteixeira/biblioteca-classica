(()=>{
const g=k=>document.getElementById(k);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const api=async(p,o={})=>{
 const c=window.EXLIBRIS_CONFIG||{},tok=(ExCloud.getToken?await ExCloud.getToken():((ExCloud.getSession()||{}).accessToken||''));
 const r=await fetch(c.supabaseUrl+'/rest/v1/'+p,{...o,headers:{'apikey':c.supabaseKey,'Authorization':'Bearer '+tok,'Content-Type':'application/json',...(o.headers||{})}});
 if(!r.ok)throw new Error('HTTP '+r.status);return r.status===204?null:r.json().catch(()=>null);
};
async function render(box){
 const s=window.ExCloud&&ExCloud.getSession();if(!s){box.textContent='Entre na aba Nuvem primeiro.';return;}
 const meName=await ExClub.getName().catch(()=>'Leitor');
 let chs=[],progs=[],er='';try{const r=await Promise.all([api('club_challenges?select=*&order=created_at.desc'),api('club_challenge_progress?select=*')]);chs=r[0]||[];progs=r[1]||[];}catch(e){er=e.message||String(e);}
 const cards=(chs||[]).map(ch=>{
  const arr=(progs||[]).filter(x=>x.challenge_id===ch.id).sort((a,b)=>b.done-a.done);
  const mine=arr.find(x=>x.user_id===s.userId),myVal=mine?+mine.done:0;
  const rows=arr.map((m,i)=>{const pc=Math.min(100,Math.round(m.done/ch.target*100));return`<div><div class="flex justify-between text-xs"><span><b>${i+1}º</b> ${esc(m.author_name)}</span><span>${Math.min(m.done,ch.target)}/${ch.target} ${esc(ch.unit)}</span></div><div class="h-1.5 bg-black/10 dark:bg-white/10 rounded-full"><div class="h-full ${i===0?'bg-gold-500':'bg-forest-400'} rounded-full" style="width:${pc}%"></div></div></div>`;}).join('')||'<div class="text-xs opacity-80">Ninguém pontuou ainda.</div>';
  return`<div class="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 space-y-2"><div class="flex justify-between items-center text-xs"><b>${esc(ch.title)}</b><span class="flex items-center gap-2"><span class="opacity-80">${esc(ch.ends_at)}</span>${ch.created_by===s.userId?`<button data-cd="${ch.id}" type="button" class="text-red-400 px-1 font-bold" title="Excluir desafio">✕</button>`:""}</span></div>${rows}<div class="flex gap-1.5 pt-1 text-xs"><button data-cp="${ch.id}" data-max="${ch.target}" data-v="${Math.min(ch.target,myVal+10)}" class="flex-1 py-1 rounded-lg border">+10</button><button data-cp="${ch.id}" data-max="${ch.target}" data-v="${Math.min(ch.target,myVal+25)}" class="flex-1 py-1 rounded-lg border">+25</button><button data-cp="${ch.id}" data-max="${ch.target}" data-v="${Math.min(ch.target,myVal)}" data-ask="1" class="flex-1 py-1 rounded-lg bg-wine-600 text-white font-bold">Meu: ${myVal}</button></div></div>`;
 }).join('')||'<p class="text-xs opacity-80">Nenhum desafio criado ainda.</p>';
 box.innerHTML=`<div class="space-y-2">${er?'<div class="text-xs text-red-400">Aviso: '+esc(er)+'</div>':''}${cards}<div class="flex gap-1.5 pt-1"><input id="nChT" placeholder="Novo desafio (ex: Janeiro Clássico)" class="flex-1 min-w-0 p-2 rounded-lg border bg-transparent text-xs"><input id="nChM" type="number" value="300" class="w-16 p-2 rounded-lg border bg-transparent text-xs"><button id="nChB" type="button" class="px-3 py-2 rounded-lg bg-forest-600 text-white text-xs font-bold">+</button></div></div>`;
 g('nChB').onclick=async()=>{const t=g('nChT').value.trim();if(!t)return;await api('club_challenges',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify({title:t,target:+g('nChM').value||300,unit:'p.',ends_at:'Em aberto',created_by:s.userId})});render(box);};
 box.querySelectorAll('[data-cd]').forEach(b=>b.onclick=async()=>{if(!confirm('Excluir este desafio e todos os registros dele?'))return;await api('club_challenge_progress?challenge_id=eq.'+b.dataset.cd,{method:'DELETE'}).catch(()=>{});await api('club_challenges?id=eq.'+b.dataset.cd,{method:'DELETE'});render(box);});
 box.querySelectorAll('[data-cp]').forEach(b=>b.onclick=async()=>{const mx=+b.dataset.max||99999;let v=+b.dataset.v;if(b.dataset.ask){const p=prompt('Seu total neste desafio (máx. '+mx+'):',String(v));if(p===null)return;v=Math.max(0,+p||0);}v=Math.min(mx,v);await api('club_challenge_progress',{method:'POST',headers:{'Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({challenge_id:b.dataset.cp,user_id:s.userId,author_name:meName,done:v,updated_at:new Date().toISOString()})});render(box);});
}
function inject(){
 const ov=g('clubOv');if(!ov||ov.classList.contains('hidden')||g('chWrap'))return;
 const wrap=ov.querySelector('.max-w-xl');if(!wrap)return;
 const d=document.createElement('details');d.id='chWrap';
 d.className='p-3 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#DDD9D0] dark:border-gold-500/20 text-xs';
 d.innerHTML='<summary class="font-bold text-gold-600 dark:text-gold-400 flex justify-between"><span>Desafios entre leitores</span><span class="chev">▸</span></summary><div id="chBody" class="pt-2.5">Carregando...</div>';
 wrap.insertBefore(d,wrap.children[1]||null);
 d.ontoggle=()=>{if(d.open)render(g('chBody')).catch(e=>{const b=g('chBody');if(b)b.textContent='Erro: '+(e.message||e);});};
 d.querySelector('summary').addEventListener('click',()=>setTimeout(()=>{if(d.open)render(g('chBody')).catch(e=>{const b=g('chBody');if(b)b.textContent='Erro: '+(e.message||e);});},60));
}
new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});
})();
