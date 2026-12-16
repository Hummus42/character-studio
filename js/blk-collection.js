/* 4.37 (owner, 2026-12-11): the Collection. A "Collection" button in the Encyclopedia's header opens a page of the
   reader's own statistics and special collections, all kept on this device:
     - girls visited (every girl page opened; the same record the Facets use, localStorage ev_gem_seen)
     - Maryland Pets: six detailed pets (assets/pets/<girl>.webp, painted by Codex). Opening a Maryland girl's page gives
       you her pet (localStorage ev_pet_<girl>) with a little reveal; her pet then shows on her page too.
     - the Hush's desire cards, the Secret Rares and the Facets, but only once each secret is already open on the device.
   A large view of any picture opens inside the Encyclopedia (a modal dialog in the top layer). */
(function(){let tries=0;const init=()=>{if(typeof ENC==="undefined"||!ENC.page||!ENC.E){if(++tries<120)setTimeout(init,100);return}try{
  const E=ENC.E,PAGE="collection";
  /* 4.38: the pets live in js/data-pets.js (window.EV_PETS: groups maryland, deep, abyss; one pet per girl) */
  const PD=window.EV_PETS||{groups:{},pets:{}},PETS=PD.pets,PK=Object.keys(PETS),GROUPS=PD.groups;
  /* 4.73: only pets of girls the reader can see (hidden groups such as LEASH stay hidden until found) */
  const VIS=k=>typeof ACAD==="undefined"||!ACAD.HOUSES||ACAD.HOUSES.includes(k);
  const groupOf=k=>(PETS[k]||{}).group;const inGroup=g=>(GROUPS[g]||{keys:[]}).keys.filter(VIS);
  const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
  const hasPet=k=>ls("ev_pet_"+k)==="1";
  const seen=()=>{try{return new Set(JSON.parse(ls("ev_gem_seen")||"[]"))}catch(e){return new Set()}};
  const HN=k=>(ENC.HN?ENC.HN(k):k);
  const dlg=()=>{const d=document.getElementById("encDlg");return d&&d.open?d:document.body};
  const css=document.createElement("style");css.textContent=`
@keyframes co-pop{0%{transform:scale(.3) rotate(-8deg);opacity:0}60%{transform:scale(1.08) rotate(2deg);opacity:1}100%{transform:scale(1) rotate(0)}}
@keyframes co-shine{0%{background-position:0% 50%}100%{background-position:300% 50%}}
@keyframes co-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.co-view{position:fixed;inset:0;z-index:2147482000;background:rgba(8,6,14,.88);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:20px}
.co-view img{max-height:92vh;max-width:92vw;border-radius:14px;box-shadow:0 10px 60px rgba(0,0,0,.7)}
.co-pet-veil{position:fixed;inset:0;z-index:2147482500;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(circle at 50% 45%,rgba(255,250,235,.97),rgba(255,226,190,.94) 55%,rgba(200,150,110,.92));color:#4a2a14;text-align:center;cursor:pointer;opacity:0;transition:opacity .4s}
.co-pet-veil.on{opacity:1}
.co-pet-veil img{max-height:52vh;max-width:80vw;animation:co-pop .9s cubic-bezier(.2,.9,.2,1.3) both,co-bob 3s ease-in-out .9s infinite;filter:drop-shadow(0 14px 18px rgba(80,40,10,.35))}
.co-pet-veil .k{font:700 12px system-ui,sans-serif;letter-spacing:.35em;text-transform:uppercase;opacity:.75}
.co-pet-veil .n{font:700 44px Georgia,serif}
.co-pet-veil .s{font:italic 16px Georgia,serif;max-width:520px}
.co-pet-veil .t{font:12px system-ui,sans-serif;opacity:.6;margin-top:8px}
#encDlg .co-btn{font:600 13px system-ui,sans-serif;padding:7px 14px;border-radius:10px;cursor:pointer;border:1px solid rgba(255,215,140,.6);color:#ffe6b0;background:linear-gradient(120deg,#3a2a14,#5a3a18,#3a2a14);background-size:300% 100%;animation:co-shine 8s linear infinite}
#encDlg .co-btn:hover{filter:brightness(1.15)}
#encDlg .co-wrap h2{margin:26px 0 6px}
#encDlg .co-stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin:14px 0 6px}
#encDlg .co-stat{border-radius:14px;padding:14px;background:linear-gradient(135deg,rgba(255,255,255,.75),rgba(240,232,255,.6));box-shadow:0 2px 10px rgba(40,30,80,.12)}
#encDlg .co-stat b{display:block;font:700 28px Georgia,serif;color:#3a2a6a}
#encDlg .co-stat span{font:13px system-ui,sans-serif;color:#5a5070}
#encDlg .co-bar{height:6px;border-radius:99px;background:rgba(90,70,150,.15);margin-top:8px;overflow:hidden}
#encDlg .co-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#ffb84a,#ff6aa8,#8a6aff)}
#encDlg .co-pets{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px;margin:12px 0}
#encDlg .co-pet{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px;border-radius:16px;text-align:center;
  background:linear-gradient(160deg,#fff8ec,#ffe9d2);box-shadow:0 3px 14px rgba(120,70,20,.18);transition:transform .2s}
#encDlg .co-pet:hover{transform:translateY(-3px)}
#encDlg .co-pet img{height:150px;max-width:100%;object-fit:contain;filter:drop-shadow(0 6px 6px rgba(80,40,10,.25))}
#encDlg .co-pet b{font:700 18px Georgia,serif;color:#4a2a14}
#encDlg .co-pet span{font:12px/1.35 system-ui,sans-serif;color:#7a5a40}
#encDlg .co-pet.miss{background:repeating-linear-gradient(45deg,#ece6f2 0 10px,#e4ddee 10px 20px);cursor:pointer}
#encDlg .co-pet.miss img{filter:brightness(0) opacity(.25)}
#encDlg .co-pet.miss b{color:#7a7090}
#encDlg .co-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;margin:12px 0}
#encDlg .co-cards button{all:unset;cursor:pointer;aspect-ratio:2/3;border-radius:8px;overflow:hidden;box-shadow:0 3px 10px rgba(0,0,0,.3)}
#encDlg .co-cards button img{width:100%;height:100%;object-fit:cover;display:block}
#encDlg .co-cards .back{display:flex;align-items:center;justify-content:center;color:#d9a84a;font:700 26px Georgia,serif;background:radial-gradient(circle at 50% 42%,#3a0a1a,#14060c 70%);cursor:default}
#encDlg .co-note{font:italic 14px Georgia,serif;opacity:.75}
#encDlg .co-pets.sea .co-pet{background:linear-gradient(170deg,#e6f7ff,#c8e8f8 60%,#a8d0ec)}
#encDlg .co-pets.sea .co-pet b{color:#123a5a}
#encDlg .co-pets.sea .co-pet span{color:#3a6080}
#encDlg .enc-banner:has(.hdr-pet){position:relative}
#encDlg .hdr-pet{all:unset;position:absolute;right:22px;bottom:16px;z-index:3;cursor:zoom-in;display:flex;flex-direction:column;align-items:center;gap:2px}
#encDlg .hdr-pet img{height:112px;max-width:150px;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35));animation:co-bob 3.4s ease-in-out infinite;transition:transform .2s}
#encDlg .hdr-pet:hover img{transform:scale(1.08) rotate(-3deg)}
#encDlg .hdr-pet span{font:700 12px/1 system-ui,sans-serif;letter-spacing:.04em;color:#4a2a14;background:rgba(255,248,236,.92);padding:4px 10px;border-radius:99px;box-shadow:0 2px 6px rgba(0,0,0,.2)}
@media (max-width:700px){#encDlg .hdr-pet{right:10px;bottom:10px}#encDlg .hdr-pet img{height:72px}#encDlg .hdr-pet span{font-size:10px}}
#encDlg .hc-pet{margin:12px 0;text-align:center;border-radius:14px;padding:12px;background:linear-gradient(160deg,#fff8ec,#ffe9d2)}
#encDlg .hc-pet img{max-width:100%;max-height:200px;object-fit:contain;cursor:zoom-in;animation:co-bob 3.5s ease-in-out infinite;filter:drop-shadow(0 6px 6px rgba(80,40,10,.25))}
#encDlg .hc-pet h4{margin:0 0 4px;color:#7a4a1a!important}
#encDlg .hc-pet b{display:block;font:700 18px Georgia,serif;color:#4a2a14}
#encDlg .hc-pet span{font:12px/1.35 system-ui,sans-serif;color:#7a5a40}`;
  document.head.append(css);
  const view=src=>{const v=E("div",{class:"co-view",role:"dialog","aria-label":"Large view"},E("img",{src,alt:""}));
    const close=()=>{v.remove();document.removeEventListener("keydown",esc,true)};const esc=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close()}};
    v.onclick=close;document.addEventListener("keydown",esc,true);dlg().append(v)};
  ENC.collectionView=view;

  /* ---------- the pets: visiting her page gives you her pet ---------- */
  const reveal=k=>{const p=PETS[k];const v=E("div",{class:"co-pet-veil",role:"alert"},
      E("div",{class:"k"},"New pet for your collection"),E("img",{src:"assets/pets/"+k+".webp",alt:p.name}),E("div",{class:"n"},p.name),
      E("div",{class:"s"},HN(k)+"'s pet. "+p.species+". "+p.line),E("div",{class:"t"},inGroup(groupOf(k)).filter(hasPet).length+" of "+inGroup(groupOf(k)).length+" "+GROUPS[groupOf(k)].title+" · click to keep going"));
    v.onclick=()=>{v.classList.remove("on");setTimeout(()=>v.remove(),400)};dlg().append(v);requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add("on")));
    setTimeout(()=>{if(v.isConnected)v.onclick()},6500)};
  const petCard=k=>{const p=PETS[k];return E("div",{class:"enc-card hc-pet","data-pet":k},E("h4",null,"Her pet"),
      E("img",{src:"assets/pets/"+k+".webp",alt:p.name,onclick:()=>view("assets/pets/"+k+".webp")}),E("b",null,p.name),E("span",null,p.species+". "+p.trait+"."))};
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;const k=bar.dataset.girl;if(!PETS[k])return;
    if(!hasPet(k)){ls("ev_pet_"+k,"1");ls("ev_pet_"+k+"_at",new Date().toISOString().slice(0,10));setTimeout(()=>reveal(k),500)}
    const side=d.querySelector(".enc-side");if(side&&!side.querySelector('.hc-pet[data-pet="'+k+'"]')){side.querySelectorAll(".hc-pet").forEach(x=>x.remove());side.append(petCard(k))}
    /* 4.41: her pet also sits in her page header, at the right end, once collected */
    const bn=d.querySelector(".enc-banner");if(bn&&hasPet(k)&&!bn.querySelector('.hdr-pet[data-pet="'+k+'"]')){bn.querySelectorAll(".hdr-pet").forEach(x=>x.remove());const p=PETS[k];
      bn.append(E("button",{type:"button",class:"hdr-pet","data-pet":k,title:p.name+", "+HN(k)+"'s pet. Click to see "+(p.name)+" large.",onclick:()=>view("assets/pets/"+k+".webp")},
        E("img",{src:"assets/pets/"+k+".webp",alt:p.name}),E("span",null,p.name)))}
  }).observe(document.body,{childList:true,subtree:true});

  /* ---------- the Collection page ---------- */
  const stat=(n,of,label)=>E("div",{class:"co-stat"},E("b",null,of?n+" / "+of:String(n)),E("span",null,label),of?E("div",{class:"co-bar"},E("i",{style:{width:Math.round(100*n/of)+"%"}})):null);
  ENC.page(PAGE,{title:"Your Collection",short:"Collection",sec:"groups",crumbs:[],kind:"Collection",build:el=>{
    const girls=(ACAD.HOUSES||[]).length,vis=[...seen()].filter(k=>(ACAD.HOUSES||[]).includes(k)).length;
    const PV=PK.filter(VIS),pets=PV.filter(hasPet).length;
    const GV=Object.entries(GROUPS).map(([g,G])=>[g,Object.assign({},G,{keys:G.keys.filter(VIS)})]).filter(([g,G])=>G.keys.length);
    let hushN=0,hushT=0;const hush=ls("ev_hush")==="1";
    if(hush){try{hushN=JSON.parse(ls("ev_hush_cards")||"[]").length}catch(e){}hushT=22}
    const R=window.EV_RARE||null,rares=R?R.found().length:0;
    const gems=window.EV_GEMS?Object.keys(window.EV_GEMS).filter(k=>ls("ev_rare_"+k)==="1").length:0;
    const stats=[stat(vis,girls,"girl pages visited"),stat(pets,PV.length,"pets collected")].concat(GV.map(([g,G])=>stat(G.keys.filter(hasPet).length,G.keys.length,G.title)));
    if(hush)stats.push(stat(hushN,hushT,"desire cards turned"));
    if(rares)stats.push(stat(rares,4,"Secret Rares found"));
    if(gems)stats.push(stat(gems,8,"Facets found"));
    const art=E("article",{class:"enc-article co-wrap"},E("h1",null,"Your Collection"),
      E("p",{class:"enc-lead"},"Everything you have found, met and collected in the Encyclopedia, kept on this device."),
      E("div",{class:"co-stats"},stats),
      GV.map(([g,G])=>[E("h2",null,G.title+" ("+G.keys.filter(hasPet).length+" / "+G.keys.length+")"),E("p",{class:"co-note"},G.note),
        E("div",{class:"co-pets"+(g==="maryland"?"":" sea")},G.keys.map(k=>{const p=PETS[k],got=hasPet(k);
        return E("button",{type:"button",class:"co-pet"+(got?"":" miss"),onclick:()=>got?view("assets/pets/"+k+".webp"):ENC.go("house:"+k)},
          E("img",{src:"assets/pets/"+k+".webp",alt:got?p.name:"An unknown pet",loading:"lazy"}),
          E("b",null,got?p.name:"???"),E("span",null,got?HN(k)+"'s pet, "+p.species:"Visit "+HN(k)+"'s page"))}))]));
    if(hush){const turned=new Set((()=>{try{return JSON.parse(ls("ev_hush_cards")||"[]")}catch(e){return[]}})());
      const ORDER=["knot","crop","kneel","spotlight","leash","gloss","blindfold","candle","lock","golden","mesmer","paddle","ink","mirror","milkmaid","gag","musk","feather","peep","brat","slick","curtsy"].filter(k=>(ACAD.HOUSES||[]).includes(k));
      art.append(E("h2",null,"The Hush's desire cards"),E("p",{class:"co-note"},turned.size+" of "+ORDER.length+" turned. Click a card to see it large. ",E("a",{href:"#",onclick:e=>{e.preventDefault();ENC.go("hushdeck")}},"Open the Deck")),
        E("div",{class:"co-cards"},ORDER.map(k=>turned.has(k)?E("button",{type:"button","aria-label":"Card of "+HN(k),onclick:()=>view("assets/cards/"+k+".webp")},E("img",{src:"assets/cards/"+k+".webp",alt:"",loading:"lazy"})):E("button",{type:"button",class:"back","aria-label":"A card still face down",onclick:()=>ENC.go("house:"+k)},"?"))))}
    if(rares||gems){const list=[].concat(R?R.K:[],window.EV_GEMS?Object.keys(window.EV_GEMS):[]).filter(k=>ls("ev_rare_"+k)==="1"&&(ACAD.HOUSES||[]).includes(k));
      art.append(E("h2",null,"Error 404"),E("p",{class:"co-note"},"The ones the Academy cannot find. You found these."),
        E("div",{class:"co-pets"},list.map(k=>E("button",{type:"button",class:"co-pet",style:{background:"linear-gradient(115deg,#ffd0f4,#c8f4ff,#fff0b8,#d8c8ff)"},onclick:()=>ENC.go("house:"+k)},
          E("img",{src:"assets/portraits/"+k+".c.webp",alt:"",loading:"lazy",style:{filter:"none",objectFit:"cover",objectPosition:"top",width:"100%",borderRadius:"10px"}}),E("b",null,HN(k))))))}
    el.append(art)}});
  /* the button in the Encyclopedia's header */
  new MutationObserver(()=>{const top=document.querySelector("#encDlg .enc-top");if(!top||top.querySelector(".co-btn"))return;
    const b=E("button",{type:"button",class:"co-btn",title:"Your Collection: what you have found and collected",onclick:()=>ENC.go(PAGE)},"✦ Collection");
    const back=top.querySelector(".enc-back");top.insertBefore(b,back||null)}).observe(document.body,{childList:true,subtree:true});
}catch(e){console.warn("[collection]",e)}};init()})();
