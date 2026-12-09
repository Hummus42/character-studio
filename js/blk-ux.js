/*UX-BEGIN*/
/* ---- v312: the studio's look and the Academy beside it.
   1. The app icon is the mark in the top left, and the Encyclopedia has its own place beside the title: Encyclopedia opens
      the full book; Browse opens the Academy drawer.
   2. The Academy drawer: factions, groups, Houses and girls, browsed beside the studio without leaving it. A girl's card loads
      her, her boyfriend or her headmistress into the studio, follows her friends, girlfriend, rivals and family, and opens her
      full Encyclopedia page. Search finds any girl by House, name or nickname.
   3. The studio sits over the Everspire art made with Codex: the castle across the lake by day (light theme) and the lantern
      festival at dusk (dark theme), under a veil so the panels stay readable. ---- */
(function(){
  "use strict";
  if(typeof ACAD==="undefined"||typeof ENC==="undefined"||!ENC.E)return;
  const E=ENC.E,HN=h=>(ENC.HN?ENC.HN(h):h);
  const css=`
  body::before{content:"";position:fixed;inset:0;z-index:-2;background:url(assets/bg/everspire-day.webp) center 35%/cover no-repeat}
  body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
    background:linear-gradient(180deg,rgba(238,241,243,.62) 0,rgba(238,241,243,.8) 240px,rgba(238,241,243,.86) 100%)}
  :root[data-theme="dark"] body::before{background-image:url(assets/bg/everspire-dusk.webp)}
  :root[data-theme="dark"] body::after{background:linear-gradient(180deg,rgba(15,22,38,.5) 0,rgba(15,22,38,.74) 240px,rgba(15,22,38,.82) 100%)}
  .top{background:color-mix(in srgb,var(--panel) 82%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
  .stepbody,.stage,.panel{background:color-mix(in srgb,var(--panel) 93%,transparent);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
  .rail-btn.on{background:color-mix(in srgb,var(--panel) 92%,transparent)}
  .brand .mark{width:30px;height:30px;border-radius:8px;object-fit:cover;box-shadow:0 0 0 1px var(--rule),0 2px 8px rgba(0,0,0,.18)}
  #encBtn{display:none!important}
  @media (min-width:861px){.design-name{min-width:150px}.top{gap:12px}}
  :root{--gold:#b7841f;--gold2:#e7c56a;--goldink:#2a1d05}
  .acad-nav{display:flex;gap:6px;align-items:center;flex:none}
  .acad-btn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid var(--gold);background:transparent;color:var(--ink);padding:6px 13px;border-radius:999px;font-weight:600;line-height:1.2}
  .acad-btn svg{width:17px;height:17px;flex:none}
  .acad-btn:hover{background:color-mix(in srgb,var(--gold2) 22%,transparent)}
  .acad-btn.acad-main{background:linear-gradient(180deg,var(--gold2),var(--gold));color:var(--goldink);border-color:var(--gold);box-shadow:0 2px 10px rgba(183,132,31,.35)}
  .acad-btn.acad-main:hover{filter:brightness(1.06)}
  .acad-btn[aria-expanded="true"]{background:color-mix(in srgb,var(--gold2) 30%,transparent)}
  /* the drawer */
  .acad-drawer{position:fixed;left:0;top:var(--acad-top,58px);bottom:0;width:min(400px,100vw);z-index:35;display:flex;flex-direction:column;
    background:color-mix(in srgb,var(--panel) 96%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-right:1px solid var(--rule);
    box-shadow:var(--shadow);transform:translateX(-105%);visibility:hidden;transition:transform .22s ease,visibility 0s .22s}
  .acad-drawer.open{transform:none;visibility:visible;transition:transform .22s ease}
  .acd-head{display:flex;align-items:center;gap:8px;padding:12px 14px 8px;border-bottom:1px solid var(--rule2)}
  .acd-head h2{font-size:1.05rem;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .acd-ib{border:1px solid var(--rule);background:transparent;border-radius:8px;padding:4px 9px;font-size:.85rem;line-height:1.3}
  .acd-ib:hover{border-color:var(--ink)}
  .acd-search{padding:8px 14px;border-bottom:1px solid var(--rule2)}
  .acd-search input{width:100%;border:1px solid var(--rule);background:var(--panel2);border-radius:8px;padding:7px 10px}
  .acd-crumbs{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:.8rem;color:var(--muted);padding:6px 14px 0}
  .acd-crumbs a{color:inherit}
  .acd-body{flex:1;overflow:auto;padding:8px 14px 24px;overscroll-behavior:contain}
  .acd-fac{margin:12px 0 4px;font-family:var(--fh);font-size:.95rem;display:flex;align-items:center;gap:8px}
  .acd-fac small{font-family:var(--fb);color:var(--muted);font-weight:400}
  .acd-row{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:transparent;border-radius:9px;padding:6px 8px}
  .acd-row:hover,.acd-row:focus-visible{background:var(--panel2)}
  .acd-row b{display:block;font-weight:600}.acd-row span.k{display:block;font-size:.78rem;color:var(--muted);line-height:1.3}
  .acd-row img,.acd-row canvas{flex:none}
  .acd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:8px;margin-top:6px}
  .acd-tile{display:flex;flex-direction:column;align-items:center;gap:4px;border:1px solid var(--rule2);background:var(--panel);border-radius:10px;padding:8px 4px;font-size:.78rem;line-height:1.2;text-align:center}
  .acd-tile:hover{border-color:var(--gold)}
  .acd-tile .acd-hn{font-size:.7rem;color:var(--muted,#999)}
  .acd-house{border-style:double;border-width:3px}
  .acd-hs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;margin-bottom:8px;border-bottom:1px solid var(--rule2);scrollbar-width:thin}
  .acd-hs button{flex:none;display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:.82rem;padding:4px 10px 4px 4px;border-radius:999px;border:1px solid var(--rule2);background:var(--panel);color:inherit;cursor:pointer}
  .acd-hs .acd-hs-h{padding:4px 10px;font-weight:700}
  .acd-hs .on{border-color:var(--gold);font-weight:700}
  .acd-hs em{font-style:normal;font-size:.68rem;color:var(--gold)}
  /* v2.43: sworn girls carry a gold swallowtail ribbon with their home group's crest (was a plain "⚑ sworn") */
  .acd-tile.sworn{border-color:color-mix(in srgb,var(--gold) 45%,var(--rule2));background:linear-gradient(180deg,color-mix(in srgb,var(--gold) 9%,var(--panel)),var(--panel) 70%)}
  .acd-rib,.acd-tile .acd-sworn{display:inline-flex;align-items:center;gap:4px;font-family:"Cormorant Garamond","Cormorant","Palatino Linotype",Georgia,serif;font-variant:small-caps;font-weight:700;font-size:.82rem;letter-spacing:.07em;line-height:1;
    padding:3px 13px 3px 5px;color:#21170a;background:linear-gradient(180deg,#f0d283,#c39433 60%,#a97b22);clip-path:polygon(0 0,100% 0,calc(100% - 6px) 50%,100% 100%,0 100%);white-space:nowrap}
  .acd-rib img,.acd-tile .acd-sworn img{width:14px;height:14px;image-rendering:pixelated;flex:none}
  .acd-tile .acd-sworn{margin-top:2px}
  .acd-h{font-family:var(--fh);font-size:.88rem;margin:16px 0 4px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}
  .acd-girl{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin-top:6px}
  .acd-por{width:92px;flex:none;height:auto;aspect-ratio:400/585;object-fit:cover;border-radius:10px;box-shadow:0 0 0 1px var(--rule2),0 4px 12px rgba(0,0,0,.16);background:#fff}
  .acd-girl{display:grid!important;grid-template-columns:92px 1fr;grid-template-rows:auto auto auto 1fr;column-gap:12px;row-gap:2px;align-items:start;text-align:left!important}
  .acd-girl .acd-por{grid-row:1/5}.acd-girl h3{font-size:1.15rem!important;line-height:1.2}.acd-girl .fn,.acd-girl .role{font-size:.82rem!important}
  .acd-girl .acd-acts{justify-content:flex-start!important;margin:6px 0 0!important;gap:5px!important}.acd-girl .acd-act{padding:4px 9px;font-size:.78rem}
  .acd-girl h3{font-size:1.3rem}.acd-girl .fn{color:var(--muted);font-size:.9rem}
  .acd-girl .role{font-size:.88rem;max-width:34ch}
  .acd-p{font-size:.88rem;line-height:1.5;margin:6px 0}
  .acd-facts{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;font-size:.84rem;margin:6px 0}
  .acd-facts dt{color:var(--muted)}.acd-facts dd{margin:0}
  .acd-chips{display:flex;flex-wrap:wrap;gap:6px}
  .acd-chip{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--rule);background:transparent;border-radius:999px;padding:2px 9px 2px 3px;font-size:.8rem}
  .acd-chip:hover{border-color:var(--gold)}
  .acd-chip em{font-style:normal;color:var(--muted)}
  .acd-acts{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0 2px}
  .acd-act{border:1px solid var(--gold);background:transparent;border-radius:8px;padding:6px 11px;font-weight:600;font-size:.85rem}
  .acd-act.main{background:linear-gradient(180deg,var(--gold2),var(--gold));color:var(--goldink)}
  .acd-act:hover{filter:brightness(1.05)}
  .acd-about{margin:4px 0 6px;font-size:.88rem}.acd-about summary{cursor:pointer;color:var(--muted);font-weight:600;font-size:.82rem}
  .acd-tabs{position:sticky;top:-8px;z-index:2;display:flex;flex-wrap:wrap;gap:4px;padding:8px 0 6px;margin-top:6px;background:color-mix(in srgb,var(--panel) 97%,transparent);border-bottom:1px solid var(--rule2)}
  .acd-tab{border:1px solid var(--rule);background:transparent;border-radius:999px;padding:4px 10px;font-size:.82rem;font-weight:600}
  .acd-tab span{margin-left:5px;font-weight:500;color:var(--muted);font-size:.75rem}
  .acd-tab[aria-selected="true"]{background:linear-gradient(180deg,var(--gold2),var(--gold));color:var(--goldink);border-color:var(--gold)}
  .acd-tab[aria-selected="true"] span{color:inherit;opacity:.75}
  .acd-filter{width:100%;border:1px solid var(--rule);background:var(--panel2);border-radius:8px;padding:6px 10px;margin:8px 0 4px;font-size:.88rem}
  .acd-cat{border-bottom:1px solid var(--rule2);padding:2px 0}
  .acd-cat summary{cursor:pointer;display:flex;align-items:center;gap:6px;padding:7px 2px;font-weight:600;font-size:.86rem;list-style:none}
  .acd-cat summary::-webkit-details-marker{display:none}
  .acd-cat summary::before{content:"▸";color:var(--muted);font-size:.75rem;transition:transform .15s}
  .acd-cat[open] summary::before{transform:rotate(90deg)}
  .acd-cat summary span{margin-left:auto;color:var(--muted);font-weight:500;font-size:.75rem}
  .acd-loads{display:flex;flex-wrap:wrap;gap:5px;padding:2px 0 10px}
  .acd-load{border:1px solid var(--rule);background:var(--panel);border-radius:8px;padding:4px 9px;font-size:.8rem;line-height:1.25;text-align:left}
  .acd-load:hover{border-color:var(--gold)}
  .acd-load.x{border-style:dashed}
  .acd-load.on{background:linear-gradient(180deg,var(--gold2),var(--gold));color:var(--goldink);border-color:var(--gold)}
  .acd-gate{border:1px solid var(--rule);border-radius:10px;padding:12px;margin-top:10px}
  .acd-badge{display:inline-flex;align-items:center;font-family:"Cormorant Garamond","Cormorant","Palatino Linotype",Georgia,serif;font-variant:small-caps;font-weight:700;font-size:.8rem;letter-spacing:.07em;line-height:1;
    padding:2px 11px 2px 6px;margin-left:6px;vertical-align:1px;color:#21170a;background:linear-gradient(180deg,#f0d283,#c39433 60%,#a97b22);clip-path:polygon(0 0,100% 0,calc(100% - 5px) 50%,100% 100%,0 100%)}
  @media (max-width:860px){
    .acad-btn{padding:5px 10px}.acad-btn span{font-size:.88rem}
    .acad-drawer{top:0;z-index:45;width:100vw}
  }
  @media (max-width:420px){#acadBrowseBtn span{display:none}#acadBrowseBtn{padding:5px 8px}}
  `;
  document.head.append(E("style",{id:"ux312"},css));

  /* ---------- data helpers ---------- */
  const G=id=>(ACAD.GROUPS||[]).find(g=>g.id===id);
  const groupOf=h=>ACAD.GROUP_OF?ACAD.GROUP_OF(h):null;
  const bio=h=>(typeof BIOS==="object"&&BIOS[h])||{};
  const T=id=>typeof tplById==="function"?tplById(id):null;
  const low=s=>String(s||"").replace(/^The /,"the ");
  const crest=(gid,n)=>ACAD.crestImg?ACAD.crestImg(gid,n):null;
  const face=(h,n)=>{try{return ENC.pixel?ENC.pixel(h,n):null}catch(e){return null}};

  /* ---------- the drawer ---------- */
  /* 3.84: class names start "acd-", not "ad-": ad blockers (Adblock Plus on everspire.app) hid .ad-head and .ad-body, so Browse opened blank */
  let dr,body,crumbs,input,title,stack=[{k:"home"}];
  const KEY="everspire.acadDrawer";
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({open:dr&&dr.classList.contains("open"),v:stack[stack.length-1]}))}catch(e){}};
  function build(){
    if(dr)return;
    input=E("input",{type:"search",placeholder:"Search the Academy: a House, a name, a nickname",oninput:()=>{const q=input.value.trim();if(q)show({k:"search",q},true);else back(true)},"aria-label":"Search the Academy"});
    title=E("h2",null,"The Academy");crumbs=E("nav",{class:"acd-crumbs","aria-label":"Where you are"});body=E("div",{class:"acd-body"});
    dr=E("aside",{class:"acad-drawer",id:"acadDrawer","aria-label":"Browse the Academy"},
      E("div",{class:"acd-head"},title,
        E("button",{type:"button",class:"acd-ib",title:"Back",onclick:()=>back()},"Back"),
        E("button",{type:"button",class:"acd-ib",title:"Open this in the full Encyclopedia",onclick:openFull},"Full page"),
        E("button",{type:"button",class:"acd-ib","aria-label":"Close the Academy drawer",onclick:()=>toggle(false)},"Close")),
      E("div",{class:"acd-search"},input),crumbs,body);
    document.body.append(dr);
    dr.addEventListener("keydown",ev=>{if(ev.key==="Escape"){ev.stopPropagation();toggle(false)}});
    /* v326: remember the scroll position of the view on top (saved a moment after scrolling stops) */
    let st=0;body.addEventListener("scroll",()=>{if(!dr.classList.contains("open"))return;stack[stack.length-1].sc=body.scrollTop;clearTimeout(st);st=setTimeout(save,250)},{passive:true});
  }
  function setTop(){const hd=document.querySelector("header.top");if(hd)document.documentElement.style.setProperty("--acad-top",Math.round(hd.getBoundingClientRect().bottom)+"px")}
  const mark=()=>{if(dr&&body&&dr.classList.contains("open")&&stack.length)stack[stack.length-1].sc=body.scrollTop};   /* v326 */
  function toggle(on){build();on=on===undefined?!dr.classList.contains("open"):on;if(!on)mark();setTop();
    dr.classList.toggle("open",on);const b=document.getElementById("acadBrowseBtn");if(b)b.setAttribute("aria-expanded",on?"true":"false");
    if(on){render();setTimeout(()=>{try{(dr.querySelector(".acd-body button")||input).focus({preventScroll:true})}catch(e){}},60)}else if(b)b.focus({preventScroll:true});save()}
  function show(v,replace){mark();if(replace&&stack.length>1&&stack[stack.length-1].k==="search"&&v.k==="search")stack[stack.length-1]=v;else stack.push(v);render();save()}
  function back(keepInput){if(stack.length>1)stack.pop();if(!keepInput&&input&&stack[stack.length-1].k!=="search")input.value="";render();save()}
  function home(){stack=[{k:"home"}];if(input)input.value="";render();save()}
  function openFull(){const v=stack[stack.length-1];const id=v.k==="girl"?"house:"+v.h:v.k==="house"?"house:"+KEEP(v.id):v.k==="group"?"group:"+v.id:v.k==="faction"?"faction:"+v.id:v.k==="crew"?"crew:"+v.id:"home";
    try{ENC.open(id)}catch(e){ENC.open()}}

  const link=(t,fn)=>E("a",{href:"#",onclick:ev=>{ev.preventDefault();fn()}},t);
  function renderCrumbs(){crumbs.textContent="";const v=stack[stack.length-1];const parts=[link("The Academy",home)];
    if(v.k==="group"||v.k==="girl"||v.k==="house"){const gid=v.k==="group"?v.id:(groupOf(v.k==="house"?KEEP(v.id):v.h)||{}).id;const g=G(gid),f=gid&&ENC.factionOf(gid);
      if(f)parts.push(document.createTextNode(f.short||f.name));if(g&&v.k!=="group")parts.push(link(g.name,()=>show({k:"group",id:g.id})));
      if(v.k==="girl"&&GIRLS(HOUSE(v.h)).length>1)parts.push(link(HSN(HOUSE(v.h))+" House",()=>show({k:"house",id:HOUSE(v.h)})))}
    parts.forEach((p,i)=>{if(i)crumbs.append(" › ");crumbs.append(p)})}
  const groupRow=g=>E("button",{type:"button",class:"acd-row",onclick:()=>show({k:"group",id:g.id})},crest(g.id,28),
    E("span",null,E("b",null,g.name),E("span",{class:"k"},`${g.kind||""} · ${g.members.length} girls${ACAD.swornMembers&&ACAD.swornMembers(g.id).length?` · ${ACAD.swornMembers(g.id).length} sworn`:""}`)));
  /* sworn: the id of the group she is sworn to; her ribbon shows her home group's crest and the kind of oath */
  const girlTile=(h,sworn)=>{let rib=null;if(sworn){const e=(ACAD.extraGroups?ACAD.extraGroups(h):[]).find(x=>x.g===sworn)||{kind:"sworn"},hg=groupOf(h);
      rib=E("span",{class:"acd-sworn",title:(hg?hg.name+", ":"")+((ACAD.BANNER_KINDS||{})[e.kind]||"sworn").toLowerCase()+" to "+((G(sworn)||{}).name||"this group")},hg?crest(hg.id,14):null,E("span",null,(ACAD.BANNER_KINDS||{})[e.kind]||"Sworn"))}
    return E("button",{type:"button",class:"acd-tile"+(sworn?" sworn":""),onclick:()=>show({k:"girl",h}),title:bio(h).fullName||HN(h)},face(h,56),E("span",null,HN(h)),rib)};
  /* 3.47: Houses with several girls. A group shows one tile per House with its Keeper's face; a House of one girl opens
     her straight away, a House of several opens a picker of its girls (blk-houses.js holds the Keeper and the order) */
  const HOUSE=h=>ACAD.houseOf?ACAD.houseOf(h):h,KEEP=hs=>ACAD.keeperOf?ACAD.keeperOf(hs):hs,
    GIRLS=hs=>ACAD.girlsOf?ACAD.girlsOf(hs):[hs],HSN=hs=>ENC.houseName?ENC.houseName(hs):HN(hs);
  const housesIn=g=>ACAD.housesOf?ACAD.housesOf(g.id):g.members;
  const houseTile=hs=>{const gs=GIRLS(hs),k=KEEP(hs);if(gs.length<2)return girlTile(k);
    return E("button",{type:"button",class:"acd-tile acd-house",onclick:()=>show({k:"house",id:hs}),title:HSN(hs)+" House: "+gs.map(HN).join(", ")},
      face(k,56),E("span",null,HSN(hs)),E("span",{class:"acd-hn"},gs.length+" girls"))};
  const houseStrip=h=>{const hs=HOUSE(h),gs=GIRLS(hs);if(gs.length<2)return null;
    return E("div",{class:"acd-hs",role:"tablist","aria-label":"The girls of "+HSN(hs)+" House"},
      E("button",{type:"button",class:"acd-hs-h",onclick:()=>show({k:"house",id:hs}),title:"All the girls of "+HSN(hs)+" House"},HSN(hs)+" House"),
      gs.map(x=>E("button",{type:"button",role:"tab","aria-selected":x===h?"true":"false",class:"acd-hs-g"+(x===h?" on":""),
        onclick:()=>{if(x!==h){stack[stack.length-1]={k:"girl",h:x,tab:stack[stack.length-1].tab};render();save()}}},face(x,22),HN(x),x===KEEP(hs)?E("em",null,"Keeper"):null)))};
  const girlRow=h=>{const g=groupOf(h),b=bio(h);return E("button",{type:"button",class:"acd-row",onclick:()=>show({k:"girl",h})},face(h,40),
    E("span",null,E("b",null,HN(h)+(b.fullName?" · "+b.fullName:"")),E("span",{class:"k"},g?g.name:"")))};

  /* ---------- a girl's library: everything of hers that loads into the studio ---------- */
  const TABS=[["looks","Looks"],["scenes","Scenes"],["after","After dark"],["intimate","Intimate"],["archive","Archive"],["people","People"]];
  const LIB={};
  function library(h){if(LIB[h])return LIB[h];
    const I=(ENC.index&&ENC.index()[h])||{looks:[],scenes:[],after:[]};
    const it=r=>({cat:r.cat||"Other",name:r.name,key:r.k,x:!!r.x,load:()=>ENC.load(r.k)});
    /* the archive's categories are read now, not at load: later blocks add most of them (Lovers, Wilder nights, Cheating...) */
    const RCAT=new Map();(ACAD.RX_CATS||[]).forEach(([c,ls])=>ls.forEach(l=>RCAT.set("Academy "+l,c)));
    let arch=[];try{const RX=ACAD.RX,rows=(ENC.rIndex&&ENC.rIndex(h).lead)||[];
      const per={};rows.forEach(r=>{per[r.s.si]=(per[r.s.si]||0)+1});
      const hook=r=>{try{return String(RX.hookOf(r.s.si,r.vi)||"").trim()}catch(e){return ""}};
      const vname=r=>{try{const v=RX.variant(r.s.si,r.vi);return String((v&&v.f&&v.f.name)||"").trim()}catch(e){return ""}};
      /* a variant's own name, without its unfilled slots ({@name}, {@s1}...), and only when it says more than the set's name */
      const clean=(vn,set)=>{const t=vn.replace(/\{@[^}]*\}('s)?/g,"").replace(/\s+/g," ").replace(/^[\s,:;·-]+|[\s,:;·-]+$/g,"").trim();
        if(!t||t.length<3)return "";const a=t.toLowerCase(),b=set.toLowerCase();return b.includes(a)||a===b?"":t.charAt(0).toUpperCase()+t.slice(1)};
      const cleanHook=hk=>hk.replace(/\{@[^}]*\}('s)?/g,"").replace(/\s+/g," ").trim();
      arch=rows.map(r=>{const hk=cleanHook(hook(r)),own=clean(vname(r),r.s.name);
        return {cat:RCAT.get(r.s.label)||"More scenes",name:own?r.s.name+" · "+own:per[r.s.si]>1&&hk?r.s.name+" · "+hk:r.s.name,tip:hk,key:"rx"+r.s.si+"."+r.vi,
        x:!!(RX&&RX.explicitOf&&RX.explicitOf(r.s.si,r.vi)),load:()=>{RX.loadWith(r.s.si,r.vi,h);try{ENC.close()}catch(e){}}}})}catch(e){}
    let ix=[];try{ix=ACAD.intimate?ACAD.intimate(h):[]}catch(e){}
    return LIB[h]={looks:I.looks.map(it),scenes:I.scenes.map(it),after:I.after.map(it),intimate:ix,archive:arch}}
  const ok18=()=>ACAD.RX_ADULT&&ACAD.RX_ADULT.ok18?ACAD.RX_ADULT.ok18():true;
  const minor=h=>!!(ACAD.isMinor&&ACAD.isMinor(h));
  let LAST="";
  function shelf(pane,h,items,tab,v){
    const needs18=items.some(i=>i.x);
    if(needs18&&(minor(h)||!ok18())&&(tab==="after"||items.every(i=>i.x))){
      if(minor(h)){pane.append(E("p",{class:"acd-p muted"},"Not for her."));return}
      pane.append(E("div",{class:"acd-gate"},E("b",null,"Explicit looks and scenes"),E("p",{class:"acd-p"},"These are sexually explicit. Every character in them is an adult. Confirm you are 18 or over to show them."),
        E("button",{type:"button",class:"acd-act main",onclick:()=>{try{localStorage.setItem("everspire.adult18","1")}catch(e){}render()}},"I am 18 or over, show them")));return}
    const shown=items.filter(i=>!i.x||(ok18()&&!minor(h)));
    const q=E("input",{type:"search",class:"acd-filter",placeholder:`Filter ${shown.length} ${TABS.find(t=>t[0]===tab)[1].toLowerCase()}`,value:v.q||"","aria-label":"Filter"});
    const list=E("div");pane.append(q,list);
    const draw=()=>{list.textContent="";const s=(q.value||"").trim().toLowerCase();
      const hits=shown.filter(i=>!s||(i.name+" "+i.cat).toLowerCase().includes(s));
      if(!hits.length){list.append(E("p",{class:"acd-p muted"},"Nothing matches."));return}
      const cats=new Map();hits.forEach(i=>{if(!cats.has(i.cat))cats.set(i.cat,[]);cats.get(i.cat).push(i)});
      let n=0;cats.forEach((is,c)=>{n++;
        const det=E("details",{class:"acd-cat","data-c":c},E("summary",null,c,E("span",null,String(is.length))),
          E("div",{class:"acd-loads"},is.map(i=>E("button",{type:"button",class:"acd-load"+(LAST===h+"|"+i.key?" on":"")+(i.x?" x":""),title:(i.tip&&!i.name.includes(i.tip)?i.tip+". ":"")+"Load "+i.name+" into the studio",
            onclick:ev=>{LAST=h+"|"+i.key;i.load();list.querySelectorAll(".acd-load.on").forEach(b=>b.classList.remove("on"));ev.currentTarget.classList.add("on");if(innerWidth<=860)toggle(false)}},i.name))));
        /* v326: the sections she left open stay open when the drawer comes back (it closes itself on a phone after a load) */
        const op=v.open&&v.open[tab];
        if(s||(op?op.includes(c):n<=2||cats.size<=3))det.open=true;
        det.addEventListener("toggle",()=>{if((q.value||"").trim())return;v.open=v.open||{};
          v.open[tab]=[...list.querySelectorAll("details.acd-cat")].filter(d=>d.open).map(d=>d.dataset.c);save()});
        list.append(det)})};
    q.addEventListener("input",()=>{v.q=q.value;draw()});draw()}
  function people(pane,h,g){
    const R=ACAD.RELDATA||{},chip=(o,why)=>E("button",{type:"button",class:"acd-chip",onclick:()=>show({k:"girl",h:o}),title:why||""},face(o,22),HN(o),why?E("em",null,why):null);
    const sec=(t,list)=>{if(list.length)pane.append(E("div",{class:"acd-h"},t),E("div",{class:"acd-chips"},list))};
    /* v328: girls who share her House */
    sec("Her House",(ACAD.housemates?ACAD.housemates(h):[]).map(o=>chip(o,ACAD.isKeeper?(ACAD.isKeeper(o)?"Keeper":""):ACAD.isFirstGirl&&ACAD.isFirstGirl(o)?"Keeper":"")));
    sec("Best friends",(ACAD.BFOF?ACAD.BFOF(h):[]).map(o=>chip(o)));
    {const sgs=ACAD.sgOf?ACAD.sgOf(h):[];sec(sgs.length>1?"Secret girlfriends":"Secret girlfriend",sgs.map(x=>chip(x)))}
    sec("Rivals",((ACAD.RIVALS||{})[h]||[]).map(([o])=>chip(o)));
    sec("Family",(R.FAM||[]).filter(p=>p[0]===h||p[1]===h).map(p=>chip(p[0]===h?p[1]:p[0],String(p[0]===h?p[3]:p[4]).split(",")[0])));
    sec("Flings",(R.FLING||[]).filter(p=>p[0]===h||p[1]===h).map(p=>chip(p[0]===h?p[1]:p[0])));
    if(g)sec("Groupmates",g.members.filter(x=>x!==h).map(o=>chip(o)));
    (ACAD.crewsOf?ACAD.crewsOf(h):[]).forEach(c=>sec(c.name,c.members.filter(x=>x!==h).map(o=>chip(o))))}
  function aboutFacts(h,b){const facts=E("dl",{class:"acd-facts"});[["Age",b.age],["From",b.birthplace],["Studies",b.occupation],["Boyfriend",b.partner]].forEach(([k,x])=>{if(x)facts.append(E("dt",null,k),E("dd",null,String(x)))});
    const ex=ACAD.extraGroups?ACAD.extraGroups(h):[];
    if(ex.length)facts.append(E("dt",null,"Banners"),E("dd",null,ex.map((e,i)=>[i?", ":"",link(G(e.g).name,()=>show({k:"group",id:e.g})),e.kind!=="sworn"?E("span",{class:"acd-badge"},(ACAD.BANNER_KINDS||{})[e.kind]||e.kind):null])));
    return facts}

  /* 3.83: a view that can't be drawn (a remembered page this edition doesn't have, a missing tab, an error) falls back to
     the Academy home instead of leaving the drawer blank (owner: Browse showed nothing on everspire.app) */
  function render(){if(!dr)return;try{draw();if(!body.childNodes.length&&stack[stack.length-1].k!=="home")throw new Error("empty view")}
    catch(e){console.warn("[drawer]",e);stack=[{k:"home"}];if(input)input.value="";try{draw()}catch(e2){console.warn("[drawer]",e2)}save()}}
  function draw(){const v=stack[stack.length-1];body.textContent="";renderCrumbs();body.scrollTop=0;
    if(v.k==="home"){title.textContent="The Academy";
      body.append(E("p",{class:"acd-p muted"},"Every faction, group and girl at Everspire. Pick a girl to load her into the studio, or open her full page."));
      (ENC.FACTIONS||[]).forEach(f=>{const gs=f.groups.map(G).filter(Boolean);if(!gs.length)return;
        body.append(E("div",{class:"acd-fac"},f.name,E("small",null,gs.length+" groups")),...gs.map(groupRow))});
      /* 2026-11-27: crews (blk-crews.js), picked the same way as a group */
      const CR=ACAD.CREWS||[];if(CR.length)body.append(E("div",{class:"acd-fac"},"Crews",E("small",null,CR.length+" crews")),...CR.map(c=>E("button",{type:"button",class:"acd-row",onclick:()=>show({k:"crew",id:c.id})},(ENC.crewCrest&&ENC.crewCrest(c,28))||face(c.members[0],28),
        E("span",null,E("b",null,c.name),E("span",{class:"k"},c.members.length+" girls · "+c.members.map(HN).join(", "))))))}
    else if(v.k==="crew"){const c=(ACAD.CREWS||[]).find(x=>x.id===v.id);if(!c)return back();title.textContent=c.name;
      body.append(E("div",{class:"acd-row",style:{cursor:"default"}},(ENC.crewCrest&&ENC.crewCrest(c,44))||face(c.members[0],44),E("span",null,E("b",null,c.name),E("span",{class:"k"},"Crew"+(c.also?" · "+c.also:"")))));
      if(c.motto)body.append(E("p",{class:"acd-p"},E("i",null,c.motto)));
      if(c.lead)body.append(E("p",{class:"acd-p muted"},c.lead));
      body.append(E("div",{class:"acd-acts"},E("button",{type:"button",class:"acd-act",onclick:()=>ENC.open("crew:"+c.id)},"Full page")));
      body.append(E("div",{class:"acd-h"},"Its girls"),E("div",{class:"acd-grid"},c.members.map(h=>girlTile(h))))}
    else if(v.k==="group"){const g=G(v.id);if(!g)return back();title.textContent=g.name;const f=ENC.factionOf(g.id),rv=G(g.rival);
      body.append(E("div",{class:"acd-row",style:{cursor:"default"}},crest(g.id,44),E("span",null,E("b",null,g.name),E("span",{class:"k"},[g.kind,f&&f.name].filter(Boolean).join(" · ")))));
      if(g.motto)body.append(E("p",{class:"acd-p"},E("i",null,g.motto)));
      const facts=E("dl",{class:"acd-facts"});if(g.leader)facts.append(E("dt",null,"Leader"),E("dd",null,link(HN(g.leader),()=>show({k:"girl",h:g.leader}))));
      if(rv)facts.append(E("dt",null,"Rivals"),E("dd",null,link(rv.name,()=>show({k:"group",id:rv.id}))));
      if(g.hangout)facts.append(E("dt",null,"Hangout"),E("dd",null,g.hangout));body.append(facts);
      body.append(E("div",{class:"acd-h"},"Its Houses"),E("div",{class:"acd-grid"},housesIn(g).map(houseTile)));
      const sw=ACAD.swornMembers?ACAD.swornMembers(g.id):[];
      if(sw.length)body.append(E("div",{class:"acd-h"},"Also of "+low(g.name)),E("div",{class:"acd-grid"},sw.map(h=>girlTile(h,g.id))))}
    else if(v.k==="house"){const hs=v.id,gs=GIRLS(hs),k=KEEP(hs);if(!gs.length)return back();title.textContent=HSN(hs)+" House";
      body.append(E("div",{class:"acd-row",style:{cursor:"default"}},face(k,44),E("span",null,E("b",null,HSN(hs)+" House"),E("span",{class:"k"},gs.length+" girls · kept by "+HN(k)))));
      body.append(E("p",{class:"acd-p muted"},"Its Keeper is the face of the House. Pick a girl to see her."));
      const keep=E("select",{class:"acd-filter","aria-label":"The Keeper of "+HSN(hs)+" House",onchange:()=>{ACAD.setKeeper(hs,keep.value,true);render()}},gs.map(x=>E("option",{value:x,selected:x===k},HN(x))));
      if(!(ACAD.isClosed&&ACAD.isClosed(hs))||(ACAD.isAdmin&&ACAD.isAdmin()))body.append(E("label",{class:"acd-p",style:{display:"flex",gap:"8px",alignItems:"center"}},E("span",null,"Keeper"),keep));
      const grid=E("div",{class:"acd-grid"},gs.map(x=>{const t=girlTile(x);if(x===k)t.append(E("span",{class:"acd-sworn"},E("span",null,"Keeper")));return t}));
      if(gs.length>8){const f=E("input",{type:"search",class:"acd-filter",placeholder:"Filter "+gs.length+" girls","aria-label":"Filter the girls",
        oninput:()=>{const q=f.value.trim().toLowerCase();[...grid.children].forEach((t,i)=>{t.style.display=!q||HN(gs[i]).toLowerCase().includes(q)?"":"none"})}});body.append(f)}
      body.append(E("div",{class:"acd-h"},"Its girls"),grid,E("div",{class:"acd-acts"},E("button",{type:"button",class:"acd-act",onclick:()=>ENC.open("house:"+k)},"Full page")))}
    else if(v.k==="girl"){const h=v.h,b=bio(h),g=groupOf(h);title.textContent=HN(h);
      {const st=houseStrip(h);if(st)body.append(st)}
      const por=E("img",{class:"acd-por",src:`assets/portraits/${h}.c.webp`,alt:HN(h)+"'s portrait",loading:"lazy"});
      por.addEventListener("error",()=>{const f=face(h,96);if(f)por.replaceWith(f);else por.remove()},{once:true});
      const card=E("div",{class:"acd-girl"},por,E("h3",null,HN(h)),b.fullName?E("div",{class:"fn"},b.fullName+(b.nickname?` · “${String(b.nickname).split(",")[0]}”`:"")):null,
        g?E("div",{class:"role"},link(g.name,()=>show({k:"group",id:g.id})),(ACAD.GROUP_ROLE||{})[h]?" · "+String(ACAD.GROUP_ROLE[h]).split(".")[0]:""):null);
      const acts=E("div",{class:"acd-acts"});
      const act=(label,id,main)=>{if(!T(id))return;acts.append(E("button",{type:"button",class:"acd-act"+(main?" main":""),title:"Load into the studio",onclick:()=>{ENC.load(id);if(innerWidth<=860)toggle(false)}},label))};
      act("Load her",ACAD.robes?ACAD.robes(h):h+"robes",true);act("Her boyfriend",h+"man");act("Her headmistress",h+"head");
      acts.append(E("button",{type:"button",class:"acd-act",onclick:()=>ENC.open("house:"+h)},"Full page"));
      /* 2026-11-25: copy her robes portrait (ACAD.copyImage lives in blk-unveil.js) */
      const cp=E("button",{type:"button",class:"acd-act",title:"Copy her portrait to the clipboard",onclick:()=>{if(ACAD.copyImage)ACAD.copyImage(por.currentSrc||por.src,h+"_robes.png",cp)}},"Copy image");acts.append(cp);
      if(ENC.resolvers&&!minor(h))acts.append(E("button",{type:"button",class:"acd-act",title:"Her intimate life and scenes (18+)",onclick:()=>ENC.open("intimate:"+h)},"Private file"));
      card.append(acts);body.append(card);
      if(b.summary)body.append(E("details",{class:"acd-about"},E("summary",null,"About her"),E("p",{class:"acd-p"},b.summary),aboutFacts(h,b)));
      /* everything of hers that loads: looks, scenes, after dark, the archive, and her people */
      const lib=library(h),tab=v.tab==="people"||(v.tab&&lib[v.tab])?v.tab:"looks";
      const tabs=E("div",{class:"acd-tabs",role:"tablist","aria-label":"Her library"});
      const pane=E("div",{class:"acd-pane"});
      TABS.forEach(([id,label])=>{const n=id==="people"?null:lib[id].length;if(n===0)return;
        tabs.append(E("button",{type:"button",role:"tab","aria-selected":id===tab?"true":"false",class:"acd-tab",onclick:()=>{v.tab=id;v.q="";v.sc=0;save();render()}},label,n!=null?E("span",null,String(n)):null))});
      body.append(tabs,pane);
      if(tab==="people")people(pane,h,g);else shelf(pane,h,lib[tab],tab,v)}
    else if(v.k==="search"){title.textContent="Search";const q=v.q.toLowerCase();
      const hits=(ACAD.HOUSES||[]).filter(h=>{const b=bio(h),g=groupOf(h);return [h,HN(h),b.fullName,b.nickname,g&&g.name,HOUSE(h)!==h?HSN(HOUSE(h))+" House":""].some(x=>String(x||"").toLowerCase().includes(q))}).slice(0,60);
      const gh=(ACAD.GROUPS||[]).filter(g=>g.name.toLowerCase().includes(q));
      if(gh.length)body.append(E("div",{class:"acd-h"},"Groups"),...gh.map(groupRow));
      body.append(E("div",{class:"acd-h"},hits.length?"Girls":"No girl matches"),...hits.map(girlRow))}
    /* v326: back to where she was scrolled in this view */
    if(v.sc){const y=v.sc;body.scrollTop=y;requestAnimationFrame(()=>{if(stack[stack.length-1]===v)body.scrollTop=y})}
  }
  ACAD.academyDrawer={open:v=>{toggle(true);if(v)show(v)},close:()=>toggle(false),toggle:()=>toggle()};

  /* ---------- header buttons ---------- */
  function wire(){
    const enc=document.getElementById("acadEncBtn"),br=document.getElementById("acadBrowseBtn");
    if(enc&&!enc.dataset.w){enc.dataset.w=1;enc.addEventListener("click",()=>ENC.open())}
    if(br&&!br.dataset.w){br.dataset.w=1;br.addEventListener("click",()=>toggle())}
    const old=document.getElementById("encBtn");if(old)old.remove();
    window.addEventListener("resize",()=>{if(dr&&dr.classList.contains("open"))setTop()});
    try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&s.v&&s.v.k!=="search")stack=s.v.k==="home"?[{k:"home"}]:[{k:"home"},s.v];if(s&&s.open&&innerWidth>860)toggle(true)}catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(wire,0));else wire();
})();
/*UX-END*/
