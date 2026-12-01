/* ---- 2026-12 (rework step 8): pieces that are not needed to open the app. Each is a <script type="text/plain" data-lazy="name">
   the browser leaves alone; its text is fetched quietly once the app is open, and it runs the first time something asks for
   it (asked for sooner, it is fetched on the spot). A saved copy of the page (file:) loads them at once, and the single-file
   editions carry them as ordinary scripts: then they are simply there already. ---- */
const PIECES=(()=>{
  const P={},W=window;
  const tag=n=>document.querySelector('script[data-lazy="'+n+'"]');
  function piece(name,global){const t=tag(name),url=t&&t.getAttribute("src"),p=P[name]={text:null,done:false};
    p.ready=()=>p.done||!!W[global];
    p.need=()=>{if(p.ready()){p.done=true;return W[global]}
      if(p.text===null&&url){const x=new XMLHttpRequest();try{x.open("GET",url,false);x.send();if(x.status===200||(x.status===0&&x.responseText))p.text=x.responseText}catch(e){}}
      if(p.text){(0,eval)(p.text);p.text=null;p.done=true}
      return W[global]};
    if(url&&!W[global]){
      if(location.protocol==="file:")document.write('<script src="'+url+'"><\/script>');
      else W.addEventListener("load",()=>setTimeout(()=>{if(!p.ready()&&p.text===null)fetch(url).then(r=>r.ok?r.text():null).then(x=>{if(x&&!p.ready())p.text=x}).catch(()=>{})},2500))}
    return p}
  /* a field worked out when it is first read; then it is a plain value */
  const lazy=(o,k,make)=>Object.defineProperty(o,k,{configurable:true,enumerable:true,
    get(){const v=make();Object.defineProperty(o,k,{value:v,writable:true,configurable:true,enumerable:true});return v},
    set(v){Object.defineProperty(o,k,{value:v,writable:true,configurable:true,enumerable:true})}});
  return{piece,lazy,all:P}
})();

/* the boys' and headmistresses' biographies. In the canon files each is only a stub ({"~":1, fullName, woke}); the rest is in
   data-people-bios.js. BIO.name(t) and BIO.get(t,"woke") answer from the stub, so the start-up never reads the rest. */
const BIO=(()=>{
  const STUB=Symbol("bio stub"),P=PIECES.piece("bios","PEOPLE_BIOS");
  const isStub=b=>!!b&&b["~"]===1;
  const pending=o=>{const d=o&&Object.getOwnPropertyDescriptor(o,"bio");return !!(d&&d.get)&&!!o[STUB]};
  /* o.bio becomes a biography worked out when read; stub is what can be said without it */
  function later(o,stub,make){Object.defineProperty(o,STUB,{value:stub,writable:true,configurable:true});return PIECES.lazy(o,"bio",make)}
  const bare=s=>{const o=Object.assign({},s);delete o["~"];return o};
  function install(o,find){if(!o||!isStub(o.bio))return;const s=bare(o.bio);later(o,s,()=>{const all=P.need();const b=all&&find(all);return b||Object.assign({},s)})}
  const C=typeof EVERSPIRE_CANON==="object"&&EVERSPIRE_CANON,G=C&&C.add&&C.add.girls||{};
  Object.keys(G).forEach(h=>{const m=G[h].men;if(m)["man","head"].forEach(k=>install(m[k],a=>a.added[h]&&a.added[h][k]))});
  const D=typeof EVERSPIRE_DATA==="object"&&EVERSPIRE_DATA,PE=D&&D.people||{};
  Object.keys(PE).forEach(id=>install(PE[id],a=>a.people[id]));
  const get=(o,k)=>pending(o)?o[STUB][k]:o&&o.bio?o.bio[k]:undefined;
  return{later,pending,stub:o=>pending(o)?o[STUB]:null,get,name:o=>get(o,"fullName"),piece:P}
})();
