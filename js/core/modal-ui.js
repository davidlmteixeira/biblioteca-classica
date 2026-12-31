(function(){
function comp(f){return new Promise(function(res,rej){var r=new FileReader();r.onerror=rej;r.onload=function(){var i=new Image();i.onerror=rej;i.onload=function(){var w=Math.min(360,i.width),c=document.createElement('canvas');c.width=w;c.height=Math.round(i.height*w/i.width);c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.78))};i.src=r.result};r.readAsDataURL(f)})}
function key(){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);try{var o=JSON.parse(localStorage.getItem(k)||'');if(o&&Array.isArray(o.books))return k}catch(e){}}return null}
function upd(title,url){var k=key();if(!k)return;var st=JSON.parse(localStorage.getItem(k));var b=(st.books||[]).find(function(x){return x.title==title});if(!b)return;b.coverUrl=url;localStorage.setItem(k,JSON.stringify(st));if(window.ExCloud&&ExCloud.getSession&&ExCloud.getSession())ExCloud.push(st).catch(function(){});setTimeout(function(){location.reload()},350)}
function run(bx,mt,b,q){bx.classList.remove('hidden');var v=q?q.value.trim():'';bx.innerHTML='<div class="flex gap-1.5 mb-2"><input id="covQ" value="'+String(v||(b.title+(b.author?' '+b.author:''))).replace(/"/g,'&quot;')+'" class="flex-1 min-w-0 p-1.5 rounded-lg border bg-transparent text-xs"/><button id="covGo" type="button" class="px-2.5 py-1.5 rounded-lg bg-forest-600 text-white text-xs font-bold">Ir</button></div><div id="covRes" class="opacity-80">Buscando...</div>';var qi=bx.querySelector('#covQ'),go=bx.querySelector('#covGo'),rs=bx.querySelector('#covRes');go.onclick=function(){run(bx,mt,Object.assign({},b,{title:qi.value.trim()||b.title,isbn:''}),qi)};ExCovers.find(b).then(function(cs){if(!cs.length){rs.textContent='Sem capa - edite acima ou use Foto.';return}rs.innerHTML='<div class="grid grid-cols-4 gap-1.5">'+cs.map(function(c,i){return'<img data-i="'+i+'" src="'+c.url+'" class="w-full h-20 object-cover rounded-lg cursor-pointer" onerror="this.remove()"/>'}).join('')+'</div>';rs.querySelectorAll('img').forEach(function(im){im.onclick=function(){upd(mt.textContent,cs[+im.dataset.i].url)}})})}
function add(){
var g=function(i){return document.getElementById(i)},mb=g('modalBody'),mt=g('modalTitle');
if(!mb||!mt||!g('bSv')||g('bFindCov'))return;
var r=document.createElement('div');r.className='flex gap-2 mt-2';
var b1=document.createElement('button');b1.id='bFindCov';b1.type='button';b1.textContent='Buscar capa';b1.className='px-2.5 min-h-[34px] rounded-lg border border-gold-500/35 text-gold-400 text-xs font-semibold';
var lb=document.createElement('label');lb.textContent='Foto';lb.className='px-2.5 min-h-[34px] rounded-lg border border-white/15 text-xs font-semibold inline-flex items-center cursor-pointer';
var ip=document.createElement('input');ip.type='file';ip.accept='image/*';ip.className='hidden';
lb.appendChild(ip);r.appendChild(b1);r.appendChild(lb);
var bx=document.createElement('div');bx.className='hidden my-2 text-xs';
var top=mb.querySelector('.flex.gap-3.items-center');if(top){var info=top.querySelector('.flex-1');if(info)info.appendChild(r);else top.appendChild(r);top.parentNode.insertBefore(bx,top.nextSibling);}else{mb.insertBefore(bx,mb.children[1]||null);mb.insertBefore(r,bx);}
ip.onchange=function(e){var f=e.target.files&&e.target.files[0];if(f)comp(f).then(function(u){upd(mt.textContent,u)})};
b1.onclick=function(){if(!window.ExCovers)return;var k=key(),st=k?JSON.parse(localStorage.getItem(k)):{books:[]},b=(st.books||[]).find(function(x){return x.title==mt.textContent})||{title:mt.textContent};run(bx,mt,b,null)}}
setInterval(add,400);add()})();
