/* ---- 2026-12 (3.47): Houses with any number of girls (owner, 2026-12-02).
   A House is one record (its id is its founding girl's key); any number of girls can live in it. The House's Keeper
   represents it everywhere: her headshot is the House's face on group pages and in the Browse drawer. The Keeper can be
   changed to any girl of the House: canon is the girl file with "keeper": true; a pick made in the app stays in this
   browser until it is sent to canon (Send to canon, then node ev/pagestyle.js install). Every girl of a House wears the
   House's pixel head. The House's full page gets a tab for each of its girls. Works for every House: canon, woken from
   the Roll, or made by a user (it reads ACAD.girlsOf, which blk-world.js builds from every girl's place). ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.girlsOf||!ACAD.houseOf)return;
  const KEY="everspire.keepers";
  const ED=()=>(ACAD.canon&&ACAD.canon.edition)||"";
  const local=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){return {}}};
  /* the canon Keepers: girl files with "keeper": true (data-pagestyles.js), then any in the admin drafts */
  const canon=()=>window.EVERSPIRE_KEEPERS||{};
  ACAD.keeperLocal=house=>!!local()[house]&&local()[house]!==(canon()[house]||house);
  const girls0=ACAD.girlsOf;

  /* the Keeper: this browser's pick, else the canon's, else the founding girl */
  ACAD.keeperOf=house=>{const all=girls0(house);if(!all.length)return house;
    for(const k of [local()[house],canon()[house]])if(k&&all.includes(k))return k;
    return all.includes(house)?house:all[0]};
  ACAD.isKeeper=g=>ACAD.keeperOf(ACAD.houseOf(g))===g;
  /* the Keeper first, then the founding girl, then the rest in the Academy's order */
  ACAD.girlsOf=house=>{const all=girls0(house),k=ACAD.keeperOf(house);
    return [k].concat(all.filter(x=>x===house&&x!==k),all.filter(x=>x!==k&&x!==house))};
  ACAD.houseFace=house=>ACAD.keeperOf(house);
  ACAD.houseSize=house=>girls0(house).length;
  /* g: a girl, or "" for the canon Keeper. A pick is kept in this browser until it is sent to canon (the girl's file) */
  ACAD.setKeeper=(house,g,toCanon)=>{const L=local();if(g&&g!==(canon()[house]||house))L[house]=g;else delete L[house];
    try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}
    try{document.dispatchEvent(new CustomEvent("everspire:keeper",{detail:{house,girl:g}}))}catch(e){}};

  /* every girl of a House wears the House's pixel head */
  const wrapPx=name=>{const f=ACAD[name];if(typeof f!=="function"||f.housed)return;
    const w=function(h,...a){const H=typeof h==="string"&&ACAD.HOUSES&&ACAD.HOUSES.includes(h)?ACAD.houseOf(h):h;return f.call(this,H,...a)};w.housed=true;ACAD[name]=w};
  wrapPx("pixelURL");wrapPx("pixelURL16");

  if(typeof ENC==="undefined"||!ENC.E)return;
  const E=ENC.E,HN0=h=>(ENC.HN?ENC.HN(h):h);
  /* a girl's name, or a House's name (a House made by a user can be named apart from its founding girl) */
  const HN=h=>HN0(h),HSN=h=>{try{return (ACAD.houseRec&&ACAD.houseRec(h).name)||HN0(h)}catch(e){return HN0(h)}};

  const css=`
  #encDlg .hs-bar{max-width:1180px;box-sizing:border-box;margin:0;padding:16px 40px 14px;display:grid;gap:12px}
  #encDlg .hs-bar:has(.hs-tabs){padding-bottom:0}
  #encDlg .hs-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;min-height:36px}
  #encDlg .hs-top .hs-name{font-family:var(--e-serif);font-size:21px;font-weight:700;display:flex;align-items:center;gap:8px}
  #encDlg .hs-top .hs-name img{width:28px;height:28px;image-rendering:pixelated}
  #encDlg .hs-top .hs-sub{font-size:13px;color:var(--e-muted)}
  #encDlg .hs-top .hs-acts{margin-left:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  #encDlg .hs-btn{font:inherit;font-size:13px;font-weight:600;line-height:1.2;padding:7px 14px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;border:1px solid var(--e-vellum2);background:var(--e-card);color:var(--e-ink);cursor:pointer}
  #encDlg .hs-btn:hover{border-color:var(--e-gold2)}
  #encDlg .hs-tabs{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;scrollbar-width:thin;padding:2px 0 0;border-bottom:1px solid var(--e-vellum2)}
  #encDlg .hs-tab{flex:none;display:flex;align-items:center;gap:8px;font:inherit;font-size:14px;padding:6px 12px 6px 6px;border-radius:10px 10px 0 0;border:1px solid transparent;border-bottom:none;background:transparent;color:var(--e-muted);cursor:pointer;position:relative;top:1px}
  #encDlg .hs-tab[aria-selected="true"]{background:var(--e-card);border-color:var(--e-vellum2);color:var(--e-ink);font-weight:700}
  #encDlg .hs-tab:hover{color:var(--e-ink)}
  #encDlg .hs-tab .por-ring,#encDlg .hs-tab img{flex:none}
  #encDlg .hs-crown{font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--e-gold2)}
  #encDlg .hs-find{font:inherit;font-size:13px;padding:6px 10px;border-radius:8px;border:1px solid var(--e-vellum2);background:var(--e-card);color:var(--e-ink);min-width:180px}
  #encDlg .hs-note{font-size:13px;color:var(--e-muted);margin:0}
  #encDlg .enc-member .hs-n{position:absolute;top:8px;left:10px;font-size:11px;font-weight:700;color:var(--e-muted)}
  #encDlg .enc-member .hs-kept{font-size:12px;color:var(--e-muted);margin-top:2px}
  @media (max-width:860px){#encDlg .hs-bar{padding:12px 16px 12px}#encDlg .hs-top .hs-acts{margin-left:0;width:100%}}`;
  document.head.append(E("style",{id:"houses347"},css));

  /* the tab of one girl: her round headshot (with the House's pixel head as its badge), her name, the Keeper's crown */
  const tab=(x,cur,house)=>E("button",{type:"button",role:"tab",class:"hs-tab","aria-selected":x===cur?"true":"false","data-g":x,
      title:((typeof BIOS==="object"&&BIOS[x]&&BIOS[x].fullName)||HN(x)),onclick:()=>{if(x!==cur)ENC.go("house:"+x,true)}},
    ENC.pixel?ENC.pixel(x,40):null,E("span",null,HN(x)),ACAD.keeperOf(house)===x?E("span",{class:"hs-crown"},"Keeper"):null);

  ENC.houseName=HSN;
  ENC.houseBar=(h)=>{const house=ACAD.houseOf(h),all=ACAD.girlsOf(house),k=ACAD.keeperOf(house),n=all.length;
    const acts=E("div",{class:"hs-acts"}),closed=ACAD.isClosed&&ACAD.isClosed(house);
    if(n>1&&k!==h&&(!closed||ED()==="admin"))acts.append(E("button",{type:"button",class:"hs-btn",title:"Make her the face of "+HSN(house)+" House",
      onclick:()=>{ACAD.setKeeper(house,h,true);ENC.go("house:"+h,true)}},"Make "+HN(h)+" the Keeper"));
    if(ENC.beginWardBio&&ACAD.admin&&ACAD.admin.addTo&&(!closed||ED()==="admin"))acts.append(E("button",{type:"button",class:"hs-btn",onclick:()=>ENC.beginWardBio(house)},"Add a girl to "+HSN(house)+" House"));
    if(ENC.pageStyle)acts.append(E("button",{type:"button",class:"hs-btn",onclick:()=>ENC.pageStyle.edit(h)},"Style her page"));
    const top=E("div",{class:"hs-top"},
      E("div",{class:"hs-name"},ACAD.pixelImg?ACAD.pixelImg(house,28):null,HSN(house)+" House"),
      E("span",{class:"hs-sub"},n>1?n+" girls · "+(k===h?"she is its Keeper":"kept by "+HN(k))+(ACAD.keeperLocal(house)?(ED()==="admin"?" (this browser; tell Claude to make it live)":" (your pick; canon after review)"):""):closed?"She is its Keeper.":"She is its Keeper; her House can hold more girls.",
        closed?" Closed to new girls.":"",ACAD.credit&&ACAD.credit(h)?" Created by "+ACAD.credit(h)+".":""),acts);
    const bar=E("div",{class:"hs-bar","data-house":house,"data-girl":h},top);
    if(n>1){const tabs=E("div",{class:"hs-tabs",role:"tablist","aria-label":"The girls of "+HSN(house)+" House"},all.map(x=>tab(x,h,house)));
      /* a House with many girls gets a finder: type a name, jump to her */
      if(n>6){const dl=E("datalist",{id:"hs-dl-"+house},all.map(x=>E("option",{value:HN(x)})));
        const f=E("input",{type:"search",class:"hs-find",placeholder:"Find a girl of "+HSN(house)+" House",list:dl.id,"aria-label":"Find a girl of this House",
          oninput:()=>{const q=f.value.trim().toLowerCase();tabs.querySelectorAll(".hs-tab").forEach(t=>{t.style.display=!q||HN(t.dataset.g).toLowerCase().includes(q)?"":"none"})},
          onkeydown:ev=>{if(ev.key!=="Enter")return;const q=f.value.trim().toLowerCase(),hit=all.find(x=>HN(x).toLowerCase()===q)||all.find(x=>HN(x).toLowerCase().includes(q));if(hit)ENC.go("house:"+hit,true)}});
        top.append(f,dl)}
      bar.append(tabs);
      setTimeout(()=>{const on=tabs.querySelector('[aria-selected="true"]');if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest",inline:"center"})},0)}
    return bar};

  /* the House page: the bar of its girls under the banner, in place of the older second-chair bar and housemates card */
  const bh=ENC.buildHouse;
  if(bh)ENC.buildHouse=function(el,h){bh.apply(this,arguments);try{
    el.querySelectorAll(".enc-chairbar,.enc-mates").forEach(x=>x.remove());
    const bar=ENC.houseBar(h),banner=el.querySelector(".enc-banner");if(banner)banner.after(bar);else el.prepend(bar)}catch(e){console.warn("[houses]",e)}};

  /* a group's House tiles: one per House, with its Keeper's face */
  ENC.houseTile=(house,opts)=>{const o=opts||{},k=ACAD.keeperOf(house),n=ACAD.houseSize(house),b=(typeof BIOS==="object"&&BIOS[k])||{};
    const role=String((ACAD.GROUP_ROLE||{})[k]||(ACAD.GROUP_ROLE||{})[house]||"").split(".")[0];
    return E("a",{href:"#",class:"enc-member","data-house":house,style:{"--gc":o.band||"#999"},onclick:ev=>{ev.preventDefault();ENC.go("house:"+k)}},
      o.leader&&ACAD.girlsOf(house).includes(o.leader)?E("span",{class:"crown"},"Leader"):null,
      n>1?E("span",{class:"hs-n",title:n+" girls share this House"},n+" girls"):null,
      ENC.pixel(k,64),E("b",null,HSN(house)),k!==house?E("span",{class:"hs-kept"},"kept by "+HN(k)):null,
      E("span",{class:"role"},role),E("span",{class:"who"},b.fullName||""))};
})();
