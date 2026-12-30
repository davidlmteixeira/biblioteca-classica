(()=>{
const cfg=()=>window.EXLIBRIS_CONFIG||{};
const ses=()=>window.ExCloud&&ExCloud.getSession();
const req=async(path,opts={})=>{
 const s=ses();if(!s)throw new Error('Entre na aba Nuvem');
 const r=await fetch(cfg().supabaseUrl+'/rest/v1/'+path,{
  ...opts,
  headers:{'apikey':cfg().supabaseKey,'Authorization':'Bearer '+s.accessToken,'Content-Type':'application/json',...(opts.headers||{})}
 });
 if(!r.ok){let m='HTTP '+r.status;try{const j=await r.json();m=j.message||j.error||m;}catch{}throw new Error(m);}
 return r.status===204?null:r.json().catch(()=>null);
};
window.ExClub={
 ses,
 async getName(){
  const s=ses();if(!s)return'';
  const a=await req('club_profiles?user_id=eq.'+s.userId+'&select=display_name');
  return(a&&a[0]&&a[0].display_name)||((s.email||'Leitor').split('@')[0]);
 },
 saveName(n){
  const s=ses();
  return req('club_profiles',{method:'POST',headers:{'Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:s.userId,display_name:n,updated_at:new Date().toISOString()})});
 },
 profiles(){return req('club_profiles?select=user_id,display_name,stats,updated_at&order=updated_at.desc');},
 saveStats(stats){const s=ses();if(!s)return Promise.resolve();return req('club_profiles?user_id=eq.'+s.userId,{method:'PATCH',headers:{'Prefer':'return=minimal'},body:JSON.stringify({stats,updated_at:new Date().toISOString()})});},
 feed(){return req('club_posts?select=*&order=created_at.desc&limit=50');},
 likes(){return req('club_likes?select=post_id,user_id');},
 comments(){return req('club_comments?select=*&order=created_at.asc&limit=300');},
 post(p){const s=ses();return req('club_posts',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify({...p,user_id:s.userId})});},
 delPost(id){return req('club_posts?id=eq.'+id,{method:'DELETE'});},
 like(post_id,on){const s=ses();return on?req('club_likes',{method:'POST',headers:{'Prefer':'resolution=ignore-duplicates,return=minimal'},body:JSON.stringify({post_id,user_id:s.userId})}):req('club_likes?post_id=eq.'+post_id+'&user_id=eq.'+s.userId,{method:'DELETE'});},
 comment(post_id,author_name,body){const s=ses();return req('club_comments',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify({post_id,user_id:s.userId,author_name,body})});}
};
})();
