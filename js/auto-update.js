(function(){
 if(!('serviceWorker' in navigator))return;
 var key='ex_reloaded_sw',reloading=false;
 function check(){navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update().catch(function(){})}).catch(function(){})}
 navigator.serviceWorker.addEventListener('controllerchange',function(){
  if(reloading)return;
  var last=0;try{last=+(sessionStorage.getItem(key)||0)}catch(e){}
  if(Date.now()-last<15000)return;
  reloading=true;try{sessionStorage.setItem(key,String(Date.now()))}catch(e){}
  if(window.toast)window.toast('Atualizando para nova versão...');
  setTimeout(function(){location.reload()},350);
 });
 document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
 setInterval(check,300000);setTimeout(check,1500);
})();
