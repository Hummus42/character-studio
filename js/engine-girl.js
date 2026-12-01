/* ---- The prompt engine (the girl: one function per sentence about her (identity, palette, eyes, face, hair, body, skin, makeup)). Moved here from the part files on 2026-12-01, unchanged (rework plan, section 16);
   later files may still wrap a function. Loads before part-01. ---- */
function identitySentence(){
  if(!S.c.subjectType&&!S.c.age)return"";const s=cap(subjectPhrase());
  if(CK.compact)return paletteSentence()?"":`${s}.`;
  if(!S.c.subjectType)return Policy.girlAge()?`${s} is cute, adorable, beautiful, and attractive.`:`${s} is ${isMale()?"handsome, well-groomed, and attractive":"elegant, beautiful, and attractive"}.`;
  return `${s} has a distinctive, cohesive appearance that reflects her character type.`;
}
function speciesSentence(){
  const bf=activeBodyForm(),ids=TRAIT_FIELDS.filter(i=>!(i==="tailStyle"&&bf&&bf.tail));
  const vals=ids.map(traitValue).filter(Boolean).map(withArticle);if(!vals.length)return"";
  const color=g("fantasyAccentColor");
  return `${cap(subjectPhrase())} has ${joinNatural(vals)}${color?`, with ${color} accents`:""}.`;
}
function animalSentence(){return animalSentence0().replace(/\{k:(\w+):([^}]+)\}/g,(m,k,d)=>g(k)||d)}
function animalSentence0(){
  const m=animalLevel();if(!m)return"";
  const key=subjectKey(),sp=ANIMALS.species[key];
  if(!sp){note("info","Animal transformation is skipped because this subject isn’t an animal type.",{label:"Clear it",fn:()=>mut(()=>{delete S.c.animalForm;delete S.c.animalPattern})});return""}
  const fam=ANIMALS.families[sp.family],Sx=cap(subjectPhrase());
  const c=S.pal.primary||"",c2=S.pal.secondary||S.pal.accent||"";
  const fill=t=>t.replace(/\{c2\}\s?/g,c2?c2+" ":"").replace(/\{c\}\s?/g,c?c+" ":"").replace(/\ba\s+(?!eu|uni|use|one)(?=[aeiou])/gi,"an ").replace(/\b(\w+) \1\b/gi,"$1");
  let pat="";const pv=S.c.animalPattern||"";
  if(pv==="auto")pat=sp.patterns.length?sp.patterns[0]:"";else if(GENERIC_PAT[pv.toLowerCase()])pat=GENERIC_PAT[pv.toLowerCase()];else if(pv)pat=pv;
  pat=pat?fill(pat):"";
  if(m==="light")return `${Sx} has ${fill(fam.light)}${pat?`, marked with ${pat}`:""}.`;
  if(m==="moderate")return `${Sx} has ${fill(fam.cov)}, ${fam.snoutM}, and ${fam.limbM}${pat?`, marked with ${pat}`:""}.`;
  return `${Sx} has a full beast-like anthropomorphic ${(S.c.subjectType||key).replace(/-girl$| woman$/,"")} form, with ${fill(fam.cov).replace(/covering her arms and (legs|shoulders)/,"covering her whole body")}, ${fam.snoutF}, and ${fam.limbF}${pat?`, marked with ${pat}`:""}.`;
}
function paletteSentence(who){
  const uniq=a=>a.filter((c,i)=>c&&a.findIndex(x=>x.toLowerCase()===c.toLowerCase())===i);
  const main=uniq(["primary","secondary","third"].map(k=>S.pal[k]));
  const acc=uniq(["accent","extra"].map(k=>S.pal[k]));
  const W=who||cap(subjectPhrase());
  const verb=who?"uses":"has";
  if(main.length&&acc.length)return `${W} ${verb} ${anA(main[0])} ${joinNatural(main)} color palette, accented by ${joinNatural(acc)}.`;
  if(main.length)return `${W} ${verb} ${anA(main[0])} ${joinNatural(main)} color palette.`;
  if(acc.length)return `${W} is accented by ${joinNatural(acc)}.`;
  return"";
}
function eyesSentence(){
  const Sx=cap(subjectPhrase()),pieces=["eyeShape","scleraStyle","pupilStyle","irisDetail"].map(id=>id==="scleraStyle"?skinTok(g(id),g("scleraColor")):g(id)).filter(Boolean);
  const strip=v=>(v||"").replace(/\s*eye$/i,"");
  const one=strip(g("eyeOne")),two=strip(g("eyeTwo")),cfg=S.c.eyeConfig||"",sent=[];
  const lashN=g("lashNatural");
  if(pieces.length&&!CK.compact)sent.push(`${Sx} has ${joinNatural(pieces)}${lashN?`, framed by ${lashN}`:""}.`);
  else if(pieces.length)sent.push(pieces.join(", ")+(lashN?", "+lashN:"")+".");
  else if(lashN)sent.push(CK.compact?lashN+".":`${Sx} has ${lashN}.`);
  const A=one||two,B=two||one,same=!one||!two||one.toLowerCase()===two.toLowerCase(),both=`Both eyes are ${A}.`;
  if(A){switch(cfg){
    case "luminous matching":sent.push(`Both eyes are a luminous ${A}.`);break;
    case "softly mismatched":sent.push(same?both:`Her eyes are subtly mismatched: her right eye is ${one} and her left eye is ${two}.`);break;
    case "mystically mismatched":sent.push(same?both:`Her eyes are mystically mismatched: her right eye glows ${one} and her left eye glows ${two}.`);break;
    case "gradient-tinted":sent.push(same?both:`Both irises fade from ${one} at the pupil to ${two} at the outer edge.`);break;
    case "ringed heterochromia":sent.push(same?both:`Both irises are ${one} with a distinct ${two} ring around the outer edge.`);break;
    case "sectoral heterochromia":sent.push(same?both:`Both irises are mostly ${one}, each with ${withArticle(two)} wedge-shaped sector.`);break;
    case "heterochromatic":sent.push(same?both:`She has heterochromia: her right eye is ${one} and her left eye is ${two}.`);break;
    default:sent.push(same?both:`Her right eye is ${one} and her left eye is ${two}.`);
  }}
  return sent.join(" ");
}
function faceSentence(){
  const f=["browShape","noseShape","mouthShape","faceMark"].map(g).map(withArticle).filter(Boolean),out=[];
  if(CK.compact){return [g("faceShape"),g("expression"),g("impression"),...f,facialHairText()].filter(Boolean).join(", ")+(g("faceShape")||g("expression")||g("impression")||f.length||facialHairText()?".":"")}
  if(f.length)out.push(`Her face features ${joinNatural(f)}.`);
  if(g("faceShape"))out.push(`She has ${withArticle(g("faceShape"))}.`);
  if(g("expression"))out.push(`She has ${withArticle(g("expression"))}.`);
  if(g("impression"))out.push(`Her overall impression is ${g("impression")}.`);
  if(facialHairText())out.push(`She has ${facialHairText()}.`);
  return out.join(" ");
}
function moveBlocked(st,ln,mv,lenDropped){
  if(!mv)return false;const p=styleProfile(st);
  if(p.tied&&(LONG_REACH.test(mv)||FALLING.test(mv)))return"tied";
  let rk=lenRank(ln);if((lenDropped||rk===null)&&p.range)rk=(p.range[0]+p.range[1])/2;
  if(LONG_REACH.test(mv)&&rk!==null&&rk<4)return"short";return false;
}
function hairIssues(){
  const sty=g("hairStyle"),len=g("hairLength"),tex=g("hairTexture"),mv=g("hairMovement"),r={};
  const clear=(id)=>({label:`Clear ${id==="hairLength"?"length":id==="hairTexture"?"texture":"movement"}`,fn:()=>mut(()=>{delete S.c[id]})});
  if(sty&&len&&!lenFits(sty,len)){r.dropLen=true;note("warn",`Hair length “${len}” conflicts with “${sty}”, which already sets the length. ${CK.auto?"Left out of the prompt.":"Kept as you set it."}`,clear("hairLength"))}
  if(sty&&tex&&texConflict(sty,tex)){r.dropTex=true;note("warn",`Hair texture “${tex}” conflicts with “${sty}”. ${CK.auto?"Left out of the prompt.":"Kept as you set it."}`,clear("hairTexture"))}
  const mb=moveBlocked(sty,len,mv,r.dropLen);
  if(mb){r.dropMove=true;note("warn",mb==="tied"?`Hair movement doesn’t fit “${sty}”, which is tied up. ${CK.auto?"Left out.":"Kept."}`:`Hair movement “${mv}” needs longer hair than this. ${CK.auto?"Left out.":"Kept."}`,clear("hairMovement"))}
  if(!CK.auto){r.dropLen=r.dropTex=r.dropMove=false}
  r.sty=sty;r.len=r.dropLen?"":len;r.tex=r.dropTex?"":tex;r.mv=r.dropMove?"":mv;return r;
}
function hairSentence(){
  const hi=hairIssues(),Sx=cap(subjectPhrase()),out=[],bangs=g("bangs");
  if(CK.compact){
    const t=[hi.len,hi.tex,hi.sty,bangs].filter(Boolean);
    const byC=colorGroups();if(byC.length)t.push(...byC.map(({c,labels})=>`${c} hair${labels[0]==="base"?"":" "+joinNatural(labels)}`));if(g("hairBlend"))t.push(g("hairBlend"));
    return t.length?t.join(", ")+".":"";
  }
  const nounTex=hi.tex&&/(waves|curls|coils)$/i.test(hi.tex)?hi.tex:"";
  const lead=[hi.len,nounTex?"":hi.tex].filter(Boolean),withTex=nounTex?`, with ${nounTex}`:"";
  if(hi.sty)out.push(/\bhair$/i.test(hi.sty)?`${Sx} has ${[...lead,hi.sty].join(", ")}${withTex}.`:`${Sx} has ${lead.length?lead.join(", ")+" hair":"hair"} styled as ${withArticle(hi.sty)}${withTex}.`);
  else if(lead.length||nounTex)out.push(`${Sx} has ${lead.length?lead.join(", ")+" hair":"hair"}${withTex}.`);
  if(bangs)out.push(`She has ${withArticle(bangs)}.`);
  if(hi.mv)out.push(`Her hair ${hi.mv}.`);
  const items=colorGroups().map(({c,labels})=>`${c} ${joinNatural(labels)}`),blend=g("hairBlend");
  if(items.length){const base=g("hairBase"),hl=g("hairHighlights"),grad=!blend&&base&&hl&&base.toLowerCase()!==hl.toLowerCase();out.push(`Her hair features ${joinNatural(items)}${grad?`, with blended ${base} and ${hl} gradient streaks`:""}.`)}
  if(blend)out.push(`Her hair has ${blend}.`);
  return out.join(" ");
}
function colorGroups(){
  const by=new Map();
  [["hairBase","base"],["hairUnderlayer","underlayer"],["hairInner","inner sections"],["hairHighlights","highlights"]].forEach(([id,label])=>{const c=g(id);if(!c)return;const k=c.toLowerCase();if(!by.has(k))by.set(k,{c,labels:[]});by.get(k).labels.push(label)});
  return[...by.values()];
}
function bodySentence(){
  const Sx=cap(subjectPhrase()),s=[],size=g("bustSize"),shape=g("bustShape"),weight=g("bustWeight");
  const bf=activeBodyForm(),noLeg=!!(bf&&(bf.noLegs||bf.dropLegs))||fullBeast();
  if(CK.compact){
    const t=[size,g("heightStature"),withArticle(g("torsoShape")),withArticle(g("armShape")),g("handShape")?(/\b(hands?|fingers)$/i.test(g("handShape"))?g("handShape"):g("handShape")+" hands"):"",withArticle(g("waistShape")),withArticle(g("stomachShape")),g("hipShape"),noLeg?"":withArticle(g("buttSize")),noLeg?"":g("thighBuild"),withArticle(g("bodySoftness")),g("bodyHair"),g("bodyMarkings")].filter(v=>v&&v!=="a ");
    if(bf)t.push(bf.key);return t.length?t.join(", ")+".":"";
  }
  const extra=[shape&&withArticle(shape),weight].filter(Boolean);
  if(size)s.push(`${Sx} has ${withArticle(size)}${extra.length?` with ${joinNatural(extra)}`:""}.`);else if(extra.length)s.push(`${Sx} has ${joinNatural(extra)}.`);
  const rest=[g("heightStature"),g("shoulderShape"),withArticle(g("torsoShape")),withArticle(g("armShape")),g("handShape")?(/\b(hands?|fingers)$/i.test(g("handShape"))?g("handShape"):g("handShape")+" hands"):"",withArticle(g("waistShape")),withArticle(g("stomachShape")),g("hipShape"),noLeg?"":withArticle(g("buttSize")),noLeg?"":g("thighBuild"),noLeg?"":g("legShape"),withArticle(g("bodySoftness")),g("bodyHair"),poseAction(g("posture"))?"":g("posture")].filter(v=>v&&v!=="a ");
  if(rest.length)s.push(`She has ${joinNatural(rest)}.`);
  if(poseAction(g("posture")))s.push(`She is ${g("posture")}.`);
  if(bf)s.push(bf.s);
  {const bm=g("bodyMarkings");if(bm)s.push(cap(bm.replace(/[.\s]+$/,""))+".")}
  return s.join(" ");
}
function skinSentence(){
  const p=[],fc=g("finishColor"),mc=g("markingColor"),fin=g("skinFinish"),mk=g("markings");
  if(g("skinTone"))p.push(`${g("skinTone")} skin`);if(g("undertone"))p.push(`${g("undertone")} undertones`);
  if(fin){const hasTok=/\{c\}/.test(fin);p.push(skinTok(fin,fc)+(fc&&!hasTok?`, with ${anA(fc)} ${fc} tint`:""))}
  if(mk&&!/^no markings$/i.test(mk)){const hasTok=/\{c\}/.test(mk);p.push(skinTok(mk,mc)+(mc&&!hasTok?`, in ${mc}`:""))}
  if(CK.compact)return p.length?p.join(", ")+".":"";
  return p.length?`${cap(subjectPhrase())} has ${joinNatural(p)}.`:"";
}
function nailSentence(){
  const st=g("nailStyle"),col=g("nailColor");if(!st&&!col)return"";
  const multi=S.c.nailColor&&String(S.c.nailColor).includes("+");
  if(CK.compact)return[st,col?col+" nails":""].filter(Boolean).join(", ");
  if(st&&col)return`Her ${st} ${/manicure$/.test(st)?"is":"are"} painted in ${multi?"coordinating shades of ":""}${col}.`;
  if(col)return`Her fingernails are painted ${multi?"in coordinating shades of ":""}${col}.`;
  return`She has ${st}.`;
}
function makeupSentence(){
  const nl=nailSentence();
  if(CK.compact)return nl?nl+".":"";
  const m=makeupCore();return[m,nl].filter(Boolean).join(" ");
}
function makeupCore(){
  const cat=v=>/eyeliner/i.test(v)?"liner":/eyeshadow/i.test(v)?"shadow":/lash/i.test(v)?"lash":/blush/i.test(v)?"blush":/\blips?\b|gloss/i.test(v)?"lip":/highlight|glitter|gem|star|freckle/i.test(v)?"accent":"";
  const clean=v=>v&&!/^no /i.test(v);
  const style=g("makeupStyle"),items=[],covered=new Set(),skipped=[];
  if(clean(style)){if(style.includes(","))style.split(/,\s*(?:and\s+)?/).map(x=>x.trim()).filter(Boolean).forEach(x=>{items.push(x);const c=cat(x);if(c)covered.add(c)});else items.push(style)}
  [["eyelinerStyle","liner"],["eyeshadowStyle","shadow"],["lashStyle","lash"],["blushStyle","blush"],["lipFinish","lip"],["faceAccents","accent"]].forEach(([id,c])=>{
    const v=g(id);if(!clean(v))return;if(covered.has(c)){skipped.push(v);return}items.push(v)});
  if(skipped.length)note("info",`Makeup ${joinNatural(skipped.map(v=>`“${v}”`))} ${skipped.length>1?"were":"was"} left out because the makeup style already covers ${skipped.length>1?"those":"that"}.`);
  const list=[...new Set(items)];if(!list.length)return"";
  const c=g("makeupColor");return c?`Her makeup uses ${c} accents with ${joinNatural(list)}.`:`Her makeup features ${joinNatural(list)}.`;
}
function narrOrder(o,on){
  o=o.slice();const b=o.indexOf("body"),s=o.indexOf("skin");if(b<0||s<0)return o;
  if(on&&b<s){o.splice(s,1);o.splice(b,0,"skin")}
  else if(!on&&s<b){o.splice(s,1);o.splice(o.indexOf("body")+1,0,"skin")}
  return o;
}
function narrPalette(){
  const Sx=cap(subjectPhrase()),seen=new Set(),all=["primary","secondary","third","accent","extra"].map(k=>S.pal[k]).filter(c=>{if(!c)return false;const k=c.toLowerCase();if(seen.has(k))return false;seen.add(k);return true});
  if(!all.length)return"";
  const main=all.slice(0,3),name=(S.out.palName||"").trim()||joinNatural(main);
  const list=joinNatural(all.length===1?[withArticle(all[0])]:[withArticle(all[0]),...all.slice(1,-1),hyC(all[all.length-1])+" accents"]);
  return `${Sx} has ${anA(name)} ${name} color palette built around ${list}.`;
}
function narrEyes(){
  const Sx=cap(subjectPhrase()),strip=v=>(v||"").replace(/\s*eyes?$/i,""),one=hyC(strip(g("eyeOne"))),two=hyC(strip(g("eyeTwo"))),cfg=S.c.eyeConfig||"";
  const A=one||two,B=two||one,same=!A||!B||A.toLowerCase()===B.toLowerCase(),P=`${Sx}’s eyes`;
  if(!A)return"";
  if(same)return cfg==="luminous matching"?`${P} are a luminous ${A}.`:`${P} are ${A}.`;
  const pair=`with one ${A} eye and one ${B} eye`;
  switch(cfg){
    case "heterochromatic":return `${P} are heterochromatic, ${pair}.`;
    case "softly mismatched":return `${P} are subtly mismatched, ${pair}.`;
    case "mystically mismatched":return `${P} are mystically mismatched, with one glowing ${A} eye and one glowing ${B} eye.`;
    case "gradient-tinted":return `${P} are gradient-tinted, fading from ${strip(g("eyeOne"))||strip(g("eyeTwo"))} at the pupil to ${strip(g("eyeTwo"))||strip(g("eyeOne"))} at the outer edge.`;
    case "ringed heterochromia":return `${P} are ringed, mostly ${A} with a distinct ${B} ring around the outer edge.`;
    case "sectoral heterochromia":return `${P} are sectoral, mostly ${A} with ${withArticle(B)} wedge-shaped sector.`;
    default:return `${P} are mismatched, ${pair}.`;
  }
}
function narrHair(){
  const hi=hairIssues(),Sx=cap(subjectPhrase()),bangs=g("bangs"),out=[];
  const nounTex=hi.tex&&/(waves|curls|coils)$/i.test(hi.tex)?hi.tex:"",lead=[hi.len,nounTex?"":hi.tex].filter(Boolean),withTex=nounTex?`, with ${nounTex}`:"";
  let desc;
  if(hi.sty)desc=/\bhair$/i.test(hi.sty)?[...lead,hi.sty].join(", "):`${lead.length?lead.join(", ")+" hair":"hair"} styled as ${withArticle(hi.sty)}`;
  else desc=`${lead.length?lead.join(", ")+" hair":"hair"}`;
  let s=`${Sx} has ${desc}${withTex}`;
  if(hi.mv)s+=` that ${hi.mv}`;
  const base=g("hairBase"),under=g("hairUnderlayer"),inner=g("hairInner"),hl=g("hairHighlights"),blend=g("hairBlend");
  const rest=[];
  if(under)rest.push(withArticle(`${hyC(under)} underlayer`));
  if(inner)rest.push(`${hyC(inner)} inner sections`);
  if(hl)rest.push(`${hyC(hl)} highlights`);
  if(blend)rest.push(/^blended /.test(blend)?blend:`${blend}`);
  else if(base&&hl&&base.toLowerCase()!==hl.toLowerCase())rest.push(`blended ${base} and ${hl} gradient streaks`);
  if(base){s+=`, featuring ${withArticle(`${hyC(base)} base`)}`+(rest.length?` with ${joinNatural(rest)}`:"")}
  else if(rest.length)s+=`, featuring ${joinNatural(rest)}`;
  out.push(s+".");
  if(bangs)out.push(`${Sx} also has ${withArticle(bangs)}.`);
  if(facialHairText())out.push(`${Sx} also has ${facialHairText()}.`);
  return out.join(" ");
}
function narrBody(){
  const Sx=cap(subjectPhrase()),size=g("bustSize"),shape=g("bustShape"),weight=g("bustWeight"),bf=activeBodyForm(),noLeg=!!(bf&&(bf.noLegs||bf.dropLegs))||fullBeast();
  const extra=[shape&&withArticle(shape),weight].filter(Boolean),bust=size?`${withArticle(size)}${extra.length?` with ${joinNatural(extra)}`:""}`:(extra.length?joinNatural(extra):"");
  const height=g("heightStature"),soft=g("bodySoftness"),frame=height&&soft?`${height} with ${withArticle(soft)}`:(height||withArticle(soft));
  const s1=[frame,bust,g("shoulderShape"),withArticle(g("torsoShape")),withArticle(g("waistShape"))].filter(v=>v&&v!=="a ");
  const s2=[withArticle(g("stomachShape")),g("hipShape"),noLeg?"":g("thighBuild"),noLeg?"":g("legShape"),noLeg?"":withArticle(g("buttSize")),withArticle(g("armShape")),g("bodyHair"),g("posture")].filter(v=>v&&v!=="a ");
  const out=[];
  if(s1.length)out.push(`${Sx} has ${joinNatural(s1)}.`);
  if(s2.length)out.push(`${Sx} has ${joinNatural(s2)}.`);
  if(bf)out.push(bf.s);
  const bm=g("bodyMarkings");if(bm)out.push(cap(bm.replace(/[.\s]+$/,""))+".");
  const hd=g("handShape");if(hd)out.push(`${Sx}’s hands are ${hd}.`);
  return out.join(" ");
}
function narrSkin(){
  const Sx=cap(subjectPhrase()),tone=g("skinTone"),und=g("undertone"),fin=g("skinFinish"),mk=g("markings");
  const parts=[und&&`${und} undertones`,fin,mk&&!/^no markings$/i.test(mk)?mk:""].filter(Boolean);
  if(tone)return `${Sx} has ${anA(tone)} ${tone} skin tone${parts.length?` with ${joinNatural(parts)}`:""}.`;
  return parts.length?`${Sx} has ${joinNatural(parts)}.`:"";
}
function narrNotes(){
  const set=[...NARR_DROPPED].filter(id=>S.c[id]!=null&&S.c[id]!==""&&S.c[id]!=="none");
  const names=set.map(id=>labelOf(id).toLowerCase());
  note(set.length?"warn":"info",`The Flowing sentence style leaves out the face (shape, expression, brows, nose, mouth, beauty mark, impression), eye details (shape, sclera, pupils, iris, eyelashes), makeup and nails.${set.length?` Set but left out: ${joinNatural(names)}.`:""}`,{label:"Use Full detail sentences",fn:()=>mut(()=>{S.out.style="studio";S.order=narrOrder(S.order,false)})});
}
