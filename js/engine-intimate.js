/* ---- The prompt engine: intimate details. Whether they belong in this prompt, per zone, and how they read (rework plan,
   section 16). Two zones: her breasts (nipples, areolae, rim, piercings) and below (vagina, pubic hair). Each is worked out
   from what she wears, layer by layer, then from the words that uncover or cover her (pose, Notes, scene), her body form
   and the framing: "bare" and "sheer" write its details, "part" (underboob, plunging, pasties) and "hidden" do not.
   A piece nobody has described counts as covering, so a gap can only leave details out. The safeguards decide first.
   The Finish tab can set either zone to Always or Never (S.out.zoneB, S.out.zoneV). ZONES.on=false brings back the old
   all-or-nothing rule (used by the tests). ---- */
const ZONES={on:true,scene:""};   /* scene: the acts of the scene character 2 (and 3 to 6) is being written for */

/* her pubic hair in plain words: every value reads as a full phrase that names the hair (or says there is none) */
function pubicPhrase(v){v=String(v||"").trim();if(!v)return"";
  const bare=/^(?:smooth and bare|bare|smooth|shaved|waxed|hairless)(.*)$/i.exec(v);if(bare)return "a smooth bare mound with no pubic hair"+(bare[1]?bare[1].replace(/^ with /," and "):"");
  if(/pubic|hair rising from|happy trail/i.test(v))return v;
  if(/\bhair\b/i.test(v))return v.replace(/\bhair\b/i,"pubic hair");
  return v.replace(/\b(landing strip|patch|triangle|bush|strip|heart|crescent|tuft)(?![a-z-])/i,"$1 of pubic hair")}

/* ---------- what one piece covers: {b,v}, each "none" (not over that zone, or open over it), "sheer", "part" or "full" ---------- */
const COVER_RX={
  /* words that make a piece reach the other zone */
  onepiece:/\b(dress|gown|leotard|bodysuit|body ?stocking|one-piece|romper|jumpsuit|catsuit|playsuit|shift|nightgown|nightie|negligee|babydoll|chemise|slip|teddy|swimsuit|highleg|kimono|yukata|hanfu|qipao|cheongsam|sundress|robe|tunic|toga|apron|towel|bedsheet|sheet|blanket|habit|cassock|coat|ball ?gown|overalls|dungarees|onesie|pajamas|suit|chiton|costume|straitjacket|armor|armour|uniform|sari|poncho|muumuu|bikini(?! top| bra))\b/i,
  /* sheer cloth; sleeves, trains, panels and the like do not count */
  sheer:/\b(see-through|sheer(?!-panel)|transparent|translucent|gauzy|diaphanous|fishnet|mesh(?![- ]cut)|(?<!-)soaked(?! (?:dark|at|panties|through))|wet (?:white|t-shirt|shirt|blouse|silk)|(?:wet|damp|soaked|drenched|dripping) (?:[a-z]+ )?(?:lace|lingerie)|clinging wet)\b/i,
  sheerOnly:/\b(?:sheer|see-through|transparent|translucent|mesh|gauzy|fishnet) (?:[a-z-]+ ){0,2}(sleeves?|overlay|panels?|hem|train|cape|veil|back|trim|collar|cuffs?|gloves?|stockings?|thigh-highs?|thighhighs?|socks?|ruffles?|skirt|overskirt|lining|shawl|bow|ribbons?|wings?|midriff|yoke)\b/i,
  sheerLower:/\b(?:sheer|see-through|transparent|translucent|mesh|gauzy) (?:[a-z-]+ ){0,2}(skirt|overskirt|sarong|pareo|panel)\b/i,
  under:/\bover (?:an? |her |its )?(?:matching )?(?:[a-z{}0-9-]+ ){0,4}(bra|bralette|bandeau|camisole|tank top|tank|bikini(?: top)?|bodysuit|leotard|slip|corset|bustier|undershirt|lingerie set|lingerie|swimsuit|crop top|tube top|t-shirt|shirt|blouse|sweater|dress)\b/i,
  /* open over the body */
  open:/\b(hanging (?:wide )?open|worn (?:wide )?open|wide open|falling open|fallen open|thrown open|left open|open over (?:her )?(?:bare|naked)|over her (?:naked|nude|bare) (?:body|skin|chest|breasts)|over nothing)\b(?! at the (?:shoulder|collar|neck))/i,
  bareB:/\b(bare breasts?|bare chest|exposed breasts?|breasts? (?:exposed|out|bare|spilling out)|topless|slipping off (?:one|both|her) breasts?|off one breast|one breast (?:bare|out|exposed)|cupless|open-cup|open cup|shelf bra|quarter-cup|nipples? (?:exposed|showing|visible|out|peeking out|slipping out)|(?:pulled|tugged|yanked|rolled|shoved) (?:down|up) (?:off |to |past |below |under |over |above |around )(?:the |her )?(?:bare )?(?:breasts|chest|waist|hips)|off (?:the|her) (?:bare )?breasts|torn open|lifted (?:over|above) her breasts|framing her (?:bare )?breasts)\b/i,
  bareV:/\b(crotchless|open-crotch|open crotch|split-crotch|ouvert|pulled (?:aside|to the side)|pulled down (?:to|around|past)|around her (?:thighs|knees|ankles)|hiked up (?:to|around|over|above) (?:her )?(?:hips?|waist)|lifted to her waist|bottomless|bare pussy|bare crotch|nothing below)\b/i,
  partB:/\b(underboob|sideboob|side ?boob|cleavage|center opening|sideless|overalls|apron|plunging|deep v|low-cut|micro|barely (?:covering|containing|there)|cut-?outs?|keyhole|unbuttoned|undone|unzipped|slipping|pasties|nipple covers?|stickers?|tape|string|strapless|off-shoulder|open back|backless|lace-up|harness|straps?)\b/i};
function coverOf(f,v){const s=String(v||"").replace(/\{c2?\}(?:-(?:and|to)-\{c2\})?[- ]?/g,""),R=COVER_RX,o={b:"none",v:"none"};
  if(/stuffed in her mouth|hanging from|in her hand|around her (?:neck|wrist|ankle)|on the floor|pulled over her head/i.test(s))return o;   /* not worn where it would cover her */
  const base={top:["b"],bra:["b"],corset:["b"],bottom:["v"],panties:["v"],outerwear:["b","v"]}[f];
  if(f==="legwear"){if(/\b(tights|pantyhose|leggings|body ?stocking|hose)\b/i.test(s)&&!/thigh-?high/i.test(s))o.v=/fishnet|see-through|crotchless|body ?stocking/i.test(s)?"sheer":"full";return o}
  if(!base){if(/\b(towel|bedsheet|blanket)\b/i.test(s)&&/wrapped|around her body|held/i.test(s)){o.b=o.v="full"}
    else if(/\bapron\b/i.test(s)){o.b="part";o.v="full"}return o}
  base.forEach(z=>o[z]="full");
  const skimpy=/\b(harness|rope|shibari|ribbons?|chains?|jewelry|pearls|clamps?|bandages?|pasties|tape|armbinder|body ?paint|drape)\b/i.test(s)&&!/\b(dress|gown|shirt|sweater|vest|bodysuit|leotard|leather suit)\b/i.test(s);
  if((f==="top"||f==="corset"||f==="bra")&&R.onepiece.test(s)&&!/\b(dress shirt|slip-on|t-shirt|sweater vest)\b/i.test(s))o.v="full";
  /* short or open-fronted over-pieces never hide her by themselves */
  if(f==="outerwear"&&/\b(shrug|bolero|capelet|shawl|stole|cardigan|jacket|blazer|cape|cropped|vest|haori|mantle)\b/i.test(s)&&!/buttoned|closed|zipped up|wrapped/i.test(s)){o.b="none";o.v="none"}
  if(f==="panties"||f==="bottom"){
    if(R.bareV.test(s))o.v="none";else if(R.sheer.test(s)&&!/\b(?:sheer|mesh) (?:[a-z-]+ ){0,2}(?:panels?|trim|hem|overlay|layers?|wrap|ruffles?)\b/i.test(s)&&!(/\b(?:tights|pantyhose)\b/i.test(s)&&!/see-through|fishnet/i.test(s)))o.v="sheer";return o}
  if(R.open.test(s)&&!R.under.test(s)){o.b="none";o.v="none"}
  if(skimpy&&f!=="outerwear"){o.skimpy=true;if(/\b(bare|around (?:and between )?her (?:bare )?breasts|clamps?)\b/i.test(s))o.b="none";else if(o.b==="full")o.b="part"}
  if(f!=="outerwear"&&/\breverse[- ]bunny/i.test(s)){o.b=o.v="none";return o}   /* covers the limbs and leaves the rest bare */
  if(R.bareB.test(s)||/\bunderbust\b/i.test(s))o.b="none";
  else if(o.b==="full"){
    if(R.sheer.test(s)&&!R.sheerOnly.test(s)&&!R.under.test(s))o.b="sheer";else if(R.partB.test(s))o.b="part"}
  if(o.v==="full"){
    if(R.bareV.test(s))o.v="none";
    else if((R.sheer.test(s)&&!R.sheerOnly.test(s)&&!R.under.test(s))||R.sheerLower.test(s))o.v="sheer"}
  return o}

/* ---------- the words that uncover or cover her: Notes tags, pose, scene text and acts ---------- */
const ZONE_WORDS={
  bareB:/\b(nipples?|topless|breasts out|one breast out|both breasts out|bare breasts?|areolae?|nipple slip|nipple (?:tweak|pull|play)|breast sucking|nursing|paizuri|clothes pull|shirt lift|bra pull|bikini top (?:lift|pull)|shirt pulled (?:up|open))\b/i,
  bareV:/\b(pussy|vaginal|vagina|clitoris|labia|bottomless|spread pussy|panties aside|panty pull|no panties|pubic hair|pussy juice|cum in pussy|creampie|cunnilingus|fingering|penetrat(?:ed|ing|ion)|missionary|doggystyle|cowgirl position)\b/i,
  nude:/\b(completely nude|nude|naked|unclothed)\b(?! (?:apron|shirt|towel|coat|bandages?|ribbon|hoodie|sweater|sheet|robe|cape|jacket|scarf|overalls))/i,
  coverB:/\b(covering (?:her )?(?:own )?(?:bare )?(?:breasts|chest)|hand bra|arm bra|hair over (?:her )?breasts)\b/i,
  coverV:/\b(covering (?:her )?(?:own )?crotch|covering (?:her )?(?:own )?privates|hands between her thighs)\b/i,
  not:/\b(no|without|covered|convenient censoring|censored)\s+(?:the\s+)?(nipples?|pussy)\b/i};
function zoneText(){const p=S.out.pair,a=[window.robesNotes?window.robesNotes(S.out.notes):S.out.notes,S.c.posture];if(p)a.push(p.scene&&p.id?p.scene:p.solo||p.scene,p.act);else if(ZONES.scene)a.push(ZONES.scene);return a.filter(Boolean).join(". ")}
/* {b:{state,why},v:{state,why}} for the outfit being written */
function intimateZones(){
  const o=cur(),R={b:{state:"bare",why:"nothing covers her"},v:{state:"bare",why:"nothing covers her"}};
  if(S.out.mode!=="char"){
    let drop={};{const ck=CK;CK={compact:false,auto:!!S.out.auto,checks:[]};try{drop=outfitState(o).drop||{}}catch(e){}finally{CK=ck}}
    const order=["bra","panties","legwear","corset","top","bottom","waistAccessory","hipAccessory","outerwear"],rank={none:0,sheer:1,part:2,full:3};
    const worst={b:["none",""],v:["none",""]};let closed="",any=false;
    order.forEach(f=>{const it=o.items[f];if(!it||(drop[f]&&f!=="bra"&&f!=="panties"))return;const c=coverOf(f,it.v);
      if(f==="top"||f==="bra"||f==="corset"||f==="outerwear"){any=true;if(!c.skimpy&&c.b!=="none")closed=it.v}
      ["b","v"].forEach(z=>{if(rank[c[z]]>rank[worst[z][0]])worst[z]=[c[z],it.v]})});
    const lab={full:"hidden",part:"part",sheer:"sheer",none:"bare"};
    ["b","v"].forEach(z=>{R[z]={state:lab[worst[z][0]],why:worst[z][1]?worst[z][1].replace(/\{c2?\}[- ]?/g,"").replace(/\s+/g," "):"nothing covers her"}});
    /* a top with nothing said about what is below it: she is taken to be covered there */
    if(closed&&!o.items.bottom&&!o.items.panties&&(R.v.state==="bare"||(R.v.state==="sheer"&&worst.v[1]===(o.items.legwear||{}).v)))R.v={state:"hidden",why:"not described under "+closed.replace(/\{c2?\}[- ]?/g,"")};
    /* words beat cloth */
    const t=zoneText(),W=ZONE_WORDS,nd=W.nude.exec(S.out.notes||"");
    if(!W.not.test(t)){
      const say=(z,m)=>{if(m&&R[z].state!=="bare")R[z]={state:R[z].state==="sheer"?"sheer":"bare",why:"“"+m[0]+"”"}};
      say("b",W.bareB.exec(t)||nd);say("v",W.bareV.exec(t)||nd)}
    if(W.coverB.test(t))R.b={state:"hidden",why:"covered by the pose"};
    if(W.coverV.test(t))R.v={state:"hidden",why:"covered by the pose"};
    const fr=String(S.out.framing||"");
    if(/^(portrait|upper body|from waist up)$/i.test(fr)&&!(S.out.pair&&S.out.pair.explicit))R.v={state:"hidden",why:"out of frame"};
    if(/^portrait$/i.test(fr))R.b={state:"hidden",why:"out of frame"};
  }
  const bf=activeBodyForm();if((bf&&bf.noLegs)||fullBeast())R.v={state:"hidden",why:"her body form"};
  const set={on:"bare",off:"hidden"};
  if(set[S.out.zoneB])R.b={state:set[S.out.zoneB],why:"set on the Finish tab",set:true};
  if(set[S.out.zoneV]&&R.v.why!=="her body form")R.v={state:set[S.out.zoneV],why:"set on the Finish tab",set:true};
  return R}
const zoneShows=z=>z.state==="bare"||z.state==="sheer";

function intimateStrip(){
  const o=cur(),L=o.lock||{};let kept=0;
  INTIMATE_COVERING.forEach(f=>{if(!o.items[f])return;if(L["*"]||L[f]){kept++;return}delete o.items[f]});
  o.showUnder=false;return kept;
}
function intimateGate(){
  if(S.out.mode==="outfit")return{open:false,why:"mode",msg:"Outfit only mode doesn’t write the body."};
  /* the existing safeguard decides, the same way it does for adult body presets and the explicit tag */
  if(!Policy.presetAllowed({adultOnly:true}))return{open:false,why:"policy",msg:Policy.presetNote({adultOnly:true})||"Not available for this subject."};
  if(!Policy.explicitAllowed())return{open:false,why:"policy",msg:Policy.reason()||Policy.banner()||"Not available for this design."};
  /* a man keeps the all-or-nothing rule: the zones are hers */
  if(ZONES.on&&!isMale()){const z=intimateZones(),b=zoneShows(z.b),v=zoneShows(z.v);
    if(b||v)return{open:true,zones:z,b,v};
    return{open:false,why:"clothed",zones:z,msg:"Nothing intimate shows in this outfit. Breasts: "+z.b.why+". Below: "+z.v.why+"."}}
  if(S.out.mode!=="char"){
    const worn=INTIMATE_COVERING.filter(f=>cur().items[f]);
    if(worn.length)return{open:false,why:"clothed",msg:"Only used when the outfit is nude or the output mode is Character only. This outfit has: "+worn.map(f=>OUT_LABEL[f].toLowerCase()).join(", ")+"."};
  }
  return{open:true,b:true,v:true};
}
/* want: {b,v}; left out, both are written */
function intimateText(want){
  const B=!want||want.b!==false,V=!want||want.v!==false;
  const G=id=>{const v=S.c[id];return v&&v!=="none"?rc(String(v)):""},C=CK.compact;
  const two=(a,b)=>a&&b&&a.toLowerCase()!==b.toLowerCase();
  const nc=G("nippleColor"),nc2=G("nippleColorTwo"),ac=G("areolaColor"),ac2=G("areolaColorTwo");
  const nRest=[G("nippleType"),G("nippleLength")].filter(Boolean),aRest=[G("areolaType"),G("areolaSize")].filter(Boolean);
  const nMis=two(nc,nc2),aMis=two(ac,ac2);
  const vc=G("vaginaColor"),vt=G("vaginaType"),ph=G("pubicHair"),pc=G("penisColor"),pt=G("penisType"),ps=G("penisSize"),out=[];
  const rim=G("areolaRim"),pierce=G("nipplePiercing"),hair=ph?(isMale()?ph:pubicPhrase(ph)):"";
  if(C){
    if(B){
      if(pierce)out.push(pierce);
      if(rim)out.push(`1.3::${rim}-rimmed areolae, ${rim} outline around areolae::`);
      if(nMis)out.push(`1.4::asymmetrical nipples, one ${nc} nipple and one ${nc2} nipple::, ${nc} right nipple, ${nc2} left nipple`+(nRest.length?", "+nRest.join(", ")+" nipples":""));
      else{const nip=[nc||nc2].concat(nRest).filter(Boolean);if(nip.length)out.push(nip.join(", ")+" nipples")}
      if(aMis)out.push(`${ac} right areola, ${ac2} left areola`+(aRest.length?", "+aRest.join(", ")+" areolae":""));
      else{const are=[ac||ac2].concat(aRest).filter(Boolean);if(are.length)out.push(are.join(", ")+" areolae")}}
    if(V){
      if(vc||vt)out.push([vc,vt].filter(Boolean).join(", ")+" vagina");
      if(pc||pt||ps)out.push((isMale()?"":"futanari, ")+[ps,pc,pt].filter(Boolean).join(", ")+" penis, testicles");
      if(hair)out.push(hair)}
    return out.join(", ");
  }
  if(B){
    /* the image generator ignores a left/right difference written only as a sentence; a weighted tag carries it */
    if(nMis)out.push(`1.4::asymmetrical nipples, one ${nc} nipple and one ${nc2} nipple::. Her nipples are mismatched: her right nipple is ${nc} and her left nipple is ${nc2}`+(nRest.length?`, and both are ${joinNatural(nRest)}`:"")+".");
    else{const nip=[nc||nc2].concat(nRest).filter(Boolean);if(nip.length)out.push(`Her nipples are ${joinNatural(nip)}.`)}
    if(pierce)out.push(`She has ${pierce}.`);
    const rimTxt=rim?`a thick, vivid ${rim} outer rim`:"";if(rim)out.push(`1.3::${rim}-rimmed areolae, ${rim} outline around areolae::.`);
    if(aMis)out.push(`Her right areola is ${ac} and her left areola is ${ac2}`+(aRest.length?`, both ${joinNatural(aRest)}`:"")+(rim?`, and both have ${rimTxt}`:"")+".");
    else{const are=[ac||ac2].concat(aRest).filter(Boolean);if(are.length)out.push(`Her areolae are ${joinNatural(are)}${rim?`, with ${rimTxt}`:""}.`);else if(rim)out.push(`Her areolae have ${rimTxt}.`)}}
  if(V){
    if(vt)out.push(`Her ${vc?vc+" ":""}vagina is ${vt}.`);else if(vc)out.push(`Her vagina is ${vc}.`);
    /* 4.21: a woman with penis details is a futanari; say so, or the image model reads "1girl" and leaves it off */
    {const pa=[ps,pc].filter(Boolean),fu=(pt||pa.length)&&!isMale()?"1.2::futanari::. She is a futanari with a penis and testicles. ":"";if(pt)out.push(`${fu}Her ${pa.length?pa.join(", ")+" ":""}penis is ${pt}.`);else if(pa.length)out.push(`${fu}Her penis is ${joinNatural(pa)}.`)}
    if(hair)out.push(`She has ${hair}.`)}
  return out.join(" ");
}
function intimateApply(raw){
  const set=intimateSet();if(!set.length||S.out.mode==="outfit")return;
  const gt=intimateGate();
  if(!gt.open){if(gt.why==="clothed"&&S.outfits.some((o,i)=>i!==S.cur&&!INTIMATE_COVERING.some(f=>o.items[f])))return;
    note("info",`Intimate details (${set.length} set) are held out of the prompt. ${gt.msg}`,gt.why==="clothed"?intimateFix():undefined);return}
  const t=intimateText(gt);if(t)raw.body=raw.body?raw.body+(CK.compact?", ":" ")+t:t;
}
function intimateFix(){return{label:"Remove clothing",fn:()=>{let k=0;mut(()=>{k=intimateStrip()});if(k)toast(k+" locked item"+(k>1?"s were":" was")+" kept.")}}}
