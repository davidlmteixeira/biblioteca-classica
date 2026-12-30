window.ExCovers=(function(){
function to10(i){i=String(i||'').replace(/[^0-9]/g,'');if(i.length!=13||i.slice(0,3)!='978')return'';var b=i.slice(3,12),sum=0;for(var k=0;k<9;k++)sum+=+b[k]*(10-k);var r=(11-(sum%11))%11;return b+(r==10?'X':r)}
function ct(t){return String(t||'').split(':')[0].split(' - ')[0].replace(/\(.*?\)/g,'').trim()}
function ok(u){return new Promise(function(r){if(!u||!/^https?:/.test(u))return r(0);var i=new Image(),tm=setTimeout(function(){i.src='';r(0)},4e3);i.onload=function(){clearTimeout(tm);r(i.naturalWidth>=40)};i.onerror=function(){clearTimeout(tm);r(0)};i.src=u})}
async function fj(u){try{var r=await fetch(u);return r.ok?await r.json():0}catch(e){return 0}}
async function find(b){
var o=[],s={},bp=+b.pages||0,isbn=String(b.isbn||'').replace(/[^0-9Xx]/g,''),t=ct(b.title),qn=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function a(u,src,p){u=String(u||'').replace(/^http:/,'https:');if(u&&!s[u]){s[u]=1;o.push({url:u,src:src,pages:+p||0})}}
if(isbn.length==10||isbn.length==13){
var d=await fj('https://brasilapi.com.br/api/isbn/v1/'+isbn+'?providers=cbl,mercado-editorial,open-library,google-books');var i10=isbn.length==10?isbn:to10(isbn);if(i10)a('https://images-na.ssl-images-amazon.com/images/P/'+i10+'.01.LZZZZZZZ.jpg','AmazonISBN');var ai=await fj('https://itunes.apple.com/lookup?isbn='+isbn+'&country=br');((ai&&ai.results)||[]).forEach(function(x){if(x.artworkUrl100)a(x.artworkUrl100.replace('100x100bb','400x400bb'),'AppleISBN')});if(d){bp=bp||d.page_count||0;a(d.cover_url,'BrasilAPI',d.page_count)}
var ob=await fj('https://openlibrary.org/api/books?bibkeys=ISBN:'+isbn+'&jscmd=data&format=json');ob=ob&&ob['ISBN:'+isbn];if(ob){bp=bp||ob.number_of_pages||0;if(ob.cover)a(ob.cover.medium||ob.cover.large,'OpenLib',ob.number_of_pages)}
a('https://covers.openlibrary.org/b/isbn/'+isbn+'-M.jpg?default=false','OpenLib')}
var ds=[];for(var q of[t,qn]){var r=await fj('https://openlibrary.org/search.json?q='+encodeURIComponent(q)+'&limit=5&fields=cover_i,number_of_pages_median,isbn');if(r&&r.docs)ds=ds.concat(r.docs)}
ds.forEach(function(x){bp=bp||x.number_of_pages_median||0;if(x.cover_i)a('https://covers.openlibrary.org/b/id/'+x.cover_i+'-M.jpg','OpenLib',x.number_of_pages_median);if(x.isbn&&x.isbn[0])a('https://covers.openlibrary.org/b/isbn/'+x.isbn[0]+'-M.jpg?default=false','OpenLib')});
var it=await fj('https://itunes.apple.com/search?term='+encodeURIComponent(t)+'&media=ebook&country=br&limit=5');
((it&&it.results)||[]).forEach(function(x){if(x.artworkUrl100)a(x.artworkUrl100.replace('100x100bb','400x400bb'),'AppleBR')});
var g=await fj('https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(isbn?'isbn:'+isbn:'intitle:'+t)+'&maxResults=4');
((g&&g.items)||[]).forEach(function(v){var w=v.volumeInfo||{};bp=bp||w.pageCount||0;if(w.imageLinks)a(w.imageLinks.thumbnail||w.imageLinks.smallThumbnail,'Google',w.pageCount)});
var out=[];for(var c of o.slice(0,12)){if(await ok(c.url)){c.pages=c.pages||bp;out.push(c);if(out.length>=8)break}}
return out}
return{find:find,cleanTitle:ct}})();
