(function(){
function key(){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);try{var o=JSON.parse(localStorage.getItem(k)||'');if(o&&Array.isArray(o.books)&&o.books.length)return k}catch(e){}}return null}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function run(bt,stEl){
 if(!window.ExAI||!ExAI.ask){stEl.textContent='Módulo de IA não carregado.';return}
 var k=key();if(!k)return;var st=JSON.parse(localStorage.getItem(k)||'{}'),bs=st.books||[];
 if(!bs.length)return;
 if(!confirm('Analisar o nível de leitura de '+bs.length+' livros com IA?'))return;
 bt.disabled=true;var ok=0,err=0;
 for(var i=0;i<bs.length;i++){
  var b=bs[i];bt.textContent='Analisando '+(i+1)+'/'+bs.length+'...';stEl.textContent=b.title||'Livro';
  try{
   var res=await ExAI.ask({mode:'level',prompt:(b.title||'')+' - '+(b.author||'')+' ('+(b.pages||0)+' p.)',title:b.title||'',author:b.author||'',pages:+b.pages||0});
   var rt=String(res.result||res.text||'');var lv=+(res.level||(rt.match(/[1-4]/)||[0])[0]);
   if(lv>=1&&lv<=4){b.level=lv;ok++}
  }catch(e){err++;stEl.textContent='Erro: '+(e.message||e);if(/401|Sessão/.test(String(e.message||e)))break}
  await sleep(300);
 }
 localStorage.setItem(k,JSON.stringify(st));
 if(window.ExCloud&&ExCloud.getSession&&ExCloud.getSession()){try{await ExCloud.push(st)}catch(e){}}
 stEl.textContent='Concluído: '+ok+' classificados'+(err?' · '+err+' erros':'')+'.';
 bt.textContent='Classificar níveis com IA ('+bs.length+')';bt.disabled=false;
 if(ok)setTimeout(function(){location.reload()},900);
}
function inj(){
 var tab=document.getElementById('tabLevels');if(!tab||tab.classList.contains('pager-ghost')||tab.classList.contains('pager-active')||document.getElementById('aiBatchWrap'))return;
 var k=key();if(!k)return;var n=(JSON.parse(localStorage.getItem(k)||'{}').books||[]).length;
 var w=document.createElement('div');w.id='aiBatchWrap';w.className='mb-3 space-y-1';
 w.innerHTML='<button id="aiBatchBtn" type="button" class="w-full py-2.5 rounded-xl bg-wine-600 text-white text-xs font-bold">Classificar níveis com IA ('+n+' livros)</button><div id="aiBatchSt" class="text-xs opacity-80 text-center"></div>';
 tab.insertBefore(w,tab.firstChild);
 w.querySelector('#aiBatchBtn').onclick=function(){run(this,w.querySelector('#aiBatchSt'))};
}
window.ExAIBatch={inj:inj};setTimeout(inj,50);document.addEventListener('click',function(){setTimeout(inj,120)});
})();
