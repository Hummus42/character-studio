/* ---- 2026-12 (3.53): the public edition's gate (REWORK_PLAN 6c, 18). Pre-made explicit content is the owner's alone: in
   the public edition, every look on an After dark shelf and every look marked explicit is taken out of the studio's
   lists and the Encyclopedia, and can't be loaded. The public build also leaves out the files that only make such
   content (ev/public.js), the explicit Scene Archive scenes, the unveils and the private files; this gate catches the
   rest, wherever it was made. Users keep every option to make their own. Does nothing in the owner's edition. ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.isAdmin||ACAD.isAdmin()||typeof PRESET_GROUPS==="undefined")return;
  const AFTER=new Set(ACAD.AFTER_CATS||["Sensual","Exhibition","Explicit"]);
  const afterLabels=new Set();(ACAD.CATS||[]).forEach(([cat,labels])=>{if(AFTER.has(cat))labels.forEach(l=>afterLabels.add(l))});
  const peek=(t,f)=>{try{return typeof START!=="undefined"&&START.peek?START.peek(t,f):t[f]}catch(e){return null}};
  const T=id=>typeof tplById==="function"?tplById(id):null;
  const explicit=t=>{const o=t&&peek(t,"out");return !!(o&&(o.explicit||o.lewdtag))};
  const DROP=new Set();
  Object.values(PRESET_GROUPS).forEach(list=>{if(!Array.isArray(list))return;
    for(let i=list.length-1;i>=0;i--){const g=list[i];if(!g||!Array.isArray(g.keys))continue;
      if(afterLabels.has(g.label)){g.keys.forEach(k=>DROP.add(k));list.splice(i,1);continue}
      g.keys=g.keys.filter(k=>{const t=T(k);if(t&&explicit(t)){DROP.add(k);return false}return true});
      if(!g.keys.length)list.splice(i,1)}});
  (ACAD.CATS||[]).forEach(row=>{if(AFTER.has(row[0]))row[1]=[]});
  /* nothing dropped can be loaded or found */
  if(typeof tplById==="function"){const t0=tplById;window.tplById=function(id){return DROP.has(id)?null:t0.apply(this,arguments)};try{tplById=window.tplById}catch(e){}}
  ACAD.PUBLIC_DROPPED=()=>DROP.size;
})();
