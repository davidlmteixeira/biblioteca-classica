(()=>{
const SK='exlibris_state_v1',g=k=>document.getElementById(k);
const note=t=>{const tb=g('toastBox');if(!tb)return;const e=document.createElement('div');e.className='px-3 py-1.5 rounded-xl bg-wine-600 text-white text-xs font-bold shadow';e.textContent=t;tb.appendChild(e);setTimeout(()=>e.remove(),4000);};
async function enrichOne(b,cnt){
 const shortT=(b.title||'').split(':')[0].trim();
 const qs=[shortT,(b.title||'').trim()].filter(Boolean);
 for(const q of qs){
  if(b.coverUrl&&b.pages)break;
  try{
   const r=await fetch('https://openlibrary.org/search.json?title='+encodeURIComponent(q)+'&limit=6');
   if(r.ok){
    const docs=(await r.json()).docs||[];
    if(!b.coverUrl){const wc=docs.find(x=>x.cover_i);if(wc){b.coverUrl='https://covers.openlibrary.org/b/id/'+wc.cover_i+'-M.jpg';cnt.c++;}}
    if(!b.pages){const wp=docs.find(x=>+x.number_of_pages_median>0);if(wp){b.pages=+wp.number_of_pages_median;cnt.p++;}}
   }
  }catch{}
 }
 if(!b.coverUrl&&b.isbn){
  const raw=String(b.isbn).replace(/[^0-9Xx]/g,'');
  if(raw.length>=10){b.coverUrl='https://covers.openlibrary.org/b/isbn/'+raw+'-M.jpg';cnt.c++;}
 }
 if((!b.coverUrl||!b.pages)&&shortT){
  try{
   const r=await fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(shortT)+'&maxResults=6');
   if(r.ok){
    const arr=(await r.json()).items||[];
    if(!b.coverUrl){const wc=arr.find(v=>v.volumeInfo&&v.volumeInfo.imageLinks&&v.volumeInfo.imageLinks.thumbnail);if(wc){b.coverUrl=wc.volumeInfo.imageLinks.thumbnail.replace('http:','https:');cnt.c++;}}
    if(!b.pages){const wp=arr.find(v=>v.volumeInfo&&+v.volumeInfo.pageCount>0);if(wp){b.pages=+wp.volumeInfo.pageCount;cnt.p++;}}
   }
  }catch{}
 }
 if(!b.aiChecked&&window.ExAI&&window.ExCloud&&ExCloud.getSession()){
  try{const ai=await ExAI.ask({mode:'level',title:b.title,author:b.author||'',pages:+b.pages||0});if(ai&&ai.level){b.level=+ai.level;b.aiReason=ai.reason||'';b.aiChecked=true;cnt.a++;}}catch{}
 }
}
async function run(){
 const st=JSON.parse(localStorage.getItem(SK)||'{}'),bs=st.books||[];
 if(!bs.length)return;
 note('Buscando capas, páginas e IA...');
 const cnt={c:0,p:0,a:0};
 for(const b of bs){await enrichOne(b,cnt);}
 if(cnt.c||cnt.p||cnt.a){
  localStorage.setItem(SK,JSON.stringify(st));
  if(window.ExCloud&&ExCloud.getSession())await ExCloud.push(st).catch(()=>{});
  note('Capas: '+cnt.c+' · Páginas: '+cnt.p+' · IA: '+cnt.a);
  setTimeout(()=>location.reload(),900);
 }else note('Nada novo encontrado.');
}
function addBtn(){
 const s=g('tabShelf');if(!s||g('btnEnrichAll'))return;
 const b=document.createElement('button');b.id='btnEnrichAll';b.type='button';
 b.className='w-full py-2 rounded-xl border border-gold-500/40 text-gold-600 dark:text-gold-400 text-xs font-bold';
 b.textContent='Completar capas, páginas e IA';b.onclick=run;s.prepend(b);
}
new MutationObserver(addBtn).observe(document.body,{childList:true,subtree:true});
addBtn();
})();
