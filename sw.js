/* Everspire service worker: keeps the app and its art on the device so a repeat visit opens at once and works offline.
   The page and this file always come from the network when it is there (so a push shows on the next load); each js file is
   named by its content (?v=...), so it is kept on the device and fetched only when it changes; everything under assets/ is
   kept too and refreshed quietly in the background. */
/* 2026-11-27 v2: a stale v1 shell (an old copy of the page from the games era, with its title menu) could be served on
   mobile after the tab crashed and reloaded; bumping the names makes activate delete every v1 cache. */
/* 4.58: a phone that crashed booted a months-old 4.23 copy of the page (the saved shell) against today's code. The saved
   page is now kept only for a real offline start (no network at all), it is saved before the response is handed over, and
   the bumped names delete every older copy. */
const ART="everspire-art-v1",SHELL="everspire-shell-v3",CODE="everspire-code-v3";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==ART&&k!==SHELL&&k!==CODE)await caches.delete(k);
  await self.clients.claim()})())});
/* 5.07: the live server now and then answers a picture with a 500; try again (up to three times, short pauses) before giving up,
   so a portrait is not left broken until the next visit */
const getArt=async r=>{let last=null;for(let i=0;i<3;i++){try{const res=await fetch(r,i?{cache:"no-store"}:undefined);if(res.ok||res.status<500)return res;last=res}catch(e){}
  await new Promise(z=>setTimeout(z,300*(i+1)))}return last};
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  const base=new URL("./",location.href).pathname,rel=u.pathname.slice(base.length);
  if(rel.startsWith("assets/")){
    e.respondWith((async()=>{const c=await caches.open(ART),hit=await c.match(r);
      const net=getArt(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res});
      return hit||(await net)||Response.error()})());return}
  if(rel.startsWith("js/")){
    e.respondWith((async()=>{const c=await caches.open(CODE),hit=await c.match(r);if(hit)return hit;
      const res=await fetch(r);if(res.ok){for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k);await c.put(r,res.clone())}return res})());return}
  if(r.mode==="navigate"||rel===""||rel==="index.html"||rel==="sw.js"){
    e.respondWith((async()=>{const c=await caches.open(SHELL);
      try{const res=await fetch(r,{cache:"no-store"});if(res.ok&&r.mode==="navigate")await c.put("shell",res.clone());return res}
      catch(err){if(self.navigator&&self.navigator.onLine===false){const hit=await c.match("shell");if(hit)return hit}
        return fetch(r).catch(()=>Response.error())}})())}
});
