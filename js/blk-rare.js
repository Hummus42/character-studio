/* 4.29 (owner, 2026-12-11): the Secret Rares (and, 4.33, the Facets: see below). Four one-off girls hidden in the app, each the ultimate reward for finding
   her; canon.js leaves each out until she has been found on this device (localStorage ev_rare_<key>), and the group
   (secretrares) and its faction (Error 404) until the first one is. The four hiding places:
     Prism   the odd pixel: one magenta pixel on the Arctic Fox's head. Click it three times.
     Errata  the missing page: any address that does not exist (404.html at the site root finds her).
     Foil    the back of a desire card: a 23rd card at the end of the Deck that nobody dealt. Turn it over.
     Shiny   the randomizer: one Randomize in five hundred.
   Also here: each girl's reveal, her collector's certificate on her page, and the Set on the group's page. */
(function(){try{
  const K=["prismrare","erratarare","foilrare","shinyrare"],OPEN="ev_rare_open";
  const INFO={
    prismrare:{n:"Prism",how:"the odd pixel",hint:"A white fox has something in her fur that is not the right colour. Click it until it notices you.",font:"Press Start 2P",
      bg:"conic-gradient(from 0deg,#ff4fd8,#ffd84f,#4fff9a,#4fd8ff,#9a6aff,#ff4fd8)",ink:"#ffffff",line:"You clicked the odd pixel.",sub:"She has been waiting in that pixel for a very long time."},
    erratarare:{n:"Errata",how:"the missing page",hint:"She lives on a page that does not exist. Go somewhere on this site that is not there.",font:"Rubik Glitch",
      bg:"repeating-linear-gradient(180deg,rgba(47,244,255,.08) 0 2px,transparent 2px 4px),radial-gradient(ellipse at center,#14142a 0,#050509 70%)",ink:"#2ff4ff",line:"Page not found.",sub:"Unless you were looking for her."},
    foilrare:{n:"Foil",how:"the card nobody dealt",hint:"The Deck has one card more than it should. Turn over the one nobody dealt.",font:"Cinzel Decorative",
      bg:"linear-gradient(115deg,#fff3d6,#ffd0f4,#c8f4ff,#fff0b8,#ffd0f4)",ink:"#a8781a",line:"You pulled the Secret Rare.",sub:"Gem mint. Look, don't touch. Okay. Touch a little."},
    shinyrare:{n:"Shiny",how:"one roll in five hundred",hint:"One Randomize in five hundred. Keep rolling.",font:"Mochiy Pop One",
      bg:"radial-gradient(circle at 50% 45%,#ffffff 0,#fde6ff 35%,#dff4ff 65%,#e8fff2 100%)",ink:"#b05ad8",line:"Ting! A shiny!",sub:"One in five hundred. Do you know how lucky you are?"}};
  /* 4.33: the Facets, the second tier: found by visiting enough girls who wear her gem (js/data-gems.js) */
  const GEMS=window.EV_GEMS||{},GK=Object.keys(GEMS);
  const GSTYLE={adamantgem:["Adamant","Cinzel","#eaf6ff","radial-gradient(circle at 50% 45%,#ffffff 0,#cfe8ff 30%,#7aa8d8 65%,#1a2238 100%)"],
    sapphiregem:["Sapphire","Cinzel Decorative","#eef2ff","radial-gradient(circle at 50% 45%,#7a9aff 0,#2a4ad8 40%,#0a1240 100%)"],
    emeraldgem:["Emerald","Playfair Display","#effff6","radial-gradient(circle at 50% 45%,#6affb8 0,#1aa86a 40%,#06281a 100%)"],
    rubygem:["Ruby","Lobster","#fff0f2","radial-gradient(circle at 50% 45%,#ff8aa0 0,#e8284a 40%,#3a0614 100%)"],
    nacregem:["Nacre","Italiana","#5a3a4a","radial-gradient(circle at 50% 45%,#ffffff 0,#fbe8f2 40%,#e0d8f4 100%)"],
    opalgem:["Opal","Righteous","#f6f0ff","conic-gradient(from 0deg,#07070d,#1ad8c8,#07070d,#ff8a3a,#07070d,#7a3aff,#07070d)"],
    jadegem:["Jade","Noto Serif Display","#20302a","radial-gradient(circle at 50% 45%,#ffffff 0,#cdeedc 40%,#7ac8a0 100%)"],
    aquamarinegem:["Aquamarine","Pacifico","#0e3440","radial-gradient(circle at 50% 45%,#ffffff 0,#bff4f8 35%,#3ad0e0 100%)"]};
  GK.forEach(k=>{const g=GEMS[k],st=GSTYLE[k]||[k,"Georgia","#fff","#222"];
    INFO[k]={n:st[0],how:"visiting "+g.need+" girls who wear "+g.gem,hint:"Visit "+g.need+" different girls who wear "+g.gem+".",font:st[1],ink:st[2],bg:st[3],gem:1,
      line:"The "+g.gem+" looked back.",sub:g.need+" girls wore her stone, and you noticed every one."}});
  /* 4.37: draw over the Encyclopedia when it is open (a modal dialog sits in the top layer) */
  const topLayer=()=>{const d=document.getElementById("encDlg");return d&&d.open?d:document.body};
  const has=k=>{try{return localStorage.getItem("ev_rare_"+k)==="1"}catch(e){return false}};
  const found=()=>K.filter(has),gfound=()=>GK.filter(has);
  const font=f=>{if(document.querySelector('link[data-rare="'+f+'"]'))return;const l=document.createElement("link");l.rel="stylesheet";l.dataset.rare=f;
    l.href="https://fonts.googleapis.com/css2?family="+encodeURIComponent(f).replace(/%20/g,"+")+"&display=swap";document.head.append(l)};
  const css=document.createElement("style");css.textContent=`
@keyframes rr-spin{to{transform:rotate(360deg)}}
@keyframes rr-in{0%{opacity:0;transform:scale(.6);filter:blur(12px)}60%{opacity:1;transform:scale(1.06);filter:blur(0)}100%{transform:scale(1)}}
@keyframes rr-shine{0%{background-position:0% 50%}100%{background-position:300% 50%}}
@keyframes rr-float{0%{transform:translateY(0) scale(.4);opacity:0}20%{opacity:1}100%{transform:translateY(-110vh) scale(1.2);opacity:0}}
@keyframes rr-glitch{0%,100%{transform:none}20%{transform:translate(-4px,2px)}40%{transform:translate(4px,-2px)}60%{transform:translate(-2px,0)}}
.rr-veil{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:24px;overflow:hidden;opacity:0;transition:opacity .6s}
.rr-veil.on{opacity:1}
.rr-veil .rr-bg{position:absolute;inset:-50%;z-index:-1}
.rr-veil[data-k=prismrare] .rr-bg{animation:rr-spin 6s linear infinite;filter:saturate(1.3)}
.rr-veil[data-k=prismrare]::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(circle,rgba(10,8,28,.25),rgba(10,8,28,.85))}
.rr-veil .rr-kicker{font:600 13px/1.2 system-ui,sans-serif;letter-spacing:.4em;text-transform:uppercase;opacity:.85}
.rr-veil .rr-name{font-size:clamp(48px,11vw,120px);line-height:1;animation:rr-in 1.4s cubic-bezier(.2,.9,.2,1.2) both}
.rr-veil .rr-line{font:italic 400 22px/1.3 Georgia,serif;opacity:0;transition:opacity 1s .9s}
.rr-veil .rr-sub{font:400 15px/1.4 Georgia,serif;opacity:0;transition:opacity 1s 1.5s;max-width:560px}
.rr-veil.on .rr-line,.rr-veil.on .rr-sub{opacity:1}
.rr-veil .rr-count{font:700 12px system-ui,sans-serif;letter-spacing:.3em;padding:6px 14px;border-radius:99px;border:1px solid currentColor;opacity:0;transition:opacity 1s 2s}
.rr-veil.on .rr-count{opacity:.9}
.rr-veil[data-k=erratarare] .rr-name{animation:rr-in 1s both,rr-glitch .25s steps(2) 1.2s 6;text-shadow:-3px 0 #ff3fb8,3px 0 #2ff4ff}
.rr-veil[data-k=foilrare] .rr-bg{background-size:300% 300%!important;animation:rr-shine 5s linear infinite}
.rr-veil[data-k=foilrare] .rr-name{background:linear-gradient(90deg,#a8781a,#f8d878,#ff9ad8,#8ae8ff,#f8d878,#a8781a);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rr-in 1.4s both,rr-shine 4s linear infinite}
.rr-spark{position:absolute;bottom:-20px;font-size:22px;animation:rr-float 3.6s ease-out forwards;pointer-events:none}
#encDlg .rr-set{margin:18px 0 26px;padding:18px;border-radius:18px;background:linear-gradient(120deg,#1a1430,#2a1a48 40%,#0e2238);color:#f2efff;box-shadow:0 0 30px rgba(154,122,255,.35)}
#encDlg .rr-set h3{margin:0 0 4px;font:700 13px system-ui,sans-serif!important;letter-spacing:.3em;text-transform:uppercase;color:#c8b0ff!important}
#encDlg .rr-set .rr-total{font:italic 15px Georgia,serif;opacity:.85;margin:0 0 14px}
#encDlg .rr-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
#encDlg .rr-slot{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:6px;border-radius:12px;padding:10px;min-height:120px;position:relative;overflow:hidden}
#encDlg .rr-slot.got{background:linear-gradient(115deg,#ffd0f4,#c8f4ff,#fff0b8,#d8c8ff,#ffd0f4);background-size:300% 100%;animation:rr-shine 7s linear infinite;color:#2a1a3a}
#encDlg .rr-slot.got img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:top;border-radius:8px}
#encDlg .rr-slot.got b{font:700 16px Georgia,serif}
#encDlg .rr-slot.miss{cursor:default;background:repeating-linear-gradient(45deg,#1a1630 0 10px,#211c3c 10px 20px);border:1px dashed #6a5aa8;color:#b8b0e8}
#encDlg .rr-slot.miss b{font:700 28px Georgia,serif;opacity:.6}
#encDlg .rr-slot span{font:13px/1.35 Georgia,serif}
#encDlg .rr-full{margin-top:14px;text-align:center;font:italic 17px Georgia,serif;background:linear-gradient(90deg,#ffd0f4,#c8f4ff,#fff0b8,#ffd0f4);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rr-shine 5s linear infinite}
#encDlg .rr-cert{margin:12px 0;padding:14px;border-radius:14px;text-align:center;background:linear-gradient(115deg,#fff7e6,#ffe0f6,#e0f8ff,#fff4c8);background-size:300% 100%;animation:rr-shine 8s linear infinite;color:#3a2a3a;border:2px solid rgba(255,255,255,.8);box-shadow:0 4px 20px rgba(154,122,255,.3)}
#encDlg .rr-cert h4{margin:0 0 4px;font:700 11px system-ui,sans-serif!important;letter-spacing:.32em;text-transform:uppercase;color:#7a5aa8!important}
#encDlg .rr-cert b{display:block;font:700 22px Georgia,serif;margin:2px 0}
#encDlg .rr-cert span{display:block;font:13px/1.4 Georgia,serif;opacity:.85}
.rr-foil{all:unset;cursor:pointer;display:block;aspect-ratio:2/3;border-radius:10px;perspective:900px;position:relative}
.rr-foil .rr-in{position:absolute;inset:0;transition:transform 1.1s cubic-bezier(.3,.9,.3,1);transform-style:preserve-3d}
.rr-foil.flip .rr-in{transform:rotateY(180deg)}
.rr-foil .rr-face{position:absolute;inset:0;border-radius:10px;backface-visibility:hidden;overflow:hidden;box-shadow:0 4px 22px rgba(0,0,0,.5)}
.rr-foil .rr-back{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#fff;font:italic 13px Georgia,serif;
  background:linear-gradient(115deg,#d9a84a,#ff9ad8,#8ae8ff,#f8e878,#c8a8ff,#d9a84a);background-size:300% 300%;animation:rr-shine 4s linear infinite;border:3px solid #fff6d8;box-sizing:border-box;text-shadow:0 1px 3px rgba(0,0,0,.4)}
.rr-foil .rr-back b{font:700 40px Georgia,serif;line-height:1}
.rr-foil .rr-front{transform:rotateY(180deg);background:linear-gradient(115deg,#fff3d6,#ffd0f4,#c8f4ff,#fff0b8);background-size:300% 300%;animation:rr-shine 5s linear infinite;border:4px solid #e8c870;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:8px}
.rr-foil .rr-front img{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);object-fit:cover;object-position:top;border-radius:6px}
.rr-foil .rr-front i{position:relative;font:700 13px Georgia,serif;font-style:normal;color:#fff;background:rgba(120,80,20,.75);padding:3px 10px;border-radius:99px;letter-spacing:.1em}`;
  document.head.append(css);

  /* ---------- the reveal ---------- */
  function reveal(k,after){
    if(has(k))return;const X=(window.EV_RARE_EXTRA||{})[k];const I=INFO[k]||X;font(I.font);
    try{localStorage.setItem("ev_rare_"+k,"1");localStorage.setItem("ev_rare_"+k+"_at",new Date().toISOString().slice(0,10));sessionStorage.setItem(OPEN,k+(after?"|"+after:""))}catch(e){}
    const tier=X?X.tier:(I.gem?GK:K),n=tier.filter(has).length,T=tier.length;
    const v=document.createElement("div");v.className="rr-veil";v.dataset.k=k;v.setAttribute("role","alert");v.style.color=I.ink;
    const bg=document.createElement("div");bg.className="rr-bg";bg.style.background=I.bg;v.append(bg);
    const add=(c,t,f)=>{const d=document.createElement("div");d.className=c;d.textContent=t;if(f)d.style.fontFamily="'"+f+"',Georgia,serif";v.append(d);return d};
    add("rr-kicker",X?(n===1?"A "+X.label+" found":X.label+" "+n+" of "+T+" found"):I.gem?(n===1?"A Facet found":"Facet "+n+" of "+T+" found"):(n===1?"Secret Rare found":"Secret Rare "+n+" of 4 found"));
    add("rr-name",I.n,I.font);add("rr-line",I.line);add("rr-sub",I.sub);
    add("rr-count",X?(n===T?X.full:X.group+" // "+n+" / "+T):n===T?(I.gem?"EVERY FACET":"THE FULL SET"):(I.gem?"THE FACETS // ":"ERROR 404 // ")+n+" / "+T);
    if(k==="shinyrare"||k==="foilrare"||k==="prismrare"||I.gem||X)for(let i=0;i<46;i++){const s=document.createElement("span");s.className="rr-spark";s.textContent=["✦","✧","★","·"][i%4];
      s.style.left=(Math.random()*100)+"%";s.style.animationDelay=(Math.random()*2.2)+"s";s.style.color=["#ffd84a","#ff8ad8","#8ae8ff","#c8a8ff","#ffffff"][i%5];v.append(s)}
    topLayer().append(v);requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add("on")));
    setTimeout(()=>location.reload(),5200)}
  window.EV_RARE={reveal,has,found,K};

  /* after the reveal: her page (Shiny also lands in the Studio, wearing her) */
  let tries=0;
  const go=()=>{let o="";try{o=sessionStorage.getItem(OPEN)||""}catch(e){}if(!o)return;
    const [k,after]=o.split("|");if(!has(k))return;
    if(window.ENC&&ENC.go&&(ACAD.HOUSES||[]).includes(k)){try{sessionStorage.removeItem(OPEN)}catch(e){}
      if(after==="studio"&&ENC.load){try{ENC.load(k+"robes")}catch(e){}}
      setTimeout(()=>{try{if(ENC.open)ENC.open("house:"+k)}catch(e){}if(ENC.search)ENC.search("");ENC.go("house:"+k)},after==="studio"?400:0);return}
    if(++tries<60)setTimeout(go,250)};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(go,700));else setTimeout(go,700);

  /* ---------- 1. Prism: the odd pixel on the Arctic Fox ---------- */
  const ODD="#ff00ff";
  if(!has("prismrare")&&typeof ACAD!=="undefined"){
    const poke=(p,n)=>{if(!p||!p.r||p.r.length!==n||p.rarePoked)return;const used=new Set(p.r.join(""));const L=[..."!$%&*+=?@^~"].find(c=>!used.has(c));if(!L)return;
      const y0=Math.round(n*.28),y1=Math.round(n*.42),mid=Math.floor(n/2);
      for(let y=y0;y<=y1;y++){const row=p.r[y];for(const x of [mid-3,mid-4,mid+3,mid-2]){const ch=row[x];if(ch&&ch!=="."&&ch!=="o"&&ch!=="e"&&ch!=="w"&&ch!=="h"&&ch!=="k"){p.r=p.r.slice();p.r[y]=row.slice(0,x)+L+row.slice(x+1);p.c=Object.assign({},p.c,{[L]:ODD});p.rarePoked=1;return}}}};
    try{if(ACAD.PIXEL)poke(ACAD.PIXEL.arcticfox,32);if(ACAD.PIXEL16)poke(ACAD.PIXEL16.arcticfox,16)}catch(e){}
    const isOdd=img=>{try{const c=document.createElement("canvas"),w=img.naturalWidth,h=img.naturalHeight;if(!w||w>64)return false;c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(img,0,0);
      const d=x.getImageData(0,0,w,h).data;for(let i=0;i<d.length;i+=4)if(d[i]===255&&d[i+1]===0&&d[i+2]===255&&d[i+3]>200)return true}catch(e){}return false};
    let hits=0,last=0;
    document.addEventListener("click",e=>{const t=e.target;if(!t||t.tagName!=="IMG"||!t.classList.contains("pxhead"))return;if(has("prismrare")||!isOdd(t))return;
      const now=Date.now();hits=now-last<5000?hits+1:1;last=now;e.preventDefault();e.stopPropagation();
      t.style.transition="transform .2s,filter .2s";t.style.transform="scale("+(1+hits*.35)+")";t.style.filter="drop-shadow(0 0 "+(hits*4)+"px #ff00ff)";
      if(hits>=3)reveal("prismrare")},true)}

  /* ---------- 3. Foil: the card nobody dealt, at the end of the Deck ---------- */
  const foilCard=()=>{const b=document.createElement("button");b.type="button";b.className="rr-foil";b.setAttribute("aria-label",has("foilrare")?"Foil, the Secret Rare":"One card more than the deck should have");
    const inn=document.createElement("div");inn.className="rr-in";
    const back=document.createElement("div");back.className="rr-face rr-back";back.innerHTML="<b>★</b><span>Not dealt</span>";
    const front=document.createElement("div");front.className="rr-face rr-front";const im=document.createElement("img");im.alt="";im.src="assets/portraits/foilrare.c.webp";im.onerror=()=>{im.remove()};
    const lab=document.createElement("i");lab.textContent="SECRET RARE";front.append(im,lab);inn.append(back,front);b.append(inn);
    if(has("foilrare")){b.classList.add("flip");b.onclick=()=>ENC.go("house:foilrare")}
    else b.onclick=()=>{if(b.classList.contains("flip"))return;b.classList.add("flip");setTimeout(()=>reveal("foilrare"),1300)};
    return b};
  /* ---------- the Set on the group page, the certificate on her page ---------- */
  const setPanel=()=>{const f=found(),box=document.createElement("section");box.className="rr-set";
    const h=document.createElement("h3");h.textContent="The Set";const p=document.createElement("p");p.className="rr-total";
    p.textContent=f.length+" of 4 Secret Rares found"+(f.length<4?". The others are hiding somewhere in Everspire.":".");
    const g=document.createElement("div");g.className="rr-slots";
    K.forEach((k,i)=>{const s=document.createElement("button");s.type="button";
      if(has(k)){s.className="rr-slot got";const im=document.createElement("img");im.alt="";im.src="assets/portraits/"+k+".c.webp";im.onerror=()=>im.remove();
        const b=document.createElement("b");b.textContent=INFO[k].n;const sp=document.createElement("span");sp.textContent="Found through "+INFO[k].how;s.append(im,b,sp);s.onclick=()=>ENC.go("house:"+k)}
      else{s.className="rr-slot miss";s.disabled=true;const b=document.createElement("b");b.textContent="#"+(i+1)+" ???";const sp=document.createElement("span");sp.textContent=INFO[k].hint;s.append(b,sp)}
      g.append(s)});
    box.append(h,p,g);if(f.length===4){const full=document.createElement("p");full.className="rr-full";full.textContent="The full set. Nobody at Everspire has ever admitted to this. The Rares are yours.";box.append(full)}
    if(GK.length&&!gfound().length){const t=document.createElement("p");t.className="rr-total";t.style.margin="14px 0 0";t.textContent="A tier below the Rares, something glitters. Look closely at the girls who wear gems.";box.append(t)}
    return box};
  const watch=()=>{const d=document.getElementById("encDlg");if(!d)return;
    const deck=d.querySelector(".hc-deck");if(deck&&!deck.querySelector(".rr-foil"))deck.append(foilCard());
    const h=[...d.querySelectorAll("h1")].find(x=>x.textContent.trim()==="The Secret Rares");
    if(h&&!d.querySelector(".rr-set")){const a=h.closest(".enc-article")||h.parentElement;if(a)a.append(setPanel())}};
  new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});
  const cert=(el,h)=>{try{const X=(window.EV_RARE_EXTRA||{})[h];if(!(K.includes(h)||GK.includes(h)||X)||!has(h))return;const gem=GK.includes(h),tier=X?X.tier:gem?GK:K;const side=el.querySelector(".enc-side");if(!side)return;const old=el.querySelector(".rr-cert");if(old){if(old.dataset.k===h)return;old.remove()}
    let at="";try{at=localStorage.getItem("ev_rare_"+h+"_at")||""}catch(e){}
    const c=document.createElement("div");c.className="rr-cert";c.dataset.k=h;
    c.innerHTML="<h4>Collector's certificate</h4>";const b=document.createElement("b");b.textContent=(X?X.label+" #":gem?"Facet #":"Secret Rare #")+(tier.indexOf(h)+1)+" of "+tier.length;
    const s1=document.createElement("span");s1.textContent="Found through "+(INFO[h]||X).how+(at?" on "+at:"")+".";const s2=document.createElement("span");s2.textContent=tier.filter(has).length+" of "+tier.length+(X?" "+X.plural:gem?" Facets":"")+" in your set.";
    c.append(b,s1,s2);side.prepend(c)}catch(e){console.warn("[rare]",e)}};
  const certWatch=()=>{const d=document.getElementById("encDlg");if(!d)return;const p=d.querySelector("[data-ps]");
    /* 4.74: only on that girl's own page (data-ps can linger on the page frame after leaving her page) */
    const bar=d.querySelector(".hs-bar[data-girl]");if(p&&(!bar||bar.dataset.girl!==p.dataset.ps)){d.querySelectorAll(".rr-cert").forEach(x=>x.remove());return}
    if(p&&(K.includes(p.dataset.ps)||GK.includes(p.dataset.ps)||(window.EV_RARE_EXTRA||{})[p.dataset.ps]))cert(p,p.dataset.ps)};
  new MutationObserver(certWatch).observe(document.body,{childList:true,subtree:true});

  /* ---------- the Facets: visits, a glint when one counts, the panel on their page ---------- */
  const SEEN="ev_gem_seen";
  const seen=()=>{try{return new Set(JSON.parse(localStorage.getItem(SEEN)||"[]"))}catch(e){return new Set()}};
  const prog=k=>{const s=seen();return GEMS[k].girls.filter(x=>s.has(x)).length};
  const glint=(k,n)=>{if(!gfound().length)return;/* the glints start once the first Facet is found */
    const t=document.createElement("div");t.className="rr-glint";t.textContent="\u25C6 "+INFO[k].n+"  "+n+" / "+GEMS[k].need;
    t.style.cssText="position:fixed;right:18px;bottom:18px;z-index:2147482500;padding:8px 14px;border-radius:99px;font:600 13px system-ui,sans-serif;letter-spacing:.06em;color:#fff;background:linear-gradient(120deg,#2a1a48,#1a3a5a);box-shadow:0 0 18px rgba(154,200,255,.6);opacity:0;transition:opacity .4s";
    topLayer().append(t);requestAnimationFrame(()=>t.style.opacity="1");setTimeout(()=>{t.style.opacity="0";setTimeout(()=>t.remove(),500)},2600)};
  const visit=h=>{if(!h||!GK.length)return;const s=seen();if(s.has(h))return;s.add(h);try{localStorage.setItem(SEEN,JSON.stringify([...s]))}catch(e){}
    for(const k of GK){if(has(k)||!GEMS[k].girls.includes(h))continue;const n=prog(k);if(n>=GEMS[k].need){setTimeout(()=>reveal(k),900);return}glint(k,n)}};
  /* a girl's page carries her key on its header bar (.hs-bar[data-girl]); count it whenever one is shown */
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d||!d.open)return;const bar=d.querySelector(".hs-bar[data-girl]");if(bar)try{visit(bar.dataset.girl)}catch(e){}}).observe(document.body,{childList:true,subtree:true});
  const facetPanel=()=>{const box=document.createElement("section");box.className="rr-set";const n=gfound().length;
    const h=document.createElement("h3");h.textContent="The Facets";const p=document.createElement("p");p.className="rr-total";
    p.textContent=n+" of "+GK.length+" Facets found. Each hides in the girls who wear her stone.";
    const g=document.createElement("div");g.className="rr-slots";
    GK.forEach(k=>{const s=document.createElement("button");s.type="button";
      if(has(k)){s.className="rr-slot got";const im=document.createElement("img");im.alt="";im.src="assets/portraits/"+k+".c.webp";im.onerror=()=>im.remove();
        const b=document.createElement("b");b.textContent=INFO[k].n;const sp=document.createElement("span");sp.textContent="Found by "+INFO[k].how;s.append(im,b,sp);s.onclick=()=>ENC.go("house:"+k)}
      else{s.className="rr-slot miss";s.disabled=true;const b=document.createElement("b");b.textContent="\u25C6 "+GEMS[k].gem[0].toUpperCase()+GEMS[k].gem.slice(1);
        const sp=document.createElement("span");sp.textContent=prog(k)+" of "+GEMS[k].need+" girls who wear "+GEMS[k].gem+" visited.";s.append(b,sp)}
      g.append(s)});
    box.append(h,p,g);if(n===GK.length){const full=document.createElement("p");full.className="rr-full";full.textContent="Every Facet. The Vault is yours.";box.append(full)}
    return box};
  new MutationObserver(()=>{const d=document.getElementById("encDlg");if(!d)return;const h=[...d.querySelectorAll("h1")].find(x=>x.textContent.trim()==="The Facets");
    if(h&&!d.querySelector(".rr-set")){const a=h.closest(".enc-article")||h.parentElement;if(a)a.append(facetPanel())}}).observe(document.body,{childList:true,subtree:true});

  /* ---------- 4. Shiny: one Randomize in five hundred ---------- */
  document.addEventListener("click",e=>{const t=e.target&&e.target.closest&&e.target.closest("#randBtn");if(!t||has("shinyrare"))return;
    let odds=500;try{const o=+localStorage.getItem("ev_rare_odds");if(o>0)odds=o}catch(e){}
    if(Math.random()*odds<1)setTimeout(()=>reveal("shinyrare","studio"),120)},true);
}catch(e){console.warn("[rare]",e)}})();
