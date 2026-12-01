/* ---- The prompt engine (the outfit: what each piece says, its colours, what hides what). Moved here from the part files on 2026-12-01, unchanged (rework plan, section 16);
   later files may still wrap a function. Loads before part-01. ---- */
function parseOpt(field,value){
  const v=String(value||"").toLowerCase();let cls="";
  for(const [k,rx] of FABRIC_CLASSES)if(rx.test(v)){cls=k;break}
  return{kind:kindOf(field,value),cls,youth:Policy.isYouthText(value)};
}
function kindOf(field,value){const rules=KIND_RULES[field];if(!rules)return"";const v=value.toLowerCase();for(const [k,rx] of rules)if(rx.test(v))return k;return""}
function hexFor(name){return COLORS[(name||"").toLowerCase()]||COLORS[name]||""}
function rgbOf(hex){const n=parseInt((hex||"#888888").slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function colorDist(a,b){const x=rgbOf(a),y=rgbOf(b);const rm=(x[0]+y[0])/2;return Math.sqrt((2+rm/256)*(x[0]-y[0])**2+4*(x[1]-y[1])**2+(2+(255-rm)/256)*(x[2]-y[2])**2)}
function autoAccent(main){const m=String(main||"").toLowerCase();for(const k of ["accent","secondary","third","extra","primary"]){const v=S.pal[k];if(v&&String(v).toLowerCase()!==m)return{k,v}}return{k:"",v:""}}
function accentFor(f,it){if(!/\{c2\}/.test(it.v))return"";const c2=it.c2;if(c2==="-")return"";if(c2&&c2!=="auto")return rc(c2);return autoAccent(itemColor(f,it)).v}
function itemColor(field,it){
  if(!it)return"";const c=it.c==null?"auto":it.c;
  if(c==="-")return"";
  if(COLOR_RX.test(it.v))return"";
  if(c==="auto"){const slot=ROLE_AUTO[field];return slot?(S.pal[slot]||""):""}
  return rc(c);
}
function fillC2(t,col){const c=rc(col||"");if(!c)return t.replace(/\{c2\}/g,"contrast");return t.replace(/\b(a|an) \{c2\}/gi,(m,a)=>anA(c)+" "+c).replace(/\{c2\}/g,c)}
function fillItem(v,c,c2){const inline=/\{c\}/.test(v);let t=v;if(inline){t=c?t.replace(/\b(a|an) \{c\}/gi,()=>anA(c)+" "+c).replace(/\{c\}/g,c):t.replace(/\{c\}-and-/g,"").replace(/\{c\}-?\s?/g,"")}return{t:fillC2(t,c2).replace(/\s{2,}/g," ").trim(),inline}}
function fillD(v,col){if(!v)return"";const c=rc(col||"");if(!c)return skinTok(v,"");return v.replace(/\b(a|an) \{c\}/gi,()=>anA(c)+" "+c).replace(/\{c\}/g,c)}
function dcolFor(o,f){const v=(o.dcol||{})[f];if(v==="-")return"";if(v&&v!=="auto")return rc(v);return autoAccent("").v}
function outfitState(o){
  /* decides what is actually shown, and why things are dropped */
  const it=o.items,bf=activeBodyForm(),noLegs=!!(bf&&bf.noLegs)||(bf&&bf.dropLegs)||fullBeast();
  const drop={},why={};
  const dropIt=(f,msg,fix)=>{if(it[f]&&CK.auto){drop[f]=true;note("info",msg+" Left out of the prompt.",fix)}else if(it[f]){note("warn",msg+" Kept as you set it.",fix)}};
  const rm=f=>({label:`Remove ${OUT_LABEL[f].toLowerCase()}`,fn:()=>mut(()=>{delete cur().items[f]})});
  if(noLegs){["legwear"].forEach(f=>it[f]&&dropIt(f,`${OUT_LABEL[f]} “${it[f].v}” doesn’t fit a body with no legs.`,rm(f)));
    if(it.bottom&&/pants|shorts|midi|skirt/.test("")){}
    if(it.bottom){const k=parseOpt("bottom",it.bottom.v).kind;if(k==="pants"||k==="shorts")dropIt("bottom",`Bottom “${it.bottom.v}” needs legs.`,rm("bottom"))}}
  const isDress=!!(it.top&&parseOpt("top",it.top.v).kind==="dress");
  if(isDress&&it.bottom)dropIt("bottom",`“${it.top.v}” already covers the lower body, so “${it.bottom.v}” isn’t needed.`,rm("bottom"));
  const topShown=it.top&&!drop.top,botShown=it.bottom&&!drop.bottom;
  if(it.bra||it.panties){
    const braHidden=!!(topShown||it.corset),panHidden=!!botShown||(isDress&&!!topShown);
    if(it.bra&&braHidden&&!o.showUnder)dropIt("bra","Bra is covered by the top or corset layer.",{label:"Show underwear",fn:()=>mut(()=>{cur().showUnder=true})});
    if(it.panties&&panHidden&&!o.showUnder)dropIt("panties","Panties are covered by the bottom.",{label:"Show underwear",fn:()=>mut(()=>{cur().showUnder=true})});
    if(o.showUnder&&((it.bra&&braHidden)||(it.panties&&panHidden)))note("info","Underwear is set to show under covering clothes, so the generator may draw the clothes as see-through.");
  }
  if(it.corset&&it.top&&parseOpt("top",it.top.v).kind==="corset")note("warn",`Corset layer and “${it.top.v}” are both corset-style, so they may merge into one garment.`,rm("corset"));
  if(it.headwear&&(traitValue("earStyle")||traitValue("hornStyle"))&&parseOpt("headwear",it.headwear.v).kind==="beret")note("info",`“${it.headwear.v}” sits on top of the ${traitValue("earStyle")||traitValue("hornStyle")}. Mention how they fit in your notes if the generator hides them.`);
  const wingsOn=!!traitValue("wingStyle");
  if(wingsOn&&it.outerwear&&/coat|jacket|blazer|trench|bomber|puffer|robe|cape/.test(it.outerwear.v.toLowerCase()))note("warn",`Wings plus “${it.outerwear.v}” often clip. Consider a shrug, vest, or open-back piece.`,rm("outerwear"));
  return{drop,noLegs};
}
function garmentPhrases(fields,o,st){
  const out=[];
  fields.forEach(f=>{const it=o.items[f];if(!it||st.drop[f])return;const c=itemColor(f,it),fi=fillItem(it.v,c,accentFor(f,it)),base=(c&&!fi.inline)?`${c} ${fi.t}`:fi.t;let w=it.w||"";
    if(f==="wristAccessory"&&!/\bover\b/.test(w)){const g=o.items.gloves;if(g&&!st.drop.gloves&&parseOpt("gloves",g.v).kind==="long")w=(w?w+" ":"")+"worn over the gloves"}
    out.push(w?withArticle(base)+" "+w:base)});
  return out;
}
function outfitLayers(){
  const o=cur(),st=outfitState(o),L={garments:"",accessories:"",underwear:"",details:""};LAST={drop:st.drop,noLegs:st.noLegs};
  const gp=garmentPhrases(["top","corset","bottom","legwear","outerwear"],o,st);
  const ap=garmentPhrases(OUT_GROUPS[1].fields.filter(f=>f!=="heldItem"),o,st),up=garmentPhrases(["bra","panties"],o,st),hp=garmentPhrases(["heldItem"],o,st);
  if(CK.compact){L.garments=gp.join(", ");L.accessories=ap.join(", ");L.underwear=up.join(", ")}
  else{
    if(gp.length)L.garments=`She wears ${joinNatural(gp.map(withArticle))}.`;
    if(ap.length)L.accessories=gp.length?`She also wears ${joinNatural(ap.map(withArticle))}.`:`She wears ${joinNatural(ap.map(withArticle))}.`;
    if(up.length)L.underwear=`Her underwear is ${joinNatural(up.map(withArticle))}.`;
    if(hp.length)L.accessories=(L.accessories?L.accessories+" ":"")+`She holds ${joinNatural(hp.map(withArticle))}.`;
  }
  if(hp.length&&CK.compact)L.accessories=[L.accessories].concat(hp).filter(Boolean).join(", ");
  const d=OUT_GROUPS[3].fields.map(f=>fillD(o.details[f],dcolFor(o,f))).filter(Boolean);
  if(d.length)L.details=CK.compact?d.join(", "):`The outfit has ${joinNatural(d)}.`;
  /* youth guard */
  return L;
}
function coverageHolds(){
  const o=cur(),it=o.items,st=outfitState(o),drop=st.drop||{};
  const nm=f=>(it[f]&&!drop[f])?it[f].v:"";
  const top=nm("top"),bot=nm("bottom"),out=nm("outerwear");
  const isDress=!!(top&&parseOpt("top",top).kind==="dress");
  let lowName=bot||(isDress?top:"");let legSrc="skirt";
  let legs="";
  if(lowName&&!COV_OPEN.test(lowName)){if(COV_FLOOR.test(lowName))legs="full";else if(COV_MID.test(lowName))legs="mid"}
  if(legs!=="full"&&out&&COV_FLOOR.test(out)&&!COV_OPEN.test(out)&&!COV_BARE.test(out)){legs="full";lowName=out;legSrc="gown"}   /* a floor-length gown or coat over a shorter skirt still covers the legs */
  const sleeved=n=>n&&COV_SLEEVE.test(n)&&!COV_BARE.test(n);
  const arms=sleeved(top)||sleeved(out);
  const mid=isDress&&!COV_CROP.test(top)&&!/bodycon|mini|micro/i.test(top);   /* one-piece dresses and gowns only: tees and blouses do not need it */
  const want=[];
  if(legs==="full")want.push("thighBuild","legShape");else if(legs==="mid")want.push("thighBuild");
  if(arms)want.push("armShape");
  if(mid)want.push("stomachShape");
  const holds=[...new Set(want)].filter(f=>S.c[f]!=null&&S.c[f]!==""&&S.c[f]!=="none");
  return{legs,arms,mid,holds,lowName,
    clause:legs==="full"?`Her ${legSrc} falls all the way to the floor, completely covering her legs and thighs.`:"",
    clauseCompact:legs==="full"?`${legSrc} falls to the floor covering the legs`:""};
}
