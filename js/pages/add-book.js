(()=>{
const g=k=>document.getElementById(k);
const autoLv=(p,t)=>{
 const s=(t||'').toLowerCase();
 if(/dostoi|tolst|homero|dante|kant|proust|joyce|plat[aã]o|arist|cam[oõ]es|il[ií]ada|odiss/.test(s)||p>=650)return 4;
 if(/machado|hugo|cervantes|dickens|balzac|goethe|kafka|shakespeare|fausto|quixote/.test(s)||p>=400)return 3;
 return p>=200?2:1;
};
window.openAddBook=function(){
 const oL=[1,2,3,4].map(n=>`<option value="${n}">Nível ${n}</option>`).join('');
 const body=`<div class="flex gap-2"><input id="sq" placeholder="ISBN (10/13) ou título" class="flex-1 p-2 rounded-lg border bg-transparent text-xs"><button id="bSr" class="px-3 py-2 rounded-lg bg-wine-600 text-white text-xs font-bold">Buscar</button></div><div id="sr" class="space-y-1 max-h-28 overflow-y-auto text-xs"></div><div class="flex gap-2 items-start"><img id="mPrev" class="hidden w-14 h-20 object-cover rounded border border-gold-500/30 shrink-0"><div class="grid grid-cols-2 gap-2 text-xs flex-1"><input id="mT" placeholder="Título *" class="col-span-2 p-2 rounded-lg border bg-transparent"><input id="mA" placeholder="Autor" class="col-span-2 p-2 rounded-lg border bg-transparent"><input id="mP" type="number" placeholder="Páginas" class="p-2 rounded-lg border bg-transparent"><input id="mI" placeholder="ISBN" class="p-2 rounded-lg border bg-transparent"><select id="mL" class="p-2 rounded-lg border bg-transparent">${oL}</select><input id="mC" placeholder="URL capa" class="p-2 rounded-lg border bg-transparent"></div></div><button id="bAdd" class="w-full py-2.5 rounded-lg font-bold bg-wine-600 text-white text-sm">Salvar na estante</button>`;
 g('modalTitle').textContent='Adicionar livro';g('modalBody').innerHTML=body;g('modalBg').classList.remove('hidden');
 const setPrev=u=>{const im=g('mPrev');if(u){im.src=u;im.classList.remove('hidden');im.onerror=()=>im.classList.add('hidden');}else im.classList.add('hidden');};
 async function fill(x){
 g('mT').value=x.t||'';g('mA').value=x.a||'';g('mP').value=x.p||'';g('mI').value=x.i||'';g('mC').value=x.c||'';g('mL').value=autoLv(+x.p||0,x.t);setPrev(x.c);
 let pg=+x.p||0;
 if(!pg&&x.t){
  try{const r=await fetch('https://www.googleapis.com/books/v1/volumes?q=intitle:'+encodeURIComponent(x.t)+'&maxResults=8');if(r.ok){const d=await r.json(),m=(d.items||[]).find(v=>v.volumeInfo&&+v.volumeInfo.pageCount>0);if(m)pg=+m.volumeInfo.pageCount;}}catch{}
  if(!pg){try{const r=await fetch('https://openlibrary.org/search.json?title='+encodeURIComponent(x.t)+'&limit=8');if(r.ok){const d=await r.json(),m=(d.docs||[]).find(k=>+k.number_of_pages_median>0);if(m)pg=+m.number_of_pages_median;}}catch{}}
  if(pg){g('mP').value=pg;g('mL').value=autoLv(pg,x.t);}
 }
 if(window.ExAI&&x.t){
  try{const ai=await ExAI.ask({mode:'level',title:x.t,author:x.a||'',pages:pg});if(ai&&ai.level){g('mL').value=String(ai.level);const bt=g('aiB_mL');if(bt&&bt.nextElementSibling)bt.nextElementSibling.textContent='IA Nível '+ai.level+': '+(ai.reason||'');}}catch{}
 }
}
 g('mP').oninput=()=>{g('mL').value=autoLv(+g('mP').value||0,g('mT').value);};
 g('mC').oninput=()=>setPrev(g('mC').value.trim());
 async function doSearch(){
  const q=g('sq').value.trim();if(!q)return;
  const box=g('sr'),raw=q.replace(/[^0-9Xx]/g,''),isI=raw.length===10||raw.length===13;
  box.textContent='Buscando...';let items=[];
  try{
   if(isI){
    let t='',a='',p=0,c='';
    try{
const rb=await fetch('https://brasilapi.com.br/api/isbn/v1/'+raw);
if(rb.ok){const db=await rb.json();if(db){if(!t)t=db.title||'';if(!a)a=(db.authors||[]).join(', ');if(!p)p=db.page_count||0;if(!c&&db.cover_url)c=db.cover_url;}}
}catch{}
const r=await fetch('https://openlibrary.org/api/books?bibkeys=ISBN:'+raw+'&jscmd=data&format=json');
    if(r.ok){const d=(await r.json())['ISBN:'+raw];if(d){t=d.title||'';a=(d.authors||[]).map(x=>x.name).join(', ');p=d.number_of_pages||0;c=(d.cover&&(d.cover.large||d.cover.medium))||'';}}
    const r2=await fetch('https://www.googleapis.com/books/v1/volumes?q=isbn:'+raw);
    if(r2.ok){const d2=await r2.json(),v=(d2.items&&d2.items[0]&&d2.items[0].volumeInfo)||{};if(!t)t=v.title||'';if(!a)a=(v.authors||[]).join(', ');if(!p)p=v.pageCount||0;if(!c&&v.imageLinks)c=(v.imageLinks.thumbnail||'').replace('http:','https:');}
    if(!c)c='https://covers.openlibrary.org/b/isbn/'+raw+'-L.jpg';
    if(t||p||c)items.push({t,a,p,i:raw,c});
   }
   if(!items.length){
    const r=await fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=5');
    if(r.ok){const d=await r.json();items=(d.items||[]).map(v=>{const i=v.volumeInfo||{};return{t:i.title||'',a:(i.authors||[]).join(', '),p:i.pageCount||0,i:((i.industryIdentifiers||[])[0]||{}).identifier||(isI?raw:''),c:i.imageLinks?(i.imageLinks.thumbnail||'').replace('http:','https:'):''};});}
   }
   if(isI&&items[0]&&!items[0].p&&items[0].t){
try{
const rf=await fetch('https://openlibrary.org/search.json?title='+encodeURIComponent(items[0].t)+'&limit=5');
if(rf.ok){const df=await rf.json(),m=(df.docs||[]).find(x=>x.number_of_pages_median>0);if(m)items[0].p=m.number_of_pages_median;}
}catch{}
if(!items[0].p){try{
const rg=await fetch('https://www.googleapis.com/books/v1/volumes?q=intitle:'+encodeURIComponent(items[0].t)+'&maxResults=5');
if(rg.ok){const dg=await rg.json(),m=(dg.items||[]).find(v=>v.volumeInfo&&v.volumeInfo.pageCount>0);if(m)items[0].p=m.volumeInfo.pageCount;}
}catch{}}
}
if(!items.length){box.textContent='Nada encontrado.';return;}
   if(!items[0].p){const wp=items.find(x=>+x.p>0);if(wp)items[0].p=wp.p;}
   if(!items[0].p&&items[0].t){try{const rf=await fetch('https://openlibrary.org/search.json?title='+encodeURIComponent(items[0].t)+'&limit=5');if(rf.ok){const df=await rf.json(),m=(df.docs||[]).find(x=>x.number_of_pages_median>0);if(m)items[0].p=m.number_of_pages_median;}}catch{}}
   if(!items[0].p){const wp=items.find(x=>+x.p>0);if(wp)items[0].p=wp.p;}
   if(!items[0].p&&items[0].t){try{const rf=await fetch('https://openlibrary.org/search.json?title='+encodeURIComponent(items[0].t)+'&limit=5');if(rf.ok){const df=await rf.json(),m=(df.docs||[]).find(x=>x.number_of_pages_median>0);if(m)items[0].p=m.number_of_pages_median;}}catch{}}
   fill(items[0]);
   box.innerHTML=items.map((x,i)=>`<button data-i="${i}" class="w-full text-left p-2 rounded-lg border hover:border-gold-500"><b>${x.t}</b> — ${x.a} ${x.p?'('+x.p+' p.)':''}</button>`).join('');
   box.querySelectorAll('button').forEach(b=>b.onclick=()=>fill(items[+b.dataset.i]));
  }catch{box.textContent='Erro ao buscar.';}
 }
 g('bSr').onclick=doSearch;
 g('sq').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();doSearch();}};
 g('sq').oninput=e=>{const r=e.target.value.replace(/[^0-9Xx]/g,'');if(r.length===13)doSearch();};
 g('bAdd').onclick=()=>{
  const t=g('mT').value.trim();if(!t)return alert('Informe o título');
  const SK='exlibris_state_v1',st=JSON.parse(localStorage.getItem(SK)||'{}');
  st.books=st.books||[];
  st.books.unshift({id:'b'+Date.now(),title:t,author:g('mA').value.trim(),pages:+g('mP').value||0,currentPage:0,isbn:g('mI').value.trim(),level:+g('mL').value||1,status:'want',coverUrl:g('mC').value.trim(),note:'',p:st.books.length,added:new Date().toISOString().slice(0,10)});
  localStorage.setItem(SK,JSON.stringify(st));
  if(window.ExCloud&&ExCloud.getSession())ExCloud.push(st).catch(()=>{});
  location.reload();
 };
};
})();
