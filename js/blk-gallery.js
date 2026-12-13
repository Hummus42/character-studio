/* ---- 3.78: her Gallery. Under every Academy girl's Encyclopedia portrait sits a Gallery card: more paintings of her.
   Canon images come from her girl file ("gallery": [{"file","caption","outfit"?,"credit"?}], served from
   assets/gallery/<house>/, listed in GALLERY_ART by data-gallery.js as [file, caption, outfit or 0, credit]).
   Anyone can add their own art for her with "Add your art": it is resized and kept in this browser (IndexedDB
   "everspire-gallery"); only they see it. Tap a picture to see it large; arrows, swipe or the keyboard move through
   them. Never for anyone under 18 by her biography (ACAD.isMinor).
   3.80: - "Load this look": a canon picture that carries the outfit she wears in it opens her House robes look in the
           studio wearing that outfit.
         - "Add to her page" (the owner) / "Suggest for her page" (everyone else): one of your own pictures goes into
           My Everspire as a change (edits.gallery), so it travels in the canon file or a submission and
           ev/submission.js installs it into her girl file and assets/gallery.
         - Signed in (everspire.app, or the owner's edition once signed in to the cloud), your pictures are kept in your
           account too (private "gallery" bucket, <user id>/<house>/<file>) and appear on every device you sign in on. ---- */
(function(){
  if(typeof ENC==="undefined"||!ENC.buildHouse||typeof ACAD==="undefined")return;
  const ART=window.GALLERY_ART||{};
  const minor=h=>!!(ACAD.isMinor&&ACAD.isMinor(h));
  const MAX=1600,CANON_MAX=1216;

  /* ---- this browser's own pictures ---- */
  let dbp=null;
  const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open("everspire-gallery",1);
    r.onupgradeneeded=()=>{const s=r.result.createObjectStore("img",{keyPath:"id",autoIncrement:true});s.createIndex("h","h")};
    r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
  const tx=async(mode,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction("img",mode),s=t.objectStore("img");let out;
    const q=f(s);if(q)q.onsuccess=()=>{out=q.result};t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})};
  const mine=h=>tx("readonly",s=>s.index("h").getAll(h)).then(a=>(a||[]).sort((x,y)=>x.added-y.added)).catch(()=>[]);
  const addMine=(h,blob,extra)=>tx("readwrite",s=>s.add(Object.assign({h,blob,caption:"",added:Date.now()},extra||{})));
  const putMine=r=>tx("readwrite",s=>s.put(r));
  const delMine=id=>tx("readwrite",s=>s.delete(id));
  /* shrink to at most max px on the long side; webp where the browser can write it, else jpeg */
  async function shrink(src,max,q){
    const bm=await createImageBitmap(src);const k=Math.min(1,max/Math.max(bm.width,bm.height));
    const cv=document.createElement("canvas");cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);
    cv.getContext("2d").drawImage(bm,0,0,cv.width,cv.height);bm.close&&bm.close();
    let b=await new Promise(r=>cv.toBlob(r,"image/webp",q||.9));
    if(!b||b.type!=="image/webp")b=await new Promise(r=>cv.toBlob(r,"image/jpeg",q||.9));
    return b}
  const dataURL=b=>new Promise((ok,no)=>{const R=new FileReader();R.onload=()=>ok(R.result);R.onerror=()=>no(R.error);R.readAsDataURL(b)});

  /* ---- your account: the same pictures on every device you sign in on ---- */
  const TOMB="everspire.gallery.removed";/* cloud copies still to delete (removed while offline) */
  const tombs=()=>{try{return JSON.parse(localStorage.getItem(TOMB)||"[]")}catch(e){return []}};
  const setTombs=a=>{try{localStorage.setItem(TOMB,JSON.stringify(a))}catch(e){}};
  const cloud=()=>{const C=window.EV_CLOUD;if(!C||!C.galList)return null;let on=false;
    try{on=C.online()||!!localStorage.getItem("everspire.owner.auth")}catch(e){}return on?C:null};
  let cloudOK=false;/* set once the account has answered: only then does the card promise every device */
  async function sync(h){const C=cloud();if(!C)return false;
    let remote;try{remote=await C.galList(h)}catch(e){console.warn("[gallery sync]",e);return false}if(!remote)return false;cloudOK=true;
    let changed=false;const gone=tombs();
    for(const p of gone.filter(p=>p.split("/")[1]===h)){try{await C.galDel(p);setTombs(tombs().filter(x=>x!==p))}catch(e){}}
    const rs=new Set(remote.filter(p=>!gone.includes(p))),local=await mine(h),have=new Set(local.map(r=>r.path).filter(Boolean));
    for(const r of local){
      if(!r.path){try{r.path=await C.galUp(h,r.blob);await putMine(r);changed=true}catch(e){console.warn("[gallery sync]",e)}}
      else if(!rs.has(r.path)){await delMine(r.id);changed=true}}/* removed on another device */
    for(const p of rs)if(!have.has(p)){try{await addMine(h,await C.galGet(p),{path:p});changed=true}catch(e){console.warn("[gallery sync]",e)}}
    return changed}
  async function removeMine(it){await delMine(it.id);const C=cloud();
    if(it.path){try{if(!C)throw 0;await C.galDel(it.path)}catch(e){setTombs(tombs().concat([it.path]))}}}

  /* ---- My Everspire: a picture of yours as a change for her page ---- */
  const KIT=()=>ACAD.admin&&ACAD.admin.kit;
  const owner=()=>!!(ACAD.isAdmin&&ACAD.isAdmin());
  let changesHooked=false;
  function hookChanges(){const K=KIT();if(changesHooked||!K||!K.addChanges)return;changesHooked=true;
    K.addChanges((d,out)=>{const G=((d.edits||{}).gallery)||{};Object.entries(G).forEach(([h,pics])=>Object.keys(pics||{}).forEach((id,n)=>
      out.push({label:`${K.HN?K.HN(h):ACAD.cap(h)}: gallery picture${Object.keys(pics).length>1?" "+(n+1):""}`,path:["edits","gallery",h,id]})))})}
  async function toPage(h,it,btn){const K=KIT();if(!K||!K.drafts||!(K.commit||K.C)){btn.textContent="My Everspire isn't in this edition";return}
    const old=btn.textContent;btn.disabled=true;btn.textContent="Adding…";
    try{const img=await dataURL(await shrink(it.blob,CANON_MAX,.86));const d=K.drafts();
      d.edits=d.edits||{};d.edits.gallery=d.edits.gallery||{};d.edits.gallery[h]=d.edits.gallery[h]||{};
      const author=(ACAD.submit&&ACAD.submit.name&&ACAD.submit.name())||"";
      d.edits.gallery[h]["g"+Date.now().toString(36)]={img,caption:"",author:owner()?"":author};
      it.rec.sent=Date.now();await putMine(it.rec);
      /* saved straight to the drafts (K.commit would reload the whole app); My Everspire reads them when it opens */
      if(K.C&&K.C.saveDrafts)K.C.saveDrafts(d);else K.commit(d);
      btn.textContent=owner()?"Added to My Everspire: save the canon file to make it live":"Added to My Everspire: send it from there"}
    catch(e){console.warn("[gallery]",e);btn.textContent="Couldn't add it";btn.disabled=false;setTimeout(()=>{btn.textContent=old},2200)}}

  /* ---- load her robes look wearing the outfit from a picture ---- */
  function loadLook(h,fit,name){if(!ENC.load||typeof mut!=="function"||typeof newOutfit!=="function")return;ENC.load(h+"robes");
    setTimeout(()=>{try{mut(()=>{const o=newOutfit(name||"Gallery look");o.look="costume";
      Object.entries(fit.items||{}).forEach(([k,a])=>{if(!Array.isArray(a)||!a[0])return;const x={v:a[0],c:a[1]||""};if(a[3])x.c2=a[3];o.items[k]=x});
      o.details=Object.assign({},fit.details||{});o.dcol=Object.assign({},fit.dcol||{});
      S.outfits.push(o);S.cur=S.outfits.length-1})}catch(e){console.warn("[gallery]",e)}},60)}

  const css=document.createElement("style");
  css.textContent=`
.gal-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.gal-grid button{padding:0;border:0;border-radius:6px;overflow:hidden;cursor:pointer;background:#f3eef4;aspect-ratio:832/1216;position:relative}
.gal-grid img{width:100%;height:100%;object-fit:cover;object-position:50% 0;display:block}
.gal-grid button:focus-visible{outline:3px solid #f5c542;outline-offset:2px}
.gal-grid .gal-shelf{grid-column:1/-1;aspect-ratio:auto;background:#efe6f2;color:#3a2440;font:600 13px/1.2 system-ui,sans-serif;text-align:left;padding:8px 10px;border-radius:6px}
.gal-grid button[hidden]{display:none}
.gal-grid .gal-you{position:absolute;left:4px;bottom:4px;font:600 10px/1 system-ui,sans-serif;padding:3px 5px;border-radius:4px;background:rgba(20,12,24,.7);color:#fff}
.gal-note{margin:8px 0 0;font-size:12.5px;line-height:1.45;opacity:.75}
.gal-empty{margin:0 0 4px;font-size:13.5px;line-height:1.45;opacity:.8}
.gal-add{margin-top:8px;width:100%}
.gal-box{position:fixed;inset:0;z-index:9999;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;box-sizing:border-box;background:rgba(14,8,18,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:12px;gap:10px;color:#fff;font:14px/1.4 system-ui,sans-serif;touch-action:pan-y}
.gal-box:not([open]){display:none}
.gal-box::backdrop{background:rgba(14,8,18,.6)}
.gal-box img{max-width:100%;max-height:calc(100vh - 160px);object-fit:contain;border-radius:6px;background:#fff;user-select:none;-webkit-user-select:none}
.gal-cap{text-align:center;max-width:640px;opacity:.92}
.gal-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.gal-bar button{font:600 14px system-ui,sans-serif;padding:9px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;cursor:pointer}
.gal-bar button.pri{background:#7a3fb0;border-color:#7a3fb0}
.gal-bar button.warn{border-color:#d0566a;color:#ffb3c0}
.gal-bar button[hidden]{display:none}
.gal-nav{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:64px;border:0;border-radius:8px;background:rgba(255,255,255,.12);color:#fff;font:700 26px system-ui,sans-serif;cursor:pointer}
.gal-nav.l{left:8px}.gal-nav.r{right:8px}
.gal-nav[hidden]{display:none}`;
  document.head.append(css);

  /* ---- the big view ---- */
  function view(h,items,i,who,onChange){
    /* a <dialog> opened modally sits in the top layer, above the Encyclopedia (itself a modal dialog) */
    const box=document.createElement("dialog");box.className="gal-box";
    box.setAttribute("aria-label",who+"'s gallery");
    const img=new Image();img.decoding="async";
    const cap=document.createElement("div");cap.className="gal-cap";
    const bar=document.createElement("div");bar.className="gal-bar";
    const L=document.createElement("button"),R=document.createElement("button");
    L.className="gal-nav l";R.className="gal-nav r";L.textContent="‹";R.textContent="›";L.setAttribute("aria-label","Previous");R.setAttribute("aria-label","Next");
    const look=document.createElement("button");look.className="pri";look.textContent="Load this look";
    const page=document.createElement("button");
    const copy=document.createElement("button");copy.textContent="Copy image";
    const rm=document.createElement("button");rm.className="warn";rm.textContent="Remove";
    const close=document.createElement("button");close.textContent="Close";
    bar.append(look,page,copy,rm,close);box.append(L,img,cap,bar,R);
    const show=()=>{const it=items[i];img.src=it.src;img.alt=`${who}, picture ${i+1} of ${items.length}`;
      cap.textContent=[it.shelf?it.shelf+": "+it.caption:it.caption,it.credit?"by "+it.credit:"",it.own?"Your art":"",(i+1)+" of "+items.length].filter(Boolean).join(" · ");
      look.hidden=!it.fit;rm.hidden=!it.own;
      page.hidden=!it.own||!KIT();page.disabled=!!(it.rec&&it.rec.sent);
      page.textContent=it.rec&&it.rec.sent?"Already in My Everspire":owner()?"Add to her page":"Suggest for her page";
      L.hidden=R.hidden=items.length<2};
    const go=d=>{i=(i+d+items.length)%items.length;show()};
    const shut=()=>{box.removeEventListener("keydown",key);try{box.close()}catch(e){}box.remove();last&&last.focus&&last.focus()};
    const key=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();shut()}else if(e.key==="ArrowLeft")go(-1);else if(e.key==="ArrowRight")go(1)};
    const last=document.activeElement;
    L.onclick=()=>go(-1);R.onclick=()=>go(1);close.onclick=shut;
    box.addEventListener("click",e=>{if(e.target===box)shut()});
    look.onclick=()=>{const it=items[i];shut();loadLook(h,it.fit,it.caption?it.caption.replace(/^Her /,""):"Gallery look")};
    page.onclick=()=>toPage(h,items[i],page);
    copy.onclick=()=>{const it=items[i];ACAD.copyImage?ACAD.copyImage(it.src,(it.name||"gallery")+".png",copy):window.open(it.src)};
    rm.onclick=async()=>{const it=items[i];if(!it.own||!confirm("Remove this picture? It can't be brought back."))return;
      await removeMine(it);items.splice(i,1);onChange();if(!items.length)return shut();if(i>=items.length)i=0;show()};
    /* swipe */
    let x0=null;box.addEventListener("pointerdown",e=>{x0=e.clientX});
    box.addEventListener("pointerup",e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50&&items.length>1)go(dx<0?1:-1)});
    box.addEventListener("cancel",e=>{e.preventDefault();shut()});
    box.addEventListener("keydown",key);document.body.append(box);try{box.showModal()}catch(e){box.setAttribute("open","")}show();close.focus()}

  /* ---- the card ---- */
  const urls=new Map();/* house -> object URLs to free when her page is built again */
  function card(side,h){
    if(minor(h)||side.querySelector(".gal-card"))return;hookChanges();
    const por=side.querySelector('.enc-card img[alt^="Portrait of"]');const after=por&&por.closest(".enc-card");
    const who=((por&&por.alt)||"").replace(/^Portrait of /,"")||ACAD.cap(h);
    const c=document.createElement("div");c.className="enc-card gal-card";
    const t=document.createElement("h4");t.textContent="Gallery";
    const grid=document.createElement("div");grid.className="gal-grid";
    const empty=document.createElement("p");empty.className="gal-empty";
    const input=document.createElement("input");input.type="file";input.accept="image/*";input.multiple=true;input.hidden=true;
    const add=document.createElement("button");add.type="button";add.className="enc-load gal-add";add.textContent="Add your art";
    const note=document.createElement("p");note.className="gal-note";
    const say=()=>{note.textContent=cloudOK&&cloud()?`Made art of ${who} from her prompts? Add it here. Your pictures are kept in your account, on every device you sign in on, and only you can see them.`
      :`Made art of ${who} from her prompts? Add it here. Your pictures stay in this browser and only you can see them.`};say();
    c.append(t,empty,grid,add,input,note);
    if(after&&after.parentElement===side)after.after(c);else side.append(c);
    const canon0=(ART[h]||[]).map(([f,cap,fit,by,shelf],n)=>({src:"assets/gallery/"+h+"/"+f,caption:cap,fit:fit||null,credit:by||"",shelf:shelf||"",name:h+"_"+(n+1)}));
    /* 4.65: each shelf once: pictures without a shelf first, then every shelf's pictures together, shelves in the order they
       first appear (a girl whose scenes alternate shelves showed "Everyday life" two or three times) */
    const shelfAt=new Map();canon0.forEach(it=>{if(it.shelf&&!shelfAt.has(it.shelf))shelfAt.set(it.shelf,shelfAt.size)});
    const canon=canon0.map((it,n)=>[it,n]).sort((a,b)=>((a[0].shelf?shelfAt.get(a[0].shelf)+1:0)-(b[0].shelf?shelfAt.get(b[0].shelf)+1:0))||a[1]-b[1]).map(x=>x[0]);
    const open_=new Set();/* 4.13: wardrobe shelves start folded; the ones she opens stay open while the card lives */
    let items=[];
    const draw=async()=>{
      (urls.get(h)||[]).forEach(u=>URL.revokeObjectURL(u));
      const own=(await mine(h)).map((r,n)=>({id:r.id,own:true,rec:r,blob:r.blob,path:r.path,src:URL.createObjectURL(r.blob),caption:r.caption,name:h+"_mine_"+(n+1)}));
      urls.set(h,own.map(o=>o.src));
      items=canon.concat(own);grid.replaceChildren();
      empty.hidden=!!items.length;empty.textContent=`No more pictures of ${who} yet.`;
      const count={};items.forEach(it=>{if(it.shelf)count[it.shelf]=(count[it.shelf]||0)+1});let shelf="";
      items.forEach((it,i)=>{
        if(it.shelf&&it.shelf!==shelf){shelf=it.shelf;const s0=shelf,hd=document.createElement("button");hd.type="button";hd.className="gal-shelf";
          const put=()=>{const on=open_.has(s0);hd.textContent=(on?"▾ ":"▸ ")+s0+" ("+count[s0]+")";hd.setAttribute("aria-expanded",on);grid.querySelectorAll(".gal-in").forEach(x=>{if(x.dataset.shelf===s0)x.hidden=!on})};
          hd.onclick=()=>{open_.has(s0)?open_.delete(s0):open_.add(s0);put()};grid.append(hd);requestAnimationFrame(put)}
        const b=document.createElement("button");if(it.shelf){b.className="gal-in";b.dataset.shelf=it.shelf;b.hidden=!open_.has(it.shelf)}b.type="button";b.setAttribute("aria-label",`Open picture ${i+1} of ${who}`+(it.caption?": "+it.caption:""));
        const im=new Image();im.loading="lazy";im.decoding="async";im.src=it.src;im.alt="";b.append(im);
        if(it.own){const y=document.createElement("span");y.className="gal-you";y.textContent="Yours";b.append(y)}
        b.onclick=()=>view(h,items.slice(),i,who,refresh);grid.append(b)})};
    let syncing=null;
    const refresh=async()=>{await draw();if(syncing)return;syncing=sync(h).then(ch=>{syncing=null;say();if(ch&&c.isConnected)draw()}).catch(()=>{syncing=null})};
    add.onclick=()=>input.click();
    input.onchange=async()=>{const fs=[...input.files].filter(f=>/^image\//.test(f.type));input.value="";if(!fs.length)return;
      const old=add.textContent;add.disabled=true;add.textContent="Adding…";let bad=0;
      for(const f of fs){try{await addMine(h,await shrink(f,MAX))}catch(e){console.warn("[gallery]",e);bad++}}
      add.disabled=false;add.textContent=bad?`${bad} couldn't be added`:old;if(bad)setTimeout(()=>{add.textContent=old},2200);refresh()};
    refresh()}

  const bh=ENC.buildHouse;
  ENC.buildHouse=(el,h)=>{bh(el,h);try{const side=el.querySelector(".enc-side");if(side)card(side,h)}catch(e){console.warn("[gallery]",e)}};
  ACAD.GALLERY={card,mine,sync,loadLook};
})();
