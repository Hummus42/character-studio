/* ---- The prompt engine (compose: the sentences in order, the quality tags and the undesired content). Moved here from the part files on 2026-12-01, unchanged (rework plan, section 16);
   later files may still wrap a function. Loads before part-01. ---- */
function weigh(text,w,fmt){
  if(!text||!w||w===1)return text;
  if(fmt==="braces"){const n=Math.max(1,Math.round(Math.abs(Math.log(w))/Math.log(1.05)));return w>1?"{".repeat(n)+text+"}".repeat(n):"[".repeat(n)+text+"]".repeat(n)}
  return `${w}::${text}::`;
}
function naiModel(){return NAI_MODELS[S&&S.out&&S.out.model]||NAI_MODELS.v5}
function negText(){
  const parts=[];
  if(S.out.negGeneral!==false)parts.push(Q_GENERAL);
  if(S.out.negCharacter!==false)parts.push(Q_CHARACTER);
  if(S.out.negOutfit!==false)parts.push(Q_OUTFIT);
  if(S.out.negPortrait===true||/full body/.test(S.out.framing))parts.push(S.out.negPortrait===true?Q_PORTRAIT:"");
  const av=S.out.avoid.trim();if(av)parts.unshift(av.replace(/[.\s]+$/,""));
  return parts.filter(Boolean).join(", ");
}
function composeRaw0(){
  CK={compact:!!S.out.compact,auto:!!S.out.auto,checks:[]};
  const O=outfitLayers(),N=narrOn();
  const raw={
    identity:(N?[speciesSentence(),animalSentence()]:[identitySentence(),speciesSentence(),animalSentence()]).filter(Boolean).join(" "),
    palette:(N&&S.out.mode!=="outfit")?narrPalette():paletteSentence(S.out.mode==="outfit"?"The outfit":undefined),
    eyes:N?narrEyes():eyesSentence(),face:N?"":faceSentence(),hair:N?narrHair():hairSentence(),body:N?narrBody():bodySentence(),skin:N?narrSkin():skinSentence(),makeup:N?"":makeupSentence(),
    garments:O.garments+((COVNOW&&COVNOW.clause&&O.garments)?(CK.compact?", "+COVNOW.clauseCompact:" "+COVNOW.clause):""),accessories:O.accessories,underwear:O.underwear,details:O.details,
    extras:[S.out.must.trim()?`Additional details include ${S.out.must.trim().replace(/[.\s]+$/,"")}.`:"",(window.robesNotes?window.robesNotes(S.out.notes):S.out.notes).trim()].filter(Boolean).join(" ").replace(/ , /,", ")
  };
  if(S.out.repeatBody&&raw.body&&!CK.compact)raw.body=raw.body+" "+raw.body;
  intimateApply(raw);
  if(isMale())Object.keys(raw).forEach(k=>{if(k!=="extras")raw[k]=maleize(raw[k])});
  if(N&&S.out.mode!=="outfit")narrNotes();
  if(CK.compact&&raw.palette)raw.palette=raw.palette.replace(/^.*? (?:has|uses) /,"").replace(/ color palette/," palette");
  if(CK.compact)Object.keys(raw).forEach(k=>{raw[k]=(raw[k]||"").replace(/[.\s]+$/,"")});
  const inMode=new Set(MODE_LAYERS[S.out.mode]||MODE_LAYERS.full);
  const layers=S.order.map(id=>{
    const def=LAYER_DEFS.find(d=>d[0]===id),ls=S.layers[id]||{},on=ls.on!==false,w=ls.w||1;
    return{id,label:def[1],text:raw[id]||"",on,w,inMode:inMode.has(id),out:weigh(raw[id]||"",w,S.out.wfmt)};
  });
  let body=layers.filter(l=>l.on&&l.inMode&&l.text).map(l=>l.out).join(CK.compact?", ":" ").replace(/\s+/g," ").trim();
  const blocked=!Policy.explicitAllowed();
  if(S.out.explicit&&!blocked)body+=(CK.compact?", ":"\n\n")+"NSFW, Explicit";
  const prompt=[S.out.sheet&&S.out.mode!=="outfit"?CHARACTER_SHEET_PREFIX:"",body].filter(Boolean).join("\n\n");
  runChecks(layers,prompt);
  return{layers,prompt,checks:CK.checks,blocked};
}
function composeRaw(){
  COVNOW=null;
  if(!S.out.coverMatch||S.out.mode==="char"||S.out.mode==="outfit"||(S.layers.garments&&S.layers.garments.on===false))return composeRaw0();
  const ck0=CK;let cv;CK={compact:false,auto:!!S.out.auto,checks:[]};   /* outfitState writes notes; this scratch CK swallows them */
  try{cv=coverageHolds()}finally{CK=ck0}
  if(!cv.holds.length&&!cv.clause)return composeRaw0();
  COVNOW=cv;
  const c0=S.c;S.c={...c0};cv.holds.forEach(f=>{delete S.c[f]});
  try{
    const r=composeRaw0();
    if(cv.holds.length){
      const why=cv.legs==="full"?`The ${cv.lowName} covers the legs.`:cv.legs==="mid"?`The ${cv.lowName} covers the thighs.`:"This outfit covers the body.";
      note("info",`${why} These body details are left out of the prompt so the generator doesn’t pull the clothes aside: ${joinNatural(cv.holds.map(f=>labelOf(f).toLowerCase()))}. Your overall body shape and size still apply.`,{label:"Keep all body details",fn:()=>mut(()=>{S.out.coverMatch=false})});
    }
    return r;
  }finally{S.c=c0;COVNOW=null}
}
function runChecks(layers,prompt){
  const sz=BUST_SIZE_RANK.indexOf(S.c.bustSize),wt=BUST_WEIGHT_RANK.indexOf(S.c.bustWeight);
  if(sz>=0&&wt>=0&&((sz<=2&&wt>=4)||(sz>=6&&wt<=1)))note("warn",`Breast size “${S.c.bustSize}” and weight “${S.c.bustWeight}” don’t match.`,{label:"Clear weight",fn:()=>mut(()=>{delete S.c.bustWeight})});
  if(S.c.bustSize&&/flat|petite/.test(S.c.bustSize)&&/pendulous/.test(S.c.bustShape||""))note("warn",`Breast shape “${S.c.bustShape}” doesn’t suit “${S.c.bustSize}”.`,{label:"Clear shape",fn:()=>mut(()=>{delete S.c.bustShape})});
  const one=g("eyeOne"),two=g("eyeTwo"),cfg=S.c.eyeConfig||"";
  if(cfg&&cfg!=="matching"&&cfg!=="luminous matching"&&one&&two&&one.toLowerCase()===two.toLowerCase())note("info",`Eye setting “${cfg}” needs two different colors, but both eyes are ${one}.`,{label:"Use matching",fn:()=>mut(()=>{S.c.eyeConfig="matching"})});
  if(cfg&&cfg!=="matching"&&cfg!=="luminous matching"&&(!one||!two)&&(one||two))note("info",`Eye setting “${cfg}” needs a second eye color.`);
  const unresolved=[];
  Object.entries(S.c).forEach(([f,v])=>{if(typeof v==="string"&&v[0]==="@")v.split("+").forEach(x=>{if(x[0]==="@"&&!S.pal[x.slice(1)])unresolved.push([f,x.slice(1)])})});
  unresolved.forEach(([f,s])=>note("warn",`${labelOf(f)} follows the ${s} palette slot, but that slot is empty.`));
  cur().items&&Object.entries(cur().items).forEach(([f,it])=>{if(typeof it.c==="string"&&it.c[0]==="@"){const sl=it.c.split("+").map(x=>x.replace(/^@/,""));if(sl.every(k=>!S.pal[k]))note("info",`${OUT_LABEL[f]} follows the ${sl.join(" + ")} slot, which is empty, so it has no color.`)}});
  const p=hexFor(S.pal.primary),s2=hexFor(S.pal.secondary);
  if(p&&s2&&colorDist(p,s2)<85)note("warn",`Primary (${S.pal.primary}) and secondary (${S.pal.secondary}) look very alike. The palette may read as one color.`);
  const sk=g("skinTone")&&(SKIN_HEX[g("skinTone")]||hexFor(g("skinTone")));
  if(sk&&p&&colorDist(sk,p)<45&&cur().items.top)note("info",`The primary color is close to the skin tone, so the top may blend into skin.`);
  const lp=layers.filter(l=>l.on&&l.inMode&&l.text);
  const toks=Math.round(prompt.length/4);
  {const m=naiModel();
  if(toks>m.max)note("warn",`The prompt is about ${toks} tokens, over the ${m.label} limit of about ${m.max}, so the end may be cut off. Turn on compact tags or switch off a layer.`,{label:"Compact tags",fn:()=>mut(()=>{S.out.compact=true})});
  else if(toks>m.max*0.9)note("info",`The prompt is about ${toks} tokens, close to the ${m.label} limit of about ${m.max}. Compact tags make it shorter if you need room.`,{label:"Compact tags",fn:()=>mut(()=>{S.out.compact=true})});}
  if(S.out.mode!=="outfit"&&!S.c.subjectType&&!S.c.age)note("info","No age category or species chosen. The prompt will say “the "+(isMale()?"man":"woman")+"”.");
  if(!lp.length)note("info","Nothing to write yet. Pick a subject, or choose a starting point.");
}
function compose(){
  const r=Policy.view(composeRaw);
  Policy.notices().forEach(n=>r.checks.push(n));
  r.blocked=!Policy.explicitAllowed();
  r.banner=Policy.banner();
  return r;
}
