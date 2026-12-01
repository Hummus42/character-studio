/* ---- v189/v190: the "Quality and UC" tab (was "Negatives"), and render styles for any design or scene.
   Written for the image generator with its own "Add Quality Tags" toggle off and its Undesired Content preset on None, so that one
   "Copy prompt" gives the whole prompt and one "Copy Undesired Content" (right beside it) gives the whole negative.

   Quality tags
     · "Add quality tags to the prompt" (S.out.qAdd, on by default) adds them to every prompt the studio writes: the Prompt
       tab (full, character-only and outfit-only) and the Scene tab's base prompt (separate box and one prompt alike).
     · Style (S.out.qStyle): Studio, Anime or Realistic. Anime and Realistic put their style tags at the front of the prompt.
     · Ultra (S.out.ultra): with Anime or Realistic, adds the ultra detail tags of the Ultra-anime / Ultra-realistic sets,
       and for Realistic rewrites the studio's anime-only wording ("an anime style with high detail" → photorealistic,
       "outlined in black" / "black outline" dropped) in every prompt, character prompts included. The Ultra-anime and
       Ultra-realistic checkboxes (Prompt tab and Scene tab) set style + Ultra in one click for any character or scene.
     · A scene can set its own style and Ultra (pair.qStyle, pair.ultra: the Ultra sets do); any choice here overrides it,
       and nothing carries over to the next starting point.
   Undesired Content: Core · Anatomy · Outfit · Block close-ups · Style guard, all on by default.
     No contradictions: any UC tag that also appears in the positive prompt is dropped (a "monochrome" outfit, a "logo" on a
     shirt, "portrait" framing …), and Block close-ups stands aside for portrait / upper-body / close-up framing.
   Starting points: every starting point now loads with Studio sentences and Compact tags off (scenes too).
   The old keys (negGeneral, negCharacter, negOutfit, negPortrait) keep working, so saved designs open unchanged. */
(function(){
  const dd=s=>[...new Set(String(s).split(",").map(x=>x.trim()).filter(Boolean))].join(", ");
  const UC={
    core:"lowres, worst quality, bad quality, low quality, displeasing, very displeasing, artistic error, unfinished, jpeg artifacts, scan artifacts, dithering, halftone, screentone, pixelated, color banding, chromatic aberration, film grain, monochrome, sketch, border, multiple views, negative space, blank page, dated, censored",
    brand:"watermark, signature, logo, artist logo, artist name, patreon logo, patreon username, web address",
    anatomy:"bad anatomy, bad proportions, deformed, mutation, extra arms, extra legs, extra breasts, fused body parts, floating body parts, malformed joints, bad hands, malformed hands, extra digits, fewer digits, extra fingers, missing fingers, fused fingers, bad feet, extra toes, bad face, distorted face, misplaced facial features, extra eyes, extra pupils, malformed eyes, extra mouth, malformed teeth, extra ears, bad perspective",
    outfit:"clothing clipping, floating clothing, malformed clothing, mismatched clothing, distorted accessories, duplicated accessories, color bleeding, bad fabric texture",
    closeups:"portrait, close-up, face focus, headshot, bust shot, cropped shoulders, cropped torso",
    antiReal:"3d, realistic, photorealistic, photo (medium), real life",
    /* v337: Vice City is flat 2D cover art: no 3D render, no glossy skin */
    anti3d:"3d, realistic, photorealistic, shiny skin, white outline",
    /* v330: Manga (B&W): colour tags in the negative, so nothing is tinted */
    antiColor:"1.3::colorful, spot color, partially colored, greyscale with colored background, limited palette::",
    antiAnime:"anime, cartoon, 2d, flat color, cel shading, lineart, manga, illustration, painting, black outline, big eyes, chibi, doll, plastic skin, airbrushed, oversaturated, uncanny face, mannequin"};
  const STY={
    /* v200: merged with the user's tested line: year 2026, framing right after "highly detailed", clarity and sharp focus
       before the shading tags; "highres" dropped (absurdres covers it), "Sharpness" and "detailed" folded into sharp focus
       and highly detailed */
    studio:{label:"Standard",lead:"",q:f=>["1.3::masterpiece::","best quality","amazing quality","very aesthetic","absurdres","year 2026","highly detailed",f,"expert shading","clarity","sharp focus","detailed shadows","ambient occlusion"]},
    anime:{label:"Anime",lead:"official art, anime coloring, key visual, game cg, cel shading",guard:"antiReal",
      ultra:"sparkling eyes, detailed eyes, beautiful detailed eyes, glossy hair, shiny hair, detailed hair, light particles, sparkle, glint, bloom, rim lighting, depth of field, vibrant colors",
      q:f=>["masterpiece","best quality","amazing quality","very aesthetic","absurdres","highres","year 2026",f]},
    real:{label:"Realistic",lead:"photorealistic, realistic, 3d, photo (medium)",guard:"antiAnime",
      ultra:"depth of field, bokeh, natural lighting, detailed skin, skin texture, realistic eyes, detailed iris, eyelashes, lips, nose",
      q:f=>["masterpiece","best quality","amazing quality","very aesthetic","absurdres","highres",f]},
    /* v330: black-and-white hentai manga, tested on NovelAI V4.5 (seed 42, Oriole): every tag has Danbooru posts. It only comes
       out truly black and white when the prompt carries no colour words, so this style strips them (stripColor). */
    manga:{label:"Manga (B&W)",mono:true,lead:"1.4::monochrome, greyscale::, comic, screentones, halftone, lineart, hatching (texture), crosshatching, ink (medium), pen (medium), traditional media, 1990s (style), retro artstyle, emphasis lines, motion lines, high contrast",
      guard:"antiColor",free:["monochrome","sketch","halftone","screentone","dithering"],
      q:f=>["masterpiece","best quality","amazing quality","very aesthetic","absurdres",f]},
    /* v336: Vice City: 80s neon comic art. Only tags that change how the image is drawn and colored, never what is in it
       (no cars, cities, skies or neon clothing trim), so any outfit, scene or setting keeps its own content. Tested at seed 42
       on a sunflower field, snow and aurora, a plain portrait and a beach (2026-11-19). The studio's anime wording and
       "year 2026" are dropped (they fight the 80s look), and chromatic aberration is let through the negative. */
    /* v337: flatter, 2D cover art: flat color added; the Standard shading tags (expert shading, detailed shadows, ambient
       occlusion, highly detailed) dropped, they pushed it toward a 3D render; 3d and shiny skin in the negative; the
       characters' "dewy, glowing skin" is read as smooth skin */
    /* v338: the lineart weighted (owner: "emphasize the thick line art and black outlines more") */
    vice:{label:"Vice City",retro:true,lead:"1.4::thick lineart, black outline, thick outlines::, western comics (style), 1980s (style), retro artstyle, synthwave, flat color, poster (medium), neon palette, neon lights, pink theme, purple theme, high contrast, chromatic aberration, lens flare",
      guard:"anti3d",free:["chromatic aberration"],
      q:f=>["1.3::masterpiece::","best quality","amazing quality","very aesthetic","absurdres",f]}};
  /* v330: colour out of a prompt, for Manga (B&W): her palette sentence and every colour word with its modifiers ("flame orange",
     "honey-brown", "caramel brown") go; black, white, grey, dark, light and pale stay, so hair and skin still read as tones */
  {const CH="red|crimson|scarlet|ruby|cherry|orange|amber|peach|coral|apricot|yellow|gold|golden|buttercup|honey|mustard|lemon|green|emerald|jade|mint|sage|olive|teal|turquoise|aqua|cyan|blue|navy|cobalt|sapphire|azure|indigo|purple|violet|lavender|lilac|plum|magenta|pink|fuchsia|brown|caramel|chocolate|chestnut|auburn|copper|bronze|beige|ivory|cream|silver|rosy|rose|blonde|brunette|ginger|strawberry";
   const MOD="deep|warm|vivid|bright|rich|dusty|pastel|flame|sky|honey|baby|hot|pale|light|dark|soft";
   const RE=new RegExp("\\b(?:(?:"+MOD+")[ -])*(?:"+CH+")(?:[ -](?:"+CH+"))*(?:-(?:brown|haired|colored|tinted|toned))?\\b","gi");
   window.stripColor=t=>{let s=String(t).split(/(?<=\.)\s+/).filter(x=>!/colou?r palette/i.test(x)).join(" ");
     s=s.replace(/(^|[.]\s*)[^.]*\ban anime style with high detail[^.]*\./gi,"$1");
     s=s.replace(RE,"").replace(/\(\s*\)/g,"").replace(/\s+,/g,",").replace(/,\s*,+/g,",").replace(/\b(and|with|in)\s*(?=[,.])/g,"").replace(/,\s*and\s*\./g,".")
       .replace(/\s{2,}/g," ").replace(/,\s*\./g,".").replace(/\s+\./g,".").replace(/\b(is|are)\s*,\s*/g,"$1 ");
     s=s.split(/(?<=\.)\s+/).filter(x=>!/\b(is|are|features|in)\.$/.test(x)).join(" ");
     return s.replace(/\ba (?=[aeiou])/gi,"an ").replace(/^[,\s]+/,"").replace(/,\s*,/g,",").trim()}}
  const pairOf=()=>S&&S.out&&S.out.pair;
  const styleKey=()=>{const p=pairOf();const k=(p&&p.qStyle)||S.out.qStyle||"studio";return STY[k]?k:"studio"};
  const ultraOn=()=>{const k=styleKey();if(!STY[k].ultra)return false;const p=pairOf();return p&&p.ultra!==undefined?!!p.ultra:!!S.out.ultra};
  window.renderStyle=()=>({key:styleKey(),ultra:ultraOn()});
  const lewdOk=()=>{if(!S.out.lewdtag||!Policy.explicitAllowed())return false;
    const p=pairOf();if(p&&p.id&&window.PAIR){try{const r=PAIR.pairPrompts();if(r&&r.blocked)return false}catch(e){}}return true};
  qualityText=function(){const k=styleKey();return STY[k].q(window.framingText?window.framingText(S.out.framing):S.out.framing).concat(lewdOk()?["sexy, lewd"]:[]).filter(Boolean).join(", ")};
  /* Ultra-realistic: the studio's anime-only wording would fight the style, so it is rewritten (character prompts too) */
  window.styleText=function(t){
    if(STY[styleKey()].mono)return stripColor(t);
    if(STY[styleKey()].retro)return String(t).replace(/(Additional details include )an anime style with high detail, and /gi,"$1").replace(/\ban anime style with high detail\b/gi,"a retro comic style")
      .replace(/\bdewy, glowing skin\b/gi,"smooth skin").replace(/,?\s*\b(glossy|oiled|shiny) skin\b/gi,"");
    if(!(ultraOn()&&styleKey()==="real"))return t;
    return String(t).replace(/\ban anime style with high detail\b/gi,"a photorealistic style with high detail").replace(/\ban anime style\b/gi,"a photorealistic style")
      .replace(/,?\s*(a )?detailed foreground outlined in black/gi,"").replace(/,?\s*\boutlined in black\b/gi,"").replace(/,\s*black outline\b/gi,"").replace(/^black outline,\s*/i,"");
  };
  /* style lead + prompt + ultra detail + quality, "NSFW, Explicit" kept last; tags already in the prompt are not repeated */
  window.withQuality=function(prompt){
    let p=styleText(String(prompt||"").trim().replace(/[,\s]+$/,""));
    if(S.out.qAdd===false&&!ultraOn())return p;
    const nx=p.match(/,?\s*NSFW, Explicit$/i);if(nx)p=p.slice(0,nx.index);
    /* v194: quality tags always open the prompt, then the style lead; a quality or style tag the prompt already has is
       moved to the front rather than repeated. Ultra detail tags follow the prompt; "NSFW, Explicit" stays last. */
    const have=new Set();
    const fresh=s=>String(s||"").split(",").map(x=>x.trim()).filter(x=>{if(!x||have.has(x.toLowerCase()))return false;have.add(x.toLowerCase());return true});
    const k=styleKey(),q=S.out.qAdd===false?[]:fresh(qualityText()),lead=fresh(STY[k].lead);
    const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    [...q,...lead].forEach(x=>{p=p.replace(new RegExp("(^|,)\\s*"+esc(x)+"\\s*(?=,|$)","gi"),"$1")});
    p=p.replace(/^[,\s]+|[,\s]+$/g,"").replace(/,\s*(?:,\s*)+/g,", ");
    String(p).split(",").forEach(x=>{const t=x.trim().toLowerCase();if(t)have.add(t)});
    const ul=ultraOn()?fresh(STY[k].ultra):[];
    return[q.join(", "),lead.join(", "),p,ul.join(", "),nx?"NSFW, Explicit":""].filter(Boolean).join(", ");
  };
  /* everything positive the user is about to paste, for the contradiction check */
  function positiveText(){
    const parts=[LASTC&&LASTC.prompt||""];
    const p=pairOf();if(p&&window.PAIR){try{const r=PAIR.pairPrompts();if(r&&!r.missing)parts.push(r.base||"",r.c1||"",r.c2||"",...(r.cx||[]))}catch(e){}}
    return parts.join(" , ").toLowerCase();
  }
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const CLOSE_FRAMES=/\b(portrait|close-up|upper body|from waist up|face focus|headshot|bust shot)\b/i;
  negText=function(){
    const o=S.out,pos=positiveText();
    const keep=list=>dd(list).split(", ").filter(t=>t&&!new RegExp("(^|[^a-z0-9])"+esc(t.toLowerCase())+"([^a-z0-9]|$)").test(pos)).join(", ");
    const parts=[];
    const av=String(o.avoid||"").trim().replace(/[.\s]+$/,"");if(av)parts.push(av);
    if(o.negGeneral!==false){const fr=STY[styleKey()].free;parts.push(keep(fr?UC.core.split(", ").filter(t=>!fr.includes(t)).join(", "):UC.core))}
    if(o.negCharacter!==false)parts.push(keep(UC.anatomy));
    if(o.negOutfit!==false)parts.push(keep(UC.outfit));
    if(o.negPortrait!==false&&!CLOSE_FRAMES.test(o.framing||"")&&!CLOSE_FRAMES.test(pos))parts.push(keep(UC.closeups));
    const g=STY[styleKey()].guard;if(g&&o.ucGuard!==false)parts.push(keep(UC[g]));
    if(o.negGeneral!==false){const br=keep(UC.brand);if(br)parts.push(`1.5::${br}::`)}   /* weighted, minus anything the prompt asks for (a signature on a contract) */
    return parts.filter(Boolean).join(", ");
  };
  /* every Prompt tab mode gets the quality tags (and Copy copies what is shown) */
  const rp=renderPrompt;
  renderPrompt=function(){if(LASTC&&!LASTC._q){LASTC.prompt=withQuality(LASTC.prompt);LASTC._q=true}rp()};
  /* starting points load with Studio sentences and Compact tags off */
  const sft=stateFromTemplate;
  stateFromTemplate=function(t){const b=sft(t);if(b&&b.out){
      if(b.out.style==="narrative"&&typeof narrOrder==="function")b.order=narrOrder(b.order,false);
      b.out.style="studio";b.out.compact=false;/* v197: your own words come from the starting point itself (empty when it has none), never from the last design */
      delete b.out.zoneB;delete b.out.zoneV;["must","notes","avoid"].forEach(k=>{const v=t&&t.out&&t.out[k];b.out[k]=typeof v==="string"?v:""});if(b.out.pair)b.out.pair={...b.out.pair,compact:false}}
    return b};

  /* ---------- Ultra-anime / Ultra-realistic checkboxes (Prompt tab, Scene tab, and the Ultra switch in Quality and UC) ---------- */
  function setUltra(k,on){mut(()=>{const p=pairOf();if(p){delete p.qStyle;delete p.ultra}
    if(on){S.out.qStyle=k;S.out.ultra=true}else{S.out.ultra=false;if(S.out.qStyle===k)S.out.qStyle="studio"}})}
  const ultraBoxes=[];
  function ultraRow(idp){
    const mk=(k,label)=>{const cb=h("input",{type:"checkbox",id:idp+k,onchange:e=>setUltra(k,e.target.checked)});ultraBoxes.push([k,cb]);return h("label",{class:"chk"},cb," "+label)};
    return h("div",{class:"ultrarow",role:"group","aria-label":"Render style"},mk("anime","Ultra-anime"),mk("real","Ultra-realistic"));
  }
  const syncUltra=()=>{const k=styleKey(),u=ultraOn();ultraBoxes.forEach(([kk,cb])=>{cb.checked=u&&k===kk})};

  /* ---------- v196: the Quality and UC tab is gone; its controls live in the Finish step (built by stepFinish through QUC) ---------- */
  {const tabBtn=document.querySelector('.tabs [data-tab="neg"]'),panel=document.querySelector('.tabpanel[data-panel="neg"]');
   if(tabBtn)tabBtn.remove();if(panel){panel.hidden=true;panel.textContent=""}}
  const css=document.createElement("style");
  css.textContent=".qucseg{display:flex;flex-wrap:wrap;gap:6px}.qucseg button{border-radius:999px}.qucseg button.on{font-weight:600}"+
    ".qucnote{margin:6px 0 0}.quclist{display:flex;flex-wrap:wrap;gap:4px 16px;margin:6px 0}.ultrarow{display:flex;flex-wrap:wrap;gap:4px 16px;margin:8px 0 2px}"+
    ".qucout{margin:4px 0 14px}.qucout .nhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}"+
    ".qucout textarea{width:100%;font:inherit;font-size:13px;resize:vertical}";
  document.head.append(css);
  const copyBtn=(ta,label)=>h("button",{class:"btn sm",type:"button",text:"Copy",onclick:e=>copyText(ta.value,e.currentTarget,label)});
  const row=(label,hint,ctl)=>h("div",{class:"row"},h("div",{class:"lab"},h("label",{text:label}),hint?h("small",{class:"hint",text:hint}):null),h("div",{class:"ctl"},ctl));
  const cbox=(id,label,on,set,{hintText,disabled,reason}={})=>h("label",{class:"chk big"+(disabled?" off":"")},
    h("input",{type:"checkbox",id,checked:on?true:null,disabled:disabled?true:null,onchange:e=>mut(()=>set(e.target.checked))}),
    h("span",{},label,hintText?h("small",{text:hintText}):null,disabled&&reason?h("small",{class:"reason",text:reason}):null));
  const UC_BLOCKS=[["negGeneral","Core","Low quality, artifacts, borders, watermarks and signatures."],
    ["negCharacter","Anatomy","Bad hands, extra limbs, distorted faces."],
    ["negOutfit","Outfit","Clipping, floating or mismatched clothing."],
    ["negPortrait","Block close-ups","Keeps the whole figure in frame. Stands aside for portrait and upper-body framing."],
    ["ucGuard","Style guard","Keeps Anime from drifting realistic and Realistic from drifting anime."]];
  window.QUC={
    /* the start of the prompt: quality tags, image style, framing, explicit tags, and a preview */
    quality(){
      const f=document.createDocumentFragment(),k=styleKey(),p=pairOf(),blocked=!Policy.explicitAllowed(),reason=Policy.reason();
      f.append(h("div",{class:"checks"},cbox("qAdd","Add quality tags to the prompt",S.out.qAdd!==false,v=>{S.out.qAdd=v},
        {hintText:"Starts every prompt the Prompt and Scene tabs write. Keep the image generator’s own quality-tag setting off."})));
      const seg=h("div",{class:"qucseg",role:"group","aria-label":"Image style"},Object.entries(STY).map(([kk,st])=>{const on=kk===k;
        return h("button",{type:"button",class:"btn sm"+(on?" on primary":""),"data-style":kk,"aria-pressed":on?"true":"false",text:st.label,
          onclick:()=>mut(()=>{S.out.qStyle=kk;const q=pairOf();if(q)delete q.qStyle})})}));
      const ul=STY[k].ultra?h("div",{class:"quclist"},h("label",{class:"chk"},h("input",{type:"checkbox",id:"qUltra",checked:ultraOn()?true:null,
        onchange:e=>mut(()=>{const q=pairOf();if(q)q.ultra=e.target.checked;S.out.ultra=e.target.checked})})," Ultra detail")):null;
      const note=h("p",{class:"muted small qucnote",text:(p&&(p.qStyle||p.ultra)?`This scene sets the ${STY[k].label}${ultraOn()?" (ultra)":""} style; picking one here overrides it. `:"")+
        (STY[k].lead?`Adds “${STY[k].lead}” after the quality tags${ultraOn()?", and the ultra detail tags after the prompt":""}.`:"The studio’s own anime look, with no extra style tags.")});
      f.append(row("Image style",STY[k].mono?"Black and white: colour words are taken out of every prompt.":STY[k].retro?"80s neon comic art; it changes the look only, never the scene.":STY[k].ultra?"Ultra detail adds extra detail tags.":"Anime, Realistic, Manga and Vice City add style tags; Anime and Realistic can add Ultra detail.",h("div",{},seg,ul,note)));
      const fr=h("select",{"aria-label":"Framing",onchange:e=>mut(()=>{S.out.framing=e.target.value})},[["cowboy shot","Cowboy shot"],["from waist up","Waist up"],["upper body","Upper body"],["full body","Full body"],["portrait","Portrait"],["standing straight, facing the viewer, arms relaxed at her sides","Standing, facing viewer"],["","None"]].concat(/^cowboy shot, /.test(S.out.framing||"")?[[S.out.framing,"Her portrait pose"]]:[]).map(([v,l])=>h("option",{value:v,selected:S.out.framing===v?true:null,text:l})));
      f.append(row("Framing","Goes in with the quality tags.",fr));
      f.append(h("div",{class:"checks"},
        cbox("qLewd","Add “sexy, lewd” to the quality tags",!!S.out.lewdtag,v=>{S.out.lewdtag=v},{disabled:blocked,reason}),
        cbox("qExplicit","End the prompt with “NSFW, Explicit”",!!S.out.explicit,v=>{S.out.explicit=v},{disabled:blocked,reason})));
      /* intimate details, per zone: Auto follows the outfit, the pose and the framing */
      if(typeof intimateZones==="function"&&intimateSet().length&&!isMale()){
        let z=null;try{z=intimateGate().why==="policy"?null:intimateZones()}catch(e){}
        const pick=(k,lab,zone)=>{const s=h("select",{"aria-label":lab,onchange:e=>mut(()=>{if(e.target.value)S.out[k]=e.target.value;else delete S.out[k]})},[["","Auto"],["on","Always"],["off","Never"]].map(([v,l])=>h("option",{value:v,selected:(S.out[k]||"")===v?true:null,text:l})));
          const why=z?(zoneShows(z[zone])?"In the prompt: ":"Left out: ")+({bare:"bare",sheer:"seen through",part:"partly covered",hidden:"hidden"})[z[zone].state]+" ("+z[zone].why+").":"Held back for this design.";
          return row(lab,why,s)};
        f.append(pick("zoneB","Nipple and areola details","b"),pick("zoneV","Vagina and pubic hair details","v"))}
      const qa=h("textarea",{id:"qOut",readonly:true,rows:"2","aria-label":"Quality tags"});qa.value=withQualityPreview();
      f.append(h("div",{class:"qucout"},h("div",{class:"nhead"},h("b",{text:"Everything at the start"}),copyBtn(qa,"Quality tags copied")),qa));
      return f;
    },
    /* the negative: Avoid first, then the blocks, and the whole Undesired Content to copy */
    uc(){
      const f=document.createDocumentFragment(),k=styleKey();
      f.append(h("p",{class:"muted small",text:"Paste this into the image generator’s negative prompt (Undesired Content) box, with its preset set to None. Copy Undesired Content beside Copy prompt gives the same text."}));
      const av=h("textarea",{rows:"2",placeholder:"e.g. glasses, short hair","aria-label":"Avoid",oninput:e=>{typing="main";mut(()=>{S.out.avoid=e.target.value},"tavoid");typing="";const n=$("#nOut");if(n)n.value=negText()}});av.value=S.out.avoid||"";
      f.append(row("Avoid","Your own things to keep out. They come first.",av));
      f.append(h("div",{class:"checks"},UC_BLOCKS.filter(([id])=>id!=="ucGuard"||STY[k].guard).map(([id,l,hint])=>cbox(id,l,S.out[id]!==false,v=>{S.out[id]=v},{hintText:hint}))));
      const na=h("textarea",{id:"nOut",readonly:true,rows:"5","aria-label":"Undesired Content"});na.value=negText();
      f.append(h("div",{class:"qucout"},h("div",{class:"nhead"},h("b",{text:"Everything to paste"}),copyBtn(na,"Undesired Content copied")),na,
        h("p",{class:"muted small",text:"Any tag that is also in your prompt is left out automatically."})));
      return f;
    }
  };
  /* Prompt tab: the Ultra checkboxes and a Copy Undesired Content button beside Copy prompt */
  {const pr=document.querySelector('.tabpanel[data-panel="prompt"] .btnrow'),cp=$("#copyBtn");
   if(pr&&cp){pr.before(ultraRow("pu_"));pr.append(h("button",{class:"btn",id:"copyUC",type:"button",text:"Copy Undesired Content",onclick:e=>copyText(negText(),e.currentTarget,"Undesired Content copied")}))}}
  /* Scene tab: the same, beside its prompts */
  {const opts=window.PAIR_OPTS||document.querySelector('.tabpanel[data-panel="pair"] .pairopts'),all=$("#pairAll");
   if(opts){opts.after(ultraRow("pp_"))}
   if(all){const uc=h("textarea",{id:"pairUC",readonly:true,rows:"4","aria-label":"Undesired Content"});
     const blk=h("div",{class:"negblock"},h("div",{class:"nhead"},h("b",{text:"Undesired Content"}),h("button",{class:"btn sm",type:"button",text:"Copy",onclick:e=>copyText(uc.value,e.currentTarget,"Undesired Content copied")})),uc);
     const allBlock=all.closest(".negblock");if(allBlock)allBlock.after(blk);window.__pairUC=uc}}
  renderNeg=function(){
    const q=$("#qOut"),n=$("#nOut"),nv=negText();
    if(q)q.value=withQualityPreview();if(n)n.value=nv;if(window.__pairUC)window.__pairUC.value=nv;
    syncUltra();
  };
  /* what the quality box shows: style lead, ultra detail and quality tags, as added to the prompt */
  function withQualityPreview(){const k=styleKey();return[qualityText(),STY[k].lead,ultraOn()?STY[k].ultra:""].filter(Boolean).join(", ")}
})();

/* ---- v191: the "Ideal" starting point moves into the odd-eyed originals, which are now the "OCs" group (tail block, so
   every earlier block that looks the group up by its old name has already run). Ideal also gets the intimate details it
   was missing, chosen from Danbooru's tags and matched to her warm light-brown skin and soft-peach palette:
     puffy nipples, large areolae (Danbooru: puffy nipples, large areolae), peachy-pink coloring
     a plump, puffy pussy with soft inner labia and a visible clit (Danbooru: plump, puffy pussy, clitoris), shaved
   New options are added where the studio had none for these, so they can be picked for any character. */
(function(){
  const G="Intimate (Danbooru)";
  /* worded to fit the studio's sentences ("Her nipples are …", "Her areolae are …", "Her … vagina is …") */
  const OPT={nippleType:"puffy and perky, always slightly erect",areolaType:"puffy and softly domed",
    vaginaType:"plump and puffy, with soft, glistening inner labia and a visible clit"};
  Object.entries(OPT).forEach(([f,v])=>START.option(f,v,G));
  const t=tplById("ideal");
  if(t){
    Object.assign(t.c,{nippleColor:"peachy pink",nippleType:OPT.nippleType,nippleLength:"medium-length",
      areolaColor:"peachy pink",areolaType:OPT.areolaType,areolaSize:"large",
      vaginaColor:"rosy pink",vaginaType:OPT.vaginaType,pubicHair:"no pubic hair"});
    t.blurb="Powder-blue, milky-white and creamsicle-orange hair with pale-gold highlights, one sky-blue and one honey-orange eye, warm light-brown skin with freckles, a petite and very top-heavy hourglass figure, with puffy peachy-pink nipples on large areolae and a plump, shaved pussy.";
  }
  /* the move and the rename */
  const oc=PRESET_GROUPS.start.find(g=>g.label==="Odd-eyed originals");
  if(oc){
    PRESET_GROUPS.start.forEach(g=>{if(g!==oc){const i=g.keys.indexOf("ideal");if(i>=0)g.keys.splice(i,1)}});
    if(!oc.keys.includes("ideal"))oc.keys.unshift("ideal");
    oc.label="OCs";
  }
})();

/* ---- v192: casting your own characters into the academy scenes.
   - "Keep my character" switch in the Starting points dialog: with it on, picking a scene puts the current design into the
     scene (as character 1, keeping any partner you chose) instead of replacing the design. Other starting points load normally.
   - Each save gets "Use in a scene": it loads the save, turns the switch on and opens the starting points.
   - The Scene tab's character 1 and 2 lists include My saves (pair151). */
(function(){
  const KEY="charstudio.keepchar.v1";
  let keep=false;try{keep=localStorage.getItem(KEY)==="1"}catch(e){}
  const setKeep=v=>{keep=!!v;try{localStorage.setItem(KEY,keep?"1":"0")}catch(e){}const cb=document.getElementById("spKeep");if(cb)cb.checked=keep};
  const cb=h("input",{type:"checkbox",id:"spKeep",onchange:e=>setKeep(e.target.checked)});cb.checked=keep;
  const sw=h("label",{class:"sp-keep",for:"spKeep",title:"With this on, a scene keeps your current character and puts her in it"},cb,
    h("span",{text:" Keep my character in scenes"}));
  const st=document.createElement("style");
  st.textContent=".sp-keep{display:inline-flex;align-items:center;gap:4px;font-size:13px;white-space:nowrap;cursor:pointer;margin:4px 0}";
  document.head.append(st);
  const bar=document.querySelector("#startsDlg .sp-bar");if(bar)bar.append(sw);
  const isScene=e=>!!(e&&e.t&&e.t.out&&e.t.out.pair);
  const sp0=spLoad;
  spLoad=function(e){
    if(keep&&isScene(e)&&window.PAIR&&PAIR.applyScene){
      PAIR.applyScene(e.t);noteRecent(e.key);document.getElementById("startsDlg").close();setTab("pair");try{goStep("scene")}catch(err){}return;
    }
    return sp0(e);
  };
  const rs0=renderSaves;
  renderSaves=function(){
    rs0();
    const saves=readSaves(),rows=document.querySelectorAll("#saveList .saved .btnrow");
    rows.forEach((r,i)=>{const s=saves[i];if(!s)return;
      r.prepend(h("button",{type:"button",class:"btn sm",title:"Load this design and pick a scene to put her in",text:"Use in a scene",onclick:()=>{
        replaceState(s.state);document.getElementById("savesDlg").close();setKeep(true);openStarts();
        const chip=[...document.querySelectorAll("#spGroups .chip")].find(c=>/scene/i.test(c.textContent));if(chip)chip.click();
        toast(`“${s.name}” is loaded. Pick any scene and she goes into it.`)}}));
    });
  };
  window.CAST={setKeep,get keep(){return keep}};
})();

/* ---- v198: "New" sits beside Starting points in the top bar and truly starts over: every step, the Finish settings
   (quality, image style, wording, your own words, Undesired Content) and the Scene tab go back to their defaults.
   Undo brings the previous design back. The Blank row leaves the Starting points dialog. Saves, your own saved
   options and the theme are kept. */
(function(){
  window.newDesign=function(){
    if(!confirm("Start a new, empty design? Everything in the studio is reset. Undo brings this one back."))return;
    try{if(window.CAST)CAST.setKeep(false)}catch(e){}
    document.querySelectorAll('[data-panel="pair"] details').forEach(d=>d.open=false);
    replaceState(blankState());
    try{goStep("concept")}catch(e){}
    setTab("prompt");
    try{window.scrollTo(0,0)}catch(e){}
    toast("New design. Everything is back to its defaults. Undo brings back your previous design.");
  };
  const sb=document.getElementById("startsBtn");
  if(sb){const b=h("button",{type:"button",class:sb.className||"btn",id:"newBtn",title:"Start a new, empty design",text:"New",onclick:()=>newDesign()});sb.before(b)}
  /* v199: the Blank starting point is back, as a blank character: only the character is emptied. The scene (Scene tab)
     and the Finish settings stay, and the scene's own details for character 1 (its expression, its outfit) are put back
     on the empty character, so she can be built from nothing straight into the scene. */
  window.blankCharacter=function(){
    const st={...blankState(),out:JSON.parse(JSON.stringify(S.out)),layers:S.layers,order:S.order};
    const p=st.out.pair;
    if(p&&!isMale()&&(!p.explicit||Policy.explicitAllowed())){
      if(p.c1)Object.entries(p.c1).forEach(([k,x])=>{if(x!=null)st.c[k]=x});
      let so=null;try{so=window.PAIR&&PAIR.sceneOutfit(p.w1,false,st)}catch(e){}
      if(so){so.name=so.name||"Scene outfit";st.outfits=[so];st.cur=0}
      else if(p.explicit){st.outfits=[newOutfit("Nude")];st.cur=0}
    }
    replaceState(st);try{goStep("concept")}catch(e){}
    toast(p?"Blank character. The scene and Finish settings are kept; build her from Concept. Undo brings back the previous character.":"Blank character. Your Finish settings are kept. Undo brings back the previous character.");
  };
  spBlankRow=function(){
    const scene=!!(S.out&&S.out.pair);
    return h("div",{class:"sp-row",role:"listitem"},
      h("button",{type:"button",class:"sp-main start blank",onclick:()=>{document.getElementById("startsDlg").close();blankCharacter()}},
        h("span",{class:"sp-tile blank","aria-hidden":"true"}),
        h("span",{class:"sp-txt"},h("b",{text:"Blank character"}),h("small",{class:"sp-sub",text:scene?"Empties the character only. The scene you have loaded and your Finish settings stay.":"Empties the character only. Your Finish settings stay. Use New to reset everything."}))));
  };
  /* the Finish step's own button does the same */
  const fin=RENDER.finish;
  RENDER.finish=function(){const f=fin.apply(this,arguments);
    try{[...f.querySelectorAll("button")].forEach(b=>{if(b.textContent==="Start blank"){const n=h("button",{type:"button",class:b.className,text:"New design",onclick:()=>newDesign()});b.replaceWith(n)}})}catch(e){}
    return f};
})();

/* ---- v200: intimate details for the starting points that had none. Only designs the safeguard allows explicit
   content for get them; the cheer uniforms (youth-coded outfit) and "Maximum cute" (doll-like impression) are held by
   the safeguard and are left without. Values follow the studio's sentences ("Her nipples are …"). */
(function(){
  const SET={
    /* Creamsicle (OCs): light beige warm skin, honey-gold freckles, soft peach accents; Danbooru: puffy nipples, large areolae, plump pussy */
    creamsicle:{nippleColor:"peachy pink",nippleType:"puffy and perky, always slightly erect",nippleLength:"medium-length",
      areolaColor:"peachy pink",areolaType:"puffy and softly domed",areolaSize:"large",
      vaginaColor:"rosy pink",vaginaType:"plump and puffy, with soft, glistening inner labia and a visible clit",pubicHair:"no pubic hair"},
    /* Obsidian (OCs): pale ivory, silver and charcoal, dark freckles; Danbooru: erect nipples, small areolae, prominent labia, landing strip */
    obsidian:{nippleColor:"dusty rose",nippleType:"firm and erect",nippleLength:"medium-length",
      areolaColor:"dusty rose",areolaType:"smooth",areolaSize:"small",
      vaginaColor:"dusty rose",vaginaType:"soft with prominent inner labia",pubicHair:"a narrow landing strip of pubic hair"}};
  /* the same girl as her other Academy looks */
  const SAME={crowrobes:"crowbody"};
  const F=["nippleColor","nippleType","nippleLength","areolaColor","areolaType","areolaSize","vaginaColor","vaginaType","pubicHair"];
  Object.entries(SAME).forEach(([id,src])=>{const s=tplById(src);if(s)SET[id]=Object.fromEntries(F.filter(f=>s.c[f]).map(f=>[f,s.c[f]]))});
  Object.entries(SET).forEach(([id,v])=>{const t=tplById(id);if(!t||!t.c||t.c.sex==="male")return;if(F.some(f=>t.c[f]))return;Object.assign(t.c,v)});
})();

/* ---- v204: the side panel's tabs say what they hold: Character prompt, Character layers, Checks, Scene. The longer
   names wrap to two short lines and every tab keeps the same width, so the row stays even. */
(function(){
  const set=(id,text)=>{const b=document.querySelector(`.tabs [data-tab="${id}"]`);if(!b)return;
    const tn=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(tn)tn.textContent=text+(b.querySelector(".badge")?" ":"");else b.prepend(text)};
  set("prompt","Character prompt");set("layers","Character layers");set("pair","Scene prompt");
  const tl=document.querySelector(".tabs");if(tl)tl.setAttribute("aria-label","Prompt and scene panels");
  const st=document.createElement("style");
  st.textContent=".tabs button{flex:1 1 0;min-width:0;white-space:normal;line-height:1.2;text-align:center;font-size:13.5px;padding:8px 6px;min-height:52px}"+
    ".tabs button .badge{flex:none}";
  document.head.append(st);
})();

/* ---- v210: biographies for the Academy girls. The finished ones are in EVERSPIRE_DATA.bios (data-everspire_data.js), which
   replaces each girl's whole entry at every start; the first versions that used to be here (370 KB) are in git before 3.30. ---- */
const BIOS=Object.fromEntries("griffin badger raven serpent wolf swan dragon stag shark penguin fox lovebird flamingo kraken salmon crow owl rat lioness panda firefly scorpion tiger butterfly phoenix unicorn dolphin leopard lynx hummingbird peacock jellyfish crane raccoon panther coyote orca harpseal narwhal arcticfox jaguar cheetah cougar caracal bee mantis spider ladybug moth dragonfly beetle serval cobra viper chameleon gecko crocodile iguana axolotl frog turtle hyena jackal husky dingo fennec shiba eagle falcon hawk vulture osprey magpie snowyowl macaw cockatoo birdofparadise kingfisher polarbear otter reindeer beluga ermine puffin seahorse manta koi eel angelfish rabbit squirrel hedgehog redpanda koala kitsune pegasus kirin sphinx siren manticore sovereign valkyrie android automaton golem hologram cipher archive medic companion seraph nereid vector voyager glitch muse lullaby bloom titan prototype horizon eclipse umbra penumbra oblivion hush aurora comet nova entropy pulsar cradle quasar singularity rapture maw stardust wraith nebula hollow".split(" ").map(h=>[h,{}]));
