(()=>{
const g=k=>document.getElementById(k);
function inject(){
 const btn=g('cIn');if(!btn||g('joinBox'))return;
 const d=document.createElement('details');d.id='joinBox';
 d.className='mt-3 pt-2 border-t border-[#DDD9D0] dark:border-gold-500/15 text-xs';
 d.innerHTML='<summary class="font-bold text-gold-600 dark:text-gold-400">Novo leitor? Criar conta com convite ▸</summary><div class="space-y-2 pt-2"><input id="jNm" placeholder="Seu nome no clube" class="w-full p-2 rounded-lg border bg-transparent"><input id="jEm" placeholder="Seu e-mail" class="w-full p-2 rounded-lg border bg-transparent"><input id="jPw" type="password" placeholder="Crie uma senha (mín. 6)" class="w-full p-2 rounded-lg border bg-transparent"><input id="jCd" placeholder="Código de convite" class="w-full p-2 rounded-lg border bg-transparent"><button id="jGo" type="button" class="w-full py-2 rounded-lg bg-forest-600 text-white font-bold">Criar conta e entrar</button><div id="jMsg" class="text-xs opacity-80"></div></div>';
 btn.parentElement.appendChild(d);
 g('jGo').onclick=async()=>{
  const m=g('jMsg'),b=g('jGo'),name=g('jNm').value.trim(),email=g('jEm').value.trim(),password=g('jPw').value,code=g('jCd').value.trim();
  if(!email||!password||!code){m.textContent='Preencha e-mail, senha e código.';return;}
  b.disabled=true;m.textContent='Criando conta...';
  try{
   const cfg=window.EXLIBRIS_CONFIG||{};
   const r=await fetch(cfg.supabaseUrl+'/functions/v1/exlibris-join',{method:'POST',headers:{'Content-Type':'application/json','apikey':cfg.supabaseKey},body:JSON.stringify({name,email,password,code})});
   const res=await r.json();if(!r.ok)throw new Error(res.error||'HTTP '+r.status);
   await ExCloud.signIn(email,password);
   m.textContent='Conta criada! Entrando...';
   setTimeout(()=>location.reload(),600);
  }catch(e){m.textContent='Erro: '+(e.message||e);b.disabled=false;}
 };
}
new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});
inject();
})();
