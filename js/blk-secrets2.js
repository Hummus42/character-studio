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
    const k=bar.dataset.girl;if(!LS.keys.includes(k))return;const img=d.querySelector('.enc-side .enc-card img[alt^="Portrait of"]');if(!img||img.dataset.alt)return;
    const card=img.closest(".enc-card")||img.parentElement,main=img.getAttribute("src"),alt="assets/portraits/"+k+".a.webp";img.dataset.alt="1";
    const b=document.createElement("button");b.type="button";b.className="enc-load ls-alt";b.textContent="⇄ Other look";
    const swap=()=>{const on=img.dataset.alt==="2";img.src=on?main:alt;img.dataset.alt=on?"1":"2";b.textContent=on?"⇄ Other look":"⇄ First look"};
    b.onclick=swap;
    const pre=new Image();pre.onerror=()=>b.remove();pre.src=alt;card.append(b)}).observe(document.body,{childList:true,subtree:true});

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
    if(cc&&!d.querySelector(".rr-set")){const a=cc.closest(".enc-article")||cc.parentElement;
      if(a)a.append(panel(CC,"High Scores",k=>{const c=CC.codes[k][0];return "A cheat of "+c.length+" letters, starting with "+c[0].toUpperCase()+". Type it in the search."}))}
  }).observe(document.body,{childList:true,subtree:true});
}catch(e){console.warn("[secrets2]",e)}};init()})();
