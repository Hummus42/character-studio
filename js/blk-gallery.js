/* ---- 3.78: her Gallery. Under every Academy girl's Encyclopedia portrait sits a Gallery card: more paintings of her.
   Canon images come from her girl file ("gallery": [{"file","caption"}], served from assets/gallery/<house>/, listed in
   GALLERY_ART by data-gallery.js). Anyone can add their own art for her with "Add your art": it is resized and kept in
   this browser (IndexedDB "everspire-gallery"), never uploaded anywhere, and only they see it. Tap a picture to see it
   large; arrows, swipe or the keyboard move through them; your own pictures can be removed. Never for anyone under 18
   by her biography (ACAD.isMinor). ---- */
(function(){
  if(typeof ENC==="undefined"||!ENC.buildHouse||typeof ACAD==="undefined")return;
  const ART=window.GALLERY_ART||{};
  const minor=h=>!!(ACAD.isMinor&&ACAD.isMinor(h));
  const MAX=1600;

  /* ---- this browser's own pictures ---- */
  let dbp=null;
  const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open("everspire-gallery",1);
    r.onupgradeneeded=()=>{const s=r.result.createObjectStore("img",{keyPath:"id",autoIncrement:true});s.createIndex("h","h")};
    r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
  const tx=async(mode,f)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction("img",mode),s=t.objectStore("img");let out;
    const q=f(s);if(q)q.onsuccess=()=>{out=q.result};t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})};
  const mine=h=>tx("readonly",s=>s.index("h").getAll(h)).then(a=>(a||[]).sort((x,y)=>x.added-y.added)).catch(()=>[]);
  const addMine=(h,blob,cap)=>tx("readwrite",s=>s.add({h,blob,caption:cap||"",added:Date.now()}));
  const delMine=id=>tx("readwrite",s=>s.delete(id));
  /* shrink to at most MAX px on the long side; webp where the browser can write it, else jpeg */
  async function shrink(file){
    const bm=await createImageBitmap(file);const k=Math.min(1,MAX/Math.max(bm.width,bm.height));
    const cv=document.createElement("canvas");cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);
    cv.getContext("2d").drawImage(bm,0,0,cv.width,cv.height);bm.close&&bm.close();
    let b=await new Promise(r=>cv.toBlob(r,"image/webp",.9));
    if(!b||b.type!=="image/webp")b=await new Promise(r=>cv.toBlob(r,"image/jpeg",.9));
    return b}

  const css=document.createElement("style");
  css.textContent=`
.gal-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.gal-grid button{padding:0;border:0;border-radius:6px;overflow:hidden;cursor:pointer;background:#f3eef4;aspect-ratio:832/1216;position:relative}
.gal-grid img{width:100%;height:100%;object-fit:cover;object-position:50% 0;display:block}
.gal-grid button:focus-visible{outline:3px solid #f5c542;outline-offset:2px}
.gal-grid .gal-you{position:absolute;left:4px;bottom:4px;font:600 10px/1 system-ui,sans-serif;padding:3px 5px;border-radius:4px;background:rgba(20,12,24,.7);color:#fff}
.gal-note{margin:8px 0 0;font-size:12.5px;line-height:1.45;opacity:.75}
.gal-empty{margin:0 0 4px;font-size:13.5px;line-height:1.45;opacity:.8}
.gal-add{margin-top:8px;width:100%}
.gal-box{position:fixed;inset:0;z-index:9999;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;box-sizing:border-box;background:rgba(14,8,18,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:12px;gap:10px;color:#fff;font:14px/1.4 system-ui,sans-serif;touch-action:pan-y}
.gal-box:not([open]){display:none}
.gal-box::backdrop{background:rgba(14,8,18,.6)}
.gal-box img{max-width:100%;max-height:calc(100vh - 140px);object-fit:contain;border-radius:6px;background:#fff;user-select:none;-webkit-user-select:none}
.gal-cap{text-align:center;max-width:640px;opacity:.92}
.gal-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.gal-bar button{font:600 14px system-ui,sans-serif;padding:9px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;cursor:pointer}
.gal-bar button.warn{border-color:#d0566a;color:#ffb3c0}
.gal-nav{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:64px;border:0;border-radius:8px;background:rgba(255,255,255,.12);color:#fff;font:700 26px system-ui,sans-serif;cursor:pointer}
.gal-nav.l{left:8px}.gal-nav.r{right:8px}
.gal-nav[hidden]{display:none}`;
  document.head.append(css);

  /* ---- the big view ---- */
  function view(items,i,who,onRemove){
    /* a <dialog> opened modally sits in the top layer, above the Encyclopedia (itself a modal dialog) */
    const box=document.createElement("dialog");box.className="gal-box";
    box.setAttribute("aria-label",who+"'s gallery");
    const img=new Image();img.decoding="async";
    const cap=document.createElement("div");cap.className="gal-cap";
    const bar=document.createElement("div");bar.className="gal-bar";
    const L=document.createElement("button"),R=document.createElement("button");
    L.className="gal-nav l";R.className="gal-nav r";L.textContent="‹";R.textContent="›";L.setAttribute("aria-label","Previous");R.setAttribute("aria-label","Next");
    const copy=document.createElement("button");copy.textContent="Copy image";
    const rm=document.createElement("button");rm.className="warn";rm.textContent="Remove from this browser";
    const close=document.createElement("button");close.textContent="Close";
    bar.append(copy,rm,close);box.append(L,img,cap,bar,R);
    const show=()=>{const it=items[i];img.src=it.src;img.alt=`${who}, picture ${i+1} of ${items.length}`;
      cap.textContent=(it.caption?it.caption+" · ":"")+(it.own?"Your art · ":"")+(i+1)+" of "+items.length;
      rm.hidden=!it.own;L.hidden=R.hidden=items.length<2};
    const go=d=>{i=(i+d+items.length)%items.length;show()};
    const shut=()=>{box.removeEventListener("keydown",key);try{box.close()}catch(e){}box.remove();last&&last.focus&&last.focus()};
    const key=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();shut()}else if(e.key==="ArrowLeft")go(-1);else if(e.key==="ArrowRight")go(1)};
    const last=document.activeElement;
    L.onclick=()=>go(-1);R.onclick=()=>go(1);close.onclick=shut;
    box.addEventListener("click",e=>{if(e.target===box)shut()});
    copy.onclick=()=>{const it=items[i];ACAD.copyImage?ACAD.copyImage(it.src,(it.name||"gallery")+".png",copy):window.open(it.src)};
    rm.onclick=async()=>{const it=items[i];if(!it.own||!confirm("Remove this picture from this browser? It can't be brought back."))return;
      await delMine(it.id);items.splice(i,1);onRemove();if(!items.length)return shut();if(i>=items.length)i=0;show()};
    /* swipe */
    let x0=null;box.addEventListener("pointerdown",e=>{x0=e.clientX});
    box.addEventListener("pointerup",e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50&&items.length>1)go(dx<0?1:-1)});
    box.addEventListener("cancel",e=>{e.preventDefault();shut()});
    box.addEventListener("keydown",key);document.body.append(box);try{box.showModal()}catch(e){box.setAttribute("open","")}show();close.focus()}

  /* ---- the card ---- */
  const urls=new Map();/* house -> object URLs to free when her page is built again */
  function card(side,h){
    if(minor(h)||side.querySelector(".gal-card"))return;
    const por=side.querySelector('.enc-card img[alt^="Portrait of"]');const after=por&&por.closest(".enc-card");
    const who=((por&&por.alt)||"").replace(/^Portrait of /,"")||ACAD.cap(h);
    const c=document.createElement("div");c.className="enc-card gal-card";
    const t=document.createElement("h4");t.textContent="Gallery";
    const grid=document.createElement("div");grid.className="gal-grid";
    const empty=document.createElement("p");empty.className="gal-empty";
    const input=document.createElement("input");input.type="file";input.accept="image/*";input.multiple=true;input.hidden=true;
    const add=document.createElement("button");add.type="button";add.className="enc-load gal-add";add.textContent="Add your art";
    const note=document.createElement("p");note.className="gal-note";
    note.textContent=`Made art of ${who} from her prompts? Add it here. Your pictures stay in this browser and only you can see them.`;
    c.append(t,empty,grid,add,input,note);
    if(after&&after.parentElement===side)after.after(c);else side.append(c);
    const canon=(ART[h]||[]).map(([f,cap],n)=>({src:"assets/gallery/"+h+"/"+f,caption:cap,name:h+"_"+(n+1)}));
    let items=[];
    const draw=async()=>{
      (urls.get(h)||[]).forEach(u=>URL.revokeObjectURL(u));
      const own=(await mine(h)).map((r,n)=>({id:r.id,own:true,src:URL.createObjectURL(r.blob),caption:r.caption,name:h+"_mine_"+(n+1)}));
      urls.set(h,own.map(o=>o.src));
      items=canon.concat(own);grid.replaceChildren();
      empty.hidden=!!items.length;empty.textContent=`No more pictures of ${who} yet.`;
      items.forEach((it,i)=>{const b=document.createElement("button");b.type="button";b.setAttribute("aria-label",`Open picture ${i+1} of ${who}`+(it.caption?": "+it.caption:""));
        const im=new Image();im.loading="lazy";im.decoding="async";im.src=it.src;im.alt="";b.append(im);
        if(it.own){const y=document.createElement("span");y.className="gal-you";y.textContent="Yours";b.append(y)}
        b.onclick=()=>view(items.slice(),i,who,draw);grid.append(b)})};
    add.onclick=()=>input.click();
    input.onchange=async()=>{const fs=[...input.files].filter(f=>/^image\//.test(f.type));input.value="";if(!fs.length)return;
      const old=add.textContent;add.disabled=true;add.textContent="Adding…";let bad=0;
      for(const f of fs){try{await addMine(h,await shrink(f),"")}catch(e){console.warn("[gallery]",e);bad++}}
      add.disabled=false;add.textContent=bad?`${bad} couldn't be added`:old;if(bad)setTimeout(()=>{add.textContent=old},2200);draw()};
    draw()}

  const bh=ENC.buildHouse;
  ENC.buildHouse=(el,h)=>{bh(el,h);try{const side=el.querySelector(".enc-side");if(side)card(side,h)}catch(e){console.warn("[gallery]",e)}};
  ACAD.GALLERY={card,mine};
})();
