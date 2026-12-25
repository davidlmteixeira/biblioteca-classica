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
 lbl.className='block w-full py-2 mb-2 text-center rounded-xl border border-gold-500/40 text-gold-600 dark:text-gold-400 text-xs font-bold cursor-pointer hover:bg-gold-500/10';
 lbl.innerHTML='Ler capa pela foto (IA)<input type="file" accept="image/*" capture="environment" class="hidden">';
 const inp=lbl.querySelector('input');
 lbl.onchange=async()=>{
  const f=inp.files&&inp.files[0];if(!f)return;
  if(!window.ExAI){sr.textContent='IA não carregada.';return;}
  sr.textContent='Lendo capa com Gemini...';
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
 sr.parentElement.insertBefore(lbl,sr);
}
new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});
})();
