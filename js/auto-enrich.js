(()=>{
const SK='exlibris_state_v1';
let running=false;
async function enrichOne(b){
 let changed=false;
 const q=(b.isbn||((b.title||'')+' '+(b.author||'')).trim());
 if((!b.pages||!b.coverUrl)&&q){
  if(b.isbn){
   const raw=String(b.isbn).replace(/[^0-9Xx]/g,'');
   try{const r=await fetch('https://brasilapi.com.br/api/isbn/v1/'+raw);if(r.ok){const d=await r.json();if(!b.pages&&+d.page_count>0){b.pages=+d.page_count;changed=true;}if(!b.coverUrl&&d.cover_url){b.coverUrl=d.cover_url;changed=true;}}}catch{}
  }
  if(!b.pages||!b.coverUrl){
   try{const r=await fetch('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=6');if(r.ok){const d=await r.json(),arr=d.items||[];if(!b.pages){const wp=arr.find(v=>v.volumeInfo&&+v.volumeInfo.pageCount>0);if(wp){b.pages=+wp.volumeInfo.pageCount;changed=true;}}if(!b.coverUrl){const wc=arr.find(v=>v.volumeInfo&&v.volumeInfo.imageLinks&&v.volumeInfo.imageLinks.thumbnail);if(wc){b.coverUrl=wc.volumeInfo.imageLinks.thumbnail.replace('http:','https:');changed=true;}}}}catch{}
  }
  if(!b.pages&&b.title){
   try{const r=await fetch('https://openlibrary.org/search.json?title='+encodeURIComponent(b.title)+'&limit=5');if(r.ok){const d=await r.json(),m=(d.docs||[]).find(x=>+x.number_of_pages_median>0);if(m){b.pages=+m.number_of_pages_median;changed=true;}}}catch{}
  }
 }
 if(!b.aiChecked&&window.ExAI&&window.ExCloud&&ExCloud.getSession()){
  try{const ai=await ExAI.ask({mode:'level',title:b.title,author:b.author||'',pages:+b.pages||0});if(ai&&ai.level){b.level=+ai.level;b.aiReason=ai.reason||'';b.aiChecked=true;changed=true;}}catch{}
 }
 return changed;
}
async function run(){
 if(running)return;running=true;
 try{
  const st=JSON.parse(localStorage.getItem(SK)||'{}'),bs=st.books||[];
  const todo=bs.filter(b=>!b.pages||!b.coverUrl||!b.aiChecked);
  if(!todo.length)return;
  const tb=document.getElementById('toastBox');const msg=t=>{if(!tb)return;const e=document.createElement('div');e.className='px-3 py-1.5 rounded-xl bg-wine-600 text-white text-xs font-bold shadow';e.textContent=t;tb.appendChild(e);setTimeout(()=>e.remove(),3000);};
  msg('Completando '+todo.length+' livro(s)...');
  let any=false;
  for(const b of todo){if(await enrichOne(b))any=true;}
  if(any){localStorage.setItem(SK,JSON.stringify(st));if(window.ExCloud&&ExCloud.getSession())await ExCloud.push(st).catch(()=>{});msg('Livros atualizados!');setTimeout(()=>location.reload(),600);}
 }catch{}
 running=false;
}
setTimeout(run,2200);
})();
