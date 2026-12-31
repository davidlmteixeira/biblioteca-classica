(()=>{
const SK='exlibris_state_v1',g=k=>document.getElementById(k);
const getSt=()=>{try{return JSON.parse(localStorage.getItem(SK)||'{}');}catch{return{};}};
function injectShelf(){
 return;
 const s=g('tabShelf');if(!s||g('aiNextBox'))return;
 const d=document.createElement('details');d.id='aiNextBox';
 d.className='rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#DDD9D0] dark:border-gold-500/20 p-3';
 d.innerHTML='<summary class="text-sm font-bold text-gold-600 dark:text-gold-400 flex justify-between"><span>Sugerir próxima leitura (IA)</span><span class="chev">▸</span></summary><div class="pt-2.5 space-y-2 text-sm"><button id="bNextAI" type="button" class="w-full py-2 rounded-xl bg-wine-600 text-white font-bold text-xs">Escolher da minha estante</button><div id="oNextAI" class="text-xs leading-relaxed opacity-90 whitespace-pre-wrap"></div></div>';
 s.appendChild(d);
 g('bNextAI').onclick=async()=>{
  const want=(getSt().books||[]).filter(b=>b.status==='want').map(b=>({title:b.title,author:b.author,pages:b.pages,level:b.level}));
  if(!want.length){g('oNextAI').textContent='Nenhum livro em "Quero ler".';return;}
  g('oNextAI').textContent='Pensando...';
  try{const r=await ExAI.ask({mode:'next_pick',candidates:want});g('oNextAI').textContent=r.text||'';}catch(e){g('oNextAI').textContent='Erro: '+(e.message||e);}
 };
}
function injectRead(){
 const r=g('tabRead');if(!r||g('aiReadBox'))return;
 const d=document.createElement('details');d.id='aiReadBox';
 d.className='rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#DDD9D0] dark:border-gold-500/20 p-3';
 d.innerHTML='<summary class="text-sm font-bold text-gold-600 dark:text-gold-400 flex justify-between"><span>Explicar trecho &amp; Onde parei? (IA)</span><span class="chev">▸</span></summary><div class="pt-2.5 space-y-2 text-xs"><textarea id="iExAI" rows="2" placeholder="Cole uma frase difícil ou deixe vazio para resumo sem spoiler..." class="w-full p-2.5 rounded-xl border bg-transparent"></textarea><div class="flex gap-2"><button id="bExAI" type="button" class="flex-1 py-2 rounded-xl bg-wine-600 text-white font-bold">Explicar trecho</button><button id="bRcAI" type="button" class="flex-1 py-2 rounded-xl border border-gold-500/40 text-gold-600 dark:text-gold-400 font-bold">Onde parei?</button></div><div id="oReadAI" class="text-xs leading-relaxed opacity-90 whitespace-pre-wrap"></div></div>';
 r.appendChild(d);
 g('bExAI').onclick=async()=>{
  const tx=g('iExAI').value.trim();if(!tx){g('oReadAI').textContent='Cole um trecho primeiro.';return;}
  g('oReadAI').textContent='Analisando...';
  try{const res=await ExAI.ask({mode:'explain',excerpt:tx});g('oReadAI').textContent=res.text||'';}catch(e){g('oReadAI').textContent='Erro: '+(e.message||e);}
 };
 g('bRcAI').onclick=async()=>{
  const bk=(getSt().books||[]).find(b=>b.status==='reading');
  if(!bk){g('oReadAI').textContent='Marque um livro como "Lendo" primeiro.';return;}
  g('oReadAI').textContent='Resumindo sem spoiler...';
  try{const res=await ExAI.ask({mode:'recap',title:bk.title,author:bk.author||'',currentPage:bk.currentPage||0,pages:bk.pages||0});g('oReadAI').textContent=res.text||'';}catch(e){g('oReadAI').textContent='Erro: '+(e.message||e);}
 };
}
new MutationObserver(()=>{injectShelf();injectRead();}).observe(document.body,{childList:true,subtree:true});
injectShelf();injectRead();
})();
