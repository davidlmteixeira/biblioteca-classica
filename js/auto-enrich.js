(function(){
function key(){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);try{var o=JSON.parse(localStorage.getItem(k)||'');if(o&&Array.isArray(o.books)&&o.books.length)return k}catch(e){}}return null}
function msg(m){if(window.toast)return window.toast(m);alert(m)}
async function run(bt){
if(!window.ExCovers)return msg('covers-api ausente');
var k=key();if(!k)return msg('Chaves: '+Object.keys(localStorage).join(',')+'');
var st=JSON.parse(localStorage.getItem(k)||'{}'),tg=(st.books||[]).filter(function(b){return!b.coverUrl||!b.pages});
if(!tg.length)return msg('Todos ja tem capa e paginas!');
var nc=0,np=0;if(bt)bt.disabled=true;
for(var i=0;i<tg.length;i++){var b=tg[i];if(bt)bt.textContent=(i+1)+'/'+tg.length+'...';
try{var cs=await window.ExCovers.find(b);var hi=String(b.isbn||'').replace(/[^0-9Xx]/g,'').length>=10;if(cs&&cs[0]&&(hi||/BrasilAPI|ISBN/.test(cs[0].src))){if(!b.coverUrl&&cs[0].url){b.coverUrl=cs[0].url;nc++}if(!b.pages&&cs[0].pages){b.pages=cs[0].pages;np++}}}catch(e){}}
localStorage.setItem(k,JSON.stringify(st));try{if(window.ExCloud&&ExCloud.getSession&&ExCloud.getSession())await ExCloud.push(st)}catch(e){}msg('Capas: '+nc+' | Paginas: '+np);setTimeout(function(){location.reload()},900)}
function pend(){var k=key();if(!k)return 0;var st=JSON.parse(localStorage.getItem(k)||'{}');return(st.books||[]).filter(function(b){return!b.coverUrl||!b.pages}).length}
function btn(){var sh=document.getElementById('tabShelf');if(!sh)return;var n=pend(),ex=document.getElementById('bEnrichAll');if(ex){ex.style.display=n?'block':'none';if(n&&!ex.disabled)ex.textContent='Completar capas e paginas ('+n+')';return}if(!n)return;
var b=document.createElement('button');b.id='bEnrichAll';b.type='button';b.textContent='Completar capas e paginas (6 fontes)';
b.style='width:100%;padding:9px;margin:6px 0;border-radius:12px;border:1px solid #BFA46A66;background:#BFA46A20;color:#D2BC8A;font-size:12px;font-weight:700';
b.onclick=function(){run(b)};sh.insertBefore(b,sh.children[1]||null)}
setInterval(btn,900);btn();window.ExEnrichRun=run})();
