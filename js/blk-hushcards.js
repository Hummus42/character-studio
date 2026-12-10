/* 4.19 (owner, 2026-12-10): the Hush's desire cards. One holographic foil card per Hush girl (assets/cards/<key>.webp,
   drawn by Codex on one master frame: exp_work/hush/cards.py). Exists only once the Hush's word has been said.
   - "The Deck" page (hushdeck): every card, face down until you have opened that girl's page on this device
     (localStorage ev_hush_cards), with a count; a link to it sits on the Hush's group page.
   - Her own page shows her card (turned face up by the visit); click a card for a large view. */
(function(){try{
  try{if(localStorage.getItem("ev_hush")!=="1")return}catch(e){return}
  if(typeof ENC==="undefined"||!ENC.E||!ENC.page)return;
  const E=ENC.E,KEY="ev_hush_cards",GROUP="group:velvethush",PAGE="hushdeck";
  const ORDER=["knot","crop","kneel","spotlight","leash","gloss","blindfold","candle","lock","golden","mesmer","paddle","ink","mirror","milkmaid","gag","musk","feather","peep","brat","slick","curtsy"];
  const HAS=new Set(window.EV_HUSH_CARDS||ORDER);
  const DECK=ORDER.filter(k=>HAS.has(k)&&(ACAD.HOUSES||[]).includes(k));
  const src=k=>"assets/cards/"+k+".webp";
  const seen=()=>{try{return new Set(JSON.parse(localStorage.getItem(KEY)||"[]"))}catch(e){return new Set()}};
  const turn=k=>{const s=seen();if(s.has(k))return;s.add(k);try{localStorage.setItem(KEY,JSON.stringify([...s]))}catch(e){}};
  const css=`#encDlg .hc-deck{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;margin:16px 0 30px}
#encDlg .hc-card{all:unset;cursor:pointer;display:block;aspect-ratio:2/3;border-radius:10px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.45);transition:transform .15s}
#encDlg .hc-card:hover{transform:translateY(-3px) scale(1.02)}
#encDlg .hc-card img{width:100%;height:100%;object-fit:cover;display:block}
#encDlg .hc-back{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:#d9a84a;
  background:radial-gradient(circle at 50% 42%,#3a0a1a 0,#14060c 60%,#050204 100%);border:3px solid #8e6a24;box-sizing:border-box;font:italic 13px Georgia,serif}
#encDlg .hc-back b{font-size:40px;font-style:normal;line-height:1}
#encDlg .hc-count{font:italic 15px Georgia,serif;opacity:.8}
#encDlg .hc-side{margin:12px 0}
#encDlg .hc-side .hc-card{width:100%;max-width:260px;margin:0 auto}
.hc-view{position:fixed;inset:0;z-index:2147482000;background:rgba(5,2,4,.88);display:flex;align-items:center;justify-content:center;cursor:zoom-out}
.hc-view img{max-height:92vh;max-width:92vw;border-radius:16px;box-shadow:0 10px 60px rgba(0,0,0,.7)}`;
  document.head.append(Object.assign(document.createElement("style"),{textContent:css}));
  const view=k=>{const v=E("div",{class:"hc-view",role:"dialog","aria-label":"Card"},E("img",{src:src(k),alt:"Desire card"}));v.onclick=()=>v.remove();
    document.addEventListener("keydown",function f(e){if(e.key==="Escape"){v.remove();document.removeEventListener("keydown",f)}});document.body.append(v)};
  const face=k=>E("button",{type:"button",class:"hc-card","aria-label":"Card of "+(ENC.HN?ENC.HN(k):k),onclick:()=>view(k)},E("img",{src:src(k),alt:"",loading:"lazy",decoding:"async"}));
  const back=k=>E("button",{type:"button",class:"hc-card hc-back","aria-label":"A card still face down",onclick:()=>ENC.go("house:"+k)},E("b",null,"?"),E("span",null,"Face down"));
  ENC.page(PAGE,{title:"The Deck",short:"The Deck",sec:"groups",crumbs:["groups",GROUP],kind:"Deck",build:el=>{
    const s=seen(),n=DECK.filter(k=>s.has(k)).length;
    el.append(E("article",{class:"enc-article"},E("h1",null,"The Deck"),
      E("p",{class:"enc-lead"},"Every girl of the Hush has a card. A card turns face up once you have visited her. Click a face-down card to go and find her."),
      E("p",{class:"hc-count",style:{fontSize:"13px",opacity:".55"}},"The first six girls of the deck each keep a note. Read where their notes begin."),
      E("p",{class:"hc-count"},n+" of "+DECK.length+" cards turned"+(n===DECK.length?". The whole deck. The Velvet Door remembers.":"")),
      E("div",{class:"hc-deck"},DECK.map(k=>s.has(k)?face(k):back(k)))))}});
  /* her page: turn her card and show it under her portrait */
  const bh=ENC.buildHouse;
  if(bh)ENC.buildHouse=(el,h)=>{bh(el,h);try{if(!DECK.includes(h))return;turn(h);const side=el.querySelector(".enc-side");if(side&&!side.querySelector(".hc-side"))side.append(E("div",{class:"enc-card hc-side"},E("h4",null,"Her card"),face(h),E("p",{style:{textAlign:"center",margin:"6px 0 0"}},E("a",{href:"#",onclick:ev=>{ev.preventDefault();ENC.go(PAGE)}},"See the whole deck"))))}catch(e){console.warn("[hushcards]",e)}};
  /* a link to the deck on the Hush's page (its page is built inside part-18, so watch for it) */
  const addLink=()=>{const d=document.getElementById("encDlg");if(!d)return;const h=[...d.querySelectorAll("h1")].find(x=>x.textContent==="The Hush");
    if(!h)return;const a=h.closest(".enc-article")||h.parentElement;if(a&&!d.querySelector(".hc-link"))a.after(E("p",{class:"hc-link",style:{textAlign:"center",margin:"10px 0"}},E("a",{href:"#",onclick:ev=>{ev.preventDefault();ENC.go(PAGE)}},"♦ The Deck: the Hush's cards")))};
  new MutationObserver(addLink).observe(document.body,{childList:true,subtree:true});
}catch(e){console.warn("[hushcards]",e)}})();
