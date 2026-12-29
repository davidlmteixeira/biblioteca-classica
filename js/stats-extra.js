(function(){
function key(){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);try{var o=JSON.parse(localStorage.getItem(k)||'');if(o&&Array.isArray(o.books))return k}catch(e){}}return null}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function render(){
 var el=document.getElementById('tabStats');if(!el||el.classList.contains('hidden')||el.classList.contains('pager-ghost')||el.classList.contains('pager-active'))return;
 var k=key();if(!k)return;var st=JSON.parse(localStorage.getItem(k)||'{}');
 var byD={};(st.sessions||[]).forEach(function(l){if(l&&l.d)byD[l.d]=(byD[l.d]||0)+(+l.p||0)});
 var now=new Date(),td=iso(now),ym=td.slice(0,7);
 var p7=0,pm=0,days=Object.keys(byD).filter(function(d){return byD[d]>0}).sort();
 for(var i=0;i<7;i++){var d=new Date(now);d.setDate(now.getDate()-i);p7+=byD[iso(d)]||0}
 days.forEach(function(d){if(d.slice(0,7)===ym)pm+=byD[d]});
 var stNow=0,dc=new Date(now);if(!byD[td])dc.setDate(dc.getDate()-1);
 while(byD[iso(dc)]>0){stNow++;dc.setDate(dc.getDate()-1)}
 var best=0,run=0,prev=null;
 days.forEach(function(d){var t=new Date(d+'T12:00:00').getTime();if(prev&&Math.round((t-prev)/864e5)===1)run++;else run=1;if(run>best)best=run;prev=t});
 var start=new Date(now);start.setDate(now.getDate()-27);start.setDate(start.getDate()-start.getDay());
 var cells=[];for(var j=0;j<35;j++){var c=new Date(start);c.setDate(start.getDate()+j);var ci=iso(c),v=byD[ci]||0,fut=c>now;
  var cls=fut?'opacity-20':(v?'bg-wine-500/85 text-white font-bold':'bg-black/10 dark:bg-white/5');
  if(ci===td)cls+=' ring-2 ring-gold-400';
  cells.push('<div title="'+ci+': '+v+' p." class="h-9 rounded-lg flex items-center justify-center text-xs '+cls+'">'+(v?v:'')+'</div>');
 }
 var pct7=Math.min(100,Math.round(stNow/7*100));
 var box=document.getElementById('streakBox');if(!box){box=document.createElement('div');box.id='streakBox';el.appendChild(box)}
 box.className='p-3.5 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#DDD9D0] dark:border-gold-500/20 space-y-2.5 text-xs';
 box.innerHTML='<div class="opacity-80">Sequência de leitura</div><div class="font-display text-2xl font-bold">'+stNow+(stNow===1?' dia seguido':' dias seguidos')+'</div><div class="opacity-85">'+(byD[td]?'Você já leu hoje: <b>'+byD[td]+' páginas</b>.':'Ainda sem páginas registradas hoje.')+'</div><div class="h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden"><div class="h-full bg-wine-500 rounded-full" style="width:'+pct7+'%"></div></div><div class="grid grid-cols-7 gap-1 text-center opacity-80 pt-1"><div>D</div><div>S</div><div>T</div><div>Q</div><div>Q</div><div>S</div><div>S</div></div><div class="grid grid-cols-7 gap-1">'+cells.join('')+'</div><div class="space-y-1 pt-2 border-t border-[#DDD9D0] dark:border-gold-500/15"><div class="flex justify-between"><span class="opacity-80">Páginas hoje</span><b>'+(byD[td]||0)+'</b></div><div class="flex justify-between"><span class="opacity-80">Últimos 7 dias</span><b>'+p7+'</b></div><div class="flex justify-between"><span class="opacity-80">Neste mês</span><b>'+pm+'</b></div><div class="flex justify-between"><span class="opacity-80">Melhor sequência</span><b>'+best+' d</b></div><div class="flex justify-between"><span class="opacity-80">Dias com leitura</span><b>'+days.length+'</b></div></div>';
var lvn={1:'1. Introdutório',2:'2. Acessível',3:'3. Clássico',4:'4. Filosófico'};
 var d30=0;days.forEach(function(d){if((now-new Date(d+'T12:00:00'))/864e5<=30)d30+=byD[d]});
 var d30c=days.filter(function(d){return(now-new Date(d+'T12:00:00'))/864e5<=30}).length||1;
 var rate=d30?Math.max(1,Math.round(d30/d30c)):15;
 var remAll=0,etaRows='',lvRows='';
 [1,2,3,4].forEach(function(lv){var bs=(st.books||[]).filter(function(b){return(+b.level||1)===lv});var tot=0,rd=0;bs.forEach(function(b){var pg=+b.pages||0,cur=b.status==='done'?pg:Math.min(pg,+b.currentPage||0);tot+=pg;rd+=cur});var rem=Math.max(0,tot-rd);remAll+=rem;var ds=rem?Math.ceil(rem/rate):0;var pc=tot?+(rd/tot*100).toFixed(1):0;etaRows+='<div class="flex justify-between"><span>'+lvn[lv]+'</span><b>'+ds+' d</b></div><div class="h-1.5 bg-black/10 dark:bg-white/10 rounded-full mb-1.5"><div class="h-full bg-wine-500 rounded-full" style="width:'+(remAll&&ds?Math.min(100,Math.round(ds/Math.max(1,Math.ceil(remAll/rate))*100)):0)+'%"></div></div>';lvRows+='<div class="flex justify-between"><span>'+lvn[lv]+'</span><span class="opacity-85">'+rd.toLocaleString('pt-BR')+' de '+tot.toLocaleString('pt-BR')+', <b>'+String(pc).replace('.',',')+'%</b></span></div><div class="h-1.5 bg-black/10 dark:bg-white/10 rounded-full mb-1.5"><div class="h-full bg-wine-500 rounded-full" style="width:'+Math.min(100,pc)+'%"></div></div>';});
 var totD=remAll?Math.ceil(remAll/rate):0,mos=Math.max(1,Math.round(totD/30));
 var eBox=document.getElementById('etaLvBox');if(!eBox){eBox=document.createElement('div');eBox.id='etaLvBox';el.appendChild(eBox)}
 eBox.className='space-y-3 text-xs';
 eBox.innerHTML='<div class="p-3.5 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#DDD9D0] dark:border-gold-500/20 space-y-1.5"><div class="opacity-80">Tempo estimado</div><div class="font-display text-2xl font-bold">'+totD+' dias</div><div class="opacity-80 pb-1">cerca de '+mos+(mos===1?' mês':' meses')+' · ritmo de '+rate+' p./dia</div>'+etaRows+'</div><div class="p-3.5 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#DDD9D0] dark:border-gold-500/20 space-y-1.5"><div class="opacity-80 pb-1">Progresso por nível</div>'+lvRows+'</div>';
}
window.ExStatsExtra={render:render};document.addEventListener('click',function(){setTimeout(render,120)});render();
})();
