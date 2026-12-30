(function(){
function add(){
var sq=document.getElementById('sq');if(!sq||document.getElementById('fBar'))return;
var lb=document.createElement('label');lb.textContent='Cod.';
lb.style='padding:8px 10px;border-radius:8px;border:1px solid #BFA46A;background:#BFA46A20;color:#D2BC8A;font-size:12px;font-weight:700;cursor:pointer;display:flex;align-items:center';
var ip=document.createElement('input');ip.id='fBar';ip.type='file';ip.accept='image/*';ip.setAttribute('capture','environment');ip.style='display:none';
ip.onchange=async function(e){
var f=e.target.files&&e.target.files[0],sr=document.getElementById('sr');if(!f)return;
if(sr)sr.textContent='Lendo codigo...';
if(!('BarcodeDetector' in window)){if(sr)sr.textContent='Digite os 13 digitos (978...).';return}
try{var cs=await new BarcodeDetector({formats:['ean_13','ean_8','upc_a','code_128']}).detect(await createImageBitmap(f));
var h=cs.find(function(c){return/^(978|979)/.test(c.rawValue)})||cs[0];
if(!h||!h.rawValue){if(sr)sr.textContent='Codigo nao lido.';return}
sq.value=h.rawValue;if(sr)sr.textContent='ISBN: '+h.rawValue;
var bt=document.getElementById('bSr');if(bt)bt.click();}catch(er){if(sr)sr.textContent='Falha ao ler codigo.';}};
lb.appendChild(ip);sq.parentNode.appendChild(lb);}
setInterval(add,500);add()})();
