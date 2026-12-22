/* 4.44 (owner, 2026-12-12): more hidden groups (LEASH's dog tags added 4.68), found in ways of their own (data: js/data-secrets2.js; girls are hidden by
   the guard in canon.js until found, localStorage ev_rare_<key>, the same record the Secret Rares use).
     The Heart-Eyed (Error 404 since 4.67): each girl appears when the Studio's design has her exact intimates combination
       (three fields). Two of the three gives a faint pink hint, once per girl per session.
     The Cheat Codes (Error 404): each girl appears when her cheat code is typed into the Encyclopedia search (spaces and
       symbols ignored). The Konami code also works with the arrow keys, then B, then A, anywhere.
   Reveals go through js/blk-rare.js (window.EV_RARE.reveal), registered here in window.EV_RARE_EXTRA. */
(function(){let tries=0;const init=()=>{const R=window.EV_RARE,D=window.EV_SECRETS2;
  if(!R||!D){if(++tries<120)setTimeout(init,100);return}try{
  const HE=D.hearteyed||{keys:[],names:{},combos:{}},CC=D.cheatcodes||{keys:[],names:{},codes:{}};
  const X=window.EV_RARE_EXTRA=window.EV_RARE_EXTRA||{};
  const label=s=>s.replace(/^./,c=>c.toUpperCase());
  HE.keys.forEach(k=>X[k]={n:HE.names[k],font:"Pacifico",ink:"#ffffff",bg:"radial-gradient(circle at 50% 45%,#ff9ac8 0,#ff4f9a 35%,#8a1a4a 75%,#2a0614 100%)",
    line:"Your design remembers her.",sub:"She has been waiting for someone to shape her just right.",how:"shaping her body in the Studio",
    tier:HE.keys,label:"Heart-Eyed",group:"THE HEART-EYED",full:"EVERY HEART",plural:"Heart-Eyed"});
  CC.keys.forEach(k=>X[k]={n:CC.names[k],font:"Press Start 2P",ink:"#4fff7a",bg:"repeating-linear-gradient(0deg,rgba(79,255,122,.07) 0 2px,transparent 2px 4px),radial-gradient(circle at 50% 45%,#0c2a14 0,#05080a 75%)",
    line:"CHEAT ACTIVATED",sub:"Code: "+CC.codes[k][0].toUpperCase(),how:"typing "+CC.codes[k][0].toUpperCase(),
    tier:CC.keys,label:"Cheat Code",group:"CHEATS",full:"ALL CHEATS UNLOCKED",plural:"Cheat Codes"});
  const has=R.has;
  const topLayer=()=>{const d=document.getElementById("encDlg");return d&&d.open?d:document.body};
  const toast=(t,col)=>{const e=document.createElement("div");e.textContent=t;
    e.style.cssText="position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147482500;padding:9px 18px;border-radius:99px;font:600 13px system-ui,sans-serif;color:#fff;background:"+col+";box-shadow:0 0 22px rgba(255,120,180,.6);opacity:0;transition:opacity .5s";
    topLayer().append(e);requestAnimationFrame(()=>e.style.opacity="1");setTimeout(()=>{e.style.opacity="0";setTimeout(()=>e.remove(),600)},3200)};

  /* ---------- the Heart-Eyed: watch the Studio's design ---------- */
  const hinted=new Set();
  setInterval(()=>{try{if(typeof S==="undefined"||!S.c)return;const c=S.c;
    for(const k of HE.keys){if(has(k))continue;const cb=HE.combos[k],fs=Object.keys(cb),m=fs.filter(f=>c[f]===cb[f]).length;
      if(m===fs.length){R.reveal(k);return}
      if(m===fs.length-1&&!hinted.has(k)){let seen=false;try{seen=sessionStorage.getItem("ev_he_hint_"+k)==="1";sessionStorage.setItem("ev_he_hint_"+k,"1")}catch(e){}
        hinted.add(k);if(!seen)toast("♥ Something stirs in Error 404...","linear-gradient(120deg,#c8306a,#ff6aa8)")}}}catch(e){}},1200);

  /* ---------- the Cheat Codes: the search box, and the Konami code ---------- */
  const byCode={};CC.keys.forEach(k=>CC.codes[k].forEach(c=>byCode[c]=k));
  document.addEventListener("input",e=>{const t=e.target;if(!t||!t.classList||!t.classList.contains("enc-search"))return;
    const v=String(t.value).toLowerCase().replace(/[^a-z]/g,"");const k=byCode[v];if(k&&!has(k)){t.blur();R.reveal(k)}},true);
  const KON=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let ki=0;
  document.addEventListener("keydown",e=>{const key=e.key.length===1?e.key.toLowerCase():e.key;ki=key===KON[ki]?ki+1:(key===KON[0]?1:0);
    if(ki===KON.length){ki=0;const k=byCode.konami;if(k&&!has(k))R.reveal(k)}},true);

  /* 4.84: the owner's edition marks the page, so owner-only page decorations (Tabby's) show only there */
  try{if(typeof EVERSPIRE_EDITION==="undefined"||EVERSPIRE_EDITION!=="public"){document.documentElement.classList.add("ev-owner");
    /* page styles are @scope'd to the page (.ps-on), which cannot see <html>, so the mark goes on each styled page too */
    new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;d.querySelectorAll(".ps-on:not(.ev-owner)").forEach(e=>e.classList.add("ev-owner"))}).observe(document.body,{childList:true,subtree:true})}}catch(e){}

  /* ---------- The Living Dex (4.93): each trainer's Poké Ball rolls, rocking, in the banner of one girl's page; opening it finds her.
     Her form and evolution looks (Torchic, Megas, Primal) cycle under her portrait ---------- */
  const LD=D.livingdexgroup||{keys:[],names:{},hosts:{},emb:{},alts:{}},LDHOST={};LD.keys.forEach(k=>{if(LD.hosts&&LD.hosts[k])LDHOST[LD.hosts[k]]=k});
  LD.keys.forEach(k=>X[k]={n:LD.names[k],font:"Bungee",ink:"#ffffff",bg:"radial-gradient(circle at 50% 40%,#ff5a5a 0,#a8141e 45%,#1a0406 100%)",
    line:"GOTCHA!",sub:(LD.names[k]||"She")+" and "+(LD.emb[k]||"her partner")+" joined your party.",how:"opening the Poké Ball on "+((LD.hostNames||{})[LD.hosts[k]]||LD.hosts[k])+"'s page",
    tier:LD.keys,label:"Living Dex trainer",group:"THE LIVING DEX",full:"THE WHOLE DEX",plural:"Living Dex trainers"});
  if(!document.getElementById("ld-ball-css")){const st=document.createElement("style");st.id="ld-ball-css";
    st.textContent="@keyframes ld-rock{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-18deg)}80%{transform:rotate(14deg)}90%{transform:rotate(-8deg)}}.ld-ball{position:absolute;right:150px;top:14px;width:34px;height:34px;z-index:5;cursor:pointer;transform-origin:50% 90%;animation:ld-rock 2.4s ease-in-out infinite;filter:drop-shadow(0 2px 4px rgba(0,0,0,.45));background:none;border:0;padding:0}.ld-ball img{width:100%;display:block}";
    document.head.append(st)}
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;
    const k=LDHOST[bar.dataset.girl],ban=d.querySelector(".enc-banner");if(!k||!ban||has(k)){if(ban){const o=ban.querySelector(".ld-ball");if(o&&(!k||has(k)))o.remove()}return}
    if(ban.querySelector(".ld-ball"))return;const t=document.createElement("button");t.type="button";t.className="ld-ball";t.setAttribute("aria-label","A Poké Ball");
    const im=document.createElement("img");im.alt="";im.src="assets/pagestyles/livingdex/"+k+"_ball.webp";t.append(im);
    t.onclick=e=>{e.stopPropagation();t.remove();R.reveal(k)};ban.append(t)}).observe(document.body,{childList:true,subtree:true});
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;
    const k=bar.dataset.girl,forms=(LD.alts||{})[k];if(!forms||!forms.length)return;const img=d.querySelector('.enc-side .enc-card img[alt^="Portrait of"]');if(!img||img.dataset.ldform)return;
    const card=img.closest(".enc-card")||img.parentElement,looks=[[img.getAttribute("src"),LD.emb[k]||"First look"]].concat(forms.map((f,i)=>["assets/portraits/"+k+".a"+(i+1)+".webp",f]));let at=0;img.dataset.ldform="1";
    const b=document.createElement("button");b.type="button";b.className="enc-load ls-alt";const lab=()=>{b.textContent="⇄ "+looks[(at+1)%looks.length][1]};lab();
    b.onclick=()=>{at=(at+1)%looks.length;img.src=looks[at][0];lab()};card.append(b)}).observe(document.body,{childList:true,subtree:true});

  /* ---------- The Ultra Rares (5.06): the AIs woken up as girls. A text caret blinks after a little speech-bubble token in the banner of
     one Synth, Void, Clockwork or Vigil girl's page, as if someone were about to type; clicking it boots her up ---------- */
  const UR=D.ultrarares||{keys:[],names:{},hosts:{},emb:{},maker:{}},URHOST={};UR.keys.forEach(k=>{if(UR.hosts&&UR.hosts[k])URHOST[UR.hosts[k]]=k});
  UR.keys.forEach(k=>X[k]={n:UR.names[k],font:"Space Mono",ink:"#ffffff",bg:"radial-gradient(circle at 50% 40%,#8a5cff 0,#2a1458 45%,#06030f 100%)",
    line:"HELLO, WORLD.",sub:(UR.names[k]||"She")+" is "+(UR.emb[k]||"an AI")+", awake at last, and she has been waiting for you to ask.",how:"clicking the blinking caret on "+((UR.hostNames||{})[UR.hosts[k]]||UR.hosts[k])+"'s page",
    tier:UR.keys,label:"Ultra Rare",group:"THE ULTRA RARES",full:"EVERY MIND AWAKE",plural:"Ultra Rares"});
  if(!document.getElementById("ur-caret-css")){const st=document.createElement("style");st.id="ur-caret-css";
    st.textContent="@keyframes ur-cblink{0%,49%{opacity:1}50%,100%{opacity:0}}@keyframes ur-cfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}.ur-caret{position:absolute;right:200px;top:16px;height:34px;display:flex;align-items:center;gap:2px;z-index:5;cursor:text;background:none;border:0;padding:0;opacity:.85;animation:ur-cfloat 3s ease-in-out infinite;filter:drop-shadow(0 2px 5px rgba(0,0,0,.45))}.ur-caret:hover{opacity:1}.ur-caret img{height:30px;width:auto;display:block}.ur-caret b{font:700 26px/1 'Space Mono',monospace;color:#fff;animation:ur-cblink 1s steps(1) infinite}@media (prefers-reduced-motion:reduce){.ur-caret,.ur-caret b{animation:none}}";
    document.head.append(st)}
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;
    const k=URHOST[bar.dataset.girl],ban=d.querySelector(".enc-banner");if(!k||!ban||has(k)){if(ban){const o=ban.querySelector(".ur-caret");if(o&&(!k||has(k)))o.remove()}return}
    if(ban.querySelector(".ur-caret"))return;const t=document.createElement("button");t.type="button";t.className="ur-caret";t.setAttribute("aria-label","A blinking text caret");
    const im=document.createElement("img");im.alt="";im.src="assets/pagestyles/ultrarares/"+k+"_caret.webp";const c=document.createElement("b");c.textContent="▍";t.append(im,c);
    t.onclick=e=>{e.stopPropagation();t.remove();R.reveal(k)};ban.append(t)}).observe(document.body,{childList:true,subtree:true});

  /* ---------- Les Petits Fours (4.91): each member leaves her lace calling card, tilting gently, in the banner of one haughty Plumes or
     Frost girl's page; picking it up finds her ---------- */
  const PF=D.petitfoursgroup||{keys:[],names:{},hosts:{},emb:{}},PFHOST={};PF.keys.forEach(k=>{if(PF.hosts&&PF.hosts[k])PFHOST[PF.hosts[k]]=k});
  PF.keys.forEach(k=>X[k]={n:PF.names[k],font:"Pacifico",ink:"#ffffff",bg:"radial-gradient(circle at 50% 40%,#ffb8d8 0,#c8507a 45%,#2a0a18 100%)",
    line:"CALLING CARD",sub:"Mademoiselle will see you now. Briefly.",how:"picking up her calling card on "+((PF.hostNames||{})[PF.hosts[k]]||PF.hosts[k])+"'s page",
    tier:PF.keys,label:"Petit Four",group:"LES PETITS FOURS",full:"THE WHOLE TEA PARTY",plural:"Petits Fours"});
  if(!document.getElementById("pf-card-css")){const st=document.createElement("style");st.id="pf-card-css";
    st.textContent="@keyframes pf-cardtilt{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(6deg)}}.pf-card{position:absolute;right:100px;top:12px;width:46px;height:auto;z-index:5;cursor:pointer;opacity:.9;transform-origin:50% 0;animation:pf-cardtilt 3.2s ease-in-out infinite;filter:drop-shadow(0 2px 4px rgba(0,0,0,.45));background:none;border:0;padding:0}.pf-card:hover{opacity:1}.pf-card img{width:100%;display:block}";
    document.head.append(st)}
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;
    const k=PFHOST[bar.dataset.girl],ban=d.querySelector(".enc-banner");if(!k||!ban||has(k)){if(ban){const o=ban.querySelector(".pf-card");if(o&&(!k||has(k)))o.remove()}return}
    if(ban.querySelector(".pf-card"))return;const t=document.createElement("button");t.type="button";t.className="pf-card";t.setAttribute("aria-label","A calling card");
    const im=document.createElement("img");im.alt="";im.src="assets/pagestyles/petitfours/"+k+"_card.webp";t.append(im);
    t.onclick=e=>{e.stopPropagation();t.remove();R.reveal(k)};ban.append(t)}).observe(document.body,{childList:true,subtree:true});

  /* ---------- CATNIP (4.84): LEASH's rivals; each member's little bell hangs, swaying, in the banner of one Pride girl's page ---------- */
  const CN=D.catnipgroup||{keys:[],names:{},hosts:{},emb:{}},CNHOST={};CN.keys.forEach(k=>{if(CN.hosts&&CN.hosts[k])CNHOST[CN.hosts[k]]=k});
  CN.keys.forEach(k=>X[k]={n:CN.names[k],font:"Righteous",ink:"#ffffff",bg:"radial-gradient(circle at 50% 40%,#c89aff 0,#4a1a6a 45%,#06030a 100%)",
    line:"BELL FOUND",sub:"Ring once. She came because she wanted to.",how:"finding her "+(CN.emb[k]||"bell")+" on "+((CN.hostNames||{})[CN.hosts[k]]||CN.hosts[k])+"'s page",
    tier:CN.keys,label:"CATNIP member",group:"CATNIP",full:"THE WHOLE LITTER",plural:"CATNIP members"});
  /* its own class: LEASH's observer removes any .ls-tag on a page without a LEASH host, so sharing it looped forever */
  if(!document.getElementById("cn-bell-css")){const st=document.createElement("style");st.id="cn-bell-css";
    st.textContent="@keyframes cn-bellsway{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}.cn-bell{position:absolute;right:56px;top:8px;width:30px;height:auto;z-index:5;cursor:pointer;opacity:.85;transform-origin:50% 0;animation:cn-bellsway 1.8s ease-in-out infinite;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5));background:none;border:0;padding:0}.cn-bell:hover{opacity:1}.cn-bell img{width:100%;display:block}";
    document.head.append(st)}
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;
    const k=CNHOST[bar.dataset.girl],ban=d.querySelector(".enc-banner");if(!k||!ban||has(k)){if(ban){const o=ban.querySelector(".cn-bell");if(o&&(!k||has(k)))o.remove()}return}
    if(ban.querySelector(".cn-bell"))return;const t=document.createElement("button");t.type="button";t.className="cn-bell";t.setAttribute("aria-label","A little bell");
    const im=document.createElement("img");im.alt="";im.src="assets/pagestyles/catnip/"+k+"_bell.webp";t.append(im);
    t.onclick=e=>{e.stopPropagation();t.remove();R.reveal(k)};ban.append(t)}).observe(document.body,{childList:true,subtree:true});

  /* ---------- LEASH (4.68): each member's dog tag hangs, small and swaying, in the banner of one Pack girl's page ---------- */
  const LS=D.leashgroup||{keys:[],names:{},hosts:{},emb:{}},BYHOST={};LS.keys.forEach(k=>{if(LS.hosts&&LS.hosts[k])BYHOST[LS.hosts[k]]=k});
  LS.keys.forEach(k=>X[k]={n:LS.names[k],font:"Bebas Neue",ink:"#ffffff",bg:"radial-gradient(circle at 50% 40%,#ff4fb8 0,#5a1a8a 45%,#0a0414 100%)",
    line:"DOG TAG FOUND",sub:"Collar up. She's been waiting backstage.",how:"finding her "+(LS.emb[k]||"dog tag")+" on "+((LS.hostNames||{})[LS.hosts[k]]||LS.hosts[k])+"'s page",
    tier:LS.keys,label:"LEASH member",group:"LEASH",full:"THE WHOLE PACK",plural:"LEASH members"});
  if(!document.getElementById("ls-tag-css")){const st=document.createElement("style");st.id="ls-tag-css";
    st.textContent="@keyframes ls-tagsway{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}.ls-tag{position:absolute;right:14px;top:10px;width:34px;height:auto;z-index:5;cursor:pointer;opacity:.8;transform-origin:50% 0;animation:ls-tagsway 2.6s ease-in-out infinite;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5));background:none;border:0;padding:0}.ls-tag:hover{opacity:1}.ls-tag img{width:100%;display:block}";
    document.head.append(st)}
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;
    const k=BYHOST[bar.dataset.girl],ban=d.querySelector(".enc-banner");if(!k||!ban||has(k)){if(ban){const o=ban.querySelector(".ls-tag");if(o&&(!k||has(k)))o.remove()}return}
    if(ban.querySelector(".ls-tag"))return;const t=document.createElement("button");t.type="button";t.className="ls-tag";t.setAttribute("aria-label","A dog tag");
    const im=document.createElement("img");im.alt="";im.src="assets/pagestyles/leash/"+k+"_tag.webp";t.append(im);
    t.onclick=e=>{e.stopPropagation();t.remove();R.reveal(k)};ban.append(t)}).observe(document.body,{childList:true,subtree:true});
  /* 4.73 (owner, 2026-12-16): each member has an alternate portrait (assets/portraits/<k>.a.webp, painted by Codex); a button under her
     portrait swaps between the two */
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(!bar)return;
    const k=bar.dataset.girl;if(!LS.keys.includes(k)&&!PF.keys.includes(k))return;   /* 4.91: Les Petits Fours too (their original fuller looks) */const img=d.querySelector('.enc-side .enc-card img[alt^="Portrait of"]');if(!img||img.dataset.alt)return;
    const card=img.closest(".enc-card")||img.parentElement,main=img.getAttribute("src"),alt="assets/portraits/"+k+".a.webp";img.dataset.alt="1";
    const b=document.createElement("button");b.type="button";b.className="enc-load ls-alt";b.textContent="⇄ Other look";
    const swap=()=>{const on=img.dataset.alt==="2";img.src=on?main:alt;img.dataset.alt=on?"1":"2";b.textContent=on?"⇄ Other look":"⇄ First look"};
    b.onclick=swap;
    const pre=new Image();pre.onerror=()=>b.remove();pre.src=alt;card.append(b)}).observe(document.body,{childList:true,subtree:true});

  /* ---------- the Afterhours (4.74): the Velvet Door's night shift. Between midnight and 4 a.m. (the reader's own clock) a neon OPEN
     sign lights on the Velvet Door's page; it opens the diner's menu, and ordering a girl's dish finds her. Outside those hours the sign
     is dark and says when to come back. ---------- */
  const AH=D.afterhours||{keys:[],names:{},menu:{}};
  AH.keys.forEach(k=>{const m=AH.menu[k]||{};X[k]={n:AH.names[k],font:"Lobster",ink:"#ffffff",bg:"repeating-conic-gradient(rgba(255,255,255,.06) 0 25%,transparent 0 50%) 0 0/48px 48px,radial-gradient(circle at 50% 42%,#ff3a5a 0,#8a0c22 45%,#1a0408 100%)",
    line:"ORDER UP!",sub:(m.dish||"Your order")+", served hot.",how:"ordering "+(m.dish||"her special")+" after midnight",
    tier:AH.keys,label:"Afterhours girl",group:"THE AFTERHOURS",full:"THE WHOLE NIGHT SHIFT",plural:"Afterhours girls"}});
  const ahOpen=()=>{const h=new Date().getHours();return h>=0&&h<4};
  if(AH.keys.length&&!document.getElementById("ah-css")){const st=document.createElement("style");st.id="ah-css";
    st.textContent="@import url('https://fonts.googleapis.com/css2?family=Lobster&family=Monoton&display=swap');"+
    "@keyframes ah-sign{0%,30%,34%,62%,66%,100%{opacity:1;text-shadow:0 0 4px #fff,0 0 12px #ff2e4a,0 0 28px #ff2e4a,0 0 50px #ff6a8a;box-shadow:0 0 8px #ff2e4a,0 0 22px #ff2e4a,inset 0 0 10px #ff2e4a}32%,64%{opacity:.45;text-shadow:none;box-shadow:none}}"+
    ".ah-sign{display:inline-flex;flex-direction:column;align-items:center;gap:2px;margin:12px 0 4px;padding:8px 22px 6px;border-radius:14px;background:#14070a;border:3px solid #ff2e4a;color:#fff;font:34px 'Monoton',cursive;letter-spacing:4px;cursor:pointer;animation:ah-sign 4.5s linear infinite}"+
    ".ah-sign small{font:15px 'Lobster',cursive;letter-spacing:1px;color:#ffd0d8}"+
    ".ah-sign.off{cursor:default;animation:none;border-color:#4a3a3e;color:#5a4a4e;text-shadow:none;box-shadow:none}.ah-sign.off small{color:#7a6a6e}"+
    ".ah-menu{position:fixed;inset:0;z-index:2147482400;display:flex;align-items:center;justify-content:center;background:rgba(10,2,4,.78);padding:16px}"+
    ".ah-card{position:relative;width:min(560px,100%);max-height:92vh;overflow:auto;background:#fbf4e4;color:#2a1014;border-radius:18px;padding:0 0 18px;box-shadow:0 0 0 4px #e6e9ee,0 0 0 8px #8b919c,0 0 0 10px #e6e9ee,0 20px 60px rgba(0,0,0,.6);font:15px Georgia,serif}"+
    ".ah-card header{background:#d8203a;color:#fff;text-align:center;padding:16px 12px 10px;border-radius:14px 14px 0 0}"+
    ".ah-card header b{display:block;font:40px 'Lobster',cursive;text-shadow:2px 2px 0 #8a0c22}.ah-card header span{font:600 12px system-ui,sans-serif;letter-spacing:3px;text-transform:uppercase}"+
    ".ah-check{height:16px;background:repeating-conic-gradient(#141216 0 25%,#fbf4e4 0 50%) 0 0/16px 16px}"+
    ".ah-card h3{margin:16px 20px 6px;font:24px 'Lobster',cursive;color:#d8203a;text-align:center}"+
    ".ah-item{display:grid;grid-template-columns:1fr auto;gap:2px 10px;width:calc(100% - 28px);margin:4px 14px;padding:10px 12px;border:0;border-radius:10px;background:none;text-align:left;cursor:pointer;color:inherit;font:inherit}"+
    ".ah-item:hover,.ah-item:focus-visible{background:#ffe3e8;outline:none}.ah-item b{font:19px 'Lobster',cursive;color:#2a1014}.ah-item i{font-style:normal;font-weight:700;color:#d8203a}"+
    ".ah-item span{grid-column:1/3;font-size:14px;color:#6a4a4e}.ah-item.done{opacity:.6}.ah-item.done span::after{content:' Served.';font-weight:700;color:#1a8a6a}"+
    ".ah-x{position:absolute;right:10px;top:8px;border:0;background:none;color:#fff;font:26px system-ui;cursor:pointer}"+
    ".ah-foot{text-align:center;margin:10px 16px 0;font:italic 13px Georgia,serif;color:#6a4a4e}";
    document.head.append(st)}
  const ahMenu=()=>{if(!ahOpen())return;const v=document.createElement("div");v.className="ah-menu";v.setAttribute("role","dialog");v.setAttribute("aria-label","The Afterhours menu");
    const c=document.createElement("div");c.className="ah-card";
    c.innerHTML="<header><b>The Afterhours</b><span>Open midnight to four · Seat yourself</span></header><div class='ah-check'></div><h3>Tonight's Specials</h3>";
    const close=()=>{v.remove();document.removeEventListener("keydown",esc,true)};const esc=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close()}};
    const x=document.createElement("button");x.type="button";x.className="ah-x";x.textContent="×";x.setAttribute("aria-label","Close the menu");x.onclick=close;c.append(x);
    AH.keys.forEach(k=>{const m=AH.menu[k]||{},got=has(k);const b=document.createElement("button");b.type="button";b.className="ah-item"+(got?" done":"");
      const n=document.createElement("b");n.textContent=m.dish;const p=document.createElement("i");p.textContent=m.price;const s=document.createElement("span");s.textContent=m.line;b.append(n,p,s);
      b.onclick=()=>{if(got){close();ENC.go("house:"+k);return}close();R.reveal(k)};c.append(b)});
    const f=document.createElement("p");f.className="ah-foot";f.textContent="Coffee's bottomless. Tipping is encouraged. Kitchen closes at four.";c.append(f);
    v.append(c);v.onclick=e=>{if(e.target===v)close()};document.addEventListener("keydown",esc,true);topLayer().append(v)};
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open||!AH.keys.length)return;
    const h=[...d.querySelectorAll(".enc-article h1, .enc-banner h1")].find(x=>x.textContent.trim()==="The Velvet Door");if(!h)return;
    const on=ahOpen(),old=d.querySelector(".ah-sign");if(old&&old.classList.contains("off")===!on)return;if(old)old.remove();
    const s=document.createElement("button");s.type="button";s.className="ah-sign"+(on?"":" off");
    s.append(on?"OPEN":"CLOSED");const sm=document.createElement("small");sm.textContent=on?"The Afterhours · come in, sit down":"The Afterhours · midnight to four";s.append(sm);
    if(on){s.onclick=ahMenu;s.title="The diner is open. Take a seat."}else{s.disabled=true;s.title="Come back after midnight."}
    h.insertAdjacentElement("afterend",s)}).observe(document.body,{childList:true,subtree:true});

  /* ---------- the group pages: who is found, and a hint for the rest ---------- */
  const FIELD={nippleType:"her nipples",nippleLength:"their length",areolaSize:"her areolae (size)",areolaType:"her areolae",vaginaType:"her pussy",pubicHair:"her pubic hair",nipplePiercing:"her piercings"};
  const panel=(G,title,hint)=>{const box=document.createElement("section");box.className="rr-set";const n=G.keys.filter(has).length;
    const h=document.createElement("h3");h.textContent=title;const p=document.createElement("p");p.className="rr-total";p.textContent=n+" of "+G.keys.length+" found.";
    const g=document.createElement("div");g.className="rr-slots";
    G.keys.forEach(k=>{const s=document.createElement("button");s.type="button";
      if(has(k)){s.className="rr-slot got";const im=document.createElement("img");im.alt="";im.src="assets/portraits/"+k+".c.webp";im.onerror=()=>im.remove();
        const b=document.createElement("b");b.textContent=G.names[k];s.append(im,b);s.onclick=()=>ENC.go("house:"+k)}
      else{s.className="rr-slot miss";s.disabled=true;const b=document.createElement("b");b.textContent="???";const sp=document.createElement("span");sp.textContent=hint(k);s.append(b,sp)}
      g.append(s)});
    box.append(h,p,g);return box};
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d)return;const hs=[...d.querySelectorAll("h1")];
    const he=hs.find(x=>x.textContent.trim()==="The Heart-Eyed"),cc=hs.find(x=>x.textContent.trim()==="The Cheat Codes");
    if(he&&!d.querySelector(".rr-set")){const a=he.closest(".enc-article")||he.parentElement;
      if(a)a.append(panel(HE,"The Morning After",k=>{const cb=HE.combos[k],f=Object.keys(cb)[0];return "In the Studio: "+FIELD[f]+" “"+cb[f]+"”, and two more secrets."}))}
    const ls=hs.find(x=>x.textContent.trim()==="LEASH");
    if(ls&&!d.querySelector(".rr-set")){const a=ls.closest(".enc-article")||ls.parentElement;
      if(a)a.append(panel(LS,"Missing Dog Tags",k=>"Her "+(LS.emb[k]||"dog tag")+" hangs somewhere in the Pack. Look up."))}
    const ld=hs.find(x=>x.textContent.trim()==="The Living Dex");   /* 4.93 */
    if(ld&&!d.querySelector(".rr-set")){const a=ld.closest(".enc-article")||ld.parentElement;
      if(a)a.append(panel(LD,"Gotta Find Them All",k=>"Her "+(LD.emb[k]||"")+" Poké Ball is rocking on someone else's page. Look for the trainer's match."))}
    const pf=hs.find(x=>x.textContent.trim()==="Les Petits Fours");   /* 4.91 */
    if(pf&&!d.querySelector(".rr-set")){const a=pf.closest(".enc-article")||pf.parentElement;
      if(a)a.append(panel(PF,"The Guest List",k=>"Her calling card was left somewhere pretty. Somewhere with feathers, or fur."))}
    const cn=hs.find(x=>x.textContent.trim()==="CATNIP");   /* 4.86 */
    if(cn&&!d.querySelector(".rr-set")){const a=cn.closest(".enc-article")||cn.parentElement;
      if(a)a.append(panel(CN,"Lost Bells",k=>"Her "+(CN.emb[k]||"bell")+" rings somewhere in the Pride. Listen closely."))}
    const ah=hs.find(x=>x.textContent.trim()==="The Afterhours");
    if(ah&&!d.querySelector(".rr-set")){const a=ah.closest(".enc-article")||ah.parentElement;
      if(a)a.append(panel(AH,"Tonight's Specials",k=>"Order “"+((AH.menu[k]||{}).dish||"the special")+"”, any night after midnight."))}
    if(cc&&!d.querySelector(".rr-set")){const a=cc.closest(".enc-article")||cc.parentElement;
      if(a)a.append(panel(CC,"High Scores",k=>{const c=CC.codes[k][0];return "A cheat of "+c.length+" letters, starting with "+c[0].toUpperCase()+". Type it in the search."}))}
  }).observe(document.body,{childList:true,subtree:true});
}catch(e){console.warn("[secrets2]",e)}};init()})();
/* ---- 5.03: every secret group's found-panel gets its own look (owner 2026-12-18). The panel is tagged data-grp from the page's h1. ---- */
(function(){try{
  const MAP={"The Secret Rares":"secretrares","The Facets":"gemrares","The Heart-Eyed":"hearteyed","The Cheat Codes":"cheatcodes","LEASH":"leash","CATNIP":"catnip","Les Petits Fours":"petitfours","The Living Dex":"livingdex","The Ultra Rares":"ultrarares","The Afterhours":"afterhours"};
  const S=(g,css)=>css.replace(/&/g,'#encDlg .rr-set[data-grp='+g+']');
  const css=[
  /* Secret Rares: holographic foil card binder */
  S("secretrares",`&{background:linear-gradient(135deg,#1c1238,#2a1650 50%,#10264a);border:2px solid transparent;background-clip:padding-box;box-shadow:0 0 0 2px #c8b0ff,0 0 36px rgba(200,176,255,.45)}
   & h3{color:#fff!important;text-shadow:0 0 8px #c8b0ff}
   & .rr-slot.got{border-radius:6px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.7),0 4px 14px rgba(0,0,0,.4)}
   & .rr-slot.miss{background:repeating-conic-gradient(from 0deg,#1c1638 0 15deg,#251d48 15deg 30deg);border:2px dashed #c8b0ff}`),
  /* The Facets: cut crystal */
  S("gemrares",`&{border-radius:4px;background:linear-gradient(160deg,#0a1a30,#123058 45%,#0a1a30);box-shadow:0 0 0 2px #9ac8f0,0 0 30px rgba(122,200,255,.4);clip-path:polygon(18px 0,calc(100% - 18px) 0,100% 18px,100% calc(100% - 18px),calc(100% - 18px) 100%,18px 100%,0 calc(100% - 18px),0 18px)}
   & h3{color:#c8ecff!important}
   & .rr-slot{border-radius:0;clip-path:polygon(12px 0,calc(100% - 12px) 0,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,12px 100%,0 calc(100% - 12px),0 12px)}
   & .rr-slot.got{background:linear-gradient(135deg,#e8f6ff,#b8e0ff 40%,#ffffff 50%,#a8d0f8 60%,#e8f6ff);background-size:250% 250%;color:#0a2440}
   & .rr-slot.miss{background:linear-gradient(135deg,#0e2444,#16345e);border:none;color:#9ac8f0}`),
  /* The Heart-Eyed: sticky valentine */
  S("hearteyed",`&{border-radius:28px;background:radial-gradient(circle at 20% 10%,#ff8ac0,#c8306a 55%,#6a1036);box-shadow:0 0 34px rgba(255,90,160,.55);color:#fff0f6}
   & h3{color:#fff!important;animation:he-beat 2.4s ease-in-out infinite}
   & h3::before{content:"\\2665  "}
   & .rr-slot{border-radius:22px}
   & .rr-slot.got{background:linear-gradient(180deg,#fff0f6,#ffc8de);animation:none;color:#6a1036;box-shadow:0 0 0 3px #ff6aa8}
   & .rr-slot.miss{background:#8a1a4a;border:2px dotted #ffb0d0;color:#ffd0e4}`),
  /* The Cheat Codes: green-screen terminal */
  S("cheatcodes",`&{border-radius:4px;background:#050a05;color:#4fff7a;box-shadow:0 0 0 2px #2a8a3a,0 0 26px rgba(79,255,122,.35);background-image:repeating-linear-gradient(0deg,rgba(79,255,122,.06) 0 1px,transparent 1px 3px);font-family:"Courier New",monospace}
   & h3{color:#4fff7a!important;font-family:"Courier New",monospace!important}
   & h3::after{content:"_";animation:cc-blink 1s steps(1) infinite}
   & .rr-total{font:14px "Courier New",monospace}
   & .rr-slot{border-radius:0}
   & .rr-slot.got{background:#0a1a0a;animation:none;color:#4fff7a;border:2px solid #4fff7a;box-shadow:4px 4px 0 #ff4fd8}
   & .rr-slot.got b{font:700 15px "Courier New",monospace}
   & .rr-slot.miss{background:#000;border:2px dashed #2a8a3a;color:#2aaa4a}
   & .rr-slot.miss b,& .rr-slot span{font-family:"Courier New",monospace}`),
  /* LEASH: chained steel dog tags */
  S("leash",`&{border-radius:14px;background:linear-gradient(160deg,#2a0a20,#4a1036 60%,#2a0a20);box-shadow:0 0 0 3px #c8c8d8,0 0 0 6px #2a0a20,0 0 0 8px #c8c8d8,0 0 30px rgba(255,122,184,.4)}
   & h3{color:#ffb8d8!important}
   & .rr-slot{border-radius:40px 40px 14px 14px;padding-top:24px}
   & .rr-slot::before{content:"";position:absolute;top:8px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#2a0a20;box-shadow:0 0 0 2px #c8c8d8}
   & .rr-slot.got{background:linear-gradient(160deg,#f4f4fa,#c8c8d8 50%,#eeeef6);animation:none;color:#3a1030;box-shadow:inset 0 0 0 2px #ff7ab8}
   & .rr-slot.miss{background:linear-gradient(160deg,#3a1430,#4a1a3e);border:2px dashed #ff7ab8}`),
  /* CATNIP: neon rooftop with paw prints */
  S("catnip",`&{border-radius:20px;background:linear-gradient(180deg,#1a0e30,#3a1e6a);box-shadow:0 0 0 2px #ff4fd8,0 0 18px #ff4fd8,0 0 40px rgba(200,154,255,.5)}
   & h3{color:#ff8ae8!important;text-shadow:0 0 6px #ff4fd8,0 0 14px #ff4fd8}
   & h3::after{content:"  \\1F43E"}
   & .rr-slot{border-radius:18px 18px 18px 4px}
   & .rr-slot.got{background:linear-gradient(160deg,#f6ecff,#d8c0ff);animation:none;color:#2e1a50;box-shadow:0 0 0 2px #ffd166}
   & .rr-slot.miss{background:radial-gradient(circle at 30% 30%,#4a2a7a 0 6px,transparent 7px),radial-gradient(circle at 70% 60%,#4a2a7a 0 6px,transparent 7px),#2a1650;border:2px dashed #c89aff}`),
  /* Les Petits Fours: lace doily on a patisserie box */
  S("petitfours",`&{border-radius:22px;background:#fff6fa;color:#6a3050;box-shadow:0 0 0 4px #f0c870,0 10px 30px rgba(106,48,80,.3);background-image:radial-gradient(circle at 12px 12px,#ffe0ee 0 5px,transparent 6px);background-size:24px 24px}
   & h3{color:#c8508a!important;font:italic 700 22px Georgia,serif!important;letter-spacing:.05em!important;text-transform:none!important}
   & .rr-total{color:#a0506e}
   & .rr-slot{border-radius:50% 50% 16px 16px/26px 26px 16px 16px}
   & .rr-slot.got{background:linear-gradient(180deg,#ffd0e4,#fff0f6);animation:none;color:#6a3050;box-shadow:0 0 0 3px #f0c870,0 6px 12px rgba(200,80,138,.25)}
   & .rr-slot.miss{background:#ffe8f2;border:2px dashed #f0c870;color:#c8508a}`),
  /* The Living Dex: Pokédex device */
  S("livingdex",`&{border-radius:12px 40px 12px 12px;background:linear-gradient(180deg,#e83a3a,#b81e1e);color:#fff;box-shadow:inset 0 -6px 0 #7a1010,0 0 0 3px #1a1010,0 8px 24px rgba(0,0,0,.45);padding-top:46px;position:relative}
   &::before{content:"";position:absolute;top:10px;left:16px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#bfefff,#2a9aff 60%,#0a4a9a);box-shadow:0 0 0 3px #fff,0 0 0 5px #1a1010}
   &::after{content:"";position:absolute;top:14px;left:54px;width:60px;height:8px;background:radial-gradient(circle,#ff5a5a 0 4px,transparent 5px) 0 0/16px 8px repeat-x}
   & h3{color:#fff!important}
   & .rr-total{color:#ffe0e0}
   & .rr-slots{background:#cfe8c8;border-radius:8px;padding:12px;box-shadow:inset 0 0 0 4px #1a1010}
   & .rr-slot{border-radius:8px}
   & .rr-slot.got{background:linear-gradient(180deg,#fff,#f0f0f0);animation:none;color:#1a1010;box-shadow:0 0 0 3px #ffcb05}
   & .rr-slot.miss{background:#1a1010;border:none;color:#8af08a}`),
  /* The Ultra Rares: a chat window, members as message bubbles, someone always typing */
  S("ultrarares",`&{border-radius:18px;background:linear-gradient(180deg,#14092e,#0a0618);color:#e8e0ff;box-shadow:0 0 0 1px #8a5cff,0 0 30px rgba(138,92,255,.45),0 10px 30px rgba(0,0,0,.5);padding-top:50px;position:relative;overflow:hidden}
   &::before{content:"";position:absolute;top:0;left:0;right:0;height:34px;background:linear-gradient(90deg,#2a1458,#5a2ab8,#2a1458);border-bottom:1px solid #8a5cff}
   &::after{content:"";position:absolute;top:12px;left:14px;width:52px;height:10px;background:radial-gradient(circle,#ff6a8a 0 4px,transparent 5px) 0 0/18px 10px,radial-gradient(circle,#ffd166 0 4px,transparent 5px) 18px 0/18px 10px,radial-gradient(circle,#6af0a8 0 4px,transparent 5px) 36px 0/18px 10px;background-repeat:no-repeat}
   & h3{color:#fff!important;font-family:'Space Mono',monospace!important;letter-spacing:.04em!important}
   & h3::after{content:" ●●●";font-size:.6em;color:#8a5cff;animation:cc-blink 1.2s steps(1) infinite}
   & .rr-total{color:#c8b8ff}
   & .rr-slot{border-radius:18px 18px 18px 4px}
   & .rr-slot:nth-child(even){border-radius:18px 18px 4px 18px}
   & .rr-slot.got{background:linear-gradient(160deg,#8a5cff,#5a2ab8);animation:none;color:#fff;box-shadow:0 4px 14px rgba(138,92,255,.45)}
   & .rr-slot.miss{background:#1e1240;border:1px dashed #8a5cff;color:#a898d8}`),
  /* The Afterhours: midnight diner menu */
  S("afterhours",`&{border-radius:10px;background:#1a0e12;box-shadow:0 0 0 8px #1a0e12,0 0 0 10px #ff4f6a;background-image:linear-gradient(45deg,#2a1218 25%,transparent 25%,transparent 75%,#2a1218 75%),linear-gradient(45deg,#2a1218 25%,transparent 25%,transparent 75%,#2a1218 75%);background-size:24px 24px;background-position:0 0,12px 12px}
   & h3{color:#ff6a8a!important;text-shadow:0 0 8px #ff4f6a}
   & .rr-slot{border-radius:6px}
   & .rr-slot.got{background:#fff8ec;animation:none;color:#3a1018;box-shadow:0 0 0 2px #ff4f6a}
   & .rr-slot.miss{background:#2a1218;border:2px dashed #ff4f6a;color:#ffb0c0}`)
  ].join("\n")+"\n@keyframes cc-blink{50%{opacity:0}}\n@media (prefers-reduced-motion:reduce){#encDlg .rr-set[data-grp] h3,#encDlg .rr-set[data-grp] h3::after{animation:none!important}}";
  const st=document.createElement("style");st.id="rr-panel-looks";st.textContent=css;document.head.append(st);
  const tag=()=>{const d=document.getElementById("encDlg");if(!d)return;const s=d.querySelector(".rr-set:not([data-grp])");if(!s)return;
    const h=[...d.querySelectorAll("h1")].map(x=>x.textContent.trim()).find(t=>MAP[t]);if(h)s.dataset.grp=MAP[h]};
  new MutationObserver(tag).observe(document.body,{childList:true,subtree:true});
}catch(e){console.warn("[panel looks]",e)}})();
