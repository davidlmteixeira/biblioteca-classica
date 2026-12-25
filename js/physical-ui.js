(()=>{
const SK='exlibris_state_v1',g=k=>document.getElementById(k);
const getSt=()=>{try{return JSON.parse(localStorage.getItem(SK)||'{}');}catch{return{};}};
function inject(){
 const sv=g('bSv'),nt=g('eNt'),mt=g('modalTitle');
 if(!sv||!nt||!mt||g('physBox'))return;
 const st=getSt(),bk=(st.books||[]).find(b=>b.title===mt.textContent.trim());
 if(!bk)return;
 const d=document.createElement('details');d.id='physBox';
 d.className='rounded-xl border border-[#DDD9D0] dark:border-gold-500/20 p-2.5 text-xs';
 const opts=['Novo','Ótimo','Bom','Desgastado'].map(c=>`<option${bk.condition===c?' selected':''}>${c}</option>`).join('');
 d.innerHTML=`<summary class="font-bold flex justify-between"><span>Exemplar físico &amp; empréstimo</span><span class="chev">▸</span></summary><div class="grid grid-cols-2 gap-2 pt-2"><label class="col-span-2">Prateleira<input id="pSh" value="${(bk.shelf||'').replace(/"/g,'&quot;')}" placeholder="Ex: Prateleira A" class="w-full mt-1 p-2 rounded-lg border bg-transparent"></label><label>Emprestado para<input id="pLn" value="${(bk.loanedTo||'').replace(/"/g,'&quot;')}" placeholder="Ninguém" class="w-full mt-1 p-2 rounded-lg border bg-transparent"></label><label>Conservação<select id="pCd" class="w-full mt-1 p-2 rounded-lg border bg-transparent">${opts}</select></label></div>`;
 nt.closest('label').parentElement.insertBefore(d,sv.parentElement);
 const orig=sv.onclick;
 sv.onclick=function(ev){
  const s2=getSt(),b2=(s2.books||[]).find(b=>b.id===bk.id);
  if(b2){b2.shelf=g('pSh').value.trim();b2.loanedTo=g('pLn').value.trim();b2.condition=g('pCd').value;localStorage.setItem(SK,JSON.stringify(s2));}
  if(orig)return orig.call(this,ev);
 };
}
new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});
})();
