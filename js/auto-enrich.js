(()=>{
const SK='exlibris_state_v1',g=k=>document.getElementById(k);
const note=t=>{const tb=g('toastBox');if(!tb)return;const e=document.createElement('div');e.className='px-3 py-1.5 rounded-xl bg-wine-600 text-white text-xs font-bold shadow';e.textContent=t;tb.appendChild(e);setTimeout(()=>e.remove(),3200);};
async function enrichOne(b){
 let ch=false;
 const shortT=(b.title||'').split(':')[0].trim();
 const queries=[b.isbn,(b.title+' '+(b.author||'')).trim(),(shortT+' '+(b.author||'')).trim(),shortT].filter(Boolean);
 for(const q of queries){
  if(b.pages&&b.coverUrl)break;
  try{
   const r=await fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=8');
   if(r.ok){const arr=(await r.json()).items||[];
    if(!b.pages){const wp=arr.find(v=>v.volumeInfo&&+v.volumeInfo.pageCount>0);if(wp){b.pages=+wp.volumeInfo.pageCount;ch=true;}}
    if(!b.coverUrl){const wc=arr.find(v=>v.volumeInfo&&v.volumeInfo.imageLinks&&v.volumeInfo.imageLinks.thumbnail);if(wc){b.coverUrl=wc.volumeInfo.imageLinks.thumbnail.replace('http:','https:');ch=true;}}
   }
  }catch{}
 }
 if(!b.pages&&shortT){
  try{const r=await fetch('https://openlibrary.org/search.json?title='+encodeURIComponent(shortT)+'&limit=6');if(r.ok){const m=((await r.json()).docs||[]).find(x=>+x.number_of_pages_median>0);if(m){b.pages=+m.number_of_pages_median;ch=true;}}}catch{}
 }
 if(!b.aiChecked&&window.ExAI&&window.ExCloud&&ExCloud.getSession()){
  try{const ai=await ExAI.ask({mode:'level',title:b.title,author:b.author||'',pages:+b.pages||0});if(ai&&ai.level){b.level=+ai.level;b.aiReason=ai.reason||'';b.aiChecked=true;ch=true;}}catch(e){console.warn(e);}
 }
 return ch;
}
async function run(){
 const st=JSON.parse(localStorage.getItem(SK)||'{}'),bs=st.books||[];
 const todo=bs.filter(b=>!b.pages||!b.coverUrl||!b.aiChecked);
 if(!todo.length){note('Todos os livros já estão completos!');return;}
 note('Completando '+todo.length+' livro(s)...');
 let n=0;for(const b of todo){if(await enrichOne(b))n++;}
 if(n){localStorage.setItem(SK,JSON.stringify(st));if(window.ExCloud&&ExCloud.getSession())await ExCloud.push(st).catch(()=>{});note(n+' livro(s) atualizados!');setTimeout(()=>location.reload(),700);}
 else note('Nada novo encontrado nas APIs.');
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
