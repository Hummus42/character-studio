/* ---- 2026-12 (3.54): submissions online (REWORK_PLAN 17, 18). On everspire.app a player's submission goes straight to
   the owner: the package file into the private "submissions" bucket (<user id>/<id>.json), a row into the submissions
   table (author, title, note, the change list, status). The owner's edition signs in to the same project to read the
   queue, open a package in the review screen and set its status and notes. Access rules live in the database
   (E:/Claude/everspire_public/supabase/migrations): each person reaches only her own; the owner reaches all.
   Public values only (the project address and its publishable key). ---- */
(function(){
  const CLOUD={url:"https://owvxouyblbomdwkdfpdr.supabase.co",key:"sb_publishable_jrQm_BGK8aqmuvUgboBjNA_3foeTPpJ"};
  let client=null,loading=null;
  /* the public site already has a signed-in client (ev-session.js); the owner's edition loads the library when needed */
  function lib(){if(window.supabase&&window.supabase.createClient)return Promise.resolve();if(loading)return loading;
    loading=new Promise((ok,no)=>{const s=document.createElement("script");s.src="js/supabase.js";s.onload=ok;s.onerror=()=>no(new Error("The sign-in library didn't load."));document.head.append(s)});return loading}
  async function get(){if(window.EV_SESSION&&window.EV_SESSION.client)return window.EV_SESSION.client;if(client)return client;
    await lib();client=window.supabase.createClient(CLOUD.url,CLOUD.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:"everspire.owner.auth"}});return client}
  const must=r=>{if(r.error)throw new Error(r.error.message);return r.data};
  const uuid=()=>crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
  const api={
    online:()=>!!(window.EV_SESSION&&window.EV_SESSION.client),
    async user(){const sb=await get();const {data}=await sb.auth.getUser();return data&&data.user||null},
    async isOwner(){const u=await api.user();return !!(u&&u.app_metadata&&u.app_metadata.role==="admin")},
    async signIn(email,password){const sb=await get();must(await sb.auth.signInWithPassword({email,password}));return api.user()},
    async signOut(){const sb=await get();await sb.auth.signOut()},
    /* a player sends her package */
    async send(pkg,{title,labels}){const sb=await get(),u=await api.user();if(!u)throw new Error("Sign in first.");
      const id=uuid(),path=u.id+"/"+id+".json";
      must(await sb.storage.from("submissions").upload(path,new Blob([JSON.stringify(pkg)],{type:"application/json"}),{contentType:"application/json",upsert:false}));
      must(await sb.from("submissions").insert({id,author:String(pkg.author||"").slice(0,60),title:String(title||"").slice(0,200),note:String(pkg.note||"").slice(0,2000),summary:(labels||[]).slice(0,300),file_path:path}));
      return id},
    async mine(){const sb=await get();return must(await sb.from("submissions").select("id,title,status,review_note,created_at,reviewed_at").order("created_at",{ascending:false}))},
    async withdraw(id){const sb=await get();must(await sb.from("submissions").update({status:"withdrawn"}).eq("id",id))},
    /* 3.80: her Gallery, your own pictures in your account (private "gallery" bucket, <user id>/<house>/<file>; each
       person reaches only her own folder) */
    async galList(h){const sb=await get(),u=await api.user();if(!u)return null;const dir=u.id+"/"+h;
      return must(await sb.storage.from("gallery").list(dir,{limit:500})).filter(x=>x.id&&x.name).map(x=>dir+"/"+x.name)},
    async galUp(h,blob){const sb=await get(),u=await api.user();if(!u)throw new Error("Sign in first.");
      const type=blob.type||"image/webp",path=u.id+"/"+h+"/"+uuid()+(type==="image/jpeg"?".jpg":type==="image/png"?".png":".webp");
      must(await sb.storage.from("gallery").upload(path,blob,{contentType:type,upsert:false}));return path},
    async galGet(path){const sb=await get();return must(await sb.storage.from("gallery").download(path))},
    async galDel(path){const sb=await get();must(await sb.storage.from("gallery").remove([path]))},
    /* the owner's queue */
    async queue(){const sb=await get();return must(await sb.from("submissions").select("*").order("created_at",{ascending:false}))},
    async open(row){const sb=await get();const b=must(await sb.storage.from("submissions").download(row.file_path));return JSON.parse(await b.text())},
    async setStatus(id,status,note){const sb=await get();must(await sb.from("submissions").update({status,review_note:String(note||"").slice(0,4000),reviewed_at:new Date().toISOString()}).eq("id",id))}};
  window.EV_CLOUD=api;
})();
