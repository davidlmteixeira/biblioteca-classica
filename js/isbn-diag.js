(function(){
function t10(i){i=String(i||'').replace(/[^0-9]/g,'');if(i.length!=13||i.slice(0,3)!='978')return'';var b=i.slice(3,12),s=0;for(var k=0;k<9;k++)s+=+b[k]*(10-k);var r=(11-(s%11))%11;return b+(r==10?'X':r)}
function vImg(u){return new Promise(function(r){var i=new Image(),tm=setTimeout(function(){i.src='';r(0)},4e3);i.onload=function(){clearTimeout(tm);r(i.naturalWidth>=40)};i.onerror=function(){clearTimeout(tm);r(0)};i.src=u})}
async function fj(u){try{var r=await fetch(u);return r.ok?await r.json():0}catch(e){return 0}}
async function run(raw){
var sr=document.getElementById('sr');if(!sr)return;
var t='',a='',p=0,c='',lg=[];
function lg_(n,ok,m){lg.push('<div style="color:'+(ok?'#6E9A84':'#9A958A')+'">'+(ok?'OK ':'-- ')+'<b>'+n+':</b> '+m+'</div>')}
sr.textContent='Consultando 6 fontes...';
var db=await fj('https://brasilapi.com.br/api/isbn/v1/'+raw+'?providers=cbl,mercado-editorial,open-library,google-books');
if(db){t=db.title||'';a=(db.authors||[]).join(', ');p=db.page_count||0;c=db.cover_url||'';lg_('BrasilAPI',1,(t||'ok')+(c?' + capa':''))}else lg_('BrasilAPI',0,'nao achou');
var i10=raw.length==10?raw:t10(raw);
if(i10){var az='https://images-na.ssl-images-amazon.com/images/P/'+i10+'.01.LZZZZZZZ.jpg';var oa=await vImg(az);lg_('Amazon',oa,oa?'capa ok':'sem imagem');if(oa&&!c)c=az}
var di=await fj('https://itunes.apple.com/lookup?isbn='+raw+'&country=br'),h=di&&di.results&&di.results[0];
if(h&&h.artworkUrl100){t=t||h.trackName||'';a=a||h.artistName||'';c=c||h.artworkUrl100.replace('100x100bb','400x400bb');lg_('AppleBR',1,'capa ok')}else lg_('AppleBR',0,'nao listado');
var ob=await fj('https://openlibrary.org/api/books?bibkeys=ISBN:'+raw+'&jscmd=data&format=json');ob=ob&&ob['ISBN:'+raw];
if(ob){t=t||ob.title||'';a=a||(ob.authors||[]).map(function(x){return x.name}).join(', ');p=p||ob.number_of_pages||0;if(!c&&ob.cover)c=ob.cover.medium||ob.cover.large||'';lg_('OpenLib',1,(ob.title||'ok'))}else lg_('OpenLib',0,'nao listado');
var g=await fj('https://www.googleapis.com/books/v1/volumes?q=isbn:'+raw),v=g&&g.items&&g.items[0]&&g.items[0].volumeInfo;
if(v){t=t||v.title||'';a=a||(v.authors||[]).join(', ');p=p||v.pageCount||0;if(!c&&v.imageLinks)c=(v.imageLinks.thumbnail||v.imageLinks.smallThumbnail||'').replace('http:','https:');lg_('Google',1,(v.title||'ok'))}else lg_('Google',0,'nao listado');
if((!p||!t)&&window.EX_CFG&&EX_CFG.supabaseUrl){
try{var tk='';if(window.ExCloud&&ExCloud.getToken)tk=await ExCloud.getToken();
var ra=await fetch(EX_CFG.supabaseUrl+'/functions/v1/exlibris-ai',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(tk||EX_CFG.supabaseKey||''),'apikey':EX_CFG.supabaseKey||''},body:JSON.stringify({mode:'isbn',prompt:raw})});
if(ra.ok){var ja=await ra.json(),mx=(ja.result||'').match(/\{[\s\S]*\}/),dt=mx?JSON.parse(mx[0]):null;
if(dt){t=t||dt.title||'';a=a||dt.author||'';p=p||+dt.pages||0;lg_('Web IA',1,(dt.title||'ok')+(dt.pages?' - '+dt.pages+'p.':''));}else lg_('Web IA',0,'sem JSON');}
else lg_('Web IA',0,'HTTP '+ra.status);}catch(e){lg_('Web IA',0,'erro');}}
if(!c){var oc='https://covers.openlibrary.org/b/isbn/'+raw+'-L.jpg?default=false';var oo=await vImg(oc);lg_('OL Capa',oo,oo?'capa ok':'sem imagem');if(oo)c=oc}
sr.innerHTML=lg.join('');
var s=function(id,val){var el=document.getElementById(id);if(el&&val)el.value=val};
s('mT',t);s('mA',a);s('mP',p);s('mI',raw);s('mC',c);
var im=document.getElementById('mPrev');if(im&&c){im.src=c;im.classList.remove('hidden')}}
function bind(){var bt=document.getElementById('bSr');if(!bt||bt.dataset.d39)return;bt.dataset.d39='1';
bt.addEventListener('click',function(e){var sq=document.getElementById('sq'),r=String(sq&&sq.value||'').replace(/[^0-9Xx]/g,'');if(r.length==10||r.length==13){e.stopImmediatePropagation();run(r)}},true)}
setInterval(bind,400);bind();window.ExIsbnRun=run})();
