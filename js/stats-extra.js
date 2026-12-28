(function(){
function key(){for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);try{var o=JSON.parse(localStorage.getItem(k)||'');if(o&&Array.isArray(o.books))return k}catch(e){}}return null}
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function render(){
 var el=document.getElementById('tabStats');if(!el||el.classList.contains('hidden'))return;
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
 var box=document.getElementById('streakBox');if(!box){box=document.createElement('div');box.id='streakBox';el.insertBefore(box,el.firstChild)}
 box.className='p-3.5 rounded-2xl bg-parchment-50 dark:bg-mahogany-900 border border-[#DDD9D0] dark:border-gold-500/20 space-y-2.5 text-xs';
 box.innerHTML='<div class="opacity-80">Sequência de leitura</div><div class="font-display text-2xl font-bold">'+stNow+(stNow===1?' dia seguido':' dias seguidos')+'</div><div class="opacity-85">'+(byD[td]?'Você já leu hoje: <b>'+byD[td]+' páginas</b>.':'Ainda sem páginas registradas hoje.')+'</div><div class="h-1.5 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden"><div class="h-full bg-wine-500 rounded-full" style="width:'+pct7+'%"></div></div><div class="grid grid-cols-7 gap-1 text-center opacity-80 pt-1"><div>D</div><div>S</div><div>T</div><div>Q</div><div>Q</div><div>S</div><div>S</div></div><div class="grid grid-cols-7 gap-1">'+cells.join('')+'</div><div class="space-y-1 pt-2 border-t border-[#DDD9D0] dark:border-gold-500/15"><div class="flex justify-between"><span class="opacity-80">Páginas hoje</span><b>'+(byD[td]||0)+'</b></div><div class="flex justify-between"><span class="opacity-80">Últimos 7 dias</span><b>'+p7+'</b></div><div class="flex justify-between"><span class="opacity-80">Neste mês</span><b>'+pm+'</b></div><div class="flex justify-between"><span class="opacity-80">Melhor sequência</span><b>'+best+' d</b></div><div class="flex justify-between"><span class="opacity-80">Dias com leitura</span><b>'+days.length+'</b></div></div>';
}
setInterval(render,700);document.addEventListener('click',function(){setTimeout(render,80)});render();
})();
