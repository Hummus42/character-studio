/* The House robes prompts no longer carry the sentence "She is standing straight, facing the viewer, arms relaxed at her sides."
   in the body of the prompt. It is now a Framing option in the Finish tab ("Standing, facing viewer") and the default framing
   of every girl's robes starting point, so it loads with them and can be changed or set to None like any other framing.
   Only the girls' own robes templates (<house>robes) are changed; headmistress and boy robes and every other look keep theirs. */
(function(){
"use strict";
const STAND="standing straight, facing the viewer, arms relaxed at her sides";
const DEF=/^standing straight, facing the viewer, arms relaxed at (her|his) sides$/;
window.ROBES_STAND_FRAMING=STAND;
/* the framing as it goes into the prompt (his sides for a man) */
/* A portrait's own pose and its white background belong to House robes alone: with a scene or another outfit on, the pose
   becomes a plain thigh-up shot and the background ending is left out of the prompt. */
const SPECS=()=>Object.values(window.PORTRAIT_SPEC||{});
let POSES=null,TAILS=null;
const robesOnly=()=>{try{return !S.out.pair&&!(S.cur||0)}catch(e){return true}};
window.robesNotes=v=>{v=String(v||"");if(!v||robesOnly())return v;TAILS=TAILS||new Set(SPECS().map(x=>x.tail).filter(Boolean));return TAILS.has(v)?"":v};
window.framingText=function(v){POSES=POSES||new Set(SPECS().map(x=>x.framing).filter(x=>x&&x!=="cowboy shot"));
  if(POSES.has(v)&&!robesOnly())return "cowboy shot";return v===STAND&&typeof isMale==="function"&&isMale()?STAND.replace("her sides","his sides"):v};
/* a girl whose portrait has its own framing keeps it (content/girls/<key>.json, portrait.framing) */
const ownFraming=id=>!!((window.PORTRAIT_SPEC||{})[String(id).replace(/robes$/,"")]||{}).framing;
const keepsPose=id=>((window.PORTRAIT_SPEC||{})[String(id).replace(/robes$/,"")]||{}).framing==="cowboy shot";
const girlRobes=id=>/robes$/.test(id)&&!/(man|head)robes$/.test(id);
function fix(t){
  if(!t||t.__rp||typeof t.id!=="string"||!girlRobes(t.id))return t;
  try{
    const c=t.c;if(c&&typeof c==="object"&&!keepsPose(t.id)&&DEF.test(String(c.posture||"")))delete c.posture;
    t.out=t.out||{};if(ownFraming(t.id)){}else if(!t.out.framing||t.out.framing==="cowboy shot")t.out.framing=STAND;
    Object.defineProperty(t,"__rp",{value:1,enumerable:false});
  }catch(e){}
  return t}
/* every robes look there is, worked out or not; the older look sets built on them keep the pose they were built with */
if(typeof START!=="undefined")START.hook(["c","out"],(v,t,f)=>{if(!t||typeof t.id!=="string"||!girlRobes(t.id))return v;
  if(f==="out")return ownFraming(t.id)?v:!v||!v.framing||v.framing==="cowboy shot"?Object.assign({},v,{framing:STAND}):v;
  if(!v||keepsPose(t.id)||!DEF.test(String(v.posture||"")))return v;const c=Object.assign({},v);delete c.posture;return c});
/* a boy's or headmistress's portrait ending (portrait.tail in her girl's file), on the robes look his or her page shows */
if(typeof START!=="undefined")START.hook(["out"],(v,t)=>{const m=t&&/^(.+(?:man|head))robes$/.exec(String(t.id)),p=m&&(window.PORTRAIT_SPEC||{})[m[1]];return p&&p.tail?Object.assign({},v||{},{notes:p.tail}):v});
const all=()=>{try{(typeof TEMPLATES!=="undefined"?TEMPLATES:[]).forEach(fix)}catch(e){}};
all();
/* templates made after this script runs are fixed the moment they are asked for */
if(typeof window.tplById==="function"){const t0=window.tplById;window.tplById=function(){return fix(t0.apply(this,arguments))}}
document.addEventListener("DOMContentLoaded",()=>setTimeout(all,0));
})();
