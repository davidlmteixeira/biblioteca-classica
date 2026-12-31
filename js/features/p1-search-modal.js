(function(){
var RM=['','I','II','III','IV'],ST=[['all','Todos'],['reading','Lendo'],['want','Quero ler'],['done','Lidos'],['paused','Pausa']],SL={reading:'Lendo',want:'Quero ler',done:'Lido',paused:'Pausa'},PR={reading:0,paused:1,want:2,done:3};
var fl='all',lim=20,STEP=20;
var chv='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="opacity:.35;flex-shrink:0"><path d="m9 6 6 6-6 6"/></svg>';
function nm(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function esc(x){return String(x||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function books(){if(window.ExSearchBooks)return window.ExSearchBooks()||[];try{for(var i=0;i<localStorage.length;i++){var o=JSON.parse(localStorage.getItem(localStorage.key(i))||'');if(o&&Array.isArray(o.books))return o.books;}}catch(e){}return [];}
function close(){var o=document.getElementById('p1SearchOv');if(o)o.remove();document.body.style.overflow='';}
function score(b,nq){if(!nq)return PR[b.status]!==undefined?PR[b.status]:9;var t=nm(b.title);if(t.indexOf(nq)===0)return 0;if(t.indexOf(nq)>=0)return 1;if(nm(b.author).indexOf(nq)>=0)return 2;return 3;}
function render(){
  var q=(document.getElementById('p1SqIn')||{}).value||'';
  var bs=books(),nq=nm(q.trim());
  var cnt={all:bs.length,reading:0,want:0,done:0,paused:0};
  bs.forEach(function(b){if(cnt[b.status]!==undefined)cnt[b.status]++;});
  var ch=document.getElementById('p1SqCh');
  if(ch)ch.innerHTML=ST.map(function(s){return '<button type="button" data-p1f="'+s[0]+'" class="p1-schip'+(fl===s[0]?' on':'')+'">'+s[1]+' <span>'+cnt[s[0]]+'</span></button>';}).join('');
  var rs=bs.filter(function(b){return (fl==='all'||b.status===fl)&&(!nq||nm(b.title+' '+b.author+' '+(b.isbn||'')).indexOf(nq)>=0);});
  rs.sort(function(a,b){var d=score(a,nq)-score(b,nq);return d!==0?d:String(a.title||'').localeCompare(String(b.title||''),'pt-BR');});
  var ls=document.getElementById('p1SqLs');if(!ls)return;
  if(!rs.length){ls.innerHTML='<div class="p1-sempty">Nenhuma obra encontrada.</div>';return;}
  var sl=rs.slice(0,lim),rest=rs.length-sl.length;
  var html=sl.map(function(b,i){
    var p=b.pages?Math.min(100,Math.round((b.currentPage||0)/b.pages*100)):0;
    var on=b.status==='reading',br=i>0?'border-top:1px solid rgba(233,205,116,.10);':'';
    var meta=(SL[b.status]||'')+(b.pages?' · '+(b.currentPage||0)+'/'+b.pages+' p. ('+p+'%)':'');
    return '<button type="button" data-p1bk="'+esc(b.id)+'" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px;min-height:54px;text-align:left;'+br+(on?'background:rgba(251,223,122,.07);border-radius:10px':'')+'"><div class="min-w-0 flex-1"><div class="p1-si-t" style="'+(on?'color:#FBDF7A':'')+'">'+esc(b.title)+'</div><div class="p1-si-s truncate">'+esc(b.author||'Autor não informado')+' · Nível '+(RM[+b.level||1]||b.level)+' · '+esc(meta)+'</div></div>'+chv+'</button>';
  }).join('');
  if(rest>0)html+='<button type="button" id="p1SqMore" class="p1-smore">Mostrar mais ('+rest+' restantes)</button>';
  else if(rs.length>STEP)html+='<div class="p1-smeta">'+rs.length+' obras exibidas</div>';
  ls.innerHTML=html;
  var mr=document.getElementById('p1SqMore');if(mr)mr.onclick=function(){lim+=STEP;render();};
  ls.querySelectorAll('[data-p1bk]').forEach(function(el){el.onclick=function(){var id=el.dataset.p1bk;close();if(window.openBook)window.openBook(id);};});
  if(ch)ch.querySelectorAll('[data-p1f]').forEach(function(el){el.onclick=function(){fl=el.dataset.p1f;lim=STEP;render();};});
}
function open(){
  close();fl='all';lim=STEP;
  var ov=document.createElement('div');ov.id='p1SearchOv';
  ov.innerHTML='<div class="p1-sbox" role="dialog" aria-label="Buscar na estante"><div class="p1-sbar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="p1SqIn" type="search" autocomplete="off" placeholder="Título, autor ou ISBN…"><button type="button" id="p1SqX" aria-label="Fechar">×</button></div><div id="p1SqCh" class="p1-schips"></div><div id="p1SqLs" class="p1-slist"></div></div>';
  document.body.appendChild(ov);
  ov.onclick=function(e){if(e.target===ov)close();};
  document.getElementById('p1SqX').onclick=close;
  var inp=document.getElementById('p1SqIn');inp.oninput=function(){lim=STEP;render();};
  document.addEventListener('keydown',function escK(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',escK);}});
  render();setTimeout(function(){inp.focus();},50);
}
window.ExOpenSearch=open;
})();
