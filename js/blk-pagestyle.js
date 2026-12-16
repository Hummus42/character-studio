/* ---- 2026-12 (3.47): a style for every girl's page (owner, 2026-12-02: "extreme customizability over the pages for their
   girl": colours, borders, fonts, background images, the whole look, e.g. a Frutiger Aero page for Crab).
   A style is a flat record of settings (DEF below). It is kept per girl in this browser (localStorage for the settings,
   IndexedDB for uploaded images and fonts); a canon style can ship in window.EVERSPIRE_PAGESTYLES = {girl: style}, with
   its images as URLs. A style can be exported to a file (images and font included) and imported anywhere.
   It colours her Encyclopedia page only, and is cleared the moment another page opens. ---- */
(function(){
  if(typeof ENC==="undefined"||!ENC.E||!ENC.buildHouse)return;
  const E=ENC.E,HN=h=>(ENC.HN?ENC.HN(h):h);
  const KEY="everspire.pageStyles";

  /* ---------- the settings, their defaults, and the presets ---------- */
  const DEF={preset:"",
    bgType:"gradient",bgColor:"#f1f2f7",bgG1:"#f1f2f7",bgG2:"#dfe3f3",bgG3:"",bgAngle:160,
    bgImg:"",bgUrl:"",bgFit:"cover",bgPos:"center",bgImgOpacity:100,bgImgBlur:0,
    overlay:"none",overlayColor:"#ffffff",overlayOpacity:35,
    text:"#1b1d33",muted:"#5c6080",heading:"#1b1d33",accent:"#a8842e",link:"#3b4bb0",
    card:"#ffffff",cardAlpha:100,border:"#e4e6f0",bw:1,bs:"solid",radius:12,shadow:"none",glow:"#7fd4ff",blur:0,sheen:false,
    fBody:"",fHead:"",fScale:100,hCase:"none",hItalic:false,tShadow:"none",letter:0,
    btn:"default",banner:"house",bannerImg:"",bannerUrl:"",bannerC1:"#3a4a8a",bannerC2:"#a7b8ff",bannerInk:"#ffffff",
    font:"",css:"",panel:false};
  const PRESETS={
    "Frutiger Aero":{bgType:"gradient",bgG1:"#e9fbff",bgG2:"#7fd3f7",bgG3:"#2f9be0",bgAngle:175,overlay:"bubbles",overlayColor:"#ffffff",overlayOpacity:55,
      text:"#0b3954",muted:"#2f6a86",heading:"#05557a",accent:"#16b6c9",link:"#0a72b5",card:"#ffffff",cardAlpha:58,border:"#ffffff",bw:1,bs:"solid",radius:18,
      shadow:"soft",blur:14,sheen:true,fBody:"Frutiger",fHead:"Frutiger",fScale:102,btn:"glossy",banner:"theme",bannerC1:"#2fa8e8",bannerC2:"#9ff0d0",bannerInk:"#ffffff",tShadow:"soft"},
    "Y2K Chrome":{bgType:"gradient",bgG1:"#fdfdff",bgG2:"#c9ccd9",bgG3:"#f7c6ec",bgAngle:135,overlay:"sparkles",overlayColor:"#ff5fc8",overlayOpacity:40,
      text:"#25233a",muted:"#6b6888",heading:"#ff2fa8",accent:"#ff2fa8",link:"#7a3cff",card:"#ffffff",cardAlpha:70,border:"#b9bdd0",bw:2,bs:"solid",radius:24,
      shadow:"glow",glow:"#ff8ad8",blur:8,sheen:true,fBody:"Quicksand",fHead:"Orbitron",btn:"glossy",banner:"theme",bannerC1:"#b3b8cc",bannerC2:"#ff9ae0",bannerInk:"#25233a"},
    "Gothic Velvet":{bgType:"gradient",bgG1:"#14050f",bgG2:"#2b0a20",bgG3:"",bgAngle:180,overlay:"none",
      text:"#f1e3ea",muted:"#b88fa3",heading:"#f4b6cf",accent:"#c2185b",link:"#ff7aa8",card:"#1d0b18",cardAlpha:88,border:"#8a1c4a",bw:3,bs:"double",radius:4,
      shadow:"lifted",fBody:"EB Garamond",fHead:"Cinzel",fScale:106,hCase:"small-caps",btn:"outline",banner:"theme",bannerC1:"#3a0a24",bannerC2:"#8a1c4a",bannerInk:"#f4d7e3"},
    "Parchment":{bgType:"color",bgColor:"#efe2c0",overlay:"grain",overlayColor:"#7a5a2a",overlayOpacity:25,
      text:"#3b2a14",muted:"#7a6040",heading:"#5a3a12",accent:"#9a6a1c",link:"#7a3d12",card:"#fbf3dc",cardAlpha:92,border:"#b08a4a",bw:1,bs:"solid",radius:6,
      shadow:"soft",fBody:"EB Garamond",fHead:"Cinzel",fScale:108,btn:"outline",banner:"theme",bannerC1:"#7a5a2a",bannerC2:"#d8b878",bannerInk:"#fff8e6"},
    "Vaporwave":{bgType:"gradient",bgG1:"#ff71ce",bgG2:"#b967ff",bgG3:"#01cdfe",bgAngle:180,overlay:"grid",overlayColor:"#fffb96",overlayOpacity:30,
      text:"#fdf6ff",muted:"#e0c8ff",heading:"#fffb96",accent:"#05ffa1",link:"#fffb96",card:"#1a1033",cardAlpha:72,border:"#01cdfe",bw:2,bs:"solid",radius:2,
      shadow:"glow",glow:"#ff71ce",blur:6,fBody:"Rajdhani",fHead:"Monoton",fScale:106,hCase:"upper",tShadow:"glow",btn:"sharp",banner:"theme",bannerC1:"#ff71ce",bannerC2:"#01cdfe",bannerInk:"#ffffff"},
    "Midnight Neon":{bgType:"color",bgColor:"#06060f",overlay:"scanlines",overlayColor:"#00f0ff",overlayOpacity:12,
      text:"#d8f7ff",muted:"#7fa6b8",heading:"#00f0ff",accent:"#ff2bd6",link:"#00f0ff",card:"#0d0d22",cardAlpha:85,border:"#00f0ff",bw:1,bs:"solid",radius:8,
      shadow:"glow",glow:"#00f0ff",fBody:"Rajdhani",fHead:"Audiowide",fScale:106,tShadow:"glow",btn:"outline",banner:"theme",bannerC1:"#06060f",bannerC2:"#2b0a5a",bannerInk:"#00f0ff"},
    "Cottagecore":{bgType:"color",bgColor:"#f6efe3",overlay:"dots",overlayColor:"#9bb07a",overlayOpacity:30,
      text:"#3d3a2a",muted:"#7a7258",heading:"#6d7f4a",accent:"#c76b6b",link:"#a0524f",card:"#fffaf0",cardAlpha:95,border:"#9bb07a",bw:2,bs:"dashed",radius:16,
      shadow:"soft",fBody:"Lora",fHead:"Playfair Display",hItalic:true,btn:"pill",banner:"theme",bannerC1:"#9bb07a",bannerC2:"#f3c9b8",bannerInk:"#2f3320"},
    "Pixel Arcade":{bgType:"color",bgColor:"#1d1b2a",overlay:"grid",overlayColor:"#f4d35e",overlayOpacity:10,
      text:"#f6f1e7",muted:"#b7b0c8",heading:"#f4d35e",accent:"#ee6352",link:"#5fd4f4",card:"#2b2840",cardAlpha:100,border:"#f4d35e",bw:4,bs:"solid",radius:0,
      shadow:"hard",fBody:"VT323",fHead:"Press Start 2P",fScale:118,btn:"sharp",banner:"theme",bannerC1:"#2b2840",bannerC2:"#ee6352",bannerInk:"#f4d35e"},
    "Bubblegum":{bgType:"gradient",bgG1:"#ffe3f2",bgG2:"#ffc4e4",bgG3:"#d9c4ff",bgAngle:160,overlay:"hearts",overlayColor:"#ff4fa3",overlayOpacity:22,
      text:"#4a2140",muted:"#9a6488",heading:"#ff2f93",accent:"#ff4fa3",link:"#c2187a",card:"#ffffff",cardAlpha:82,border:"#ffb3da",bw:2,bs:"solid",radius:24,
      shadow:"soft",blur:4,fBody:"Quicksand",fHead:"Baloo 2",btn:"pill",banner:"theme",bannerC1:"#ff7ac0",bannerC2:"#ffd1ec",bannerInk:"#ffffff"},
    "Clean Minimal":{bgType:"color",bgColor:"#fafafa",overlay:"none",text:"#18181b",muted:"#71717a",heading:"#09090b",accent:"#18181b",link:"#2563eb",
      card:"#ffffff",cardAlpha:100,border:"#e4e4e7",bw:1,bs:"solid",radius:8,shadow:"none",fBody:"Inter",fHead:"Inter",btn:"flat",banner:"theme",bannerC1:"#18181b",bannerC2:"#3f3f46",bannerInk:"#fafafa"}};

  /* fonts: system stacks, and Google Fonts loaded only when chosen (w = the weights each family has) */
  const SYS={"Frutiger":"Frutiger,'Frutiger Linotype','Segoe UI','Myriad Pro',Univers,'Helvetica Neue',Arial,sans-serif",
    "Georgia":"Georgia,serif","Palatino":"'Palatino Linotype',Palatino,serif","Trebuchet":"'Trebuchet MS',sans-serif","Verdana":"Verdana,sans-serif",
    "Tahoma":"Tahoma,Geneva,sans-serif","Courier":"'Courier New',monospace","Comic Sans":"'Comic Sans MS','Comic Neue',cursive","Impact":"Impact,'Arial Black',sans-serif","System sans":"system-ui,sans-serif"};
  const GF={"Nunito":"400;700","Quicksand":"400;700","Comfortaa":"400;700","Baloo 2":"400;700","Poppins":"400;700","Inter":"400;700","Fredoka":"400;700",
    "Lora":"400;700","EB Garamond":"400;700","Playfair Display":"400;700","Cinzel":"400;700","Cormorant Garamond":"400;700","Libre Baskerville":"400;700",
    "UnifrakturCook":"700","Pacifico":"","Great Vibes":"","Dancing Script":"400;700","Caveat":"400;700","Lobster":"","Shadows Into Light":"","Special Elite":"",
    "Orbitron":"400;700","Yellowtail":"","Graduate":"","Bebas Neue":"","Oswald":"400;700","Alfa Slab One":"","Josefin Sans":"400;700","Amatic SC":"400;700","Kaushan Script":"","Varela Round":"","Teko":"400;700","Rajdhani":"400;700","Audiowide":"","Righteous":"","Bungee":"","Monoton":"","Press Start 2P":"","VT323":"","Silkscreen":"400;700","Montserrat":"400;700","Shrikhand":"","Chewy":"","Rubik Mono One":""};   /* 4.74: fonts the LEASH and Afterhours pages use */
  const fontStack=(n,g)=>!n?"":n==="(uploaded)"?`'PS-${g}',sans-serif`:SYS[n]||`'${n}',sans-serif`;
  const loaded=new Set();
  const loadFont=n=>{if(!n||SYS[n]||n==="(uploaded)"||!(n in GF)||loaded.has(n))return;loaded.add(n);
    const w=GF[n],fam=n.replace(/ /g,"+")+(w?":wght@"+w:"");
    document.head.append(E("link",{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family="+fam+"&display=swap"}))};

  /* ---------- storage ---------- */
  const all=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){return {}}};
  const CANON=()=>(typeof window!=="undefined"&&window.EVERSPIRE_PAGESTYLES)||{};
  const get=g=>{const L=all()[g];if(L)return Object.assign({},DEF,L);const C=CANON()[g];return C?Object.assign({},DEF,C,{canon:true}):null};
  const put=(g,st)=>{const A=all();if(st){const o={};Object.keys(st).forEach(k=>{if(k!=="canon"&&st[k]!==DEF[k])o[k]=st[k]});A[g]=o}else delete A[g];
    try{localStorage.setItem(KEY,JSON.stringify(A));return true}catch(e){return false}};
  let dbp=null;
  const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open("everspire-pagestyle",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
  const idb=(mode,fn)=>db().then(d=>new Promise((ok,no)=>{const t=d.transaction("f",mode),s=t.objectStore("f"),r=fn(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)}));
  const fput=(k,blob)=>idb("readwrite",s=>blob?s.put(blob,k):s.delete(k));
  const fget=k=>idb("readonly",s=>s.get(k)).catch(()=>null);
  const URLS={};
  const fileURL=async k=>{if(URLS[k])return URLS[k];const b=await fget(k);return b?(URLS[k]=URL.createObjectURL(b)):""};
  const forget=k=>{if(URLS[k]){URL.revokeObjectURL(URLS[k]);delete URLS[k]}};
  /* pictures are shrunk to 2400px (an animated GIF is kept as it is, up to 6 MB) */
  const shrink=file=>new Promise((ok,no)=>{if(/gif$/i.test(file.type)&&file.size<6e6)return ok(file);
    const im=new Image();im.onload=()=>{const s=Math.min(1,2400/Math.max(im.width,im.height)),cv=document.createElement("canvas");
      cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(im.src);
      cv.toBlob(b=>b?ok(b):no(new Error("could not read the picture")),"image/webp",.9)};im.onerror=()=>no(new Error("could not read the picture"));im.src=URL.createObjectURL(file)});

  /* ---------- turning a style into CSS ---------- */
  const hexA=(hex,a)=>{const m=/^#?([0-9a-f]{6})$/i.exec(hex||"");if(!m)return hex||"transparent";const n=parseInt(m[1],16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${(+a/100).toFixed(3)})`};
  const svg=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const OVER={
    dots:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='22' height='22'><circle cx='3' cy='3' r='2' fill='${c}'/></svg>`),"22px 22px"],
    grid:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><path d='M40 0H0V40' fill='none' stroke='${c}' stroke-width='1'/></svg>`),"40px 40px"],
    stripes:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><path d='M-6 6L6-6M0 24L24 0M18 30L30 18' stroke='${c}' stroke-width='5'/></svg>`),"24px 24px"],
    scanlines:c=>[`repeating-linear-gradient(0deg,${c} 0 1px,transparent 1px 4px)`,"auto"],
    bubbles:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><g fill='none' stroke='${c}' stroke-width='1.6'><circle cx='40' cy='60' r='26'/><circle cx='190' cy='40' r='14'/><circle cx='150' cy='170' r='38'/><circle cx='60' cy='210' r='10'/><circle cx='230' cy='220' r='18'/></g><g fill='${c}' opacity='.5'><circle cx='31' cy='50' r='6'/><circle cx='137' cy='155' r='9'/><circle cx='185' cy='35' r='3'/></g></svg>`),"260px 260px"],
    sparkles:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><g fill='${c}'><path d='M20 8l2 7 7 2-7 2-2 7-2-7-7-2 7-2z'/><path d='M84 60l1.4 5 5 1.4-5 1.4-1.4 5-1.4-5-5-1.4 5-1.4z'/><path d='M50 96l1 3.5 3.5 1-3.5 1-1 3.5-1-3.5-3.5-1 3.5-1z'/></g></svg>`),"120px 120px"],
    hearts:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='90' height='90'><path d='M22 30c-4-6-14-4-14 4 0 7 14 14 14 14s14-7 14-14c0-8-10-10-14-4z' fill='${c}'/><path d='M66 68c-2-3-7-2-7 2 0 3.5 7 7 7 7s7-3.5 7-7c0-4-5-5-7-2z' fill='${c}'/></svg>`),"90px 90px"],
    stars:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><g fill='${c}'><circle cx='12' cy='20' r='1.4'/><circle cx='90' cy='14' r='1'/><circle cx='60' cy='70' r='1.8'/><circle cx='120' cy='96' r='1.2'/><circle cx='30' cy='120' r='1'/></g></svg>`),"140px 140px"],
    waves:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40'><path d='M0 20q15-14 30 0t30 0 30 0 30 0' fill='none' stroke='${c}' stroke-width='2.2'/><path d='M0 36q15-10 30 0t30 0 30 0 30 0' fill='none' stroke='${c}' stroke-width='1.2' opacity='.6'/></svg>`),"120px 40px"],
    laurels:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><g fill='${c}'><path d='M60 30c-8 4-12 14-10 26 4-8 8-14 10-26z'/><path d='M60 30c8 4 12 14 10 26-4-8-8-14-10-26z'/><path d='M44 44c-6 2-9 8-8 15 3-5 6-9 8-15z'/><path d='M76 44c6 2 9 8 8 15-3-5-6-9-8-15z'/><circle cx='60' cy='26' r='2.4'/><path d='M8 100l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z'/><path d='M100 92l2 4 4 .6-3 3 .7 4-3.7-2-3.7 2 .7-4-3-3 4-.6z'/></g></svg>`),"120px 120px"],
    stitches:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><g fill='none' stroke='${c}' stroke-width='2'><path d='M20 0q30 70 0 140'/><path d='M120 0q-30 70 0 140'/></g><g stroke='${c}' stroke-width='2'>${[12,30,48,66,84,102,120].map(y=>`<path d='M${23+Math.sin(y/22)*6} ${y}l9 -4M${23+Math.sin(y/22)*6} ${y}l9 4'/><path d='M${117-Math.sin(y/22)*6} ${y}l-9 -4M${117-Math.sin(y/22)*6} ${y}l-9 4'/>`).join("")}</g></svg>`),"140px 140px"],
    brick:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='30'><path d='M0 .5H60M0 15.5H60M15 .5V15.5M45 15.5V30' stroke='${c}' stroke-width='1.4' fill='none'/></svg>`),"60px 30px"],
    feathers:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><g fill='none' stroke='${c}' stroke-width='1.4'><path d='M30 120C40 80 60 50 92 30C80 64 62 96 30 120Z'/><path d='M30 120L80 44'/><path d='M120 150c6-24 18-42 36-54-6 22-18 40-36 54z'/><path d='M120 150l30-46'/></g></svg>`),"160px 160px"],
    shell:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='52' height='90'><path d='M26 0l26 15v30l-26 15-26-15V15zM26 60l26 15v30M26 60l-26 15v30' fill='none' stroke='${c}' stroke-width='1.6'/></svg>`),"52px 90px"],
    paws:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><g fill='${c}'><g transform='translate(22 30) rotate(-18)'><ellipse cx='0' cy='8' rx='8' ry='7'/><circle cx='-9' cy='-4' r='3.4'/><circle cx='-3' cy='-9' r='3.4'/><circle cx='4' cy='-9' r='3.4'/><circle cx='10' cy='-4' r='3.4'/></g><g transform='translate(84 88) rotate(14)'><ellipse cx='0' cy='8' rx='8' ry='7'/><circle cx='-9' cy='-4' r='3.4'/><circle cx='-3' cy='-9' r='3.4'/><circle cx='4' cy='-9' r='3.4'/><circle cx='10' cy='-4' r='3.4'/></g></g></svg>`),"120px 120px"],
    grain:c=>[svg(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='160' height='160' filter='url(%23n)' fill='${c}'/></svg>`),"160px 160px"]};
  const SHADOW={none:"none",soft:"0 6px 22px rgba(20,30,60,.14)",lifted:"0 14px 34px rgba(0,0,0,.35)",hard:"5px 5px 0 rgba(0,0,0,.55)",
    inset:"inset 0 2px 8px rgba(0,0,0,.25)",glow:g=>`0 0 0 1px ${hexA(g,60)},0 0 18px ${hexA(g,55)}`};
  const TSH={none:"none",soft:"0 1px 2px rgba(0,0,0,.18)",glow:"0 0 8px currentColor",hard:"2px 2px 0 rgba(0,0,0,.45)"};

  async function cssVars(g,st){const v={};
    const base=st.bgType==="gradient"?`linear-gradient(${st.bgAngle}deg,${[st.bgG1,st.bgG2,st.bgG3].filter(Boolean).join(",")})`:st.bgColor;
    let img=st.bgImg?await fileURL(g+":bg"):(st.bgUrl||"");
    if(img&&st.bgImgBlur>0)img=await blurred(img,st.bgImgBlur);
    const layers=[],sizes=[],reps=[],pos=[];
    if(st.overlay&&OVER[st.overlay]){const [im,sz]=OVER[st.overlay](hexA(st.overlayColor,st.overlayOpacity));layers.push(im);sizes.push(sz);reps.push("repeat");pos.push("0 0")}
    if(img){const fade=1-(st.bgImgOpacity/100);
      if(fade>0){layers.push(`linear-gradient(${hexA(st.bgType==="gradient"?st.bgG1:st.bgColor,fade*100)},${hexA(st.bgType==="gradient"?(st.bgG3||st.bgG2):st.bgColor,fade*100)})`);sizes.push("auto");reps.push("no-repeat");pos.push("0 0")}
      layers.push(`url("${img}")`);sizes.push(st.bgFit==="tile"?"auto":st.bgFit);reps.push(st.bgFit==="tile"?"repeat":"no-repeat");pos.push(st.bgPos||"center")}
    layers.push(base.startsWith("linear")?base:`linear-gradient(${base},${base})`);sizes.push("auto");reps.push("no-repeat");pos.push("0 0");
    v["background-image"]=layers.join(",");v["background-size"]=sizes.join(",");v["background-repeat"]=reps.join(",");v["background-position"]=pos.join(",");
    v["background-color"]=st.bgType==="gradient"?st.bgG1:st.bgColor;
    Object.assign(v,{"--e-ink":st.text,"--e-muted":st.muted,"--e-gold2":st.accent,"--e-card":hexA(st.card,st.cardAlpha),"--e-vellum2":st.border,"--e-line":st.border,
      "--ps-heading":st.heading,"--ps-link":st.link,"--ps-accent":st.accent,"--ps-bw":st.bw+"px","--ps-bs":st.bs,"--ps-radius":st.radius+"px",
      "--ps-shadow":typeof SHADOW[st.shadow]==="function"?SHADOW[st.shadow](st.glow):(SHADOW[st.shadow]||"none"),"--ps-glow":st.glow,
      "--ps-blur":st.blur+"px","--ps-zoom":String(st.fScale/100),"--ps-hcase":st.hCase==="upper"?"uppercase":"none","--ps-hvar":st.hCase==="small-caps"?"small-caps":"normal",
      "--ps-hital":st.hItalic?"italic":"normal","--ps-tsh":TSH[st.tShadow]||"none","--ps-letter":(st.letter/100)+"em",
      "--ps-body":fontStack(st.fBody,g)||"inherit","--ps-head":fontStack(st.fHead,g)||"var(--e-serif)",
      "--ps-sheen":st.sheen?"linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,.12) 48%,rgba(255,255,255,0) 50%)":"none"});
    let bn="";
    if(st.banner==="theme")bn=`linear-gradient(135deg,${st.bannerC1},${st.bannerC2})`;
    else if(st.banner==="image"){const bi=st.bannerImg?await fileURL(g+":banner"):(st.bannerUrl||"");bn=bi?`url("${bi}") center/cover no-repeat`:""}
    v["--ps-banner"]=bn||"";v["--ps-bink"]=st.bannerInk;
    return v}
  const BL={};
  const blurred=(src,r)=>BL[src+"|"+r]||(BL[src+"|"+r]=new Promise(ok=>{const im=new Image();im.crossOrigin="anonymous";
    im.onload=()=>{try{const s=Math.min(1,1200/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=im.width*s;cv.height=im.height*s;
      const x=cv.getContext("2d");x.filter=`blur(${r*s}px)`;x.drawImage(im,-r*2,-r*2,cv.width+r*4,cv.height+r*4);ok(cv.toDataURL("image/webp",.85))}catch(e){ok(src)}};
    im.onerror=()=>ok(src);im.src=src}));

  document.head.append(E("style",{id:"pagestyle347"},`
  #encDlg .ps-on{transition:background .25s}
  #encDlg .ps-on>.enc-body{zoom:var(--ps-zoom,1);font-family:var(--ps-body);letter-spacing:var(--ps-letter);color:var(--e-ink)}
  #encDlg .ps-on :is(h1,h2,h3,h4,.enc-h,.enc-title,.enc-member b,.hs-name){font-family:var(--ps-head)!important;color:var(--ps-heading);text-transform:var(--ps-hcase);font-variant:var(--ps-hvar);font-style:var(--ps-hital);text-shadow:var(--ps-tsh)}
  #encDlg .ps-on .enc-banner :is(h1,.motto,.kind){color:inherit}
  #encDlg .ps-on :is(.enc-p,.enc-lead,.enc-note,dd,li,.enc-facts){color:var(--e-ink)}
  #encDlg .ps-on :is(.enc-note,dt,.enc-crumbs){color:var(--e-muted)}
  #encDlg .ps-on a,#encDlg .ps-on .enc-crumbs a,#encDlg .ps-on .enc-link{color:var(--ps-link)!important;text-decoration-color:color-mix(in srgb,var(--ps-link) 40%,transparent)!important}
  #encDlg .ps-on .enc-banner a{color:inherit!important}
  #encDlg .ps-on[data-psbody] :is(.enc-lead,.enc-p,.enc-note,.enc-quote,dd,dt,li,.enc-member span,.hs-sub){font-family:var(--ps-body)}
  #encDlg .ps-on .enc-banner .pill{color:inherit}
  #encDlg .ps-on :is(.enc-card,.enc-member,.enc-quote,.enc-afterdark,.enc-shelf,.enc-setcard,.hs-tab[aria-selected="true"]){background-color:var(--e-card);background-image:var(--ps-sheen);
    border:var(--ps-bw) var(--ps-bs) var(--e-vellum2);border-radius:var(--ps-radius);box-shadow:var(--ps-shadow);-webkit-backdrop-filter:blur(var(--ps-blur));backdrop-filter:blur(var(--ps-blur))}
  #encDlg .ps-on[data-pspanel] :is(.enc-cols>div:first-child,.hs-bar){background-color:var(--e-card);background-image:var(--ps-sheen);border:var(--ps-bw) var(--ps-bs) var(--e-vellum2);
    border-radius:var(--ps-radius);box-shadow:var(--ps-shadow);-webkit-backdrop-filter:blur(var(--ps-blur));backdrop-filter:blur(var(--ps-blur))}
  #encDlg .ps-on[data-pspanel] .enc-cols>div:first-child{padding:6px 26px 26px;align-self:start}
  #encDlg .ps-on[data-pspanel] .hs-bar{margin:16px 40px 0;max-width:1100px;padding:16px 22px}
  #encDlg .ps-on[data-pspanel] .hs-bar:has(.hs-tabs){padding-bottom:0}
  #encDlg .ps-on[data-pspanel] .enc-cols{padding-top:16px}
  /* 4.57: phones (touch screens) crashed on styled pages: every card blurring what is behind it while page CSS kept the cards
     moving forces a full redraw of each blur on every frame. On touch screens the cards and panels keep their colours but
     neither blur nor move; banners and sprites still animate. */
  @media (pointer:coarse){#encDlg .ps-on :is(.enc-card,.enc-member,.enc-quote,.enc-afterdark,.enc-shelf,.enc-setcard,.hs-tab,.enc-cols>div:first-child,.hs-bar){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
    #encDlg .ps-on :is(.enc-card,.enc-member,.enc-quote,.enc-afterdark,.enc-shelf,.enc-setcard){animation:none!important}}
  @media (max-width:860px){#encDlg .ps-on[data-pspanel] .hs-bar{margin:12px 16px 0}#encDlg .ps-on[data-pspanel] .enc-cols>div:first-child{padding:4px 14px 18px}}
  #encDlg .ps-on .hs-tab[aria-selected="true"]{border-bottom:none;border-radius:var(--ps-radius) var(--ps-radius) 0 0;box-shadow:none}
  #encDlg .ps-on .enc-side .enc-card img{border-radius:max(0px,calc(var(--ps-radius) - 6px))!important}
  #encDlg .ps-on .enc-banner[data-psb]{background:var(--ps-banner)!important;color:var(--ps-bink)!important}
  #encDlg .ps-on .enc-banner[data-psb] .band{background:var(--ps-accent)!important}
  #encDlg .ps-on[data-psbanner="hidden"] .enc-banner{display:none}
  #encDlg .ps-on :is(.enc-load,.hs-btn,.enc-chip,.enc-linkbtn,.enc-loads a,.enc-loads button){font-family:var(--ps-body)}
  #encDlg .ps-on[data-psbtn="pill"] :is(.enc-load,.hs-btn,.enc-loads a,.enc-loads button){border-radius:999px;border:1px solid var(--ps-accent);background:var(--e-card);color:var(--e-ink)}
  #encDlg .ps-on[data-psbtn="flat"] :is(.enc-load,.hs-btn,.enc-loads a,.enc-loads button){border-radius:6px;border:none;background:var(--ps-accent);color:#fff}
  #encDlg .ps-on[data-psbtn="sharp"] :is(.enc-load,.hs-btn,.enc-loads a,.enc-loads button){border-radius:0;border:2px solid var(--ps-accent);background:var(--e-card);color:var(--e-ink);box-shadow:3px 3px 0 var(--ps-accent)}
  #encDlg .ps-on[data-psbtn="outline"] :is(.enc-load,.hs-btn,.enc-loads a,.enc-loads button){border-radius:var(--ps-radius);border:1px solid var(--ps-accent);background:transparent;color:var(--ps-accent)}
  #encDlg .ps-on[data-psbtn="glossy"] :is(.enc-load,.hs-btn,.enc-loads a,.enc-loads button){border-radius:999px;border:1px solid rgba(255,255,255,.8);color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.35);
    background:linear-gradient(180deg,rgba(255,255,255,.75) 0%,rgba(255,255,255,.2) 48%,rgba(0,0,0,0) 52%),var(--ps-accent);box-shadow:0 2px 6px rgba(0,0,0,.2),inset 0 -2px 6px rgba(255,255,255,.35)}
  /* the editor */
  #psPanel{position:fixed;top:0;right:0;bottom:0;width:min(380px,100vw);z-index:60;background:#14172b;color:#e9e6f6;font:13.5px/1.4 system-ui,sans-serif;
    box-shadow:-10px 0 30px rgba(0,0,0,.4);display:flex;flex-direction:column}
  #psPanel header{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #2d3256}
  #psPanel header b{font-size:15px;flex:1}
  #psPanel .ps-body{overflow:auto;padding:4px 14px 30px;flex:1}
  #psPanel details{border-bottom:1px solid #262a4a;padding:6px 0}
  #psPanel summary{cursor:pointer;font-weight:700;padding:6px 0;color:#f0d283}
  #psPanel label{display:grid;grid-template-columns:118px 1fr;align-items:center;gap:8px;margin:6px 0}
  #psPanel label>span{color:#b9b5d6}
  #psPanel input[type=color]{width:100%;height:28px;border:1px solid #3a3f66;border-radius:6px;background:none;padding:0 2px}
  #psPanel :is(select,input[type=text],input[type=url],textarea){width:100%;box-sizing:border-box;font:inherit;color:#e9e6f6;background:#1d2140;border:1px solid #3a3f66;border-radius:6px;padding:5px 7px}
  #psPanel textarea{min-height:120px;font-family:ui-monospace,Consolas,monospace;font-size:12px}
  #psPanel input[type=range]{width:100%}
  #psPanel .ps-b{font:inherit;font-weight:600;padding:6px 10px;border-radius:7px;border:1px solid #3a3f66;background:#232848;color:#e9e6f6;cursor:pointer}
  #psPanel .ps-b:hover{border-color:#f0d283}
  #psPanel .ps-row{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  #psPanel .ps-presets{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}
  #psPanel .ps-presets button{font:inherit;font-size:12.5px;padding:8px 6px;border-radius:8px;border:1px solid #3a3f66;color:#fff;cursor:pointer;text-shadow:0 1px 2px rgba(0,0,0,.6)}
  #psPanel .ps-hint{font-size:12px;color:#9c98bd;margin:4px 0}
  @media (max-width:860px){#psPanel{top:auto;height:62vh;width:100vw;border-radius:14px 14px 0 0}}
  `));

  /* ---------- putting a style on her page ---------- */
  let cur=null;   /* {main,body,girl,mo} */
  function clear(){if(!cur)return;const m=cur.main;if(cur.mo)cur.mo.disconnect();m.classList.remove("ps-on");
    ["background-image","background-size","background-repeat","background-position","background-color"].forEach(p=>m.style.removeProperty(p));
    [...m.style].filter(p=>p.startsWith("--")).forEach(p=>m.style.removeProperty(p));delete m.dataset.ps;delete m.dataset.psbtn;delete m.dataset.psbanner;delete m.dataset.psbody;delete m.dataset.pspanel;cur=null}
  async function apply(body,g,st){
    const main=body.parentElement;if(!main)return;
    if(cur&&cur.main!==main)clear();
    if(!st){if(cur&&cur.girl===g)clear();body.querySelectorAll(".ps-css,.ps-font").forEach(x=>x.remove());return}
    loadFont(st.fBody);loadFont(st.fHead);
    if(st.font&&(st.fBody==="(uploaded)"||st.fHead==="(uploaded)")&&!document.fonts.check(`12px 'PS-${g}'`)){
      const b=await fget(g+":font");if(!b&&st.fontUrl)try{const ff=new FontFace("PS-"+g,`url("${st.fontUrl}")`);await ff.load();document.fonts.add(ff)}catch(e){console.warn("[pagestyle] font",e)}
      if(b)try{const ff=new FontFace("PS-"+g,await b.arrayBuffer());await ff.load();document.fonts.add(ff)}catch(e){console.warn("[pagestyle] font",e)}}
    const v=await cssVars(g,st);
    if(!main.contains(body))return;   /* she left the page while the pictures loaded */
    Object.entries(v).forEach(([k,x])=>main.style.setProperty(k,x));
    main.classList.add("ps-on");main.dataset.ps=g;main.dataset.psbtn=st.btn;main.dataset.psbanner=st.banner;if(st.fBody)main.dataset.psbody="1";else delete main.dataset.psbody;if(st.panel)main.dataset.pspanel="1";else delete main.dataset.pspanel;
    const bn=body.querySelector(".enc-banner");if(bn){if(v["--ps-banner"]&&st.banner!=="house")bn.dataset.psb="1";else delete bn.dataset.psb}
    body.querySelectorAll(".ps-css").forEach(x=>x.remove());
    if(st.css&&st.css.trim())body.append(E("style",{class:"ps-css"},`@scope (#encDlg .ps-on[data-ps="${g}"]) {\n${st.css.replace(/<\/style/gi,"")}\n}`));
    const mo=new MutationObserver(()=>{if(!main.contains(body))clear()});mo.observe(main,{childList:true});
    cur={main,body,girl:g,mo}}
  /* where her style comes from: "local" (this browser, not canon yet), "canon" (everyone), or "" (none) */
  const source=g=>all()[g]?"local":CANON()[g]?"canon":"";
  /* a girl's style as a package: her settings with her pictures and font inside. The same package goes with a girl a user
     submits; node ev/pagestyle.js install <file> puts it in her girl file, and the next build makes it canon. */
  const dataURL=b=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(b)});
  async function pack(g,st){const files={},o={};
    for(const sl of ["bg","banner","font"]){let b=st[sl==="font"?"font":sl+"Img"]?await fget(g+":"+sl):null;
      const u=st[sl==="font"?"fontUrl":sl+"Url"];if(!b&&u&&!/^https?:/.test(u))try{b=await (await fetch(u)).blob()}catch(e){}
      if(b)files[sl]=await dataURL(b)}
    Object.keys(st).forEach(k=>{if(st[k]!==DEF[k]&&!["canon","bgImg","bannerImg","fontUrl"].includes(k)&&!((k==="bgUrl"&&files.bg)||(k==="bannerUrl"&&files.banner)))o[k]=st[k]});
    return {style:o,files,fontName:st.font||""}}
  /* every change made in this browser, ready for canon: styles and Keeper picks, in one file */
  async function canonBundle(){const styles={};for(const g of Object.keys(all()))styles[g]=await pack(g,get(g));
    let keepers={};try{keepers=JSON.parse(localStorage.getItem("everspire.keepers")||"{}")||{}}catch(e){}
    const n=Object.keys(styles).length+Object.keys(keepers).length;if(!n)return 0;
    const blob=new Blob([JSON.stringify({format:"everspire-canon",v:1,made:new Date().toISOString(),styles,keepers},null,1)],{type:"application/json"});
    const a=E("a",{href:URL.createObjectURL(blob),download:"everspire_canon_changes.json"});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);return n}
  /* 3.51: put a package (from a submission) in place as this browser's style for her: settings, pictures, font */
  async function importPack(g,pk){if(!pk||!pk.style)return;for(const sl of ["bg","banner","font"]){const u=(pk.files||{})[sl];const b=u?await (await fetch(u)).blob():null;await fput(g+":"+sl,b);forget(g+":"+sl)}
    put(g,Object.assign({},DEF,pk.style,(pk.files||{}).bg?{bgImg:"1"}:{},(pk.files||{}).banner?{bannerImg:"1"}:{},(pk.files||{}).font?{font:pk.fontName||"font"}:{}))}
  async function removeLocal(g){for(const sl of ["bg","banner","font"]){await fput(g+":"+sl,null);forget(g+":"+sl)}put(g,null)}
  ENC.pageStyle={DEF,PRESETS,get,apply,clear,source,pack,canonBundle,importPack,removeLocal,localKeys:()=>Object.keys(all()),
    has:g=>!!get(g),
    edit:g=>openEditor(g)};

  const bh=ENC.buildHouse;
  ENC.buildHouse=function(el,h){bh.apply(this,arguments);const st=get(h);
    if(st)apply(el,h,st).catch(e=>console.warn("[pagestyle]",e));else if(cur)clear()};

  /* ---------- the editor ---------- */
  function openEditor(g){
    const dlg=document.getElementById("encDlg");if(!dlg)return;
    const old=document.getElementById("psPanel");if(old)old.remove();
    let st=Object.assign({},DEF,get(g)||{});delete st.canon;
    const status=E("p",{class:"ps-hint"});
    const stat=()=>{const s0=source(g);status.style.color=s0==="local"?"#f0d283":"#9fd8a8";
      /* the owner's word is canon (she asks Claude, or sends the file); a user's style becomes canon by review */
      const owner=ACAD.canon&&ACAD.canon.edition==="admin";
      status.textContent=s0==="local"?(owner?"Saved in this browser. It is listed in My Everspire: send it to canon from there, or tell Claude."
          :"Saved in this browser and listed in My Everspire. It becomes canon, for everyone, when you submit it there and it is approved.")
        :s0==="canon"?"Canon: everyone sees this style.":"She has no page style yet."};
    let t=0;const live=()=>{if(!put(g,st))note.textContent="This browser's storage is full: the style could not be saved.";stat();
      clearTimeout(t);t=setTimeout(()=>{const b=dlg.querySelector(".enc-body");if(b)apply(b,g,st).catch(e=>console.warn(e))},120)};
    const set=(k,val)=>{st[k]=val;st.preset="";live()};
    const F={};
    const color=(k,lab)=>{const i=E("input",{type:"color",value:/^#[0-9a-f]{6}$/i.test(st[k])?st[k]:"#000000",oninput:()=>set(k,i.value)});F[k]=i;return E("label",null,E("span",null,lab),i)};
    const range=(k,lab,min,max,step,unit)=>{const out=E("small",null,st[k]+(unit||""));const i=E("input",{type:"range",min,max,step:step||1,value:st[k],oninput:()=>{out.textContent=i.value+(unit||"");set(k,+i.value)}});F[k]=i;
      return E("label",null,E("span",null,lab," ",out),i)};
    const sel=(k,lab,opts)=>{const i=E("select",{onchange:()=>set(k,i.value)},opts.map(o=>{const [v,n]=Array.isArray(o)?o:[o,o];return E("option",{value:v,selected:st[k]===v},n)}));F[k]=i;return E("label",null,E("span",null,lab),i)};
    const chk=(k,lab)=>{const i=E("input",{type:"checkbox",checked:!!st[k],onchange:()=>set(k,i.checked)});F[k]=i;return E("label",null,E("span",null,lab),i)};
    const txt=(k,lab,ph)=>{const i=E("input",{type:"url",value:st[k]||"",placeholder:ph||"",onchange:()=>set(k,i.value.trim())});F[k]=i;return E("label",null,E("span",null,lab),i)};
    const upload=(slot,flag,lab,accept)=>{const inp=E("input",{type:"file",accept:accept||"image/*",style:{display:"none"},onchange:async()=>{const f=inp.files[0];if(!f)return;
        try{const blob=slot==="font"?f:await shrink(f);await fput(g+":"+slot,blob);forget(g+":"+slot);Object.keys(BL).forEach(k=>delete BL[k]);st[flag]=slot==="font"?f.name:"1";
          if(slot==="font"){if(st.fBody==="")st.fBody="(uploaded)";if(st.fHead==="")st.fHead="(uploaded)"}
          if(slot==="banner")st.banner="image";
          st.preset="";live();redraw()}
        catch(e){note.textContent="That file could not be used: "+e.message}}});
      return E("div",{class:"ps-row"},E("button",{type:"button",class:"ps-b",onclick:()=>inp.click()},st[flag]?"Replace "+lab:"Upload "+lab),
        st[flag]?E("button",{type:"button",class:"ps-b",onclick:async()=>{await fput(g+":"+slot,null);forget(g+":"+slot);st[flag]="";live();redraw()}},"Remove"):null,inp)};
    const fonts=[["","Encyclopedia default"],...Object.keys(SYS),...Object.keys(GF),["(uploaded)","Your uploaded font"]];
    const note=E("p",{class:"ps-hint"});
    const panel=E("aside",{id:"psPanel","aria-label":"Style "+HN(g)+"'s page"});
    const inner=E("div",{class:"ps-body"});
    function redraw(){inner.textContent="";
      const pr=E("div",{class:"ps-presets"},Object.entries(PRESETS).map(([n,p])=>E("button",{type:"button",title:"Start from "+n,
        style:{background:p.bgType==="gradient"?`linear-gradient(${p.bgAngle||160}deg,${[p.bgG1,p.bgG2,p.bgG3].filter(Boolean).join(",")})`:p.bgColor,borderColor:p.border,color:p.heading||p.text,textShadow:"none",fontWeight:"700"},
        onclick:()=>{const keep={bgImg:st.bgImg,bannerImg:st.bannerImg,font:st.font,css:st.css};st=Object.assign({},DEF,p,keep,{preset:n});live();redraw()}},n)));
      inner.append(
        E("p",{class:"ps-hint"},"Everything here changes only ",E("b",null,HN(g)),"'s page. Changes show as you make them."),
        (stat(),status),
        E("details",{open:true},E("summary",null,"Start from a style"),pr),
        E("details",{open:true},E("summary",null,"Background"),
          sel("bgType","Fill",[["color","One colour"],["gradient","Gradient"]]),
          st.bgType==="gradient"?[color("bgG1","Colour 1"),color("bgG2","Colour 2"),E("label",null,E("span",null,"Colour 3"),E("div",{class:"ps-row",style:{margin:0}},
            (()=>{const i=E("input",{type:"color",value:st.bgG3||st.bgG2||"#ffffff",oninput:()=>set("bgG3",i.value)});return i})(),
            E("button",{type:"button",class:"ps-b",onclick:()=>{set("bgG3","");redraw()}},"None"))),range("bgAngle","Angle",0,360,5,"°")]:color("bgColor","Colour"),
          E("p",{class:"ps-hint"},"A picture of your own:"),upload("bg","bgImg","picture"),txt("bgUrl","Or a link","https://…"),
          sel("bgFit","Picture fit",[["cover","Fill the page"],["contain","Whole picture"],["tile","Tile it"]]),
          sel("bgPos","Picture anchor",[["center","Centre"],["top","Top"],["bottom","Bottom"],["left","Left"],["right","Right"]]),
          range("bgImgOpacity","Picture strength",0,100,1,"%"),range("bgImgBlur","Picture blur",0,30,1,"px"),
          sel("overlay","Pattern",[["none","None"],["bubbles","Bubbles"],["waves","Waves"],["laurels","Laurels"],["feathers","Feathers"],["stitches","Baseball stitches"],["brick","Brick"],["shell","Shell"],["paws","Paw prints"],["sparkles","Sparkles"],["stars","Stars"],["hearts","Hearts"],["dots","Dots"],["grid","Grid"],["stripes","Stripes"],["scanlines","Scanlines"],["grain","Paper grain"]]),
          color("overlayColor","Pattern colour"),range("overlayOpacity","Pattern strength",0,100,1,"%")),
        E("details",null,E("summary",null,"Colours"),color("text","Text"),color("muted","Quiet text"),color("heading","Headings"),color("link","Links"),color("accent","Accent")),
        E("details",null,E("summary",null,"Cards and borders"),color("card","Card colour"),range("cardAlpha","Card opacity",0,100,1,"%"),range("blur","Frosted glass",0,30,1,"px"),
          chk("sheen","Glossy sheen"),chk("panel","Card behind the main text"),color("border","Border colour"),range("bw","Border width",0,10,1,"px"),
          sel("bs","Border style",[["solid","Solid"],["dashed","Dashed"],["dotted","Dotted"],["double","Double"],["groove","Groove"],["ridge","Ridge"],["inset","Inset"],["outset","Outset"],["none","None"]]),
          range("radius","Corner rounding",0,40,1,"px"),sel("shadow","Shadow",[["none","None"],["soft","Soft"],["lifted","Lifted"],["hard","Hard offset"],["inset","Pressed in"],["glow","Glow"]]),color("glow","Glow colour")),
        E("details",null,E("summary",null,"Text and fonts"),sel("fHead","Heading font",fonts),sel("fBody","Body font",fonts),
          E("p",{class:"ps-hint"},"Upload a font file (.ttf, .otf, .woff, .woff2):"),upload("font","font","font",".ttf,.otf,.woff,.woff2,font/*"),
          range("fScale","Size",80,140,1,"%"),range("letter","Letter spacing",-5,20,1,""),
          sel("hCase","Heading case",[["none","As written"],["upper","CAPITALS"],["small-caps","Small caps"]]),chk("hItalic","Italic headings"),
          sel("tShadow","Heading shadow",[["none","None"],["soft","Soft"],["glow","Glow"],["hard","Hard"]])),
        E("details",null,E("summary",null,"Buttons and banner"),sel("btn","Buttons",[["default","As the Encyclopedia"],["glossy","Glossy"],["pill","Pill"],["flat","Flat"],["sharp","Sharp"],["outline","Outline"]]),
          sel("banner","Banner",[["house","Her group's colours"],["theme","Two colours of mine"],["image","A picture"],["hidden","Hide it"]]),
          color("bannerC1","Banner colour 1"),color("bannerC2","Banner colour 2"),color("bannerInk","Banner text"),
          upload("banner","bannerImg","banner picture"),txt("bannerUrl","Or a link","https://…")),
        E("details",null,E("summary",null,"Your own CSS"),E("p",{class:"ps-hint"},"For anything the controls above can't do. It applies to her page only. Her page's parts: .enc-banner, .hs-bar, .enc-card, .enc-member, .enc-h, .enc-p, .enc-side."),
          (()=>{const i=E("textarea",{spellcheck:false,placeholder:".enc-card { transform: rotate(-1deg) }",onchange:()=>set("css",i.value)});i.value=st.css||"";return i})()),
        E("details",null,E("summary",null,"Save, share and reset"),
          E("div",{class:"ps-row"},
            ACAD.submit&&ACAD.submit.hub?E("button",{type:"button",class:"ps-b",title:"Everything you've made or changed, and where you submit it",onclick:()=>{panel.remove();ACAD.submit.hub()}},"Open My Everspire"):null,
            CANON()[g]&&all()[g]?E("button",{type:"button",class:"ps-b",onclick:()=>{put(g,null);st=Object.assign({},DEF,get(g)||{});delete st.canon;const b=dlg.querySelector(".enc-body");apply(b,g,get(g));redraw()}},"Back to the canon style"):null,
            E("button",{type:"button",class:"ps-b",onclick:exportStyle},"Export to a file"),
            E("button",{type:"button",class:"ps-b",onclick:()=>imp.click()},"Import a file"),
            E("button",{type:"button",class:"ps-b",onclick:async()=>{if(!confirm("Clear "+HN(g)+"'s page style in this browser?"))return;for(const s of ["bg","banner","font"]){await fput(g+":"+s,null);forget(g+":"+s)}
              put(g,null);st=Object.assign({},DEF,get(g)||{});const b=dlg.querySelector(".enc-body");apply(b,g,get(g));redraw()}},"Reset")),
          E("label",null,E("span",null,"Copy from"),(()=>{const others=Object.keys(Object.assign({},CANON(),all())).filter(x=>x!==g);
            const s=E("select",{onchange:async()=>{const o=s.value;if(!o)return;const src=get(o);if(!src)return;
              for(const sl of ["bg","banner","font"]){const b=await fget(o+":"+sl);await fput(g+":"+sl,b||null);forget(g+":"+sl)}
              st=Object.assign({},src);delete st.canon;live();redraw()}},E("option",{value:""},others.length?"Another girl's style…":"No other styles yet"),others.map(x=>E("option",{value:x},HN(x))));return s})())),
        note)}
    const imp=E("input",{type:"file",accept:".json,application/json",style:{display:"none"},onchange:async()=>{const f=imp.files[0];if(!f)return;
      try{const d=JSON.parse(await f.text());if(!d||d.format!=="everspire-pagestyle")throw new Error("not a page style file");
        for(const [sl,url] of Object.entries(d.files||{})){const b=url?await (await fetch(url)).blob():null;await fput(g+":"+sl,b);forget(g+":"+sl)}
        st=Object.assign({},DEF,d.style||{},d.files&&d.files.font?{font:d.fontName||"font"}:{},d.files&&d.files.bg?{bgImg:"1"}:{},d.files&&d.files.banner?{bannerImg:"1"}:{});live();redraw();note.textContent="Imported."}catch(e){note.textContent="That file could not be imported: "+e.message}}});
    async function exportStyle(){const p=await pack(g,st);
      const blob=new Blob([JSON.stringify(Object.assign({format:"everspire-pagestyle",v:1,girl:g},p),null,1)],{type:"application/json"});
      const a=E("a",{href:URL.createObjectURL(blob),download:g+"_page_style.json"});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
    panel.append(E("header",null,E("b",null,"Style ",HN(g),"'s page"),E("button",{type:"button",class:"ps-b",onclick:()=>panel.remove()},"Done")),inner,imp);
    redraw();dlg.append(panel);
    panel.addEventListener("keydown",ev=>{if(ev.key==="Escape"){ev.stopPropagation();ev.preventDefault();panel.remove()}});
    /* the panel closes when she leaves the page */
    const main=(dlg.querySelector(".enc-body")||{}).parentElement;
    if(main){const mo=new MutationObserver(()=>{if(!main.querySelector(`.hs-bar[data-girl="${g}"]`)){panel.remove();mo.disconnect()}});mo.observe(main,{childList:true})}}
})();
