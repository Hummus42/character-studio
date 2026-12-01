/* ---- v326: mismatched nipples and areolae (Body step, intimate details). Two optional fields, "Left nipple color"
   and "Left areola color": empty means both sides match, as before. When one is set and differs, the prompt names each
   side ("her right nipple is pale pink and her left nipple is chocolate brown"), the way heterochromatic eyes name each
   eye. Loads after part-03.js, whose intimateText and intimateRows it replaces (same gate, same rules, adults only). ---- */
(function(){
  if(typeof CHAR==="undefined"||typeof INTIMATE_FIELDS==="undefined")return;
  const copy=(from,to)=>{CHAR[to]=(CHAR[from]||[]).map(x=>x.slice())};
  copy("nippleColor","nippleColorTwo");copy("areolaColor","areolaColorTwo");
  Object.assign(LABELS,{nippleColor:"Nipple color (right, or both)",nippleColorTwo:"Left nipple color, if different",areolaColor:"Areola color (right, or both)",areolaColorTwo:"Left areola color, if different"});
  ["nippleColorTwo","areolaColorTwo"].forEach(f=>{if(!INTIMATE_FIELDS.includes(f))INTIMATE_FIELDS.push(f)});
  /* v2.42: an areola rim (a bold coloured ring around each areola, found with Kaia, the Blue-ringed Octopus) and nipple
     piercings. The rim is worded as the areola's own outer rim plus a weighted tag: "tattoo" wording does not render. */
  CHAR.areolaRim=["electric blue","black","gold","rose gold","silver","crimson","hot pink","violet","teal","emerald green"].map(v=>[v,""]);
  CHAR.nipplePiercing=["small silver nipple rings","small gold nipple rings","small silver barbell nipple piercings","small gold barbell nipple piercings","small heart-shaped nipple rings","small electric blue ring nipple piercings"].map(v=>[v,""]);
  Object.assign(LABELS,{areolaRim:"Areola rim color (a bold ring around each areola)",nipplePiercing:"Nipple piercings"});
  ["nippleColorTwo","areolaColorTwo","areolaRim","nipplePiercing"].forEach(f=>{if(!INTIMATE_FIELDS.includes(f))INTIMATE_FIELDS.push(f)});
  {const B=STEP_FIELDS.body;["nippleColorTwo","areolaColorTwo","areolaRim","nipplePiercing"].forEach(f=>{if(!B.includes(f))B.push(f)});if(typeof _fieldStep!=="undefined")_fieldStep=null}

  /* (the sentences are in engine-intimate.js) */
  intimateRows=function(f){
    const gt=intimateGate();
    f.append(sub("Intimate details","Adult subjects only. Nipple and areola details, and vagina and pubic hair details, are each used when that part of her shows in the outfit, pose and framing, or the output mode is Character only (the Finish tab can change either). Written after the body paragraph. Leave the left colors empty for a matching pair."));
    if(!gt.open){
      f.append(h("p",{class:"callout warn"},gt.msg));
      if(gt.why==="clothed")f.append(h("div",{class:"btnrow"},h("button",{type:"button",class:"btn sm",onclick:intimateFix().fn,text:"Remove clothing from this outfit"})));
    }
    {const pb=presetBar(INTIMATE_PRESETS,INTIMATE_FIELDS,"Clear intimate details","ipreset",PRESET_GROUPS.intimate);
      if(!gt.open){pb.classList.add("dropped");pb.setAttribute("inert","")}f.append(pb)}
    [["Nipples",["nippleColor","nippleColorTwo","nippleType","nippleLength","nipplePiercing"]],["Areolae",["areolaColor","areolaColorTwo","areolaType","areolaSize","areolaRim"]],isMale()?["Genitals and hair",["penisColor","penisType","penisSize","pubicHair"]]:["Vagina and hair",["vaginaColor","vaginaType","pubicHair"]]].forEach(([t,ids])=>{
      f.append(h("p",{class:"muted small",text:t}));ids.forEach(id=>f.append(fieldRow(id)));
    });
  };
})();
