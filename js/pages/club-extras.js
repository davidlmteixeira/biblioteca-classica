(()=>{
const g=k=>document.getElementById(k);
function enhance(){
 const kd=g('cbKd'),tx=g('cbTx'),bk=g('cbBk');
 if(kd&&!kd.querySelector('option[value="aprendizado"]')){
  kd.insertAdjacentHTML('beforeend','<option value="aprendizado">Aprendizado</option><option value="debate">Debate (spoiler)</option>');
 }
 if(tx&&!g('btnDebAI')){
  const b=document.createElement('button');b.id='btnDebAI';b.type='button';
  b.className='w-full py-1.5 rounded-lg border border-gold-500/40 text-gold-600 dark:text-gold-400 text-xs font-bold';
  b.textContent='Gerar perguntas de debate (IA)';
  b.onclick=async()=>{
   if(!window.ExAI)return;
   const title=(bk&&bk.selectedOptions&&bk.selectedOptions[0]?bk.selectedOptions[0].textContent:'').replace(/—.*—/,'').trim();
   b.disabled=true;b.textContent='Gerando...';
   try{const r=await ExAI.ask({mode:'debates',title:title||'Leitura atual',author:'',chapter:'Geral'});if(r.text)tx.value=r.text;if(kd)kd.value='debate';}
   catch(e){tx.value='Erro IA: '+(e.message||e);}
   b.disabled=false;b.textContent='Gerar perguntas de debate (IA)';
  };
  tx.parentElement.insertBefore(b,tx);
 }
 document.querySelectorAll('#clubOv article').forEach(art=>{
  if(art.dataset.spDone)return;
  const tag=art.querySelector('span.rounded-full');
  const p=art.querySelector('p');
  if(!tag||!p)return;
  const txt=tag.textContent.trim().toLowerCase();
  if(txt==='debate'||txt==='spoiler'||p.textContent.includes('[SPOILER]')){
   art.dataset.spDone='1';
   p.classList.add('blur-sm','select-none','transition');
   const btn=document.createElement('button');btn.type='button';
   btn.className='text-xs font-bold text-gold-500';btn.textContent='Mostrar spoiler';
   btn.onclick=()=>{const h=p.classList.toggle('blur-sm');p.classList.toggle('select-none',h);btn.textContent=h?'Mostrar spoiler':'Ocultar spoiler';};
   p.parentElement.insertBefore(btn,p.nextSibling);
  }
 });
}
new MutationObserver(enhance).observe(document.body,{childList:true,subtree:true});
enhance();
})();
