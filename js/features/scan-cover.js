(()=>{
const g=k=>document.getElementById(k);
function shrink(file){
 return new Promise((res,rej)=>{
  const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{
   const mx=900,sc=Math.min(1,mx/Math.max(im.width,im.height));
   const cv=document.createElement('canvas');cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);
   cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
   URL.revokeObjectURL(u);
   res(cv.toDataURL('image/jpeg',0.78).split(',')[1]);
  };
  im.onerror=rej;im.src=u;
 });
}
function inject(){
 const sr=g('sr');if(!sr||g('btnScanCov'))return;
 const lbl=document.createElement('label');lbl.id='btnScanCov';
 lbl.setAttribute('aria-label','Ler capa pela foto (IA)');lbl.title='Ler capa pela foto (IA)';lbl.className='w-11 h-11 shrink-0 rounded-xl border border-gold-500/35 text-gold-400 flex items-center justify-center cursor-pointer';
 lbl.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/></svg><input type="file" accept="image/*" capture="environment" class="hidden">';
 const inp=lbl.querySelector('input');
 lbl.onchange=async()=>{
  const f=inp.files&&inp.files[0];if(!f)return;
  if(!window.ExAI){sr.textContent='IA não carregada.';return;}
  sr.classList.remove('hidden');sr.textContent='Lendo capa com Gemini...';
  try{
   const b64=await shrink(f);
   const d=await ExAI.ask({mode:'cover',imageBase64:b64,mimeType:'image/jpeg'});
   if(d.title)g('mT').value=d.title;
   if(d.author)g('mA').value=d.author;
   if(d.isbn)g('mI').value=d.isbn;
   const q=d.isbn||((d.title||'')+' '+(d.author||'')).trim();
   if(q){g('sq').value=q;const btn=g('bSr');if(btn)btn.click();}
   sr.textContent=d.title?('Identificado: '+d.title):'Não consegui identificar a capa.';
  }catch(e){sr.textContent='Erro ao ler foto: '+(e.message||e);}
  inp.value='';
 };
 var _bar=g('sq')&&g('sq').parentElement;if(_bar)_bar.insertBefore(lbl,g('bSr')||null);else sr.parentElement.insertBefore(lbl,sr);
}
new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});
})();
