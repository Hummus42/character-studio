/* ---- The prompt engine (words: articles, lists, colour names, body form and the small rules the sentences share). Moved here from the part files on 2026-12-01, unchanged (rework plan, section 16);
   later files may still wrap a function. Loads before part-01. ---- */
function joinNatural(a){a=a.filter(Boolean);if(!a.length)return"";if(a.length===1)return a[0];if(a.length===2)return a[0]+" and "+a[1];return a.slice(0,-1).join(", ")+", and "+a[a.length-1]}
function withArticle(p){
  p=String(p||"").trim();if(!p)return"";
  if(/^(a|an|the|no|one|some|two|multiple|both)\s/i.test(p))return p;
  const head=p.replace(/,\s+and\s/g,", ").split(/\s(?:with|around|over|under|tied|worn|in|of|on|at|from|and|across|scattered|along)\s/i)[0];
  if(PLURAL_RX.test(head)||(/s$/i.test(head)&&!/(ss|us|is)$/i.test(head))||/(teeth|antennae)$/i.test(head)||/\bpanties she\b/i.test(p))return p;
  return (/^[aeiou]/i.test(p)&&!/^(uni|use|usu|u-|eu)/i.test(p)?"an ":"a ")+p;
}
function rc(v){if(!v)return"";if(v[0]==="@"&&v.includes("+"))return joinNatural(v.split("+").map(x=>x[0]==="@"?(S.pal[x.slice(1)]||""):x).filter(Boolean));if(v[0]==="@")return S.pal[v.slice(1)]||"";return v}
function traitValue(id){const v=S.c[id];if(v==="none")return"";const r=(v==null||v==="")?((AUTO_TRAITS[subjectKey()]||{})[id]||""):v;return String(r).indexOf("{c}")>=0?skinTok(rc(String(r)),g(id+"Color")||rc((AUTO_TRAITS[subjectKey()]||{})[id+"Color"]||"")):r}
function activeBodyForm(){
  let v=S.c.bodyForm;if(v==="none")return null;if(v==null||v==="")v=autoBodyForm();if(!v)return null;
  return{...(BODY_FORMS[v]||{s:`Special body form: ${v}.`}),key:v};
}
function autoBodyForm(){const k=subjectKey();return SUBJECT_FORMS[k]||(fullBeast()&&BEAST_FORMS[k])||""}
function fullBeast(){return animalLevel()==="full"&&!!ANIMALS.species[subjectKey()]}
function animalLevel(){const lv=S.c.animalForm||"";return /^light/i.test(lv)?"light":/^moderate/i.test(lv)?"moderate":/^full/i.test(lv)?"full":""}
function maleize(t){
  if(!t)return t;
  return String(t)
    .replace(/\bShe\b/g,"He").replace(/\bshe\b/g,"he")
    .replace(/\bHerself\b/g,"Himself").replace(/\bherself\b/g,"himself")
    .replace(/\bHers\b/g,"His").replace(/\bhers\b/g,"his")
    .replace(/\b[Hh]er\b/g,(m,off,str)=>{
      const after=str.slice(off+3),mm=after.match(/^\s+([^\s.,;:!?)\]}]+)/);
      const poss=!!mm&&!OBJ_NEXT.test(mm[1].replace(/[^A-Za-z]/g,""));
      return m[0]==="H"?(poss?"His":"Him"):(poss?"his":"him");
    });
}
function skinTok(text,col){
  if(!text)return"";let t=text;
  if(col){t=t.replace(/\b(a|an) \{c\}/gi,()=>`${anA(col)} ${col}`).replace(/\{c\}/g,col)}
  else t=t.replace(/\{c\}-?\s?/g,"");
  return t.replace(/\s{2,}/g," ").replace(/\s+,/g,",").trim();
}
function styleProfile(st){
  const t=(st||"").toLowerCase(),p={};if(!t)return p;const longW=/\blong\b/.test(t.replace(/\bwith long [a-z ]*?(strands|sidelocks|pieces)\b/g,""));
  if(/\b(pixie|bixie|buzz(ed)?|bowl cut|lob|crop|crew cut|ivy league cut|flat top|high and tight|fade|faux hawk|mohawk|quiff|pompadour|comb-over|spiky|waves haircut|classic side part)\b|\bbob\b|\bshort\b/.test(t))p.range=longW?[2,4]:[0,3];
  else if(longW||/\b(hime|princess)\b/.test(t))p.range=[3,8];
  else if(/\b(bun|buns|updo|chignon|ponytails?|twin tails|twintails|pigtails?|braids?|braided|twist|top knot|odango)\b/.test(t))p.range=[2,8];
  p.tied=/\b(bun|buns|updo|chignon|top knot|odango)\b/.test(t)&&!/half-up|half-down/.test(t);
  p.tex=/straight/.test(t)?"straight":/\bcurl(y|s)?\b/.test(t)?"curly":/\bwav(y|es)\b/.test(t)?"wavy":null;return p;
}
function poseAction(p){return !!p&&/^(\w+ing|curled|propped|perched|crouched|seated|sprawled|slumped|slouched|collapsed|bent|pressed|pinned|stuck|caught|buried|wrapped|folded|held|strapped|suspended|tied|cuffed|draped|bound|lifted|scissored|on|in|inside|slow)\b/i.test(p)&&!/(posture|stance|glance|pose)$/i.test(p)}
function facialHairText(){
  const v=g("facialHair");if(!v)return"";
  if(/^clean-shaven$/i.test(v))return"a clean-shaven face";
  const c=g("facialHairColor"),base=/stubble|sideburns|chops|shadow/i.test(v)?(/shadow/i.test(v)?withArticle(v):v):withArticle(v);
  return c?`${base} in ${c}`:base;
}
