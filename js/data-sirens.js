/* ---- 2026-12-01: Sirens, restored and rewritten (owner). The first Sirens set was purged by mistake: its looks were called
   "wolfsiren", and the purge took the House named Siren for their girl, so the set seemed to reach only one House. These four
   reach every girl. Keys "srn1".."srn4" end in no House name. All adult women (18+ by their biographies). Two keep the dark
   sea's fish tail, two walk on land. Each look has a second, barer outfit, and each girl gets her own pose, expression and
   corner of the setting from the row. Colours come from her own palette. ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.set||typeof START==="undefined"||typeof tplById!=="function")return;
  const H=ACAD.HOUSES.slice();
  const must=s=>`an anime style with high detail, ${s}, and particular emphasis on highly detailed skin, hair and eyes`;
  const TAIL={age:"woman",bodyForm:"mermaid tail (no legs)",earStyle:"fin-like ears",skinFinish:"wet glistening skin with a pearl-like sheen",pupilStyle:"glowing pupils"};
  const LAND={age:"woman",earStyle:"fin-like ears",skinFinish:"wet glistening skin beaded with seawater",pupilStyle:"glowing pupils"};
  const G="Sirens";
  /* [key, set label, outfit name, items, second outfit, expressions, poses, settings, Danbooru tags, theme, character fields] */
  const L=[
  ["srn1","Sirens","Siren of the Black Rocks",
    {top:["{c} kelp-and-pearl micro bikini top","@primary"],neckAccessory:["{c} pearl choker with a dripping pendant","black"],headwear:["{c} crown of shells coral and bones","@accent"],waistAccessory:["layered strands of pearls draped low across her bare hips","-"],wristAccessory:["{c} salt-crusted rope bracelets hung with coins","@accent"],shoulderPiece:["torn wet fishing net draped around her like a shawl","-"]},
    {oname:"Song without a stitch",items:{neckAccessory:["{c} pearl choker with a dripping pendant","black"],headwear:["{c} crown of shells coral and bones","@accent"],waistAccessory:["layered strands of pearls draped low across her bare hips","-"]}},
    ["hypnotic half-lidded gaze with her lips parted in song","hungry seductive smile showing a small fang","breathless open-mouthed moan of a song","slow wicked come-closer smile"],
    ["lounging back on a wet black rock with her chest arched up to the moon","rising from the waves with both arms outstretched and water streaming down her breasts","lying on her stomach on the rocks with her breasts pressed together and her tail curled behind her","combing her wet hair with a bone comb with one arm raised and her back arched","clutching a broken mast between her breasts as the waves lift her","beckoning toward a ship with one curling finger while her other hand cups her breast"],
    ["jagged black rocks in a stormy sea at night with lightning over a shipwreck","a moonlit reef of broken ships with glowing foam around her","a black sea cave mouth lit by drowned lanterns","a storm-lashed spire of rock with torn sails flying behind her"],
    "mermaid, monster girl, wet, wet hair, dripping, bikini, micro bikini, underboob, sideboob, cleavage, pearl necklace, choker, crown, coral, fishnets, ocean, night, storm, lightning, shipwreck, shiny skin, seductive smile, sexually suggestive","a siren of the dark sea",TAIL],
  ["srn2","Sirens: Sunken Grotto","Treasure of the grotto",
    {top:["long strands of {c} pearls draped over her bare breasts","black"],headwear:["{c} jeweled coral tiara","@accent"],neckAccessory:["{c} pirate coin necklace","gold"],waistAccessory:["fine {c} body chain looped from her throat to her waist","gold"],wristAccessory:["{c} jeweled arm cuffs joined by fine chains","@accent"],earAccessory:["long pearl drop earrings","-"],shoulderPiece:["sheer wet {c} silk veil trailing behind her","@secondary"]},
    {oname:"Dripping in gold",items:{headwear:["{c} jeweled coral tiara","@accent"],waistAccessory:["fine {c} body chain looped from her throat to her waist","gold"],earAccessory:["long pearl drop earrings","-"]}},
    ["greedy half-lidded smile","dazed blissful look with her tongue at the corner of her mouth","haughty come-and-take-it smirk","flushed breathless longing gaze"],
    ["sprawled on her back across a hill of gold with her arms stretched above her head","sitting on an open treasure chest with her back arched and both hands in her wet hair","lying on her side on the gold while pouring coins over her bare breasts","leaning forward on both hands at the edge of the pool with her breasts hanging free","reclining against a drowned statue with one hand sliding down her stomach","pulling a string of pearls slowly through her parted lips"],
    ["a flooded sea grotto heaped with gold and lit by glowing blue water","the hold of a sunken galleon with sunbeams falling through the broken deck","a drowned throne room of coral and treasure","a hidden cave pool under a shaft of moonlight with gold glittering below the surface"],
    "mermaid, monster girl, topless, breasts, nipples, body chain, jewelry, pearl necklace, gold, treasure, coin, tiara, armlet, wet, wet hair, shiny skin, cave, underwater light, veil, navel, arched back, sexually suggestive","a siren lolling on her stolen treasure",TAIL],
  ["srn3","Sirens: Captain's Cabin","The captain's prize",
    {outerwear:["{c} captain's long coat with braided trim hanging wide open over her naked body","@primary"],headwear:["{c} tricorne hat tipped over one eye","@primary"],waistAccessory:["wide {c} leather sword belt slung low on her bare waist","brown"],neckAccessory:["{c} pearl choker","black"],legwear:["torn wet {c} fishnet thigh-high stockings","@extra"],gloves:["{c} lace fingerless gloves","@secondary"],thighAccessory:["{c} leather thigh strap with a tucked pearl-handled dagger","brown"]},
    {oname:"Out of the coat",items:{headwear:["{c} tricorne hat tipped over one eye","@primary"],neckAccessory:["{c} pearl choker","black"],legwear:["torn wet {c} fishnet thigh-high stockings","@extra"]}},
    ["triumphant half-lidded smirk","teasing smile with her finger between her teeth","lazy satisfied smile","hungry predatory grin"],
    ["lounging in the captain's chair with one leg hooked over the arm","lying back across the chart table with the coat fallen open and her hands above her head","kneeling on the bunk with her back arched and the coat slipping off her shoulders","leaning against the stern windows holding the coat open with both hands","sitting on the edge of the desk with her thighs parted and a goblet in her hand","crawling across the maps toward the viewer"],
    ["a ship captain's cabin lit by swinging lanterns with maps scattered across the desk","a candlelit stern cabin with a storm beyond the windows","a velvet-draped pirate cabin heaped with stolen silk","the captain's bunk at dawn with the sea rolling past the glass"],
    "pirate, open coat, naked coat, coat, tricorne, nipples, navel, pussy, fishnet thighhighs, torn legwear, choker, thigh strap, dagger, belt, ship, cabin, lantern, candle, map, wet, shiny skin, seductive smile, sexually suggestive","a siren who took the captain's ship and the captain's coat",LAND],
  ["srn4","Sirens: Moonlit Shallows","Washed ashore",
    {top:["soaked see-through {c} shift clinging to every curve and slipping off one breast","white"],neckAccessory:["{c} seashell pendant on a wet cord","@accent"],headwear:["{c} wreath of sea flowers and kelp","@accent"],wristAccessory:["{c} strings of tiny shells wrapped around her wrists","@secondary"],thighAccessory:["{c} garter of pearls around one thigh","@primary"],earAccessory:["{c} scallop shell earrings","@accent"]},
    {oname:"Skin and seafoam",items:{headwear:["{c} wreath of sea flowers and kelp","@accent"],thighAccessory:["{c} garter of pearls around one thigh","@primary"],neckAccessory:["{c} seashell pendant on a wet cord","@accent"]}},
    ["slow knowing smile over her shoulder","soft parted lips and a flushed cheek","soft teasing smile with lowered lashes","pleading heavy-lidded gaze"],
    ["lying in the shallows on her back with the foam washing over her thighs","kneeling in the surf wringing out her hair with her back arched","crawling up the wet sand on her hands and knees","standing knee-deep with the soaked shift lifted in both hands","sitting back on her heels in the foam with both arms crossed under her breasts","stretched on her side along the tideline with one knee drawn up"],
    ["a silver moonlit beach with gentle surf and bioluminescent foam","a hidden cove under a huge full moon with stars on the water","a tide pool shore glittering with shells under moonlight","a misty midnight beach with the lights of a lost ship far out"],
    "wet, wet clothes, see-through clothes, white dress, clothes lift, one breast out, nipples, navel, pussy, seashell, wreath, thigh garter, beach, ocean, night, full moon, bioluminescence, shallow water, shiny skin, arched back, sexually suggestive","a siren washed ashore and entirely pleased about it",LAND]];
  {const seen=new Set();
    L.forEach(([, ,,items,second,ex,po,,,,c])=>{
      [items,second.items].forEach(x=>Object.entries(x).forEach(([f,a])=>{const k=f+"|"+a[0];if(seen.has(k))return;seen.add(k);ACAD.items(f,[a[0]],"LS","costume,fantasy")}));
      ACAD.opts("expression",ex,G);ACAD.opts("posture",po,G);
      Object.entries(c).forEach(([f,v])=>ACAD.opts(f,[v],G))})}
  let after="Academy Mermaids";
  L.forEach(([suf,name,oname,items,second,ex,po,set,tags,theme,c],n)=>{
    const label="Academy "+name;
    ACAD.set(label,after,suf,theme.replace(/^a(n)? /,""),"costume",{tags:["siren","fantasy","revealing","lewd"],oname,c},
      EV_MAP("sirens",H,(h,i)=>[h,items,ex[(i+n)%ex.length],po[(i+n*2)%po.length],theme,{more:[second]}]));
    after=label;
    EV_EACH("sirens",H,(h,i)=>START.patchOut(h+suf,{must:must(set[(i+n)%set.length]),notes:tags}));
  });
  ACAD.SIRENS={looks:L.length,girls:H.length};
})();
