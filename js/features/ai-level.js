(()=>{
const g=k=>document.getElementById(k);
const SZ=[15,17,19];let si=0;
try{si=Math.max(0,SZ.indexOf(+(localStorage.getItem('exlibris_fs')||15)));}catch{}
const ap=()=>{document.body.style.fontSize=SZ[si]+'px';const b=g('btnFontSz');if(b)b.textContent=['A','A+','A++'][si];};
ap();const bf=g('btnFontSz');if(bf)bf.onclick=()=>{si=(si+1)%3;ap();try{localStorage.setItem('exlibris_fs',SZ[si]);}catch{}};
async function ask(payload){
 const cfg=window.EXLIBRIS_CONFIG||{},ses=window.ExCloud&&ExCloud.getSession();
 if(!cfg.supabaseUrl||!ses)throw new Error('Entre na aba Nuvem primeiro');
 const tok=ExCloud.getToken?await ExCloud.getToken():ses.accessToken;
 const r=await fetch(cfg.supabaseUrl+'/functions/v1/exlibris-ai',{method:'POST',headers:{'Content-Type':'application/json','apikey':cfg.supabaseKey,'Authorization':'Bearer '+tok},body:JSON.stringify(payload)});
 if(r.status===401)throw new Error('Sessão expirada — saia e entre novamente na aba Nuvem.');
 const d=await r.json();if(!r.ok)throw new Error(d.error||'HTTP '+r.status);return d;
}
window.ExAI={ask};
function inj(id,get){
 if(id==='eLv'||id==='mL')return;
 const sel=g(id);if(!sel||g('aiB_'+id))return;
 const b=document.createElement('button');b.id='aiB_'+id;b.type='button';
 b.className='mt-1.5 w-full py-2 rounded-lg border border-gold-500/40 text-gold-600 dark:text-gold-400 text-xs font-bold';
 b.textContent='Analisar nível com IA';
 const m=document.createElement('div');m.className='text-xs opacity-80 mt-1 italic';
 sel.parentElement.appendChild(b);sel.parentElement.appendChild(m);
 b.onclick=async()=>{
  const x=get();if(!x.title){m.textContent='Informe o título primeiro.';return;}
  b.disabled=true;m.textContent='Analisando...';
  try{const res=await ask({mode:'level',prompt:x.title+' - '+x.author+' ('+x.pages+' p.)',...x});const rt=String(res.result||res.text||'');const lv=res.level||(rt.match(/[1-4]/)||[1])[0];const rs=res.reason||rt;sel.value=String(lv);m.textContent=rs.startsWith('Nível')?rs:'Nível '+lv+': '+rs;}
  catch(e){m.textContent=e.message||'Erro na IA';}
  b.disabled=false;
 };
}
new MutationObserver(()=>{
 inj('mL',()=>({title:(g('mT')&&g('mT').value||'').trim(),author:(g('mA')&&g('mA').value||'').trim(),pages:+(g('mP')&&g('mP').value||0)}));
 inj('eLv',()=>({title:(g('modalTitle')&&g('modalTitle').textContent||'').trim(),author:'',pages:+(g('ePg')&&g('ePg').value||0)}));
}).observe(document.body,{childList:true,subtree:true});
})();
