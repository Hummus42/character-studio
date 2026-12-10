/* 2026-11-27 Crews (user request): lore sub-groups across Houses, e.g. the Maryland Crew and the Everspire Party.
   Data: js/data-crews.js (window.EVERSPIRE_CREWS, made by ev/build.js from content/crews). Adds:
   - ACAD.CREWS, ACAD.crewsOf(h), ACAD.crewStoriesOf(h)
   - Encyclopedia: an index page "crews", one page per crew "crew:<id>", one page per story "crewstory:<crew>:<img>",
     a Crews link in the nav under Houses and Groups, and "Her crews" / "Her stories" cards on each girl's page.
   The studio drawer's Crews list lives in blk-ux.js and reads ACAD.CREWS.
   3.85 (owner: crew badge blurry and small, page has no design, stories only reachable by scrolling):
   - crests are 32x32 like the group crests (content/crews/<id>.json "crest", made by exp_work/crew_crest.py)
   - a crew page opens on a banner like a group page (crew "theme": field, band, ink), with a jump bar under it
   - the lore has a contents list; Moments are a picture grid; Stories are a library of cards with a filter by girl
     (crew members, then guests), each card opening the story on its own page with previous and next */
(function(){try{
  if(typeof ACAD==="undefined"||typeof ENC==="undefined"||!ENC.E||!window.EVERSPIRE_CREWS)return;
  const E=ENC.E,HN=h=>(ENC.HN?ENC.HN(h):h),lnk=(id,t)=>E("a",{href:"#",onclick:ev=>{ev.preventDefault();ENC.go(id)}},t);
  const HS=new Set(ACAD.HOUSES);
  const CREWS=window.EVERSPIRE_CREWS.map(c=>Object.assign({},c,{members:c.members.filter(h=>HS.has(h)),
    stories:(c.stories||[]).map(s=>Object.assign({},s,{cast:(s.cast||[]).filter(h=>HS.has(h))}))}));
  ACAD.CREWS=CREWS;ACAD.crewsOf=h=>CREWS.filter(c=>c.members.includes(h));
  ACAD.crewStoriesOf=h=>CREWS.flatMap(c=>c.stories.filter(s=>s.cast.includes(h)).map(s=>({crew:c,story:s})));
  const TH=c=>Object.assign({field:"#2b2a3d",band:"#c9a64a",ink:"#ffffff"},c.theme||{});
  const css=`.crew-crest{flex:none}
#encDlg .crew-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:14px;margin:14px 0 22px}
#encDlg .crew-m{display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;text-align:center;font-size:14px}
#encDlg .crew-m img{width:120px;height:175px;object-fit:cover;object-position:top;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.25);border-bottom:4px solid var(--cb)}
#encDlg .crew-m small{opacity:.75}
#encDlg .crew-page{max-width:1000px;padding:0 40px 80px}
#encDlg .crew-page .enc-h{display:flex;align-items:center;gap:10px;scroll-margin-top:64px}
#encDlg .crew-page .enc-h::after{content:"";flex:1;height:2px;background:linear-gradient(90deg,var(--cb),transparent);margin-left:6px;opacity:.7}
#encDlg .crew-sec{scroll-margin-top:64px}
#encDlg .crew-nav{position:sticky;top:0;z-index:3;display:flex;gap:6px;flex-wrap:wrap;padding:10px 0;margin:0 0 8px;background:var(--e-night,#14132a);border-bottom:1px solid rgba(127,127,127,.25)}
#encDlg .crew-nav button,#encDlg .crew-chip{font:600 13.5px var(--e-sans,inherit);padding:6px 12px;border-radius:999px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
#encDlg .crew-nav button:hover,#encDlg .crew-chip:hover{border-color:var(--cb)}
#encDlg .crew-nav button span,#encDlg .crew-chip span{opacity:.7;font-weight:500}
#encDlg .crew-chip.on{background:var(--cb);border-color:var(--cb);color:var(--cbi,#111)}
#encDlg .crew-tp img{box-shadow:none;border-radius:0;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}
#encDlg .crew-strip-nav{flex-wrap:nowrap;overflow-x:auto}
#encDlg .crew-strip-nav button{padding:0;border-radius:6px;overflow:hidden;flex:none}
#encDlg .crew-strip-nav img{width:72px;height:49px;object-fit:cover;display:block}
#encDlg .crew-chip img{width:22px;height:22px;border-radius:50%;object-fit:cover;margin:-2px 0 -2px -6px}
#encDlg .crew-toc{display:flex;flex-wrap:wrap;gap:6px 14px;margin:6px 0 14px;padding:12px 16px;border-radius:12px;background:var(--e-card,rgba(127,127,127,.08));border-left:4px solid var(--cb)}
#encDlg .crew-toc a{font-size:14px}
#encDlg .crew-cg{margin:22px 0;content-visibility:auto;contain-intrinsic-size:auto 560px}
#encDlg .crew-cg img{width:100%;border-radius:12px;box-shadow:0 4px 18px rgba(0,0,0,.3);display:block}
#encDlg .crew-cg h4{font-family:var(--e-serif);font-size:20px;margin:10px 0 4px}
#encDlg .crew-cg .crew-strip{display:flex;gap:6px;overflow:hidden;border-radius:12px}
#encDlg .crew-cg .crew-strip img{flex:1;min-width:0;height:220px;object-fit:cover;object-position:top;border-radius:0;box-shadow:none}
#encDlg .crew-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px;margin:12px 0 26px}
#encDlg .crew-card{display:flex;flex-direction:column;text-align:left;padding:0;border-radius:12px;overflow:hidden;background:var(--e-card,rgba(127,127,127,.08));border:1px solid rgba(127,127,127,.25);color:inherit;text-decoration:none;cursor:pointer;font:inherit}
#encDlg .crew-card:hover{border-color:var(--cb);box-shadow:0 6px 20px rgba(0,0,0,.3)}
#encDlg .crew-card img.th{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}
#encDlg .crew-card .cb{padding:10px 12px 12px;display:flex;flex-direction:column;gap:6px}
#encDlg .crew-card b{font-family:var(--e-serif);font-size:19px;line-height:1.15}
#encDlg .crew-card .no{font-size:12px;opacity:.6}
#encDlg .crew-card p{margin:0;font-size:14px;opacity:.85;line-height:1.4}
#encDlg .crew-faces{display:flex;align-items:center;gap:0}
#encDlg .crew-faces img{width:28px;height:28px;border-radius:50%;object-fit:cover;border:2px solid var(--e-night,#14132a);margin-right:-7px}
#encDlg .crew-faces img.guest{outline:2px solid var(--cb);outline-offset:-2px}
#encDlg .crew-faces small{margin-left:14px;font-size:12.5px;opacity:.75}
#encDlg .crew-count{font-size:13px;opacity:.7;margin:-4px 0 4px}
#encDlg .crew-story-cast{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 18px}
#encDlg .crew-story-cast a{display:inline-flex;align-items:center;gap:8px;padding:4px 12px 4px 4px;border-radius:999px;background:var(--e-card,rgba(127,127,127,.1));text-decoration:none;color:inherit;font-size:14px}
#encDlg .crew-story-cast img{width:30px;height:30px;border-radius:50%;object-fit:cover}
#encDlg .crew-story-cast em{font-style:normal;font-size:11px;opacity:.65}
#encDlg .crew-hero{width:100%;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.35);display:block;margin:18px 0 6px}
#encDlg .crew-pn{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;margin:34px 0 0;padding-top:18px;border-top:1px solid rgba(127,127,127,.3)}
#encDlg .crew-pn a{text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:2px;font-size:14px}
#encDlg .crew-pn a small{opacity:.6;font-size:12px}
#encDlg .crew-pn .nx{text-align:right;align-items:flex-end}
#encDlg .crew-pn .all{font-weight:600;color:var(--cb)}
#encDlg .crew-row{display:flex;gap:14px;align-items:center;padding:12px 0;border-bottom:1px solid rgba(127,127,127,.25);text-decoration:none;color:inherit}
#encDlg .crew-row .faces{display:flex}
#encDlg .crew-row .faces img{width:44px;height:44px;border-radius:50%;margin-right:-10px;border:2px solid var(--e-bg,#1b1830);object-fit:cover}
@media (max-width:700px){#encDlg .crew-page{padding:0 16px 60px}#encDlg .crew-cards{grid-template-columns:1fr 1fr;gap:10px}
  #encDlg .crew-card b{font-size:16px}#encDlg .crew-card p{display:none}#encDlg .crew-nav{gap:4px}#encDlg .crew-nav button{padding:5px 9px;font-size:12.5px}
  #encDlg .crew-pn{grid-template-columns:1fr 1fr}#encDlg .crew-pn .all{grid-column:1/-1;grid-row:1;text-align:center;align-items:center}}`;
  document.head.append(E("style",{id:"crewsCss"},css));
  /* crests: rows of letters (3.86: no inline "flex:none": it reads "0 0 auto", and part-16/19 smooth any pixel image whose
     inline style contains "auto", which blurred the crest; flex sits in the stylesheet instead) */
  /* crests: rows of letters and a colour per letter, any size (32x32 since 3.85); crisp at 32px and up, smoothed below */
  const crestCache={};
  const crestURL=c=>{if(!c.crest)return"";let u=crestCache[c.id];if(!u){const n=c.crest.rows.length,cv=document.createElement("canvas");cv.width=cv.height=n;const x=cv.getContext("2d");
      c.crest.rows.forEach((row,y)=>{for(let i=0;i<n;i++){const ch=row[i];if(!ch||ch===".")continue;x.fillStyle=c.crest.cols[ch]||"#f0f";x.fillRect(i,y,1,1)}});u=crestCache[c.id]=cv.toDataURL("image/png")}return u};
  const crest=(c,size)=>{const u=crestURL(c);if(!u)return null;
    return E("img",{src:u,alt:"",class:"enc-px crew-crest",width:size,height:size,style:{width:size+"px",height:size+"px",imageRendering:size>=32?"pixelated":"auto"}})};
  ENC.crewCrest=crest;ENC.crewCrestURL=crestURL;
  const head=(h,cls)=>E("img",{src:`assets/portraits/${h}.h.webp`,alt:HN(h),title:HN(h),loading:"lazy",decoding:"async",class:cls||null});
  const member=h=>{const b=(typeof BIOS==="object"&&BIOS[h])||{};return E("a",{href:"#",class:"crew-m",onclick:ev=>{ev.preventDefault();ENC.go("house:"+h)}},
    E("img",{src:`assets/portraits/${h}.c.webp`,alt:HN(h),loading:"lazy",decoding:"async"}),E("b",null,HN(h)),b.fullName?E("small",null,b.fullName):null)};
  const cg=(c,x)=>{const box=E("figure",{class:"crew-cg"});const img=E("img",{src:`assets/crews/${x.img}.webp`,alt:x.title,loading:"lazy",decoding:"async"});
    img.addEventListener("error",()=>img.replaceWith(E("div",{class:"crew-strip"},c.members.map(h=>E("img",{src:`assets/portraits/${h}.c.webp`,alt:HN(h)})))),{once:true});
    box.append(img,E("h4",null,x.title),E("p",{class:"enc-p"},x.p));return box};
  /* text uses **bold** for speakers and *italics* for sounds and stage notes */
  const md=t=>{const out=[];String(t).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).forEach(x=>{if(!x)return;if(/^\*\*.+\*\*$/.test(x))out.push(E("b",null,x.slice(2,-2)));else if(/^\*.+\*$/.test(x))out.push(E("i",null,x.slice(1,-1)));else out.push(x)});return out};
  const plain=t=>String(t).replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1");
  /* the first narrative line of a story (not a speaker's line), cut short, for its card */
  const teaser=s=>{const p=(s.p||[]).find(t=>!/^\*\*/.test(t))||s.p[0]||"";const t=plain(p);return t.length>150?t.slice(0,t.lastIndexOf(" ",147))+"…":t};
  const vars=c=>{const t=TH(c);return {"--cb":t.band,"--cf":t.field,"--cbi":ENC.inkOn?ENC.inkOn(t.band):"#111"}};
  const banner=(c,opts)=>{const t=TH(c),u=crestURL(c);
    return E("div",{class:"enc-banner crew-banner",style:{background:`linear-gradient(135deg,${t.field} 0%,${t.field} 55%,${t.band} 160%)`,color:t.ink}},
      u?E("div",{class:"pat",style:{backgroundImage:`url(${u})`}}):null,
      E("div",{class:"enc-row"},(()=>{const im=crest(c,120);if(!im)return null;im.className="crestbig enc-px";im.style.width=im.style.height="";return im})(),
        E("div",null,E("h1",null,opts.title||c.name),E("p",{class:"kind"},opts.kind),opts.motto?E("p",{class:"motto"},"“"+opts.motto+"”"):null,
          ...(opts.pills||[]))),
      E("div",{class:"band",style:{background:t.band}}))};
  const pill=(t,fn)=>E("a",{href:"#",class:"pill",onclick:ev=>{ev.preventDefault();fn()}},t);
  const storyId=(c,s)=>"crewstory:"+c.id+":"+s.img;
  const darkId=(c,x)=>"crewdark:"+c.id+":"+(x.id||x.img);
  const darkCast=x=>(x.cast||(x.girl?[x.girl]:[])).filter(h=>HS.has(h));
  const ok18=()=>ACAD.RX_ADULT&&ACAD.RX_ADULT.ok18?ACAD.RX_ADULT.ok18():(()=>{try{return localStorage.getItem("everspire.adult18")==="1"}catch(e){return false}})();
  const gate18=redraw=>E("div",null,E("p",{class:"enc-note"},"Sexually explicit scenes between adult characters. Confirm you are 18 or over to show them."),
    E("button",{type:"button",class:"enc-load",onclick:()=>{try{localStorage.setItem("everspire.adult18","1")}catch(e){}redraw()}},"I am 18 or over, show them"));
  /* jump to a heading under the sticky bar; pictures above it lay out as they come into view and move it, so it
     re-aligns a few times while the page settles */
  const scroller=el=>{for(let p=el.parentElement;p;p=p.parentElement){const o=getComputedStyle(p).overflowY;if((o==="auto"||o==="scroll")&&p.scrollHeight>p.clientHeight)return p}return document.scrollingElement};
  const jump=(h,art)=>{const sc=scroller(h);const go=()=>{const nav=art.querySelector(".crew-nav"),top=nav?nav.getBoundingClientRect().bottom:sc.getBoundingClientRect().top;
      sc.scrollTop+=h.getBoundingClientRect().top-top-(nav&&nav.getBoundingClientRect().top>sc.getBoundingClientRect().top+2?nav.offsetHeight:0)-8};
    go();[100,300,700,1200].forEach(t=>setTimeout(go,t))};

  ENC.page("crews",{title:"Crews",short:"Crews",sec:"groups",crumbs:["groups"],build:el=>{
    el.append(E("article",{class:"enc-article"},E("h1",{class:"enc-title"},"Crews"),
      E("p",{class:"enc-lead"},"Some friendships ignore the Houses entirely. A crew is a circle of girls from all over the Academy, bound by where they come from or what they share."),
      E("p",{class:"enc-p crew-whisper",style:{fontStyle:"italic",opacity:".55",fontSize:"13px"}},"Some names are only ever said in a hush. Each crew keeps one letter of one."),
      CREWS.map(c=>E("a",{href:"#",class:"crew-row",onclick:ev=>{ev.preventDefault();ENC.go("crew:"+c.id)}},crest(c,48),E("span",{class:"faces"},c.members.map(h=>head(h))),
        E("span",null,E("b",null,c.name),E("br"),E("small",null,c.members.map(HN).join(", ")+(c.stories.length?" · "+c.stories.length+" stories":"")))))))}});

  /* where a crew page should open: set by a story page's "All stories" link */
  let jumpTo=null;
  CREWS.forEach(c=>{
    const guests=[...new Set(c.stories.flatMap(s=>s.cast).filter(h=>!c.members.includes(h)))];
    ENC.page("crew:"+c.id,{title:c.name,short:c.short||c.name,sec:"groups",crumbs:["groups","crews"],kind:"Crew",
      searchText:()=>[c.also,c.motto,c.lead,...(c.sections||[]).flatMap(s=>[s.h,...s.p])].join(" "),build:el=>{
      el.append(banner(c,{kind:"A crew"+(c.also?", also called "+c.also:"")+". "+c.members.length+" girls"+(c.stories.length?", "+c.stories.length+" stories":"")+".",motto:c.motto,
        pills:[pill("All crews",()=>ENC.go("crews"))]}));
      const art=E("article",{class:"enc-article crew-page",style:vars(c)});
      const secs=[];const sec=(id,label,count)=>{const h=E("h3",{class:"enc-h crew-sec",id:"crew-"+c.id+"-"+id},label);secs.push([h,label,count]);return h};
      const nav=E("nav",{class:"crew-nav","aria-label":"On this page"});art.append(nav);
      /* the crew */
      art.append(sec("crew","The crew"),E("p",{class:"enc-lead"},c.lead),E("div",{class:"crew-grid"},c.members.map(member)));
      if(c.cgs&&c.cgs[0])art.append(cg(c,c.cgs[0]));
      /* their story: the lore, with a contents list and the CGs between the sections */
      if((c.sections||[]).length){art.append(sec("lore","Their story"));
        const ids=c.sections.map((s,i)=>"crew-"+c.id+"-l"+i);
        art.append(E("nav",{class:"crew-toc","aria-label":"Their story, contents"},c.sections.map((s,i)=>E("a",{href:"#",onclick:ev=>{ev.preventDefault();const t=art.querySelector("#"+ids[i]);if(t)jump(t,art)}},s.h))));
        c.sections.forEach((s,i)=>{art.append(E("h4",{class:"enc-h crew-sec",id:ids[i],style:{fontSize:"21px"}},s.h),...s.p.map(t=>E("p",{class:"enc-p"},ENC.linkNames?ENC.linkNames(t):t)));
          const x=i%2===1&&c.cgs&&c.cgs[(i+1)/2];if(x)art.append(cg(c,x))})}
      /* 4.16: a whispered line at the foot of the lore (one letter of a word, for those who listen) */
      if(c.whisper)art.append(E("p",{class:"enc-p crew-whisper",style:{fontStyle:"italic",opacity:".6",textAlign:"center",margin:"18px 0 4px"}},c.whisper));
      const used=new Set([0,...(c.sections||[]).map((s,i)=>i%2===1?(i+1)/2:-1)]);
      const rest=(c.cgs||[]).filter((x,i)=>!used.has(i));
      if(rest.length)art.append(sec("moments","Moments",rest.length),E("div",{class:"crew-cards"},rest.map(x=>E("figure",{class:"crew-card",style:{cursor:"default",margin:0}},
        E("img",{class:"th",src:`assets/crews/${x.img}.webp`,alt:x.title,loading:"lazy",decoding:"async"}),E("div",{class:"cb"},E("b",null,x.title),E("p",{style:{display:"block"}},x.p))))));
      /* stories: a library, filtered by who is in them */
      if(c.stories.length){const lib=E("div",{class:"crew-cards"}),chips=E("div",{style:{display:"flex",flexWrap:"wrap",gap:"6px",margin:"4px 0 8px"}}),count=E("p",{class:"crew-count"});
        let who="";
        const draw=()=>{lib.textContent="";const list=c.stories.map((s,i)=>[s,i]).filter(([s])=>!who||(who==="guests"?s.cast.some(h=>!c.members.includes(h)):s.cast.includes(who)));
          count.textContent=list.length===c.stories.length?c.stories.length+" stories, newest last":list.length+" of "+c.stories.length+" stories";
          list.forEach(([s,i])=>{const crew=s.cast.filter(h=>c.members.includes(h)),gs=s.cast.filter(h=>!c.members.includes(h));
            lib.append(E("a",{href:"#",class:"crew-card",onclick:ev=>{ev.preventDefault();ENC.go(storyId(c,s))}},
              E("img",{class:"th",src:`assets/crews/${s.img}.webp`,alt:"",loading:"lazy",decoding:"async"}),
              E("div",{class:"cb"},E("span",{class:"no"},"Story "+(i+1)),E("b",null,s.title),
                E("span",{class:"crew-faces"},crew.length===c.members.length?null:crew.map(h=>head(h)),gs.map(h=>head(h,"guest")),
                  E("small",null,crew.length===c.members.length?"The whole crew"+(gs.length?" and "+gs.map(HN).join(", "):""):s.cast.map(HN).join(", "))),
                E("p",null,teaser(s)))))});
          chips.querySelectorAll(".crew-chip").forEach(b=>b.classList.toggle("on",b.dataset.who===who))};
        const chip=(id,label,img)=>E("button",{type:"button",class:"crew-chip","data-who":id,onclick:()=>{who=who===id&&id?"":id;draw()}},img,label);
        chips.append(chip("","All"),...c.members.map(h=>chip(h,HN(h),head(h))),guests.length?chip("guests","With guests",null):null);
        art.append(sec("stories","Stories",c.stories.length),chips,count,lib);draw()}
      /* 2026-11-27: explicit scenes, behind the same 18+ gate as the private files (blk-intimate.js).
         3.87: a scene with "parts" is a long story told over many pictures: it shows as a card and opens on its own page */
      if(c.scenes&&c.scenes.length){
        const box=E("div");art.append(sec("after","After dark (18+)",c.scenes.length),box);
        const draw=()=>{box.textContent="";
          if(!ok18()){box.append(gate18(draw));return}
          /* 3.97 (owner): every After dark scene is a card opening its own page, the one-picture ones included */
          box.append(E("div",{class:"crew-cards"},c.scenes.map(x=>{const n=x.parts?x.parts.length:1,who=darkCast(x);return E("a",{href:"#",class:"crew-card",onclick:ev=>{ev.preventDefault();ENC.go(darkId(c,x))}},
            E("img",{class:"th",src:`assets/crews/${x.before||x.img}.webp`,alt:"",loading:"lazy",decoding:"async"}),
            E("div",{class:"cb"},E("span",{class:"no"},n===1?"1 picture":n+" pictures"),E("b",null,x.title),
              who.length?E("span",{class:"crew-faces"},who.map(h=>head(h)),E("small",null,who.map(HN).join(", "))):null,E("p",null,teaser(x))))})))};
        draw()}
      secs.forEach(([h,label,n])=>nav.append(E("button",{type:"button",onclick:()=>jump(h,art)},label,n?E("span",null,String(n)):null)));
      if(secs.length<2)nav.remove();
      el.append(art);
      if(jumpTo){const id=jumpTo;jumpTo=null;setTimeout(()=>{const t=art.querySelector("#crew-"+c.id+"-"+id);if(t)jump(t,art)},60)}}});
    /* 3.87: one page per long After dark story, behind the 18+ gate; a strip of every picture to jump around */
    (c.scenes||[]).forEach(x=>{const longs=c.scenes,i=longs.indexOf(x),prev=longs[i-1],next=longs[i+1];
      const PT=(x.parts||[{img:x.img,p:x.p}]).concat(x.group||[]),N0=(x.parts||[1]).length,intro=x.parts?x.p:[];   /* 3.99: group pictures follow the main ones */
      ENC.page(darkId(c,x),{title:x.title,short:x.title,sec:"groups",crumbs:["groups","crews","crew:"+c.id],kind:c.name+", after dark",build:el=>{
        el.append(banner(c,{title:x.title,kind:c.name+". After dark (18+)"+(darkCast(x).length?": "+darkCast(x).map(HN).join(" and "):"")+".",pills:[pill(c.name,()=>ENC.go("crew:"+c.id))]}));
        const art=E("article",{class:"enc-article crew-page",style:vars(c)});el.append(art);
        const draw=()=>{art.textContent="";if(!ok18()){art.append(gate18(draw));return}
          const figs=PT.map((pt,k)=>E("figure",{class:"crew-cg"+(x.transparent?" crew-tp":""),id:"crew-dk-"+k},E("img",{src:`assets/crews/${pt.img}.webp`,alt:"",loading:"lazy",decoding:"async"})));
          const strip=PT.length<2?null:E("nav",{class:"crew-nav crew-strip-nav","aria-label":"Pictures"},PT.map((pt,k)=>E("button",{type:"button",title:"Picture "+(k+1),onclick:()=>jump(figs[k],art)},
            E("img",{src:`assets/crews/${pt.img}.webp`,alt:"",loading:"lazy",decoding:"async"}))));
          /* 3.89: the moment before, a clothed CG of what she was doing, opens the story */
          art.append(strip,x.before?E("figure",{class:"crew-cg"},E("img",{src:`assets/crews/${x.before}.webp`,alt:"",decoding:"async"})):null,...intro.map(t=>E("p",{class:"enc-p"},md(t))));
          /* 3.92: the in-between step, her undressing (a Codex CG), after the intro */
          if(x.strip)art.append(E("figure",{class:"crew-cg"},E("img",{src:`assets/crews/${x.strip}.webp`,alt:"",loading:"lazy",decoding:"async"})),...(x.stripP||[]).map(t=>E("p",{class:"enc-p"},md(t))));
          /* 3.98: standing naked and shy, a transparent NovelAI portrait (studio character-only prompt, pose in Notes) */
          if(x.shy)art.append(E("figure",{class:"crew-cg crew-tp",style:{maxWidth:"440px",margin:"22px auto"}},E("img",{src:`assets/crews/${x.shy}.webp`,alt:"",loading:"lazy",decoding:"async"})),...(x.shyP||[]).map(t=>E("p",{class:"enc-p"},md(t))));
          PT.forEach((pt,k)=>art.append(...(k===N0&&x.bridge?x.bridge.map(t=>E("p",{class:"enc-p"},md(t))):[]),figs[k],...pt.p.map(t=>E("p",{class:"enc-p"},md(t)))));
          /* 4.00-4.03: the morning after, dressed again, torn: NovelAI transparent portrait (studio prompt), full size, before the closing lines; the empty Codex dawn alley (x.dawn) closes the story after them */
          if(x.morning)art.append(E("figure",{class:"crew-cg crew-tp"},E("img",{src:`assets/crews/${x.morning}.webp`,alt:"",loading:"lazy",decoding:"async"})));
          art.append(...(x.outro||[]).map(t=>E("p",{class:"enc-p"},md(t))),x.dawn?E("figure",{class:"crew-cg"},E("img",{src:`assets/crews/${x.dawn}.webp`,alt:"",loading:"lazy",decoding:"async"})):null,
            E("nav",{class:"crew-pn","aria-label":"More"},
              prev?E("a",{href:"#",onclick:ev=>{ev.preventDefault();ENC.go(darkId(c,prev))}},E("small",null,"← Previous"),prev.title):E("span"),
              E("a",{href:"#",class:"all",onclick:ev=>{ev.preventDefault();jumpTo="after";ENC.go("crew:"+c.id)}},"All after dark"),
              next?E("a",{href:"#",class:"nx",onclick:ev=>{ev.preventDefault();ENC.go(darkId(c,next))}},E("small",null,"Next →"),next.title):E("span")))};
        draw()}})});
    /* one page per story */
    c.stories.forEach((s,i)=>{const prev=c.stories[i-1],next=c.stories[i+1];
      ENC.page(storyId(c,s),{title:s.title,short:s.title,sec:"groups",crumbs:["groups","crews","crew:"+c.id],kind:c.name+" story",
        searchText:()=>s.cast.map(HN).join(" ")+" "+s.p.map(plain).join(" "),build:el=>{
        el.append(banner(c,{title:s.title,kind:c.name+". Story "+(i+1)+" of "+c.stories.length+".",pills:[pill(c.name,()=>ENC.go("crew:"+c.id))]}));
        const art=E("article",{class:"enc-article crew-page",style:vars(c)});
        art.append(E("img",{class:"crew-hero",src:`assets/crews/${s.img}.webp`,alt:s.title,decoding:"async"}),
          E("div",{class:"crew-story-cast"},s.cast.map(h=>E("a",{href:"#",onclick:ev=>{ev.preventDefault();ENC.go("house:"+h)}},head(h),E("span",null,HN(h),c.members.includes(h)?null:E("em",null," guest"))))),
          ...s.p.map(t=>E("p",{class:"enc-p"},md(t))),
          E("nav",{class:"crew-pn","aria-label":"More stories"},
            prev?E("a",{href:"#",onclick:ev=>{ev.preventDefault();ENC.go(storyId(c,prev))}},E("small",null,"← Previous"),prev.title):E("span"),
            E("a",{href:"#",class:"all",onclick:ev=>{ev.preventDefault();jumpTo="stories";ENC.go("crew:"+c.id)}},"All stories"),
            next?E("a",{href:"#",class:"nx",onclick:ev=>{ev.preventDefault();ENC.go(storyId(c,next))}},E("small",null,"Next →"),next.title):E("span")));
        el.append(art)}})})});
  ENC.NAV_AFTER_GROUPS=(ENC.NAV_AFTER_GROUPS||[]).concat([{page:"crews",title:"Crews"}]);
  const bh=ENC.buildHouse;
  if(bh)ENC.buildHouse=function(el,h){bh.apply(this,arguments);try{const side=el.querySelector(".enc-side");if(!side)return;
    const cs=ACAD.crewsOf(h);
    if(cs.length)side.append(E("div",{class:"enc-card"},E("h4",null,cs.length>1?"Her crews":"Her crew"),
      ...cs.map(c=>E("p",{class:"enc-note",style:{marginTop:0,display:"flex",gap:"8px",alignItems:"flex-start"}},crest(c,32),E("span",null,lnk("crew:"+c.id,c.name),": ",c.members.filter(x=>x!==h).map((x,i)=>[i?", ":"",lnk("house:"+x,HN(x))]).flat())))));
    /* 3.85: the crew stories she is in, crew member or guest */
    const st=ACAD.crewStoriesOf(h);
    if(st.length)side.append(E("div",{class:"enc-card"},E("h4",null,st.length>1?"Her stories":"Her story"),
      ...st.map(({crew,story})=>E("p",{class:"enc-note",style:{margin:"0 0 6px"}},lnk(storyId(crew,story),story.title),E("span",{style:{opacity:.7}}," · "+crew.short)))))}catch(e){console.warn("[crews]",e)}};
}catch(e){console.warn("[crews]",e)}})();
