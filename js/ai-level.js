(()=>{
const g=k=>document.getElementById(k);
async function callAI(title,author,pages){
 const cfg=window.EXLIBRIS_CONFIG||{},sess=window.ExCloud&&ExCloud.getSession();
 if(!cfg.supabaseUrl||!sess)throw new Error('Entre na aba Nuvem primeiro');
 const r=await fetch(cfg.supabaseUrl+'/functions/v1/exlibris-ai',{
  method:'POST',
  headers:{'Content-Type':'application/json','apikey':cfg.supabaseKey,'Authorization':'Bearer '+sess.accessToken},
  body:JSON.stringify({title,author,pages})
 });
 const d=await r.json();if(!r.ok)throw new Error(d.error||'HTTP '+r.status);return d;
}
function inject(selId,getData){
 const sel=g(selId);if(!sel||g('btnAi_'+selId))return;
 const b=document.createElement('button');b.id='btnAi_'+selId;b.type='button';
 b.className='mt-1 w-full py-1.5 rounded-lg border border-gold-500/40 text-gold-500 text-[11px] font-bold hover:bg-gold-500/10';
 b.textContent='Analisar nível com IA';
 const msg=document.createElement('div');msg.className='text-[11px] opacity-80 mt-1 italic';
 sel.parentElement.appendChild(b);sel.parentElement.appendChild(msg);
 b.onclick=async()=>{
  const x=getData();if(!x.title){msg.textContent='Informe o título primeiro.';return;}
  b.disabled=true;msg.textContent='Analisando obra...';
  try{const res=await callAI(x.title,x.author,x.pages);sel.value=String(res.level);msg.textContent='Nível '+res.level+': '+(res.reason||'');}
  catch(e){msg.textContent=e.message||'Erro na IA';}
  b.disabled=false;
 };
}
new MutationObserver(()=>{
 inject('mL',()=>({title:(g('mT')&&g('mT').value||'').trim(),author:(g('mA')&&g('mA').value||'').trim(),pages:+(g('mP')&&g('mP').value||0)}));
 inject('eLv',()=>({title:(g('modalTitle')&&g('modalTitle').textContent||'').trim(),author:'',pages:+(g('ePg')&&g('ePg').value||0)}));
}).observe(document.body,{childList:true,subtree:true});
})();
