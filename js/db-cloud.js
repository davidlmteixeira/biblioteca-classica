(function(){
  const SK='exlibris_session_v1';
  const cfg=()=>window.EXLIBRIS_CONFIG||{};
  const hdr=(tok)=>({'apikey':cfg().supabaseKey,'Authorization':'Bearer '+(tok||cfg().supabaseKey),'Content-Type':'application/json'});
  window.ExCloud={
    getSession(){try{return JSON.parse(localStorage.getItem(SK)||'null');}catch{return null;}},
    saveSession(s){try{localStorage.setItem(SK,JSON.stringify(s));}catch{}},
    clearSession(){try{localStorage.removeItem(SK);}catch{}},
    async signIn(email,password){
      const r=await fetch(cfg().supabaseUrl+'/auth/v1/token?grant_type=password',{method:'POST',headers:hdr(),body:JSON.stringify({email,password})});
      const d=await r.json();if(!r.ok)throw new Error(d.error_description||d.msg||'Falha no login');
      const s={accessToken:d.access_token,userId:d.user.id,email:d.user.email};this.saveSession(s);return s;
    },
    async pull(){
      const s=this.getSession();if(!s)return null;
      const r=await fetch(cfg().supabaseUrl+'/rest/v1/exlibris_sync?user_id=eq.'+s.userId+'&select=payload,updated_at',{headers:hdr(s.accessToken)});
      if(!r.ok)throw new Error('HTTP '+r.status);const a=await r.json();return a[0]||null;
    },
    async push(payload){
      const s=this.getSession();if(!s)return false;
      const r=await fetch(cfg().supabaseUrl+'/rest/v1/exlibris_sync',{method:'POST',headers:{...hdr(s.accessToken),'Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:s.userId,payload,updated_at:new Date().toISOString()})});
      if(!r.ok)throw new Error('HTTP '+r.status);return true;
    }
  };
})();
