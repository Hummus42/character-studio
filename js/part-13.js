/* the waves: one girl per sister in each batch (a sister's sets can be re-cut for one new girl per pass) */
(function(){
  if(typeof ACAD==="undefined"||typeof ACAD_WAVE!=="function"||typeof SV249==="undefined")return;
  const T0=performance.now(),by={};SV249.girls.forEach(g=>{by[g.k]=g});
  /* the girls who stand apart from the Academy's Houses (counts of "the hundred" leave them out) */
  ACAD.APART=new Set(SV249.girls.map(g=>g.k));
  SV249.batches.forEach((ks,i)=>{const L={},H={},M={},S={};ks.forEach(k=>{L[k]=SV249.lore[k];H[k]=SV249.heads[k];M[k]=SV249.men[k];S[k]=SV249.sig[k]});
    try{ACAD_WAVE(ks.map(k=>by[k]),L,H,M,S,"249_"+i,null,ACAD.WAVE_ONLY)}catch(e){if(window.console)console.warn("v249 wave "+i,e)}});
  /* her boyfriend and headmistress by name */
  const T=id=>typeof tplById==="function"?tplById(id):null;
  Object.entries(SV249.manNames).forEach(([k,n])=>{const t=T(k+"man");if(t)t.bio=Object.assign({},t.bio||{},{fullName:n})});
  Object.entries(SV249.headNames).forEach(([k,n])=>{const t=T(k+"head");if(t)t.bio=Object.assign({},t.bio||{},{fullName:n})});
  ACAD.SV249_MS=Math.round(performance.now()-T0);
})();

/* ---- v300: The Clockwork and The Vigil: every option and outfit item their Houses use, registered in the editor's own lists, so any user can pick them.
   Early block: runs before the canon girls' sets are made. ---- */
(function(){
  if(typeof START==="undefined"||!START.option||!START.item)return;
  const C=[["faceShape","refined, high-cheekboned face","Angular and refined"],["eyeShape","almond-shaped eyes with a steady gaze","Large and expressive"],["lashNatural","long, pale gold eyelashes","Natural"],["browShape","straight, composed brows","Thick and bold"],["expression","calm, composed half-smile","Everyday"],["impression","a regal, exacting poise","Natural and everyday"],["hairStyle","high braided crown with long loose tails","Short Styles"],["hairTexture","smooth and straight","Texture"],["hairMovement","falls in long loose tails past her waist","Short / Medium"],["eyeshadowStyle","thin gold liner","Eyeshadow"],["lashStyle","long natural lashes","Lashes"],["bodySoftness","slender, elegant figure","Overall Build"],["bustWeight","light natural fullness","Fullness"],["hipShape","gently curved hips","Hips"],["markings","a faint clockface halo of fine brass lines glowing behind her head","Scars and tattoos"],["bodyMarkings","faint glowing gear-line seams at her shoulders, elbows and knees","Freckles and marks"],["faceMark","a tiny gear-shaped mark at one temple","Fantasy marks"],["irisDetail","a fine ring of tiny gear teeth in her irises","Natural Detail"],["faceShape","refined, mature face","Angular and refined"],["browShape","straight, severe brows","Thick and bold"],["expression","composed, assured expression","Everyday"],["impression","a mature woman with a straight, sharp gaze","Natural and everyday"],["hairStyle","neat bun","Short Styles"],["hairTexture","fine and smooth","Texture"],["bangs","swept-back, open forehead","Stylized Bangs"],["skinFinish","smooth skin with fine laugh lines","Natural finishes"],["makeupStyle","minimal, matte makeup","Overall Style"],["lipFinish","muted rose lips","Lips"],["handShape","capable, mature hands","Hands"],["markings","thin brass seams along her wrists","Scars and tattoos"],["faceMark","fine laugh lines","Fantasy marks"],["hairMovement","is pinned neatly in a bun","Short / Medium"],["markings","faint brass hairline gear patterns along his wrists","Young men"],["faceShape","long, grave face","Young men"],["expression","grave, steady look","Young men"],["mouthShape","thin mouth","Young men"],["impression","an air of the timekeeper","Young men"],["eyeShape","steady eyes","Young men"],["hairStyle","tousled, side-parted style","Young men"],["bangs","short side-swept fringe","Men’s Bangs"],["skinFinish","smooth, healthy skin","Men’s skin"],["bustSize","lean, defined chest","Young men"],["shoulderShape","straight shoulders","Young men"],["armShape","lean arms","Young men"],["handShape","long, elegant hands","Young men"],["buttSize","lean butt","Young men"],["bodySoftness","lean, slender build","Young men"],["penisType","smooth and straight","More"],["pubicHair","a natural patch of pubic hair","More"],["hairMovement","falls neatly to one side","Men"],["bodyHair","a smooth, hairless chest","Men"],["faceShape","soft round face","Angular and refined"],["mouthShape","small, neat lips","Full and plush"],["eyeShape","wide-set, watchful eyes","Large and expressive"],["browShape","thin, level brows","Thick and bold"],["expression","mild, knowing smile","Everyday"],["impression","a gentle, watchful intelligence","Natural and everyday"],["hairStyle","jaw-length bob","Short Styles"],["hairMovement","swings neatly at her jaw","Short / Medium"],["eyeshadowStyle","thin ink-blue liner","Eyeshadow"],["blushStyle","faint blush","Blush"],["handShape","slender, ink-stained hands","Hands"],["nippleType","soft","Explicit (adult)"],["bodySoftness","soft, curvy figure","Overall Build"],["markings","thin brass seams along her wrists and the backs of her hands","Scars and tattoos"],["faceMark","a tiny ink-dot beauty mark","Fantasy marks"],["noseShape","soft rounded nose","Small, button and upturned"],["mouthShape","gentle, smiling lips","Full and plush"],["impression","a mature woman with a warm, kindly gaze","Natural and everyday"],["makeupStyle","light, natural makeup","Overall Style"],["markings","faint ink stains on his fingers","Young men"],["faceShape","narrow, expressive face","Young men"],["expression","crooked, easy grin","Young men"],["browShape","thin, expressive brows","Young men"],["impression","an air of the cartographer","Young men"],["mouthShape","soft, parted lips","Full and plush"],["eyeShape","heavy-lidded, hypnotic eyes","Large and expressive"],["browShape","softly sloping brows","Thick and bold"],["expression","slow, hypnotic half-smile","Everyday"],["impression","a slow, hypnotic calm","Natural and everyday"],["hairStyle","long wavy hair with a slow, swaying drift","Short Styles"],["bangs","long parted bangs","Stylized Bangs"],["hairMovement","sways softly in slow waves","Short / Medium"],["makeupStyle","soft, dreamy makeup","Overall Style"],["eyeshadowStyle","silvery teal eyeshadow","Eyeshadow"],["lipFinish","soft peach lips","Lips"],["markings","fine silver pendulum arcs traced across her collarbones","Scars and tattoos"],["faceMark","a thin silver seam at each temple","Fantasy marks"],["noseShape","refined nose","Small, button and upturned"],["mouthShape","soft, still lips","Full and plush"],["browShape","gently arched brows","Thick and bold"],["impression","a mature woman with a calm, unhurried gaze","Natural and everyday"],["hairStyle","a loose, center-parted style","Short Styles"],["makeupStyle","soft, understated makeup","Overall Style"],["lipFinish","soft nude lips","Lips"],["hairMovement","falls straight down her back","Short / Medium"],["lashStyle","soft, natural lashes","Lashes"],["markings","a small silver gear charm at his throat","Young men"],["faceShape","soft, angular face","Young men"],["expression","lazy, soft smile","Young men"],["mouthShape","full mouth","Young men"],["impression","an air of the dancer","Young men"],["hairStyle","soft waves","Short Styles"],["bangs","wavy bangs falling over his forehead","Men’s Bangs"],["penisSize","above average","More"],["hairMovement","falls in loose waves over his forehead","Men"],["noseShape","button nose","Small, button and upturned"],["lashNatural","thick, copper eyelashes","Natural"],["expression","bright, bubbly open-mouthed grin","Everyday"],["impression","a bright, bouncing energy","Natural and everyday"],["hairStyle","high twin tails tied with brass springs","Short Styles"],["hairTexture","bouncy and springy","Texture"],["bangs","short side-swept bangs","Stylized Bangs"],["hairMovement","bounces in springy twin tails","Short / Medium"],["nailStyle","short, practical fingernails","Nails"],["eyeshadowStyle","coppery shimmer on the lids","Eyeshadow"],["blushStyle","rosy cheek blush","Blush"],["bodySoftness","petite, softly curved figure","Overall Build"],["torsoShape","petite torso","Natural and realistic"],["stomachShape","soft flat stomach","Stomach"],["markings","small brass spring coils at the base of each twin tail","Scars and tattoos"],["faceMark","a dusting of freckles","Fantasy marks"],["noseShape","small, neat nose","Small, button and upturned"],["mouthShape","firm, cheerful lips","Full and plush"],["browShape","neat, level brows","Thick and bold"],["impression","a mature woman with a quick, bright gaze","Natural and everyday"],["hairStyle","long side braid","Short Styles"],["makeupStyle","barely-there makeup","Overall Style"],["waistShape","firm, narrow waist","Waist"],["hairMovement","hangs in a long side braid","Short / Medium"],["blushStyle","rosy cheeks","Blush"],["markings","a freckled nose and scraped knuckles","Young men"],["faceShape","round, freckled face","Young men"],["expression","wide, boyish grin","Young men"],["mouthShape","soft mouth","Young men"],["impression","an air of the sprinter","Young men"],["bustSize","thick, solid chest","Young men"],["bustShape","broad pecs","Young men"],["bustWeight","solid","Young men"],["torsoShape","barrel torso","Young men"],["armShape","thick arms","Young men"],["handShape","broad, strong hands","Young men"],["stomachShape","softly muscled stomach","Young men"],["buttSize","solid butt","Young men"],["legShape","sturdy legs","Young men"],["bodySoftness","stocky, solid build","Young men"],["eyeShape","narrow, squinting eyes","Large and expressive"],["expression","cheerful, lopsided grin","Everyday"],["impression","a warm, capable bluntness","Natural and everyday"],["hairStyle","short messy crop with goggles pushed up","Short Styles"],["hairMovement","sticks up in messy tufts","Short / Medium"],["skinFinish","smooth skin with a faint smudge of oil","Natural finishes"],["nailStyle","short, clean nails with oil under them","Nails"],["makeupStyle","bare-faced","Overall Style"],["blushStyle","flushed, windburned cheeks","Blush"],["handShape","strong, calloused, oil-stained hands","Hands"],["nippleColor","chocolate rose","Fantasy"],["areolaColor","chocolate rose","Fantasy"],["vaginaColor","rich brown","Fantasy"],["markings","oil smudges and a thin brass seam along each forearm","Scars and tattoos"],["faceMark","a streak of grease on her cheek","Fantasy marks"],["hairStyle","hair tied up under a headscarf","Short Styles"],["nippleColor","warm rose","Fantasy"],["areolaColor","warm rose","Fantasy"],["hairMovement","is tied up under a headscarf","Short / Medium"],["markings","burn scars along his forearms","Young men"],["expression","warm, sooty grin","Young men"],["browShape","thick, sooty brows","Young men"],["impression","an air of the smith","Young men"],["facialHair","short trimmed beard","Young men"],["handShape","big, calloused hands","Young men"],["mouthShape","full, relaxed lips","Full and plush"],["eyeShape","soft, drooping eyes","Large and expressive"],["browShape","soft, low brows","Thick and bold"],["impression","a sunny, unhurried warmth","Natural and everyday"],["hairStyle","long side braid over one shoulder","Short Styles"],["bangs","loose face-framing pieces","Stylized Bangs"],["hairMovement","rests in a braid over one shoulder","Short / Medium"],["makeupStyle","soft, sun-kissed makeup","Overall Style"],["eyeshadowStyle","warm gold eyeshadow","Eyeshadow"],["lipFinish","soft honey lips","Lips"],["blushStyle","warm cheek blush","Blush"],["markings","a faint sun-ray pattern of gold lines fanning from her shoulder blades","Scars and tattoos"],["faceMark","a gold gnomon-shaped beauty mark","Fantasy marks"],["markings","a sprinkle of sun-freckles","Young men"],["faceShape","open, sun-browned face","Young men"],["expression","easy, sun-warmed smile","Young men"],["impression","an air of the gardener","Young men"],["hairStyle","tight curls","Young men"],["bangs","curly bangs over his forehead","Men’s Bangs"],["bustSize","firm, defined chest","Young men"],["bustWeight","moderate definition","Young men"],["shoulderShape","square shoulders","Young men"],["torsoShape","athletic V-shaped torso","Young men"],["handShape","capable, strong hands","Young men"],["hairMovement","bounces in loose curls","Men"],["noseShape","fine straight nose","Small, button and upturned"],["mouthShape","full, glossy lips","Full and plush"],["eyeShape","hooded, sultry eyes","Large and expressive"],["browShape","sculpted, arched brows","Thick and bold"],["expression","slow, sultry smile","Everyday"],["impression","a slow, indulgent allure","Natural and everyday"],["hairStyle","long loose waves swept to one side","Short Styles"],["hairTexture","glossy waves","Texture"],["hairMovement","falls in loose, glossy waves","Short / Medium"],["makeupStyle","glamorous evening makeup","Overall Style"],["lipFinish","glossy burgundy lips","Lips"],["handShape","soft, elegant hands","Hands"],["bodySoftness","voluptuous hourglass figure with a soft feminine body","Overall Build"],["waistShape","very narrow, defined hourglass waist","Waist"],["buttSize","very full, round butt","Butt"],["torsoShape","soft hourglass torso","Natural and realistic"],["armShape","soft, rounded arms","Natural and realistic"],["markings","fine gold sand-like shimmer along her collarbones","Scars and tattoos"],["noseShape","delicate nose","Small, button and upturned"],["eyeShape","sparkling, almond-shaped eyes","Large and expressive"],["browShape","sculpted, high brows","Thick and bold"],["impression","a mature woman with a glittering, confident gaze","Natural and everyday"],["makeupStyle","glamorous soft makeup","Overall Style"],["hairMovement","falls in soft waves","Short / Medium"],["lashStyle","long, curled lashes","Lashes"],["blushStyle","soft rose blush","Blush"],["markings","a small gold signet ring","Young men"],["expression","amused, knowing smile","Young men"],["impression","an air of the host","Young men"],["hairStyle","slicked-back style","Young men"],["hairTexture","smooth and glossy","Young men"],["bangs","a swept-back, open forehead","Men’s Bangs"],["hairMovement","stays slicked back","Men"],["eyeShape","narrow, unblinking eyes","Large and expressive"],["browShape","sharp, level brows","Thick and bold"],["expression","stern, level stare","Everyday"],["impression","a rigid, drilled severity","Natural and everyday"],["hairTexture","stiff and straight","Texture"],["bangs","slicked-back, no bangs","Stylized Bangs"],["hairMovement","stays scraped back in a tight bun","Short / Medium"],["makeupStyle","severe, matte makeup","Overall Style"],["eyeshadowStyle","thin steel-gray liner","Eyeshadow"],["lipFinish","pale, matte lips","Lips"],["markings","thin steel seams along her jaw and the backs of her knees","Scars and tattoos"],["faceMark","a faint tick-mark beside one eye","Fantasy marks"],["markings","a faint line from a drill-sergeant's cap","Young men"],["faceShape","square-jawed face","Young men"],["impression","an air of the drum major","Young men"],["hairStyle","close-cropped style","Young men"],["hairTexture","dense and coarse","Young men"],["bangs","a clean, open forehead","Men’s Bangs"],["hairMovement","stays cropped close","Men"],["noseShape","small freckled nose","Small, button and upturned"],["eyeShape","wide, anxious eyes","Large and expressive"],["browShape","wispy, uneven brows","Thick and bold"],["expression","shy, flustered smile","Everyday"],["impression","a shy, studious earnestness","Natural and everyday"],["hairStyle","long braid tied with a ribbon","Short Styles"],["hairMovement","hangs in a braid down her back","Short / Medium"],["blushStyle","a flustered flush","Blush"],["markings","faint printed-text lines in pale brown at the nape of her neck","Scars and tattoos"],["faceMark","freckles across her nose and cheeks","Fantasy marks"],["markings","rain-spotted spectacles","Young men"],["faceShape","soft, boyish face","Young men"],["expression","shy, bookish smile","Young men"],["browShape","soft, uneven brows","Young men"],["impression","an air of the meteorologist","Young men"],["bustSize","soft chest","Young men"],["bustShape","soft pecs","Young men"],["handShape","gentle hands","Young men"],["hipShape","soft hips","Young men"],["buttSize","soft butt","Young men"],["legShape","soft legs","Young men"],["bodySoftness","soft, slightly rounded build","Young men"],["noseShape","dainty nose","Small, button and upturned"],["eyeShape","sparkling, upturned eyes","Large and expressive"],["browShape","delicately arched brows","Thick and bold"],["expression","dazzling, confident smile","Everyday"],["impression","a dazzling, showpiece grace","Natural and everyday"],["hairStyle","twin high buns with long drifting side locks","Short Styles"],["hairTexture","silky and shimmering","Texture"],["hairMovement","drifts and shimmers in long side locks","Short / Medium"],["nailStyle","long, glossy opal fingernails","Nails"],["makeupStyle","dazzling, shimmering makeup","Overall Style"],["eyeshadowStyle","pearlescent opal eyeshadow","Eyeshadow"],["markings","a spinning ring of fine gold gears glowing faintly at her sternum","Scars and tattoos"],["faceMark","a tiny jewel at the corner of one eye","Fantasy marks"],["markings","a jeweler's loupe on a chain","Young men"],["faceShape","slim, precise face","Young men"],["expression","careful, focused look","Young men"],["browShape","fine, neat brows","Young men"],["impression","an air of the jeweler","Young men"],["mouthShape","pale, thin lips","Full and plush"],["eyeShape","wide, pale eyes","Large and expressive"],["pupilStyle","star-shaped pupils","Pupils"],["lashNatural","fine, pale eyelashes","Natural"],["browShape","high, faint brows","Thick and bold"],["expression","serene, knowing look","Everyday"],["impression","an enigmatic, candlelit calm","Natural and everyday"],["hairStyle","very long straight hair parted in the middle","Short Styles"],["bangs","center-parted bangs","Stylized Bangs"],["hairMovement","falls perfectly straight to her hips","Short / Medium"],["makeupStyle","pale, ethereal makeup","Overall Style"],["eyeshadowStyle","silver-white eyeshadow","Eyeshadow"],["lipFinish","pale lilac lips","Lips"],["lashStyle","fine pale lashes","Lashes"],["markings","a faint third-eye mark of silver light at the center of her forehead","Scars and tattoos"],["bodyMarkings","a faint constellation of tiny stars scattered across her chest and shoulders","Freckles and marks"],["irisDetail","a single candle-flame glint in her irises","Natural Detail"],["markings","faint starfield freckles across the backs of her hands","Scars and tattoos"],["markings","faint wax-spots on his sleeves","Young men"],["faceShape","pale, narrow face","Young men"],["expression","quiet, watchful look","Young men"],["browShape","dark, level brows","Young men"],["impression","an air of the reader","Young men"],["noseShape","small upturned nose","Small, button and upturned"],["mouthShape","wide mouth with small fangs","Full and plush"],["eyeShape","wide, catlike eyes","Large and expressive"],["browShape","thick, mischievous brows","Thick and bold"],["expression","gleeful, fanged grin","Everyday"],["impression","a theatrical, mischievous menace","Natural and everyday"],["hairStyle","wild long hair with violet glow at the tips","Short Styles"],["bangs","messy side-swept bangs","Stylized Bangs"],["hairMovement","stands wild and voluminous, with a faint violet glow at the tips","Short / Medium"],["nailStyle","long, sharp black fingernails","Nails"],["makeupStyle","dramatic, smudged makeup","Overall Style"],["blushStyle","flushed cheeks","Blush"],["handShape","long, sharp-nailed hands","Hands"],["markings","two small curved black horns and a faint violet shimmer in her hair","Scars and tattoos"],["faceMark","a tiny fang-shaped beauty mark","Fantasy marks"],["mouthShape","wry, curved lips","Full and plush"],["eyeShape","sharp, knowing eyes","Large and expressive"],["impression","a mature woman with a sharp, knowing gaze","Natural and everyday"],["hairStyle","wild curls","Short Styles"],["hairTexture","thick, wild curls","Texture"],["makeupStyle","dramatic smoky makeup","Overall Style"],["hairMovement","springs out in wild curls","Short / Medium"],["markings","small black stud earrings","Young men"],["expression","sleepless, mischievous grin","Young men"],["browShape","dark, mischievous brows","Young men"],["impression","an air of the haunt","Young men"],["hairStyle","messy, tousled style","Young men"],["bangs","messy bangs falling forward","Men’s Bangs"],["noseShape","tiny nose","Small, button and upturned"],["mouthShape","small, pouting lips","Full and plush"],["expression","drowsy, half-lidded smile","Everyday"],["impression","a drifting, half-asleep tenderness","Natural and everyday"],["hairStyle","long wavy hair floating as if underwater","Short Styles"],["hairMovement","floats gently around her as if underwater","Short / Medium"],["makeupStyle","soft, pastel makeup","Overall Style"],["eyeshadowStyle","pale lavender eyeshadow","Eyeshadow"],["markings","a faint glow of tiny drifting stars in her hair","Scars and tattoos"],["faceMark","sleepy shadow under each eye","Fantasy marks"],["markings","a faint crescent-shaped birthmark on his neck","Young men"],["faceShape","soft, sleepy face","Young men"],["expression","drowsy, gentle smile","Young men"],["impression","an air of the sleepwalker","Young men"],["mouthShape","thin, deadpan lips","Full and plush"],["eyeShape","tired, wide-open eyes","Large and expressive"],["browShape","heavy, low brows","Thick and bold"],["expression","deadpan, tired half-smile","Everyday"],["impression","a sleepless, caffeinated drawl","Natural and everyday"],["hairStyle","short, messy bedhead with a loose ponytail stub","Short Styles"],["hairTexture","messy and tousled","Texture"],["hairMovement","sticks out in a messy bedhead","Short / Medium"],["makeupStyle","bare, tired makeup","Overall Style"],["lipFinish","dry, natural lips","Lips"],["markings","dark sleepless shadows under her eyes","Scars and tattoos"],["faceMark","a small coffee-ring tattoo on her wrist","Fantasy marks"],["hairStyle","messy bedhead","Short Styles"],["hairTexture","wiry and tangled","Texture"],["hairMovement","sticks out in a wild tangle","Short / Medium"],["markings","coffee stains on his sleeves","Young men"],["faceShape","hollow-cheeked face","Young men"],["expression","weary, deadpan half-smile","Young men"],["impression","an air of the barista","Young men"],["eyeShape","pale, unfocused eyes","Large and expressive"],["expression","calm, otherworldly half-smile","Everyday"],["impression","an elegant, otherworldly stillness","Natural and everyday"],["hairStyle","long straight hair under a black lace veil","Short Styles"],["hairMovement","falls straight beneath the veil","Short / Medium"],["nailStyle","long, black fingernails","Nails"],["makeupStyle","pale, elegant makeup","Overall Style"],["eyeshadowStyle","black smoky eyeshadow","Eyeshadow"],["lashStyle","long, dark lashes","Lashes"],["handShape","long, pale, elegant hands","Hands"],["markings","faint ghost-white wisps drifting around her hands","Scars and tattoos"],["faceMark","a thin silver line across her closed lips","Fantasy marks"],["hairStyle","hair under a black lace veil","Short Styles"],["markings","black leather gloves","Young men"],["faceShape","gaunt, elegant face","Young men"],["expression","pale, solemn look","Young men"],["impression","an air of the spiritualist","Young men"],["hairStyle","loose style tied at the nape","Young men"],["bangs","long strands framing his face","Men’s Bangs"],["hairMovement","falls loosely to his shoulders","Men"],["noseShape","strong, graceful nose","Small, button and upturned"],["mouthShape","deep, full lips","Full and plush"],["eyeShape","almond-shaped eyes with a warm gaze","Large and expressive"],["expression","warm, commanding smile","Everyday"],["impression","a commanding, velvet warmth","Natural and everyday"],["hairStyle","elegant updo with loose curls","Short Styles"],["hairTexture","glossy curls","Texture"],["hairMovement","stays pinned up in an elegant updo with a few loose curls","Short / Medium"],["nailStyle","long, polished fingernails","Nails"],["makeupStyle","rich, elegant makeup","Overall Style"],["eyeshadowStyle","deep bronze eyeshadow","Eyeshadow"],["handShape","elegant hands with long fingers","Hands"],["vaginaColor","dark rose-brown","Fantasy"],["markings","a tiny silver bell charm at her wrist","Scars and tattoos"],["faceMark","a tiny gold dot between her brows","Fantasy marks"],["hairMovement","is pinned up in an elegant updo","Short / Medium"],["markings","a small burgundy cravat","Young men"],["faceShape","broad, handsome face","Young men"],["expression","warm, confident smile","Young men"],["impression","an air of the sommelier","Young men"],["skinFinish","smooth, deep, healthy skin","Men’s skin"],["noseShape","freckled button nose","Small, button and upturned"],["browShape","short, determined brows","Thick and bold"],["expression","bright, determined smile","Everyday"],["impression","a bright, steady courage","Natural and everyday"],["hairStyle","short wavy bob with a small lantern clip","Short Styles"],["bangs","choppy side bangs","Stylized Bangs"],["hairMovement","curls up in soft waves at her jaw","Short / Medium"],["blushStyle","warm, rosy cheeks","Blush"],["handShape","small, sturdy hands","Hands"],["markings","a faint ember glow beneath her skin at her collarbone","Scars and tattoos"],["faceMark","freckles across her nose","Fantasy marks"],["markings","burn-nicked fingertips","Young men"],["expression","bright, determined grin","Young men"],["impression","an air of the lamplighter","Young men"],["noseShape","small pointed nose","Small, button and upturned"],["mouthShape","sly, curved lips","Full and plush"],["browShape","arched, curious brows","Thick and bold"],["expression","sly, curious smirk","Everyday"],["impression","a curious, mischievous scholarship","Natural and everyday"],["hairStyle","long braid wrapped in ribbon, with loose strands","Short Styles"],["hairMovement","hangs in a braid down her back with loose strands escaping","Short / Medium"],["makeupStyle","subtle, scholarly makeup","Overall Style"],["eyeshadowStyle","violet eyeshadow","Eyeshadow"],["markings","faint glowing rune lines along her forearms","Scars and tattoos"],["faceMark","a small rune-shaped beauty mark","Fantasy marks"],["markings","ink-stained glasses","Young men"],["faceShape","rumpled, thoughtful face","Young men"],["expression","distracted, curious look","Young men"],["browShape","untidy brows","Young men"],["impression","an air of the librarian","Young men"],["eyeShape","soft, vacant eyes","Large and expressive"],["expression","soft, wistful half-smile","Everyday"],["impression","a gentle, wistful emptiness","Natural and everyday"],["hairStyle","long straight hair tied loosely with a ribbon","Short Styles"],["hairMovement","drifts loosely past her waist","Short / Medium"],["eyeshadowStyle","faint pearl eyeshadow","Eyeshadow"],["lipFinish","pale, natural lips","Lips"],["markings","faint ripple patterns of pale blue light across her skin","Scars and tattoos"],["faceMark","a single teardrop-shaped mark beneath one eye","Fantasy marks"],["markings","a folded white handkerchief","Young men"],["faceShape","pale, gentle face","Young men"],["expression","sad, gentle half-smile","Young men"],["impression","an air of the mourner","Young men"],["mouthShape","bold, wry lips","Full and plush"],["eyeShape","sharp, bright eyes","Large and expressive"],["browShape","slashing, confident brows","Thick and bold"],["expression","bold, challenging grin","Everyday"],["impression","a bold, theatrical certainty","Natural and everyday"],["hairStyle","long loose hair with a high half-ponytail","Short Styles"],["bangs","sharp side bangs","Stylized Bangs"],["hairMovement","falls past her waist, with a high half-ponytail","Short / Medium"],["makeupStyle","bold, striking makeup","Overall Style"],["eyeshadowStyle","sharp crimson liner","Eyeshadow"],["markings","a thin lightning-shaped scar running down one forearm","Scars and tattoos"],["faceMark","a thin streak of crimson at one brow","Fantasy marks"],["markings","a silver streak at his temple","Young men"],["faceShape","broad, laughing face","Young men"],["expression","booming, laughing grin","Young men"],["browShape","thick, dark brows","Young men"],["impression","an air of the herald's man","Young men"]];
  const O=[["earAccessory","thin hoop earrings"],["tagCharm","small clock-crest badge"],["tagCharm","clock-crest brooch"],["tagCharm","small candle-crest badge"],["tagCharm","candle-crest brooch"],["headwear","brass goggles pushed up on her head"],["headwear","black lace veil"],["outerwear","long {c} hooded robe lined with {c2} candle-flame embroidery"],["heldItem","small glowing hand lantern"],["heldItem","thick spellbook chained to her wrist"]];
  C.forEach(([f,v,g])=>{try{START.option(f,v,g)}catch(e){}});
  O.forEach(([f,v])=>{try{START.item(f,v,"CU","costume,preppy")}catch(e){}});
})();

/* ---- v246: a new girl's sets modeled on an older girl's. When the admin names a model for a canon girl (add.girls[h].model,
   one of the eighteen original Houses), her Academy sets are re-cut from her model's exactly the way every wave girl's were
   from her sister's (ACAD_WAVE): the model's look sets and kept scene sets, on her face, hair, body and palette, with the
   model's House words, rooms, titles and pet names swapped for hers. What the admin left empty in House details stays as
   the model's. Each girl is her own wave (two girls may share a model). Under-18 girls are never modeled: the sets include
   intimate scenes. Runs in the tail right after the last wave; add243.js then puts her full look on the robes this made.
   v247: her partners. The model's best friend and secret girlfriend in the copied scenes become hers (an adult girl named
   in her relationships); sets for a relationship she doesn't have are left out. Her own scene words (add.girls[h].words,
   [[the model's phrase, hers]]) replace the model's, and she gets a Signature look cut from her model's. ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.canon||typeof ACAD_WAVE!=="function"||typeof SISLORE==="undefined")return;
  const L=ACAD.canon.view(),ADD=(L.add&&L.add.girls)||{},EB=(L.edits&&L.edits.bios)||{},REL=(L.edits&&L.edits.rel)||{};
  const T=id=>typeof tplById==="function"?tplById(id):null;
  const OLD=ACAD.OLDHOUSES||(ACAD.OLDHOUSES=ACAD.HOUSES.slice());
  const s=v=>String(v==null?"":v).trim();
  const ageOf=h=>{const a=Object.assign({},(ADD[h]&&ADD[h].bio)||{},EB[h]||{});const m=/\d+/.exec(s(a.age));return m?+m[0]:null};
  const adult=h=>!(ADD[h]&&ADD[h].adult===false)&&!(ageOf(h)!=null&&ageOf(h)<18);
  /* v249: a model is one of the eighteen original Houses, or a girl of the Synth or the Void, whose sets were cut from an
     original House's with plain wording; a canon girl modeled on her is cut from the same original with her words */
  const sisOf=m=>OLD.includes(m)?m:((ACAD.SISTER||{})[m]||"");
  const waveModel=m=>!OLD.includes(m)&&!!(ACAD.WAVEDATA||{})[m]&&OLD.includes(sisOf(m));
  ACAD.canonModels=()=>OLD.filter(m=>SISLORE[m]&&T(m+"robes")).concat([...(ACAD.APART||[])].filter(m=>waveModel(m)&&T(m+"robes")));
  ACAD.modelSister=sisOf;
  const R=(typeof START!=="undefined"&&START.RAW)||{};
  const ownedBy=(k,m)=>{let id=k,n=0;while(id&&n++<40){if(id===m+"robes"||(ACAD.BASES&&ACAD.BASES[m]===id))return true;const e=R[id];if(!e||!e.base)return false;id=e.base}return false};
  const HS=()=>ACAD.HOUSES||OLD;
  const houseOf=pid=>{if(typeof pid!=="string")return"";const r=/^(.*?)(robes|man|head)$/.exec(pid);if(r&&HS().includes(r[1]))return r[1];return HS().filter(o=>pid.startsWith(o)).sort((a,b)=>b.length-a.length)[0]||""};
  const DISP=x=>(ACAD.HNAME&&ACAD.HNAME[x])||ACAD.cap(x);
  const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const SGL=l=>/^Academy Secret Girlfriends/.test(l);
  /* the sets that pair a girl with her best friend or her secret girlfriend (groups215 re-pairs them by the relationship table) */
  const ROLESETS={bf:["Academy Best Friend Selfie","Academy Pillow Fight","Academy Blanket Fort","Academy Karaoke Duet","Academy Photo Booth","Academy Matching Outfits","Academy Late-Night Whispers","Academy Braiding Hair"],
    sg:(ACAD.WAVE_ONLY?[...ACAD.WAVE_ONLY]:[]).filter(SGL)};
  /* the model's own scenes with another girl, by role: her best friend's sets and her secret girlfriend's */
  const PART={};
  ACAD.modelPartners=m=>{m=sisOf(m)||m;if(PART[m])return PART[m];const by={bf:{},sg:{}},labels={bf:new Set(),sg:new Set()};
    (PRESET_GROUPS.start||[]).forEach(g=>{if(!ACAD.WAVE_ONLY||!ACAD.WAVE_ONLY.has(g.label))return;g.keys.forEach(k=>{const t=T(k);if(!t||t._clone||!ownedBy(k,m))return;
      const o=t.out&&t.out.pair;const pid=o&&o.id;if(!pid||/man$|head$/.test(pid))return;const p=houseOf(pid);if(!p||p===m)return;
      const r=SGL(g.label)?"sg":"bf";by[r][p]=(by[r][p]||0)+1;labels[r].add(g.label)})});
    const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).map(x=>x[0])[0]||"";
    return PART[m]={bf:top(by.bf),sg:top(by.sg),labels:{bf:[...labels.bf],sg:[...labels.sg]}}};
  /* the phrases earlier waves rewrote for girls modeled on her, that are in her sets (the admin gives her own) */
  const PHR={};
  ACAD.modelPhrases=m=>{if(PHR[m])return PHR[m];
    /* a wave girl's: her original's phrases that her own words didn't already replace */
    if(waveModel(m)){const cov=new Set((((ACAD.WAVEDATA[m]||{}).L||{}).words||[]).map(w=>w[0]));return PHR[m]=ACAD.modelPhrases(sisOf(m)).filter(p=>!cov.has(p.from))}
    const P=new Map();
    Object.values(ACAD.WAVEDATA||{}).forEach(w=>{if(!w||!w.g||w.g.sis!==m||ACAD.canon.isAdded(w.g.k))return;
      (w.L&&w.L.words||[]).forEach(([a,b])=>{if(!a||a===b)return;if(!P.has(a))P.set(a,[]);P.get(a).push([w.g.k,b])})});
    let text="";(PRESET_GROUPS.start||[]).forEach(g=>{if(!ACAD.WAVE_ONLY||!ACAD.WAVE_ONLY.has(g.label))return;g.keys.forEach(k=>{const t=T(k);if(!t||t._clone||!ownedBy(k,m))return;
      try{text+=JSON.stringify([t.name,t.blurb,t.outfit,t.more,t.out])+"\n"}catch(e){}})});
    const sig=T(m+"signature");if(sig)text+=JSON.stringify([sig.name,sig.outfit,sig.out]);
    const cnt=a=>{let n=0,i=0;while((i=text.indexOf(a,i))>=0){n++;i+=a.length}return n};
    const low=new RegExp("\\b"+m+"(es|s)?\\b","i");
    return PHR[m]=[...P].map(([a,ex])=>({from:a,ex,n:cnt(a),auto:low.test(a)})).filter(x=>x.n>0).sort((x,y)=>y.n-x.n||x.from.localeCompare(y.from))};
  function remapPartners(h,n0,roles){if(!Object.keys(roles).length)return 0;let n=0;
    const roleOf=new Map();Object.entries(ROLESETS).forEach(([r,ls])=>{if(!roles[r])return;ls.forEach(l=>{const g=(PRESET_GROUPS.start||[]).find(x=>x.label===l);if(g)g.keys.forEach(k=>roleOf.set(k,r))})});
    const deep=(v,f)=>typeof v==="string"?f(v):Array.isArray(v)?v.map(x=>deep(x,f)):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,deep(x,f)])):v;
    TEMPLATES.slice(n0).forEach(t=>{if(!t||t._house!==h||!t._clone||!roleOf.has(t.id))return;const q=roles[roleOf.get(t.id)];
      const src=T(t._clone);const spr=src&&START.outTrait(src,"pair"),pid=spr&&spr.id;const p=houseOf(pid);if(!p||p===q)return;
      const rx=new RegExp("\\b"+esc(DISP(p))+"\\b","g"),sw=x=>x.replace(rx,DISP(q));
      const fix=o=>{if(!o||!o.pair)return o;const pr=o.pair;const o2=deep(Object.assign({},o,{pair:null}),sw);const p2=deep(Object.assign({},pr,{id:null,c1:null,c2:null}),sw);
        p2.id=q+"robes";if(!/robes$/.test(pid)&&typeof p2.outfit==="number")p2.outfit=0;if(pr.c1)p2.c1=pr.c1;else delete p2.c1;if(pr.c2)p2.c2=pr.c2;else delete p2.c2;o2.pair=p2;return o2};
      const d=Object.getOwnPropertyDescriptor(t,"out");const set=v=>Object.defineProperty(t,"out",{value:v,writable:true,configurable:true,enumerable:true});
      if(d&&d.get)Object.defineProperty(t,"out",{configurable:true,enumerable:true,get(){const v=fix(d.get.call(t));set(v);return v},set});else set(fix(t.out));
      t.name=sw(t.name||"");t.blurb=sw(t.blurb||"");if(t.tags)t.tags=t.tags.map(x=>x===p?q:x);n++});
    return n}
  /* v247: a short description of a designed figure, from his or her look (for a boyfriend or headmistress with no words of their own) */
  ACAD.describeFigure=(lk,lead)=>{if(!lk||!lk.c)return"";const c=lk.c,pal=lk.pal||{};const r=v=>s(v).replace(/@(\w+)(\+@\w+)*/g,(x,k)=>pal[k]||"").replace(/\s+/g," ").trim();
    const hairCol=r(c.hairBase);const hair=[r(c.hairLength),hairCol&&!/hair/.test(r(c.hairStyle))?hairCol:"",r(c.hairStyle)||"hair"].filter(Boolean).join(" ");
    const bits=[r(c.heightStature),r(c.bodySoftness)].filter(Boolean).join(", ");
    const parts=[bits,hair&&hair!=="hair"?hair:"",c.eyeOne?r(c.eyeOne)+" eyes":"",c.skinTone&&r(c.skinTone)?r(c.skinTone)+" skin":"",r(c.facialHair)&&!/^no /.test(r(c.facialHair))?r(c.facialHair):""].filter(Boolean);
    return (lead?lead+": ":"")+(parts.length?parts.join(", ")+".":"")};
  const done=[],skipped=[],specs=[];
  Object.entries(ADD).forEach(([h,a])=>{try{
    const m=s(a.model);if(!m)return;const sis=sisOf(m),wm=waveModel(m);
    if(!sis||!OLD.includes(sis)||!SISLORE[sis]||!T(m+"robes")||(!OLD.includes(m)&&!wm)){skipped.push([h,"no model "+m]);return}
    if(!adult(h)){skipped.push([h,"under 18"]);return}
    if(T(h+"robes")||(ACAD.HOUSES||[]).includes(h)){skipped.push([h,"exists"]);return}
    const lk=a.look||{},pal=lk.pal||{},c=lk.c||{},items=(lk.outfit&&lk.outfit.items)||{};if(!Object.keys(items).length){skipped.push([h,"no outfit"]);return}
    /* what she leaves empty stays as her model's: an original's House words, or a wave girl's own */
    const WD=wm?ACAD.WAVEDATA[m]:null;
    const S=WD?Object.assign({},WD.L,{role:WD.g.role,acc:WD.g.acc}):SISLORE[m],HD=WD?[WD.g.room,WD.g.pride,WD.g.pet,WD.g.bath]:((ACAD.HUM&&ACAD.HUM.HD&&ACAD.HUM.HD[m])||[]),d=a.det||{},bio=Object.assign({},a.bio||{},EB[h]||{});
    const nm=s(a.name)||ACAD.cap(h);
    const res=v=>s(v).replace(/@(\w+)/g,(x,k)=>pal[k]||"");
    /* her pet name: what she gets called (a nickname that isn't her House name), or the model's */
    const nick=s(bio.nickname).split(/\s*,\s*/).find(n=>n&&n.toLowerCase()!==nm.toLowerCase());
    const room=s(d.room)||S.room,bath=s(d.bath)||HD[3]||(S.g&&S.g.bath)||"",out=s(d.out)||S.out,pride=s(d.pride)||HD[1]||"",pet=s(d.pet)||nick||HD[2]||"",role=s(d.role)||S.role||"",acc=s(d.acc)||S.acc||"";
    const mot=(s(d.mot)||nm).toLowerCase().replace(/\s+/g,"-");
    const id=[res(c.hairLength),res(c.hairBlend)||res(c.hairStyle),c.eyeOne?res(c.eyeOne)+" eyes":"",c.skinTone&&c.skinTone[0]!=="@"?res(c.skinTone)+" skin":"",res(c.faceMark)].filter(Boolean).join(", ");
    const fig=[res(c.bodySoftness),res(c.bustSize)].filter(Boolean).join(", ");
    /* the model's multi-word palette colors written out in her sets become hers */
    const colors=[];["primary","secondary","third"].forEach(k=>{const a0=s((T(sis+"robes").pal||{})[k]),b0=s(pal[k]);if(a0&&b0&&a0!==b0&&/[\s-]/.test(a0))colors.push([a0,b0])});
    const own=v=>typeof v==="string"&&m!==sis?v.replace(new RegExp("(?<![a-z])"+esc(String((ACAD.HNAME&&ACAD.HNAME[m])||m).toLowerCase())+"(?= (mask|headpiece|crest|charm|tail|ears|costume)(?![a-z]))","g"),nm.toLowerCase()):v;
    const WM=new Map(WD?(WD.L.words||[]).map(w=>[w[0],own(w[1])]):[]);(a.words||[]).forEach(w=>{if(Array.isArray(w)&&s(w[0])&&s(w[1])&&s(w[0])!==s(w[1]))WM.set(s(w[0]),s(w[1]))});
    const words=[...WM].map(([x,y])=>[x,y]);
    const lore={touch:s(d.acc)?"in "+s(d.acc):S.touch,room,roomL:room,out,
      g:{id:id||(S.g&&S.g.id)||"",fig:fig||(S.g&&S.g.fig)||"",col:s(pal.primary)||(S.g&&S.g.col)||"",out,light:s(d.acc)||(S.g&&S.g.light)||"",room,bath},
      fx:S.fx,pk:S.pk,mot:S.mot?mot:undefined,mot2:S.mot2?mot:undefined,tmot:S.tmot?mot:undefined,emb:S.emb?mot:undefined,
      words,colors,low:nm.toLowerCase()};
    const sm=T(m+"man")||{},men=a.men||{},mm=men.man||{},hm=men.head||{};
    const g={k:h,sis,disp:nm,pal:Object.assign({},pal),man:Object.assign({},(mm.look&&mm.look.pal)||sm.pal||{}),room,pride,pet,bath,role,acc,
      c:Object.assign({},c),robes:JSON.parse(JSON.stringify(items)),blurb:s(a.blurb)||s(bio.summary)};
    /* the model's name in the model's boyfriend's description becomes hers */
    const MN=(ACAD.HNAME&&ACAD.HNAME[m])||ACAD.cap(m);
    const swap=t=>{let x=s(t);words.forEach(([p,q])=>{x=x.split(p).join(q)});return x.replace(new RegExp("\\b"+MN+"\\b","g"),nm).replace(new RegExp("\\b"+m+"\\b","g"),nm.toLowerCase())};
    const heads={[h]:{c:Object.assign({age:"mature woman"},(hm.look&&hm.look.c)||{}),blurb:s(hm.blurb)||(hm.look?ACAD.describeFigure(hm.look,(s(hm.name)?s(hm.name)+", the ":"The ")+nm+" headmistress"):(s(hm.name)?s(hm.name)+", the ":"The ")+nm+" headmistress: "+nm+", grown up.")}};
    const mens={[h]:{c:Object.assign({},(mm.look&&mm.look.c)||{}),blurb:s(mm.blurb)||(mm.look?ACAD.describeFigure(mm.look,(s(mm.name)?s(mm.name)+", her":"Her")+" boyfriend"):(s(mm.name)?s(mm.name)+". ":"")+swap(sm.blurb))}};
    /* her partners: her best friend and secret girlfriend take the model's places in those sets; a relationship she lacks
       (or one with a girl under 18) drops its sets */
    const drop=new Set(),roles={};
    const bf=((REL.BF||{})[h]||[])[0]||"",sgp=(REL.SG||[]).find(p=>p[0]===h||p[1]===h),sg=sgp?(sgp[0]===h?sgp[1]:sgp[0]):"";
    [["bf",bf],["sg",sg]].forEach(([role,n])=>{if(!n||n===h||!adult(n))ROLESETS[role].forEach(l=>drop.add(l));else roles[role]=n});
    const ONLY=new Set([...(ACAD.WAVE_ONLY||[])].filter(l=>!drop.has(l)));
    /* her Signature look, cut from her model's */
    const SIG={};const ms=T(m+"signature");
    /* 2026-11: a girl with her own Signature look (add.girls[h].sigLook = [title, expression, pose, items]) wears it, not her model's */
    if(Array.isArray(a.sigLook)&&a.sigLook[3]){const L0=a.sigLook;SIG[h]=[s(L0[0])||"Signature",pride,s(L0[1])||"confident smile",s(L0[2])||"standing tall",s(d.out)||out,JSON.parse(JSON.stringify(L0[3]))]}
    else if(ms&&a.sig!==false){const tt=x=>typeof x==="string"?swap(x):x;const it={};Object.entries((ms.outfit&&ms.outfit.items)||{}).forEach(([f,v])=>{it[f]=Array.isArray(v)?v.map(tt):v});
      const must=s(ms.out&&ms.out.must);const mp=/high detail, (.*), and particular emphasis/.exec(must);
      const title=s(a.sigName)||(pride?pride.replace(/^the\s+/i,"").replace(/\b\w/g,x=>x.toUpperCase()):"")||"Signature";
      SIG[h]=[title,pride,(ms.c&&ms.c.expression)||"confident smile",swap((ms.c&&ms.c.posture)||"standing tall"),s(d.out)||(mp?swap(mp[1]):out),it]}
    specs.push({h,m,sis,wm,g,lore,head:heads[h],man:mens[h],sig:SIG[h],ONLY,key:[...drop].sort().join("|"),roles,drop});
  }catch(e){skipped.push([h,String(e&&e.message||e)]);if(window.console)console.warn("canon wave "+h,e)}});
  /* v248: girls go through the wave together, in batches with one girl per model and the same sets, so the sets are
     read once per batch instead of once per girl */
  const T0=performance.now(),batches=[];
  specs.forEach(sp=>{const b=batches.find(x=>x.key===sp.key&&!x.models.has(sp.sis));if(b){b.list.push(sp);b.models.add(sp.sis)}else batches.push({key:sp.key,models:new Set([sp.sis]),list:[sp]})});
  batches.forEach((b,bi)=>{try{const n0=TEMPLATES.length,L1={},H1={},M1={},S1={};
    b.list.forEach(sp=>{L1[sp.h]=sp.lore;H1[sp.h]=sp.head;M1[sp.h]=sp.man;if(sp.sig)S1[sp.h]=sp.sig});
    ACAD_WAVE(b.list.map(sp=>sp.g),L1,H1,M1,S1,"canon_"+bi,null,b.list[0].ONLY);
    /* modeled on a wave girl: her boyfriend's and headmistress's clothes are that girl's (the wave cut them from the original's) */
    b.list.forEach(sp=>{if(!sp.wm)return;const MN=(ACAD.HNAME&&ACAD.HNAME[sp.m])||ACAD.cap(sp.m),HNm=(ACAD.HNAME&&ACAD.HNAME[sp.h])||ACAD.cap(sp.h);
      const rx=new RegExp("\\b"+esc(MN)+"\\b","g");const sw=v=>typeof v==="string"?v.replace(rx,HNm):Array.isArray(v)?v.map(sw):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,sw(x)])):v;
      ["man","head"].forEach(suf=>{const t=T(sp.h+suf),src=T(sp.m+suf);if(t&&src){t.outfit=sw(JSON.parse(JSON.stringify(src.outfit)));t.more=sw(JSON.parse(JSON.stringify(src.more||[])))}})});
    b.list.forEach(sp=>{const nRemap=remapPartners(sp.h,n0,sp.roles);
      done.push({h:sp.h,model:sp.m,made:TEMPLATES.slice(n0).filter(t=>t&&(t._house===sp.h||t.id===sp.h+"robes"||t.id===sp.h+"man"||t.id===sp.h+"head"||t.id===sp.h+"signature")).length,partners:sp.roles,remapped:nRemap,dropped:[...sp.drop],batch:bi})})
  }catch(e){b.list.forEach(sp=>skipped.push([sp.h,String(e&&e.message||e)]));if(window.console)console.warn("canon wave batch",e)}});
  ACAD.CANONWAVE_MS=Math.round(performance.now()-T0);
  ACAD.CANONWAVE={done,skipped};
})();

/* ---- v220: a re-cut girl's boyfriend wears her house robes in her colors. The house-robes outfit on each boyfriend copy
   kept the sister house's palette words (Owl's "espresso brown" on Snowy Owl's boyfriend); swap each sister color for the
   girl's own color in the same palette slot. White and black stay as they are. */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.SISTER||typeof TEMPLATES==="undefined")return;
  const T=id=>tplById(id),SLOTS=["primary","secondary","third","accent","extra"];
  Object.entries(ACAD.SISTER).forEach(([k,s])=>{
    const m=T(k+"man"),gs=T(s+"robes"),gk=T(k+"robes");
    if(!m||!gs||!gk||!gs.pal||!gk.pal||!Array.isArray(m.more)||!m.more[0]||!m.more[0].items)return;
    const map={};SLOTS.forEach(r=>{const a=gs.pal[r],b=gk.pal[r];if(a&&b&&!/^(white|black)$/i.test(a)&&!(a in map))map[a]=b});
    const it=m.more[0].items;
    Object.keys(it).forEach(f=>{const v=it[f];if(!Array.isArray(v))return;const w=v.slice();let ch=false;
      [1,3].forEach(i=>{if(typeof w[i]==="string"&&map[w[i]]){w[i]=map[w[i]];ch=true}});if(ch)it[f]=w});
  });
})();

/* ---- v213: "House Regalia" (Robes and faculty): every girl dressed as her house and her animal, as far as it goes.
   A ceremonial robe with her house's trim and embroidery, a crest corset, a signature piece (wings, a tail, a mantle),
   a headpiece, boots, a pendant, a prop, her house's familiar at her side and her house's own hall or landscape.
   Built on each girl's robes, so her face, hair, body and palette carry over. After the house pass, so nothing here
   is copied: every house has her own line. */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.HOUSES)return;
  const HN=h=>(ACAD.HNAME&&ACAD.HNAME[h])||ACAD.cap(h);
  /* [trim, hem embroidery, crest, sleeve cuffs, skirt edging, [special field, piece], headpiece, boots/legwear, pendant, prop,
      expression, posture, setting, familiar] */
  const R={
griffin:["griffin-feather","golden talons","a rampant griffin","feathered","gold braid",["shoulderPiece","{c} feathered griffin-wing pauldrons"],"{c} griffin-feather circlet","{c} thigh-high boots with talon-shaped buckles","gold griffin-head pendant","champion's sabre with a griffin-head pommel",
  "proud, dazzling smile","standing tall with one boot on a step, sabre raised","a castle courtyard hung with crimson-and-gold griffin banners at golden hour","a baby griffin familiar perched on her shoulder"],
dragon:["dragon-scale","coiling dragons","a fire-breathing dragon","scaled","flame-shaped gold",["tailPiece","long scaled {c} dragon tail"],"{c} curved dragon-horn crown","{c} scale-armored thigh-high boots","gold dragon-heart pendant","curved sword with a dragon-scale hilt",
  "fierce, confident smirk","standing with her sword resting on her shoulder","a red-lantern castle wall at sunset, embers drifting","a small red dragon familiar coiled around her arm"],
phoenix:["fire-feather","rising flames","a phoenix rising from flames","flame-tipped","flame-shaped gold",["wingPiece","large fiery {c} feathered wings"],"{c} flame-feather crown","{c} gold-trimmed heeled boots","gold phoenix-feather pendant","staff crowned with a burning feather",
  "warm, fiery smile","arms spread wide like rising wings","a clifftop at sunset, the sky on fire and embers swirling","a little fire-feathered phoenix chick perched on her wrist"],
unicorn:["pearl-and-rainbow","stars and moons","a rearing unicorn","pearl-beaded","rainbow ribbon",["headwear","{c} spiral unicorn-horn tiara with a pastel flower crown"],null,"{c} lace-up heeled boots with pearl buckles","pearl unicorn pendant","star-tipped crystal wand",
  "gentle, dreamy smile","curtsying with her skirt held out","an enchanted meadow at dawn under a rainbow, mist and wildflowers","a tiny white unicorn foal nuzzling her hand"],
lioness:["golden-mane","roaring lions","a crowned lion","fringed","gold sunburst",["shoulderPiece","{c} faux-fur lion's-mane mantle"],"{c} gold sun crown","{c} gladiator sandals laced to the knee","gold lion-paw collar necklace","golden scepter topped with a lion's head",
  "proud, regal smile","seated on a carved throne, one leg crossed over the other","a sunlit savanna throne rock at golden hour, the grass glowing","a lion cub curled at her feet"],
tiger:["tiger-stripe","roaring tigers","a crouching tiger","striped","black tiger-stripe",["tailPiece","long striped {c} tiger tail"],"{c} tiger-ear headband with gold rings","{c} striped thigh-high boots","gold tiger-claw pendant","pair of curved tiger-claw daggers",
  "fierce, confident grin","crouched low with her daggers drawn","a jungle waterfall at sunset, lush leaves and mist","a tiger cub padding at her heels"],
jaguar:["rosette-print","prowling jaguars","a jaguar warrior's mask","rosette-trimmed","jade bead",["shoulderPiece","{c} feathered warrior pauldron with jaguar-pelt trim"],"{c} jaguar-head warrior headdress with emerald feathers","{c} rosette-print thigh-high boots","gold jaguar-fang collar","jade-tipped spear",
  "feisty, pouty glare","crouched on a temple step, spear ready","a jungle temple stairway at sunset, vines and jade lanterns","a jaguar cub snarling cutely at her side"],
cougar:["tawny-fur","prowling mountain lions","a mountain lion on a canyon rock","fur-trimmed","sage-green suede fringe",["shoulderPiece","{c} faux-fur cougar-pelt mantle"],"{c} wide-brim hat with a cougar-claw band","{c} tall suede boots with fringe","silver cougar-claw pendant","coiled climbing rope and an ice axe",
  "smug, challenging smirk","standing on a canyon ledge with one boot up","a red-rock canyon rim at sunset, pines on the edge","a cougar cub lounging on a rock beside her"],
cheetah:["spotted","racing cheetahs","a cheetah mid-sprint","spotted","gold racing-stripe",["outerwear2","{c} spotted cropped track cape"],"{c} winged-sandal circlet","{c} spotted thigh-high socks and running spikes","gold medal on a spotted ribbon","golden relay baton",
  "cocky, sparkling grin","crouched in a sprinter's start","a savanna running track at golden hour, acacia trees beyond","a cheetah cub bounding beside her"],
leopard:["snow-rosette","snowflakes and rosettes","a snow leopard on a mountain peak","fluffy faux-fur","silver snowflake",["shoulderPiece","{c} fluffy faux-fur snow leopard stole with a long spotted tail"],"{c} faux-fur hat with little round snow leopard ears","{c} fur-cuffed snow boots","silver snowflake pendant","lantern of glowing ice crystals",
  "sunny, wide smile","catching snowflakes with her arms spread wide","a snowy mountain ridge at dusk, snowflakes falling and a chalet glowing below","a fluffy snow leopard cub batting at falling snowflakes"],
panther:["midnight-velvet","prowling panthers and crescent moons","a panther beneath a crescent moon","velvet-trimmed","violet starlight",["tailPiece","long sleek {c} panther tail"],"{c} crescent-moon circlet","{c} velvet thigh-high boots","gold panther-eye pendant","ancient leather-bound grimoire",
  "wise, sultry smile","leaning against a library ladder with a book open","a moonlit library tower of endless shelves, candles glowing","a sleek black panther cub draped across the books"],
lynx:["tufted silver-fur","lynx paws and silver moons","a crouching lynx","fur-trimmed","silver birch-leaf",["headwear","{c} tufted lynx-ear hood with silver tassels"],null,"{c} fur-trimmed boots","silver lynx-paw pendant","fan of tarot cards",
  "sly, knowing smirk","peeking around a paper screen with a card raised","a misty mountain pass at dusk among silver birches, a full moon rising","a fluffy lynx kitten with tufted ears in her lap"],
caracal:["copper-coin","leaping caracals and crescent moons","a leaping caracal","tasseled","gold coin",["headwear","{c} silk headscarf with tall black-tipped caracal-ear tufts"],null,"{c} curled-toe slippers with gold anklets","gold crescent-moon pendant","stolen pomegranate and a jeweled dagger",
  "feisty, puffed-cheek pout","springing off a market awning","a lantern-lit desert market at night, rugs and spice stalls below","a caracal kitten perched on her shoulder"],
wolf:["silver wolf-fur","howling wolves and full moons","a wolf howling at the moon","fur-trimmed","silver moon-and-pine",["shoulderPiece","{c} wolf-pelt mantle with a wolf-head hood"],null,"{c} fur-lined leather boots","silver wolf-fang pendant","hunting bow and a quiver of gray-fletched arrows",
  "fierce, alpha stare","standing on a rock with her bow in hand","a pine forest under a full moon, mist between the trees","a gray wolf pup howling at her side"],
fox:["fox-fur","fox tails and foxfire","a nine-tailed fox","fur-trimmed","amber foxfire",["tailPiece","nine fluffy {c} fox tails"],"{c} fox mask tilted on her head","{c} lacquered geta sandals with tabi","gold fox-flame pendant","paper lantern burning with blue foxfire",
  "sly, fox-like smirk","peeking from behind a torii gate with a finger to her lips","a shrine path of red torii gates at dusk, paper lanterns glowing","a fox kit with a fluffy tail curled around her ankles"],
arcticfox:["snow-white fox-fur","snowy fox tails and frost flames","a nine-tailed snow fox","fur-trimmed","silver frost",["tailPiece","nine fluffy {c} snow fox tails"],"{c} white fox mask tilted on her head","{c} fur-lined geta boots","silver frost-flame pendant","lantern burning with pale blue frostfire",
  "mischievous, sly smirk","peeking from behind a snowy torii gate","a snowy shrine of red torii gates at dusk, lanterns glowing on the snow","an arctic fox kit curled in the snow at her feet"],
coyote:["turquoise-beaded","howling coyotes and desert stars","a coyote howling on a mesa","fringed","turquoise bead",["shoulderPiece","{c} fringed suede poncho"],"{c} flat-brim hat with a turquoise band","{c} worn cowboy boots with silver spurs","turquoise coyote-tooth pendant","guitar slung over her back",
  "wry, lopsided grin","leaning on a fence post at sunset","a desert highway at sunset, red rocks and a lone cactus","a coyote pup yipping at her side"],
penguin:["tuxedo-black-and-white","waddling penguins and snowflakes","a penguin in a bow tie","white-cuffed","ice-blue snowflake",["outerwear2","{c} tailcoat with a white satin front"],"{c} knit beanie with a pom-pom","{c} fur-cuffed snow boots","chunky orange knit scarf","snow globe with a tiny penguin inside",
  "cheerful, beaming smile","waddling happily with her arms out for balance","a frozen lake at dusk, snow falling and lanterns on the ice","a little penguin chick waddling at her heels"],
harpseal:["snow-white faux-fur","sleeping seal pups and snowflakes","a harp seal pup on the ice","fluffy faux-fur","pearl snowflake",["outerwear2","{c} fluffy hooded cape with little seal-pup eyes on the hood"],"fluffy {c} earmuffs","{c} fluffy snow boots","pearl snowflake pendant","plush harp seal pillow",
  "sleepy, contented smile","curled up on a pile of white furs, hugging her pillow","a sunlit ice floe on a frozen bay, snow sparkling","a fluffy white harp seal pup snuggled against her"],
orca:["black-and-white","breaching orcas and cresting waves","an orca breaching through a wave","white-cuffed","black-and-white wave",["outerwear2","{c} high-collared captain's cape with a white orca-patch lining"],"{c} captain's cap with an orca badge","{c} knee-high boots","silver orca-tail pendant","silver trident",
  "confident, dimpled grin","standing on a rock with her trident planted, cape snapping","a rocky northern shore at sunset, orcas breaching in the bay","a baby orca leaping in the surf beside her"],
narwhal:["pearl-and-aurora","spiraling narwhal tusks and stars","a narwhal under the northern lights","pearl-beaded","aurora silk",["headwear","{c} spiral narwhal-horn tiara with pearls"],null,"{c} pearl-strapped heeled sandals","pearl narwhal pendant","glowing spiral-horn staff",
  "dreamy, faraway smile","drifting with one arm raised gracefully overhead","a moonlit fjord under swirling northern lights, ice glittering","a little narwhal calf surfacing beside her"],
kraken:["tentacle-curl","coiling tentacles and pearls","a kraken rising from the deep","scalloped","pearl and teal",["tailPiece","long curling {c} tentacle train"],"{c} pearl-and-shell crown","{c} lace-up heeled boots","black pearl pendant","ship's lantern glowing blue",
  "cool, mysterious smile","sitting on a ship's rail with her legs crossed","a moonlit lighthouse pier, waves crashing and blue light glowing beneath the water","a little octopus familiar draped over her shoulder"],
shark:["fin-and-tooth","shark fins and cresting waves","a great white shark","jagged","steel-blue wave",["tailPiece","{c} shark tail with a dorsal fin"],"{c} shark-hood cap with a fin","{c} neoprene thigh-high boots","shark-tooth necklace","surfboard tucked under one arm",
  "cocky, sharp-toothed grin","standing with her surfboard, one hand on her hip","a beach at sunset, waves crashing and sea spray","a baby shark circling in the shallows at her feet"],
dolphin:["wave-and-dolphin","leaping dolphins and waves","a leaping dolphin","scalloped","seafoam wave",["outerwear2","{c} sheer wave-hemmed beach cape"],"{c} seashell circlet","{c} strappy sandals with shell charms","dolphin pendant necklace","seashell horn",
  "playful, cheeky grin","sitting on a pier with her feet splashing in the water","a turquoise lagoon at sunset, dolphins leaping offshore","a baby dolphin leaping beside the pier"],
jellyfish:["glowing tentacle-hem","drifting jellyfish","a glowing jellyfish","translucent","neon-pink bioluminescent",["outerwear2","{c} sheer layered cape with long trailing tentacle-like ribbons"],"{c} translucent jellyfish-bell hat with glowing tendrils","{c} clear heeled sandals","glowing pearl choker","glass orb of glowing water",
  "slow, dreamy smile","floating weightlessly with her ribbons drifting","an underwater cavern full of glowing jellyfish","a tiny glowing jellyfish drifting beside her face"],
salmon:["leaping-salmon","leaping salmon and cherry blossoms","a leaping salmon","cherry-wood-buttoned","rose-gold wave",["outerwear2","{c} silk haori with a leaping-salmon print"],"{c} cherry-blossom kanzashi","{c} lacquered zori sandals","rose-gold koi pendant","calligraphy brush and scroll",
  "composed, perfect smile","kneeling by the river with her scroll unrolled","a riverside at golden hour under cherry trees, salmon leaping the rapids","a little koi swimming in a bowl beside her"],
raven:["black-feather","flying ravens and constellations","a raven on a crescent moon","feather-trimmed","silver star",["wingPiece","large black {c} raven wings"],"{c} raven-feather crown","{c} feather-trimmed thigh-high boots","silver raven-skull pendant","brass telescope",
  "knowing, clever smile","standing on an observatory balcony with her telescope","an observatory balcony under a starry twilight sky","a raven perched on her telescope"],
crow:["glinting-trinket","crows and stolen keys","a crow clutching a key","feather-trimmed","silver chain",["wingPiece","ragged black {c} crow wings"],"{c} feathered half-mask","{c} buckled thigh-high boots","necklace of stolen keys and rings","velvet pouch spilling stolen jewels",
  "mischievous, giggling smirk","crouched on a rooftop ledge, jewels in hand","a moonlit city rooftop among a flock of crows","a crow perched on her wrist with a ring in its beak"],
owl:["owl-feather","wise owls and open books","an owl on a stack of books","feather-trimmed","gold scholar's",["shoulderPiece","{c} feathered owl capelet"],"{c} feathered scholar's cap with round spectacles","{c} buttoned heeled boots","gold owl pendant","stack of ancient tomes and a quill",
  "wise, gentle smile","perched on a library ladder reading","a candlelit library tower at night, a full moon in the window","a little barn owl perched on her shoulder"],
swan:["white-feather","gliding swans and lotus flowers","a crowned swan","feather-trimmed","pearl",["wingPiece","delicate white {c} swan wings"],"{c} swan-feather tiara","{c} satin pointe shoes with ribbons","pearl swan pendant","single white lotus",
  "serene, graceful smile","en pointe with her arms raised like wings","a misty lakeside at dawn, white feathers drifting","a white swan gliding beside her on the lake"],
crane:["red-crown","flying cranes and clouds","a red-crowned crane in flight","silk-bound","vermilion cloud",["outerwear2","{c} silk kimono robe with crane embroidery"],"{c} red silk kanzashi with a crane charm","{c} lacquered geta sandals","gold crane pendant","folding fan painted with cranes",
  "serene, composed smile","standing poised on one foot with her fan open","a misty marsh at dawn, cranes dancing in the reeds","a red-crowned crane chick beside her"],
flamingo:["pink-feather","flamingos and palm leaves","a flamingo on one leg","feather-trimmed","gold palm-leaf",["outerwear2","{c} feather boa capelet"],"{c} feathered fascinator","{c} heeled sandals with pink feathers","gold flamingo pendant","pink cocktail with a paper umbrella",
  "pampered, haughty smile","balanced on one long leg with a cocktail","a tropical lagoon at sunset, flamingos wading","a fluffy pink flamingo chick at her feet"],
peacock:["peacock-feather","peacock eyes and jewels","a peacock in full display","jeweled","gold-and-teal jewel",["tailPiece","grand fanned {c} peacock-feather train"],"{c} jeweled peacock-feather crown","{c} jeweled heeled sandals","gold peacock pendant","jeweled hand mirror",
  "proud, haughty smile","admiring herself in her hand mirror","a palace garden with a jeweled pool, peacocks strutting","a peacock fanning its tail behind her"],
lovebird:["heart-and-feather","kissing lovebirds and hearts","two lovebirds in a heart","ruffled","pastel heart",["wingPiece","small fluffy pastel {c} lovebird wings"],"{c} heart-and-feather hair clips","{c} ribbon-laced heeled shoes","gold heart locket","bouquet of pink roses",
  "dreamy, love-struck smile","hugging her bouquet with a happy sigh","a rose garden full of heart balloons, petals falling","two lovebirds snuggled on her shoulder"],
hummingbird:["iridescent-feather","hovering hummingbirds and hibiscus","a hummingbird sipping a hibiscus","feather-trimmed","emerald-and-ruby",["wingPiece","small iridescent {c} hummingbird wings"],"{c} hibiscus hair flower","{c} strappy heeled sandals","ruby hummingbird pendant","bouquet of hibiscus",
  "flirty, warm smile","twirling mid-step with her flowers","a tropical flower garden at noon, hibiscus everywhere","a hummingbird hovering at her lips"],
stag:["oak-leaf-and-antler","oak leaves and antlers","a crowned stag","leaf-trimmed","ivy",["headwear","{c} antler crown woven with ivy and wildflowers"],null,"{c} leaf-laced boots","gold acorn pendant","wooden staff wrapped in ivy",
  "gentle, warm smile","standing in a sunbeam with her staff","a forest glade in dappled sunlight, ivy and wildflowers","a spotted fawn nuzzling her hand"],
badger:["honey-gold","honeycombs and badgers","a badger on a honeycomb","quilted","honeycomb",["outerwear2","{c} quilted honeycomb-stitched cloak"],"{c} badger-striped knit beret","{c} cozy fur-lined boots","gold honeycomb pendant","honey pot with a dipper",
  "sweet, beaming smile","holding her honey pot with a happy hop","a cozy honey-gold kitchen with jars of honey glowing in the window","a little honey badger cub sniffing at her honey pot"],
panda:["bamboo-and-cloud","pandas and bamboo","a panda hugging bamboo","jade-buttoned","bamboo-leaf",["outerwear2","{c} silk qipao robe with bamboo embroidery"],"{c} silk ribbons tied around twin hair buns","{c} embroidered slippers","jade bamboo pendant","steaming bamboo basket of buns",
  "sleepy, contented smile","yawning with a basket of buns in her arms","a misty bamboo grove with a little tea house, paper lanterns glowing","a fluffy panda cub hugging her leg"],
raccoon:["masked-bandit","raccoon masks and stolen trinkets","a masked raccoon","patched","ringed-tail stripe",["tailPiece","fluffy ringed {c} raccoon tail"],"{c} bandit eye-mask","{c} scuffed buckled boots","necklace of stolen trinkets","sack of shiny loot",
  "sneaky, mischievous smirk","tiptoeing with her sack over one shoulder","a moonlit alley behind a jewelry shop, trash cans and fairy lights","a raccoon kit peeking out of her loot sack"],
rat:["rat-tail","rats and keys","a rat holding a key","patched","silver key",["tailPiece","long thin {c} rat tail"],"{c} newsboy cap with round mouse-ear pins","{c} ripped fishnets and combat boots","ring of brass keys","lockpick set and a stolen wedge of cheese",
  "scrappy, cocky grin","crouched on a fire escape picking a lock","a neon-lit city alley after rain, string lights","a little white rat peeking out of her pocket"],
serpent:["snake-scale","coiling serpents","a crowned serpent","scale-trimmed","emerald scale",["outerwear2","{c} high-collared serpent-scale cape"],"{c} coiled-serpent crown","{c} snakeskin thigh-high boots","emerald serpent choker","serpent-headed scepter",
  "haughty, cold smirk","lounging on a velvet chaise with her scepter","a moody emerald drawing room with green candlelight","a little green snake coiled around her wrist"],
scorpion:["scorpion-segment","scorpions and desert stars","a scorpion with its stinger raised","segmented","crimson-and-gold",["tailPiece","segmented {c} scorpion-stinger tail"],"{c} scorpion-claw crown","{c} gold-armored heeled boots","gold scorpion pendant","poisoned goblet",
  "venomous, imperious smirk","lounging on a desert throne with her goblet","a desert palace at night under the stars, gold and crimson silks","a little black scorpion perched on her shoulder"],
firefly:["glowing-firefly","fireflies and constellations","a glowing firefly","glow-trimmed","chartreuse glow",["wingPiece","delicate glowing {c} firefly wings"],"{c} glowing antenna headband","{c} glow-trimmed boots","glowing jar pendant","glass jar full of fireflies",
  "bright, sparkling smile","releasing a cloud of fireflies from her jar","a summer meadow at night full of fireflies","a little glowing firefly resting on her fingertip"],
butterfly:["butterfly-wing","butterflies and flowers","a blue morpho butterfly","petal-trimmed","electric-blue wing",["wingPiece","large shimmering {c} butterfly wings"],"{c} butterfly-wing tiara","{c} satin pointe shoes with ribbons","sapphire butterfly pendant","garland of wildflowers",
  "graceful, serene smile","pirouetting with her wings spread","a sunlit butterfly garden, butterflies everywhere","a blue butterfly landing on her outstretched hand"],
/* v217: the Hive's queen and new bugs, and the Pride's Serval */
bee:["honeycomb","bees and golden honeycomb","a crowned queen bee","honey-gold","black-and-gold striped",["wingPiece","sheer {c} bee wings"],"{c} honeycomb crown","{c} heeled boots with honeycomb buckles","gold queen-bee pendant","golden honey-dipper scepter",
  "warm, regal smile","seated on a honeycomb throne with one leg crossed","a honey-gold throne room with hexagonal windows and dripping golden combs","a fat, fuzzy bumblebee resting on her fingertip"],
mantis:["jade-leaf","bamboo and folded blades","a praying mantis with raised blades","leaf-shaped","jade",["shoulderPiece","{c} jade lamellar pauldron"],"{c} jade hairpin shaped like a mantis","{c} cloth martial arts boots","jade mantis pendant","pair of curved jade blades",
  "cool, focused calm","in a deep martial arts stance with her blades crossed","a bamboo dojo courtyard at dawn, mist and falling leaves","a little green praying mantis perched on her shoulder"],
spider:["spiderweb lace","silver webs and dewdrops","a black widow in her web","web-lace","silver web",["outerwear2","{c} sheer spiderweb lace cape"],"{c} lace veil with a silver spider","{c} spiderweb lace thigh-high boots","silver spider choker","spindle wound with silver silk",
  "slow, knowing smile","seated in a web of silver silk, toying with a single thread","a gothic attic at midnight, a giant silver web glittering in candlelight","a small black spider dangling from a silver thread beside her"],
ladybug:["polka-dot","clovers and daisies","a ladybug on a four-leaf clover","polka-dot","black polka-dot",["shoulderPiece","{c} polka-dot shell capelet"],"{c} polka-dot ribbon headband","{c} strappy heeled sandals","gold four-leaf-clover pendant","bouquet of clover and daisies",
  "bright, dimpled smile","twirling with her bouquet held up to the sun","a sunny clover garden full of daisies","a little red ladybug crawling across her hand"],
moth:["moth-wing","moons and paper lanterns","a luna moth spreading its wings","feathery","pale mint",["wingPiece","large sheer {c} luna-moth wings"],"{c} feathery antenna headband","{c} fuzzy knit thigh-high socks","pale gold moon pendant","glowing paper lantern",
  "dreamy, sleepy smile","drifting toward her lantern with her wings spread","a night garden lit by floating paper lanterns","a pale green luna moth circling her lantern"],
dragonfly:["iridescent","reeds and darting dragonflies","a dragonfly in flight","wing-shaped","iridescent teal",["wingPiece","sheer iridescent {c} dragonfly wings"],"{c} aviator goggles","{c} lace-up flight boots","silver dragonfly pendant","racing pennant",
  "cocky, sparkling grin","balanced on one foot with her arms flung out like wings","a reed-lined pond at a summer airfield, dragonflies over the water","a bright blue dragonfly hovering at her shoulder"],
beetle:["iridescent shell","gears and scarabs","a horned jewel beetle","bronze-riveted","green-gold iridescent",["shoulderPiece","{c} iridescent shell pauldrons"],"{c} brass welding goggles","{c} armored knee-high boots","gold scarab pendant","huge brass wrench",
  "stubborn, cheerful grin","leaning on her wrench with one boot on a gear","a workshop yard full of gears and machines, sparks flying","a shiny green jewel beetle crawling up her sleeve"],
serval:["spotted","tall grass and leaping cats","a leaping serval","spot-trimmed","black spot",["tailPiece","long spotted {c} serval tail"],"{c} large spotted cat-ear headband","{c} lace-up sandals","gold leaping-cat pendant","golden javelin",
  "playful, curious grin","leaping over the tall grass mid-pounce","a savanna at golden hour, tall grass and acacia trees","a serval kitten pouncing at her heels"],
/* v218: the Coil */
cobra:["gold-scale","rearing cobras and lotus flowers","a hooded cobra","gold-cuffed","lapis",["shoulderPiece","{c} jeweled cobra-hood collar"],"{c} cobra-head circlet","{c} jeweled sandals laced to the knee","gold cobra pendant","gold snake-charmer's flute",
  "hypnotic, half-lidded smile","swaying with her arms raised in a slow dance","a desert palace courtyard at dusk, lanterns and palms","a golden cobra rising from a basket at her feet"],
viper:["viper-scale","striking vipers","a coiled viper","black-leather","acid-green",["shoulderPiece","{c} scaled leather pauldron"],"{c} hooded scaled cowl","{c} thigh-high assassin boots","silver fang pendant","pair of curved green daggers",
  "cold, amused smirk","crouched low with her daggers reversed","a rain-slick rooftop at night, green neon below","a bright green viper coiled around her wrist"],
chameleon:["rainbow-scale","shifting rainbow scales","a curled chameleon","ombre","pastel ombre",["shoulderPiece","{c} iridescent color-shifting capelet"],"{c} painter's beret","{c} paint-splashed knee boots","color-changing mood pendant","paint palette and brush",
  "shy, bashful smile","peeking out from behind a canvas","a sunny attic studio, canvases and paint everywhere","a little chameleon changing color on her shoulder"],
gecko:["gecko-spot","sunny geckos and leaves","a climbing gecko","grip-cuffed","tangerine",["tailPiece","long striped {c} gecko tail"],"{c} climbing headband","{c} grippy climbing shoes","amber gecko pendant","coil of climbing rope",
  "cheeky, wide smile","clinging to a wall with one hand, grinning","sun-warmed rooftops above the old town","a little yellow gecko clinging to her sleeve"],
crocodile:["croc-scale","crocodiles in the reeds","a crocodile with its jaws open","bronze-studded","croc-scale",["shoulderPiece","{c} crocodile-hide pauldrons"],"{c} bronze tooth crown","{c} crocodile-hide knee boots","gold tooth pendant","bronze-toothed club",
  "lazy, toothy grin","lounging on a mossy log with one boot in the water","a misty bayou at golden hour, cypress trees and moss","a baby crocodile sunning itself at her feet"],
iguana:["spiny-crest","hibiscus flowers and basking iguanas","a basking iguana","hibiscus-trimmed","turquoise",["tailPiece","long spiny {c} iguana tail"],"{c} hibiscus flower crown","{c} strappy beach sandals","gold sun pendant","woven palm fan",
  "lazy, contented smile","stretched out on a warm rock","a tropical beach of warm black rocks and palms","a big green iguana sunning on the rock beside her"],
axolotl:["frilly gill","smiling axolotls and bubbles","a smiling axolotl","frilled","pastel pink",["headwear","{c} frilly gill-tuft headdress"],null,"{c} sheer stockings with frilly garters","pink pearl pendant","glass orb full of bubbles",
  "wide, happy smile","waving with both hands in a cloud of bubbles","a misty lake at dawn, lily pads and reeds","a pink axolotl smiling up from a glass bowl"],
frog:["lily-pad","leaping frogs and lilies","a leaping frog","spot-trimmed","sunny yellow",["shoulderPiece","{c} lily-pad capelet"],"{c} lily flower crown","{c} glossy knee-high boots","cobalt frog pendant","sparkly microphone",
  "big, open-mouthed laugh","mid-hop with her microphone raised","a rain-forest pond stage at dusk, lily pads and glowing mist","a tiny blue poison dart frog perched on her shoulder"],
turtle:["shell-pattern","sea turtles and waves","a sea turtle","sea-glass","sand",["shoulderPiece","{c} shell-plated mantle"],"{c} seashell crown","{c} beach sandals","sea glass pendant","driftwood staff",
  "calm, patient smile","sitting cross-legged with a book in her lap","a quiet beach at sunrise, gentle surf","a baby sea turtle crawling toward the waves at her feet"],
/* v219: the Pack */
hyena:["spotted","cackling hyenas","a laughing hyena","studded","sandy spotted",["shoulderPiece","{c} spiked leather pauldron"],"{c} spotted hyena-ear headband","{c} studded combat boots","bone pendant on a leather cord","spiked bat",
  "wild, cackling laugh","doubled over laughing with her bat over her shoulder","a graffiti-covered scrapyard at sunset","a hyena pup tugging at her bootlace"],
jackal:["gold-and-black","jackals and hieroglyphs","a seated jackal","gold-cuffed","hieroglyph",["shoulderPiece","{c} broad jeweled collar"],"{c} jackal-ear headdress","{c} gold-laced sandals","gold eye-of-the-guardian pendant","gold-tipped staff",
  "calm, unreadable gaze","standing guard at a tomb door with her staff","a desert necropolis at night under a sky full of stars","a black jackal sitting watchfully at her side"],
husky:["silver faux-fur","snowflakes and racing sled dogs","a howling husky","fur-cuffed","ice-blue",["outerwear2","{c} faux-fur hooded capelet"],"{c} fur-trimmed ear warmer","{c} fur-lined snow boots","silver paw-print pendant","sled harness wrapped around her shoulder",
  "huge, excited grin","bounding forward through the snow","a snowy forest trail, sled tracks in fresh powder","a husky pup bounding through the snow beside her"],
dingo:["sunburst","red dunes and running dingoes","a howling dingo","sun-faded","rust",["outerwear2","{c} suede duster coat"],"{c} wide-brimmed bush hat","{c} worn leather boots","dingo-tooth necklace","coiled stockwhip",
  "free, crooked grin","barefoot on a red rock, shading her eyes","red outback dunes at sunset, a lone gum tree","a ginger dingo pup trotting at her heels"],
fennec:["desert-star","sand dunes and desert stars","a fennec fox with huge ears","bangled","terracotta",["outerwear2","{c} sheer desert veil cape"],"{c} huge fennec-ear headband","{c} strappy sandals","gold crescent pendant","oversized headphones",
  "sly, knowing smile","leaning in with one hand cupped to her ear","a desert oasis at night, brass lanterns over the water","a tiny fennec fox peeking out from behind her"],
shiba:["paw-print","curled tails and cherry blossoms","a smug shiba","cream-cuffed","honey-orange",["tailPiece","fluffy curled {c} shiba tail"],"{c} shiba-ear headband","{c} wooden geta sandals","red bell choker","steaming bowl of ramen",
  "smug, satisfied smile","sitting with her arms crossed and her nose in the air","a lantern-lit ramen alley at night","a smug shiba pup sitting proudly at her feet"],
/* v220: the Talons and the Plumes */
eagle:["eagle-feather","soaring eagles and mountain peaks","a spread-winged eagle","gold-feathered","gold braid",["shoulderPiece","{c} feathered eagle-wing pauldrons"],"{c} eagle-feather circlet","{c} thigh-high boots with talon-shaped buckles","gold eagle-head pendant","champion's trophy",
  "proud, piercing gaze","standing on a cliff edge with her arms spread like wings","a windswept cliff-top aerie above the clouds","a bald eagle landing on her gloved arm"],
falcon:["slate-feather","diving falcons and speed lines","a diving falcon","barred","slate",["shoulderPiece","{c} feathered falcon-wing pauldron"],"{c} feathered hood with a gold visor","{c} sleek thigh-high boots","gold falcon pendant","silver fencing saber",
  "focused, daring smirk","lunging forward with her saber, perfectly balanced","a skyscraper rooftop at dusk, the city glittering below","a peregrine falcon diving past her"],
hawk:["hawk-feather","hawks and pine branches","a screaming hawk","fringed","rust",["outerwear2","{c} hooded leather hunting cloak"],"{c} hawk-feather headband","{c} knee-high leather boots","hawk-talon pendant on a cord","longbow and quiver",
  "fierce, narrow-eyed glare","drawing her longbow at full stretch","a red-rock canyon rim at sunset, pines below","a red-tailed hawk perched on her shoulder"],
vulture:["black feather","vultures and roses","a perched vulture","black-lace","plum",["outerwear2","{c} high-collared feathered mantle"],"{c} black lace veil","{c} lace-up platform boots","garnet pendant on a velvet ribbon","antique brass lantern",
  "slow, knowing smile","perched on an old stone wall, waiting","an overgrown old cemetery at dusk, crooked trees and mist","a black vulture hunched on a gravestone beside her"],
osprey:["brown-and-white feather","diving ospreys and lake ripples","a diving osprey","white-cuffed","lake-blue",["shoulderPiece","{c} feathered osprey-wing capelet"],"{c} feathered headband with a dark stripe","{c} lace-up boots","silver fish-hook pendant","fly-fishing rod",
  "bright, confident grin","poised on a dock, arms swept back, about to dive","a misty mountain lake at dawn, pines along the shore","an osprey rising from the lake with a fish in its talons"],
magpie:["black-and-white feather","magpies and glittering rings","a magpie with a ring in its beak","sequined","iridescent blue",["outerwear2","{c} sequined tailcoat"],"{c} tiny top hat with a magpie feather","{c} fishnet stockings and heeled boots","stolen diamond pendant","magician's wand",
  "mischievous, chattering grin","flicking a coin across her knuckles with a wink","a glittering stage under a single spotlight","a magpie hopping along her arm with a stolen ring"],
snowyowl:["snow-white feather","snowy owls and stars","a snowy owl in flight","white faux-fur","silver",["outerwear2","{c} long white feathered mantle"],"{c} crown of silver stars","{c} fur-lined snow boots","gold star pendant","brass telescope",
  "calm, wide-eyed stare","sitting perfectly still in the snow, head tilted","a snowy tundra under the northern lights","a snowy owl gliding silently past her"],
macaw:["scarlet feather","macaws and tropical flowers","a singing macaw","feather-cuffed","scarlet",["outerwear2","{c} tropical feather cape"],"{c} feathered headdress","{c} strappy heeled sandals","gold hibiscus pendant","vintage microphone",
  "huge, dazzling smile","belting a high note with one arm flung wide","a rainforest waterfall at golden hour","a scarlet macaw perched on her outstretched arm"],
cockatoo:["white feather","dancing cockatoos and palm leaves","a crested cockatoo","fluffy","lemon-yellow",["headwear","{c} upswept feathered crest headpiece"],null,"{c} sparkly dance sneakers","lemon-yellow feather pendant","glittering hand fan",
  "shrieking, delighted laugh","mid-dance with her arms up and her crest standing tall","a sunny surf beach lined with palms","a sulphur-crested cockatoo bobbing its head on her shoulder"],
birdofparadise:["plume","dancing birds of paradise and orchids","a bird of paradise in full display","jeweled","flame-orange",["outerwear2","{c} sweeping plumed train"],"{c} plumed headdress","{c} glittering heels","emerald pendant","feathered fan",
  "sultry, dazzling smile","mid-spin with plumes fanning out behind her","a golden stage framed by jungle orchids","a bird of paradise displaying on a branch beside her"],
kingfisher:["cobalt feather","diving kingfishers and ripples","a diving kingfisher","tangerine-cuffed","turquoise",["shoulderPiece","{c} feathered kingfisher-wing capelet"],"{c} cobalt feather headband","{c} sleek knee-high boots","gold diving medal","swim goggles",
  "focused, competitive smirk","poised on a high diving rock, arms raised","a clear river gorge with a high diving rock","a kingfisher perched on a branch over the water beside her"],
/* v221: the Frost and the Deep */
polarbear:["white faux-fur","polar bears and snowflakes","a sleeping polar bear","fur-cuffed","ice-blue",["outerwear2","{c} hooded faux-fur cape with little round ears"],"{c} fur-trimmed hood","{c} fur-lined snow boots","honey-drop pendant","honey pot",
  "warm, sleepy smile","hugging a honey pot with a sleepy smile","a snowy pine forest at the edge of a frozen sea","a polar bear cub tumbling in the snow at her feet"],
otter:["kelp-green","floating otters and kelp","a floating otter holding a shell","shell-trimmed","silver",["shoulderPiece","{c} faux-fur capelet"],"{c} little otter-ear headband","{c} neoprene booties","silver seashell pendant","smooth river stone",
  "cheeky, playful grin","floating on her back with a shell on her stomach","a cold, sparkling kelp-forest cove with rocks and sea foam","a sea otter floating on its back beside her"],
reindeer:["cranberry","reindeer and snowflakes","a reindeer with great antlers","bell-trimmed","cranberry",["headwear","{c} antler crown hung with tiny gold bells"],null,"{c} fur-lined boots","gold bell pendant","sleigh bells on a red ribbon",
  "gentle, shy smile","catching snowflakes with her face turned up","a snowy pine forest under the northern lights","a reindeer nuzzling her shoulder"],
beluga:["pale blue","singing belugas and ice floes","a smiling beluga","pearl-trimmed","silver",["outerwear2","{c} pearl-trimmed capelet"],"{c} pearl tiara","{c} fur-lined boots","pearl pendant","silver microphone",
  "bright, chirpy smile","singing with her arms out wide on an ice floe","an icy arctic bay with floating ice and calm blue water","a beluga surfacing beside her with a happy chirp"],
ermine:["ermine-fur","crowns and ermine tails","a crowned ermine","ermine-trimmed","royal purple",["outerwear2","{c} ermine-trimmed royal mantle"],"{c} diamond tiara","{c} heeled velvet boots","gold crown pendant","jeweled scepter",
  "haughty pout","perched on a velvet throne with her nose in the air","a white winter palace above a frozen lake","a white ermine curled in her lap"],
puffin:["black-and-white","puffins and crashing waves","a grinning puffin","orange-cuffed","bright orange",["headwear","{c} puffin-beak hair clip"],null,"{c} orange rubber boots","little orange fish pendant","string of silver fish",
  "cheeky, comical grin","waddling along a cliff edge with her arms flapping","green sea cliffs above crashing waves","a puffin with a beak full of fish on her shoulder"],
seahorse:["seashell","seahorses and hearts","two seahorses with tails entwined","pearl-cuffed","coral",["outerwear2","{c} sheer fin-like capelet"],"{c} seashell crown","{c} pearl-strapped sandals","gold seahorse pendant","love letter sealed with a heart",
  "dreamy, lovestruck smile","holding a love letter to her chest","a sunlit coral reef garden swaying with sea grass","a little seahorse curled around her finger"],
manta:["midnight-navy","gliding manta rays and stars","a gliding manta ray","silver-edged","deep teal",["outerwear2","{c} wing-shaped flowing cape"],"{c} silver star circlet","{c} silver anklets","silver star pendant","glowing pearl",
  "calm, serene half-smile","gliding with her arms spread wide like wings","a deep blue ocean at night, plankton glowing like stars","a manta ray gliding overhead"],
koi:["vermilion-and-white","leaping koi and waves","a leaping koi","gold-cuffed","vermilion",["outerwear2","{c} koi-print silk haori"],"{c} red ribbon and gold hairpin","{c} wooden sandals","gold koi pendant","paper parasol",
  "serene, composed smile","kneeling on a red bridge over a koi pond","a garden with a koi pond, a red bridge and a waterfall","a red-and-white koi leaping beside her"],
eel:["electric-blue","coiled eels and lightning","a coiled electric eel","glowing-seamed","electric blue",["outerwear2","{c} glossy high-collared coat"],"{c} lightning-bolt circlet","{c} thigh-high glossy boots","lightning-bolt pendant","crackling glowing orb",
  "sly, electric smirk","sliding sideways through a doorway with a look over her shoulder","a dark sea cave lit by electric-blue bioluminescence","an electric eel coiling through the water beside her"],
angelfish:["gold-striped","dancing angelfish and ribbons","a striped angelfish","ribbon-cuffed","azure",["outerwear2","{c} long flowing fin-like train"],"{c} pearl tiara","{c} pointe shoes with ribbons","gold drop pendant","streaming silk ribbons",
  "serene, graceful smile","en pointe in an arabesque with ribbons streaming","a bright coral reef in clear blue water","a striped angelfish gliding past her"],
/* v222: the Grove and the Legends */
rabbit:["clover","hopping rabbits and wildflowers","a hopping rabbit","lace-cuffed","blush-pink",["headwear","{c} fluffy bunny-ear headband with a flower"],null,"{c} lace-trimmed boots","clover pendant","basket of wildflowers",
  "bright, bubbly smile","bouncing on her toes in a wildflower meadow","a spring meadow full of wildflowers and clover","a fluffy rabbit sitting in her basket"],
squirrel:["acorn","leaping squirrels and oak leaves","a leaping squirrel","leaf-cuffed","auburn",["tailPiece","huge fluffy {c} squirrel tail"],"{c} tufted squirrel-ear headband","{c} climbing boots","gold acorn pendant","bulging bag of nuts",
  "hyper, buck-toothed grin","hanging upside down from an oak branch","a tall oak forest in autumn, leaves falling","a red squirrel perched on her shoulder"],
hedgehog:["bramble","hedgehogs and mushrooms","a curled hedgehog","berry-trimmed","moss",["outerwear2","{c} spiky-edged woolen cape"],"{c} crown of berries and acorns","{c} garden boots","berry pendant","basket of herbs",
  "shy, blushing smile","kneeling in a moonlit herb garden","a moonlit herb garden behind a hedgerow","a hedgehog curled up in her hands"],
redpanda:["ringed","red pandas and bamboo","a sleepy red panda","cream-cuffed","russet",["tailPiece","fluffy ringed {c} red-panda tail"],"{c} round-eared headband","{c} ringed thigh-high socks","gold leaf pendant","steaming teapot",
  "sleepy, contented smile","curled up on floor cushions with a cup of tea","a misty mountain bamboo forest at dawn","a red panda curled up asleep beside her"],
koala:["eucalyptus","sleeping koalas and gum leaves","a sleeping koala","fluffy-cuffed","eucalyptus",["headwear","{c} fluffy koala-ear hood"],null,"{c} fluffy slipper boots","eucalyptus-leaf pendant","fluffy pillow",
  "sleepy, half-lidded smile","dozing in a treetop hammock","a sunlit eucalyptus forest with silver-green leaves","a koala clinging sleepily to her arm"],
kitsune:["foxfire","nine-tailed foxes and blue flames","a nine-tailed fox","red-corded","crimson",["tailPiece","nine fluffy {c} fox tails fanned out behind her"],"{c} fox-ear headband with red cords and bells","{c} tabi socks with wooden sandals","gold bell on a red cord","folding fan",
  "sly, enchanting smile","sitting on shrine steps with a fan raised","a moonlit mountain shrine with red gates and blue foxfire","a white fox with nine tails curled at her feet"],
pegasus:["feathered","winged horses and stars","a rearing winged horse","feather-cuffed","sky-blue",["outerwear2","{c} large feathered wings"],"{c} gold star circlet","{c} sheer tights and gold sandals","gold star pendant","aerial silk ribbon",
  "bright, free smile","spiraling down an aerial silk with her wings spread","a sea of clouds at sunrise, a floating sky palace","a white winged horse landing beside her"],
kirin:["golden-scale","kirin and clouds","a rearing kirin","jade-cuffed","jade",["shoulderPiece","{c} golden-scale pauldrons"],"{c} jade horn circlet","{c} armored knee-high boots","jade pendant","golden glaive",
  "calm, resolute gaze","standing guard with her glaive planted","a mountain temple courtyard among clouds and golden pines","a golden kirin standing guard beside her"],
sphinx:["lapis-and-gold","winged sphinxes and eyes","a winged sphinx","gold-banded","lapis",["headwear","{c} striped royal headdress"],null,"{c} gold-laced sandals","gold eye pendant","scroll sealed with a riddle",
  "enigmatic, knowing smile","reclining like a lion on a stone plinth","a golden desert temple at sunset, stone sphinxes lining the steps","a winged lion cub lounging at her feet"],
siren:["pearl","sirens and waves","a singing siren","pearl-strung","sea-green",["outerwear2","{c} sheer shimmering tail-like train"],"{c} crown of pearls and seashells","bare feet with pearl anklets","pearl pendant","small golden lyre",
  "hypnotic, inviting smile","lounging on a sea rock, singing","jagged sea rocks under a stormy moon, a shipwreck in the distance","a seal listening on the rocks beside her"],
manticore:["claw-mark","manticores and flames","a roaring manticore","bronze-studded","crimson",["tailPiece","curling {c} scorpion tail"],"{c} round lion-ear headband","{c} leather wrap boots","bronze claw pendant","spiked chain",
  "feral, toothy grin","crouched on a red rock, ready to pounce","a red-rock canyon at dusk under a blood-orange sky","a lion cub with a tiny scorpion tail at her heels"]};
  const T=["outerwear","corset","top","bottom","headwear","legwear","neckAccessory","heldItem"];
  /* register the pieces */
  const add=(f,v,t,fam)=>{if(v)START.item(f,v,t,fam)};
  Object.values(R).forEach(r=>{
    add("outerwear",`long {c} ceremonial hooded robe with {c2} ${r[0]} trim and ${r[1]} embroidered along the hem`,"CU","costume,glam");
    add("corset",`{c} brocade corset embroidered with ${r[2]}`,"US","costume,glam");
    add("top",`{c} silk blouse with ${r[3]} cuffs`,"CU","costume,glam");
    add("bottom",`{c} pleated skirt edged in ${r[4]} trim`,"CU","costume,glam");
    if(r[5]){const f=r[5][0]==="outerwear2"?"shoulderPiece":r[5][0];add(f,r[5][1],"CU","costume,fantasy")}
    add("headwear",r[6],"CU","costume,fantasy");add("legwear",r[7],"CU","costume");add("neckAccessory",r[8],"CU","costume,glam");add("heldItem",r[9],"CU","costume");
    START.option("expression",r[10],"Academy");START.option("posture",r[11],"Academy");
  });
  const must=(s,p)=>`an anime style with high detail, ${s}, ${p}, and particular emphasis on highly detailed skin, hair and eyes`;
  const rows=ACAD.HOUSES.filter(h=>R[h]&&tplById(ACAD.robes(h))).map(h=>{
    const r=R[h],it={
      outerwear:[`long {c} ceremonial hooded robe with {c2} ${r[0]} trim and ${r[1]} embroidered along the hem`,"@primary",null,"@accent"],
      corset:[`{c} brocade corset embroidered with ${r[2]}`,"@secondary"],
      top:[`{c} silk blouse with ${r[3]} cuffs`,"@third"],
      bottom:[`{c} pleated skirt edged in ${r[4]} trim`,"@primary"],
      legwear:[r[7],"@extra"],neckAccessory:[r[8],"@accent"],heldItem:[r[9],"-"]};
    if(r[6])it.headwear=[r[6],"@accent"];
    if(r[5]){const f=r[5][0]==="outerwear2"?"shoulderPiece":r[5][0];it[f]=[r[5][1],f==="headwear"?"@accent":"@primary"]}
    return {id:h+"regalia",base:ACAD.robes(h),name:HN(h)+" regalia",
      blurb:`${HN(h)} in full house regalia: a ceremonial robe with ${r[0]} trim and ${r[1]} at the hem, a corset embroidered with ${r[2]}, ${r[5]?r[5][1].replace(/\{c2?\}\s?/g,"")+", ":""}${r[6]?r[6].replace(/\{c2?\}\s?/g,"")+", ":""}${r[9]}, with ${r[13]}. Face and build come from the ${HN(h)} robes.`,
      c:{expression:r[10],posture:r[11]},
      outfit:{oname:"House regalia",look:"costume",items:it,details:{},dcol:{}},more:[],nude:true,
      tags:["academy","house regalia","costume",h],out:{framing:"full body",must:must(r[12],r[13])}};
  });
  START.add("Academy House Regalia",rows,{after:"Academy Signature"});
  /* filed under Robes and faculty, after Signature */
  if(ACAD.CATS){const c=ACAD.CATS.find(x=>x[0]==="Robes and faculty");if(c&&!c[1].includes("Academy House Regalia"))c[1].splice(c[1].indexOf("Academy Signature")+1,0,"Academy House Regalia")}
  window.REGALIA213={n:rows.length};
})();

/* ---- v242: a girl's look saved to canon (edits.looks) replaces her robes design here, after every wave has made its
   templates and before anything reads them. ---- */
if(typeof ACAD!=="undefined"&&ACAD.canonApply&&typeof tplById==="function")ACAD.canonApply("looks",tplById);
/* 2026-11-26: Crow's hidden grown-up base ("crowbody", part-05) follows her final robes look; it keeps only its own face and makeup. */
if(typeof tplById==="function"){const cr=tplById("crowrobes"),cb=tplById("crowbody");if(cr&&cb){const own=Object.fromEntries(Object.entries(cb.c||{}).filter(([f])=>/^(faceShape|makeupStyle|lashStyle|blushStyle)$/.test(f)));cb.pal=JSON.parse(JSON.stringify(cr.pal||{}));cb.c=Object.assign({},JSON.parse(JSON.stringify(cr.c||{})),own);cb.outfit=JSON.parse(JSON.stringify(cr.outfit||{}))}}

/* ---- v215: every Academy girl's relationships, the one source for the biographies and the relationship scenes
   (best friends, secret girlfriends, rivals). Read by buddies215.js and groups215.js; checked by audit/rel215.py. */
(function(){
  if(typeof ACAD==="undefined")return;
  /* best friends, in order (character 2 in the best-friend scenes is the first); "x" marks a friendship across enemy lines */
  const BF={griffin:["dragon"],dragon:["griffin"],phoenix:["unicorn","siren"],unicorn:["phoenix","pegasus"],
    kitsune:["sphinx"],sphinx:["kitsune"],pegasus:["unicorn"],kirin:["manticore"],manticore:["kirin"],siren:["phoenix"],
    lioness:["jaguar"],jaguar:["lioness"],cheetah:["caracal","serval"],caracal:["cheetah"],tiger:["cougar"],cougar:["tiger"],lynx:["leopard"],leopard:["lynx"],panther:["coyote"],serval:["cheetah"],
    wolf:["fox","dingo"],fox:["arcticfox","wolf"],arcticfox:["fox"],coyote:["panther","hyena"],hyena:["coyote"],jackal:["fennec"],fennec:["jackal"],husky:["shiba"],shiba:["husky"],dingo:["wolf"],
    orca:["narwhal"],narwhal:["orca"],penguin:["harpseal"],harpseal:["penguin"],
    polarbear:["beluga"],beluga:["polarbear"],reindeer:["ermine"],ermine:["reindeer"],otter:["puffin"],puffin:["otter"],
    kraken:["jellyfish","eel"],jellyfish:["kraken"],
    seahorse:["angelfish"],angelfish:["seahorse"],manta:["koi"],koi:["manta"],eel:["kraken"],shark:["salmon","dolphin"],salmon:["shark"],dolphin:["shark"],
    raven:["crow"],crow:["raven","magpie"],owl:["rat"],rat:["owl"],
    eagle:["falcon"],falcon:["eagle"],hawk:["osprey"],osprey:["hawk"],vulture:["snowyowl"],snowyowl:["vulture"],magpie:["crow"],
    peacock:["hummingbird"],hummingbird:["peacock"],swan:["flamingo","birdofparadise"],flamingo:["swan"],lovebird:["crane"],crane:["lovebird","kingfisher"],
    macaw:["cockatoo"],cockatoo:["macaw"],birdofparadise:["swan"],kingfisher:["crane"],
    stag:["badger"],badger:["stag"],panda:["raccoon"],raccoon:["panda","squirrel"],
    rabbit:["redpanda"],redpanda:["rabbit"],squirrel:["raccoon"],hedgehog:["koala"],koala:["hedgehog"],
    serpent:["cobra"],cobra:["serpent"],viper:["crocodile"],crocodile:["viper"],chameleon:["gecko"],gecko:["chameleon"],iguana:["turtle"],turtle:["iguana"],axolotl:["frog"],frog:["axolotl"],
    scorpion:["butterfly","spider"],butterfly:["firefly","scorpion"],firefly:["butterfly","moth"],
    bee:["ladybug"],ladybug:["bee","beetle"],mantis:["dragonfly"],dragonfly:["mantis"],spider:["scorpion"],moth:["firefly"],beetle:["ladybug"]};
  /* best friends outside the group who are not across enemy lines (the Coil has one member until it grows) */
  const BF_OUT={};
  /* secret girlfriends: [a, b, what a says about b, what b says about a] */
  const SG=[
    ["griffin","serpent","They can't stand each other in daylight; after dark, nobody can know.","She'd rather die than admit it, so she always sneaks to Griffin's room, never the other way around."],
    ["raven","crow","Rivals in public, girlfriends in secret. Crow steals her a gift every week.","Rivals in public, girlfriends in secret."],
    ["wolf","stag","They argue about everything in public, then make up where nobody can see.","The only fights she ever wants to lose."],
    ["swan","butterfly","Two ballerinas, one practice room and a lock on the door, across enemy lines.","Every pas de deux ends on the studio floor."],
    ["dragon","kraken","Rivals by day; nobody would believe what they are by night.","Cold-blooded with everyone else."],
    ["shark","salmon","Best friend, worst rival, and the girl she kisses after every race.","Perfectly scheduled: Thursdays, after practice."],
    ["badger","fox","Best friends to everyone else; much more behind the bakery door.","Her favorite trick is pretending they're only friends."],
    ["lovebird","flamingo","Rivals in love, girlfriends in secret.","A princess needs someone to spoil her."],
    ["owl","rat","Late nights in the library stacks, across enemy lines.","She steals the books; Owl catches her; they negotiate."],
    ["lioness","scorpion","Their rivalry is Academy legend; their secret is not.","She'd poison anyone else who touched her."],
    ["tiger","unicorn","They bicker endlessly and make up even louder.","Gentle with everyone but her."],
    ["phoenix","jellyfish","Fire and ice, every Friday.","The only one who can make her lose her cool."],
    ["panda","lynx","She pranks Lynx all week; Lynx collects on the weekend.","Revenge for the pranks, collected weekly."],
    ["hummingbird","peacock","Rivals in the spotlight, girlfriends in the dark.","The only girl allowed to mess up her hair."],
    ["dolphin","crane","Racing rivals who cool down together.","Her one unscheduled indulgence."],
    ["panther","coyote","Best friends across enemy lines, and more after the archives close.","The only one a drifter ever comes back to."],
    ["firefly","raccoon","Their secret since their first term.","Their secret since their first term; she'd steal the moon for her."],
    ["orca","narwhal","The captain and the dreamer, in the pool after hours.","Her first, and still the only girl."],
    ["penguin","harpseal","They hold hands under the blankets and share a bed on snowy nights; everyone in the Frost knows they're dating except Penguin.","She's waiting for Penguin to figure it out, and she'll wait as long as it takes."],
    ["leopard","arcticfox","A Pride girl and a Pack girl; if Lioness ever found out, there'd be a war.","Sneaking across enemy lines is half the fun."],
    ["jaguar","cougar","They fight over who's Lioness's right hand, and finish it where nobody can see.","Hate-kissing turned into much more."],
    ["cheetah","caracal","Quick and breathless, between classes.","She pounces; Cheetah never runs away."],
    ["bee","mantis","Her bodyguard by day; by night, the only one allowed past the throne room door.","She'd die for her queen, and spends most nights proving it in other ways."],
    ["spider","moth","The moth flew into her web and never wanted out.","Drawn to the one dark light at Everspire, every single night."],
    ["ladybug","serval","A Pride girl pounced on her in the garden and never let go; Lioness and Bee can never know.","Her lucky charm, across group lines."],
    ["dragonfly","beetle","Beetle builds her engines and tunes her up after every race.","She fixes everything Dragonfly breaks, starting with Dragonfly."],
    ["cobra","viper","The dancer and the dagger: partners in every scheme, and in everything after.","The only one she lets close enough to strike."],
    ["chameleon","gecko","Best friends to everyone else; Gecko is the only one who can always find her.","She climbs in through Chameleon's window every night."],
    ["crocodile","iguana","Long lazy afternoons on the same warm rock.","The only one big enough to keep her warm after sundown."],
    ["axolotl","turtle","Slow mornings, slow kisses, and nobody in the Coil suspects a thing.","She smiles at everyone, but only like that at her."],
    ["frog","hyena","The loudest couple at Everspire, and somehow nobody has figured it out.","She laughs at every one of Frog's songs, and Frog sings about her laugh."],
    ["jackal","husky","The silent guardian and the loudest dog alive; Husky is the only one who can make her smile.","Jackal is the only one who can make her sit still."],
    ["fennec","shiba","She hears everything, including Shiba sneaking in after midnight.","Fennec is the one person she'll share her ramen with."],
    ["dingo","cockatoo","Two girls from the same sunburnt coast; the wild one finally found a campfire loud enough to stay for.","The only one who can make the diva stop talking, and she does it with a kiss."],
    ["eagle","vulture","The proudest girl in the Talons and the darkest; Eagle would never admit she flies to the cemetery every night.","Patient enough to wait for the proudest girl at Everspire to come down from the sky."],
    ["falcon","magpie","The fastest girl alive keeps losing her keys, her gloves and her heart to the same thief.","She steals Falcon's things just to watch her come and get them back."],
    ["hawk","snowyowl","The fiercest hunter in the Talons goes quiet for one girl, on the observatory roof.","She watched Hawk for a year before she said a word; Hawk hasn't stopped listening since."],
    ["osprey","kingfisher","Two divers, one lake, and a race to the water that always ends in the same tangle.","Rivals on the diving board, girlfriends under the water."],
    ["macaw","birdofparadise","The loudest voice and the most dazzling dancer; every love song Macaw sings is about her.","She dances for the crowd every night, and one private show a week for Macaw."],
    ["polarbear","otter","Otter falls asleep floating on her every night, holding her hand so she won't drift away.","The biggest, warmest girl in the Frost, and the only one she never lets go of."],
    ["beluga","manta","A Frost girl and a Deep girl, singing and gliding together in the dark pool after hours; Orca and Kraken can never know.","The only voice that has ever made her surface."],
    ["ermine","eel","The haughtiest princess at Everspire, and the one girl she lets into her bed without an invitation.","Slips into Ermine's suite every night, and Ermine pretends to be outraged every time."],
    ["seahorse","koi","She wrote three hundred love letters for other people, and finally signed one for Koi.","The luckiest girl in the Deep, and she says Seahorse is the reason."],
    ["reindeer","angelfish","The gentlest girl in the Frost walks past the Deep's studio every midnight, across enemy lines, just to watch her dance.","She dances only for the audience, and for the one girl who always happens to be walking past."],
    ["puffin","squirrel","Two pranksters, one long war, and a truce that turned into much more; the Frost and the Grove don't suspect a thing.","The only girl who has ever out-pranked her, and the only one she lets win."],
    ["rabbit","koala","She hops into Koala's hammock every afternoon and Koala never once wakes up enough to object.","The sleepiest girl in the Grove stays awake for one person."],
    ["hedgehog","redpanda","The shyest girl in the Grove stops hiding behind her book for one girl and one cup of tea.","Brews two cups every evening and saves the warmest cushion for her."],
    ["kitsune","siren","The trickster and the enchantress, each convinced she seduced the other first.","The only one whose song works on her, and the only one she's never tricked."],
    ["pegasus","kirin","The sky dancer lands for one girl only, on the temple roof at dawn.","Gentle with everyone, but only like that with her."],
    ["sphinx","manticore","The only girl who answered her riddle by kissing her instead.","Fierce with everyone else, and purring by the end of every riddle."]];
  /* a girl still waiting for hers (the newest wave can leave one girl out; the next wave pairs her) */
  const SG_PENDING={};
  /* rivals: [a, b, scene (rivals sets), what a says, what b says] */
  const RV=[
    ["griffin","serpent","hall","the oldest rivalry in the Academy: the Legends' table against the Coil","the girl sitting at her table"],
    ["lioness","wolf","hall","the Pack's alpha, the only girl who stares her down","the Pride's queen"],
    ["orca","kraken","race","the Deep's queen, who owns the pool and knows it","the Frost's captain, who keeps swimming in her pool"],
    ["raven","stag","night","the Grove's guardian, who never lets her take a thing","the Talons' mastermind"],
    ["peacock","hummingbird","catwalk","the only bird who can upstage her, and her girlfriend besides","the queen of the Plumes, who she lives to upstage"],
    ["lioness","scorpion","hall","her venomous match, the Hive's sting","the Pride's queen; their rivalry is Academy legend"],
    ["jaguar","cougar","forest","who's really the queen's right hand","who's really the queen's right hand"],
    ["cougar","lioness","forest","she'll beat her someday (it's 0 to 31)","the challenger who never quits"],
    ["tiger","unicorn","forest","they bicker endlessly","they bicker endlessly"],
    ["cheetah","shark","race","the other cocky star athlete","the little sprinter who keeps challenging her to races on the sand"],
    ["caracal","lynx","bakeoff","the other tufted cat, and she won't be confused with her","the noisy little one who hates being mistaken for her"],
    ["arcticfox","lynx","ice","the Pride's spy, who sees through every trick","the Pack's prankster, whose tricks she always sees through"],
    ["panda","lynx","bakeoff","pranks against naps, and she's winning","the prank war she is somehow losing"],
    ["harpseal","panda","bakeoff","the best nap spots at Everspire","the best nap spots at Everspire"],
    ["dolphin","orca","race","the Frost's captain, who keeps making her do drills","the Deep's star swimmer, her rival in the pool"],
    ["dolphin","crane","race","racing rivals","racing rivals"],
    ["narwhal","jellyfish","storm","she insists Narwhal copies her look","the Deep's mystic, who insists she copied her"],
    ["dragon","kraken","storm","sky against sea","sky against sea"],
    ["phoenix","jellyfish","storm","fire against water","fire against water"],
    ["shark","salmon","race","they compete at everything, then share dinner","they compete at everything"],
    ["crow","raccoon","night","the Grove's bandit, who steals back everything she takes","the Talons' thief, her nemesis"],
    ["owl","rat","chess","the girl who steals her books","the scholar who always catches her"],
    ["flamingo","lovebird","catwalk","rivals in love","rivals in love"],
    ["penguin","swan","ice","she can't stand Swan's lectures","the cheerful girl who keeps falling on the ice in front of her"],
    ["badger","fox","bakeoff","they compete at everything, then share dessert","they compete at everything, then share dessert"],
    ["wolf","stag","forest","they argue about everything","they argue about everything"],
    ["coyote","panther","night","in public, anyway","in public, anyway"],
    ["leopard","butterfly","ice","graceful enough to make her feel clumsy","the sunny girl who keeps outshining her on the ice"],
    ["firefly","raccoon","night","in public","in public"],
    ["raven","crow","night","in public","in public"],
    ["bee","peacock","catwalk","the vainest bird alive, who rules the conservatory she wants","the Hive's new queen, the first girl who has ever upstaged her"],
    ["mantis","crane","chess","the only Plume as disciplined as she is","the Hive's blade, the only girl as poised as she is"],
    ["spider","lovebird","night","the matchmaker who keeps untangling her webs","the widow who keeps tangling up her couples"],
    ["ladybug","flamingo","catwalk","the princess who says polka dots are tacky","the lucky little charm who keeps winning the garden show"],
    ["moth","owl","chess","who stays up latest in the library","the sleepy one who keeps falling asleep on her books"],
    ["dragonfly","hummingbird","race","the only flier who can keep up with her","the Hive's racer, who beats her every other time"],
    ["beetle","raccoon","night","the bandit who keeps stealing her tools","the tinkerer with the shiniest things at Everspire"],
    ["rabbit","hawk","forest","the hunter who keeps circling her garden","the bouncing distraction who keeps spoiling her hunts"],
    ["squirrel","magpie","night","the other thief of shiny things, who keeps raiding her stashes","the hyper little climber who steals everything back"],
    ["hedgehog","owl","chess","the Talons' scholar, who never lets her finish a book in peace","the shy one who keeps beating her at chess"],
    ["redpanda","snowyowl","chess","the silent stargazer who stares at her tea house all night","the cozy one who keeps closing the curtains"],
    ["koala","crow","night","the thief who keeps stealing her pillows","the sleepy one who never notices until morning"],
    ["kitsune","chameleon","night","the Coil's master of disguise, the only trickster who ever fooled her","the fox spirit who sees through every disguise but hers"],
    ["pegasus","gecko","race","the climber who keeps beating her to the top of every tower","the flier who keeps landing on her rooftops"],
    ["kirin","viper","forest","the Coil's fang, who fights dirty and never follows the rules","the righteous guardian who keeps getting in her way"],
    ["sphinx","turtle","chess","the patient sage, the only girl who can sit out her riddles","the riddler who has never once rushed her"],
    ["siren","frog","night","the other singer, whose songs keep drowning hers out","the enchantress who keeps stealing her audience"],
    ["manticore","crocodile","hall","the Coil's muscle, the only beast as big as she is","the Legends' beast, who keeps picking fights in the hall"],
    ["polarbear","shark","race","the cockiest swimmer in the Deep","the gentle giant who keeps beating her in the polar plunge"],
    ["otter","dolphin","race","the only swimmer as playful as she is","the cheeky otter who keeps stealing her beach ball"],
    ["reindeer","jellyfish","night","the glowing girl who outshines her at every winter festival","the gentle reindeer who gets all the attention at the solstice fair"],
    ["beluga","seahorse","bakeoff","the reef romantic who bakes better love cakes","the chirpy whale who sings over her baking"],
    ["ermine","angelfish","catwalk","the reef's prima ballerina, who thinks she's royalty","the ice princess who thinks she outranks everyone"],
    ["puffin","eel","night","the slippery one who always gets away from her pranks","the clown who keeps pranking her"],
    ["manta","narwhal","storm","the Frost's dreamer, who says she can see the future","the gliding mystery of the Deep"],
    ["koi","harpseal","bakeoff","the laziest girl in the Frost, who somehow always wins","the perfectionist who can't stand her naps"],
    ["eagle","stag","forest","the Grove's proud guardian, the only girl who won't bow to her","the Talons' champion, who thinks she owns the sky"],
    ["falcon","panda","race","the laziest girl alive, who somehow keeps winning","the speed freak who won't let her nap"],
    ["hawk","badger","forest","the only girl as stubborn as she is fierce","the hunter who keeps circling her garden"],
    ["vulture","raccoon","night","the bandit who always gets to the leftovers first","the patient one who always gets what's left"],
    ["osprey","salmon","race","the one fish she has never caught","the hunter she has been dodging since her first term"],
    ["magpie","rat","night","the other collector of shiny things","the chatterbox who keeps outbidding her at the flea market"],
    ["snowyowl","penguin","ice","the cheerful penguin who won't stop sliding past her window","the silent white owl who watches her skate"],
    ["macaw","firefly","night","the glow of every party, and the only girl nearly as loud","the singer who keeps stealing her spotlight"],
    ["cockatoo","butterfly","catwalk","the ballerina who says she dances like a windmill","the shrieking diva who steals every stage"],
    ["birdofparadise","scorpion","night","the Hive's sting, the only dancer more dangerous than she is","the jewel of the Plumes, who keeps stealing her stage"],
    ["kingfisher","dragonfly","race","the Hive's racer, the only flier as fast as she is","the Plumes' diver, who beats her to the water every time"],
    ["serval","fox","forest","the Pack's trickster, who keeps fooling her","the Pride's new cat, too much fun to fool"],
    ["cobra","phoenix","hall","the Legends' showstopper, who keeps outshining her at every gala","the Coil's hooded dancer, who keeps stealing her spotlight"],
    ["viper","dragon","forest","the Legends' sword, the only fighter she hasn't beaten yet","the Coil's fang, who fights dirty"],
    ["chameleon","unicorn","catwalk","the gentle Legend who always sees through her disguises","the shy girl who keeps vanishing in front of her"],
    ["gecko","griffin","race","the champion who keeps catching her climbing the Legends' tower","the little climber who keeps scaling her tower"],
    ["crocodile","tiger","forest","the Pride's muscle, the only girl who can match her grip","the swamp queen who arm-wrestles her every Friday"],
    ["iguana","flamingo","catwalk","the princess who owns the pool deck she naps on","the lazy sunbather who keeps taking her lounger"],
    ["axolotl","dolphin","race","the Deep's bubbly swimmer, her racing rival","the smiling one who keeps challenging her in the pool"],
    ["frog","swan","catwalk","the prima ballerina who says her songs are too loud","the loud little singer who keeps drowning out her music"],
    ["turtle","cheetah","race","the sprinter she will beat someday, slowly","the slowest girl alive, who keeps challenging her"],
    ["hyena","lioness","hall","the queen of the Pride, who hates her laugh","the cackling hyena who keeps crashing her court"],
    ["jackal","panther","chess","the Pride's strategist, the only mind as patient as hers","the Pack's silent watcher, who never gives away a move"],
    ["husky","leopard","ice","the snowy Pride girl who keeps beating her on the ice","the Pack's runner, who keeps challenging her on the ice"],
    ["dingo","cheetah","race","the Pride's sprinter, who swears she's faster across the sand","the wild one who keeps winning on the dunes"],
    ["fennec","caracal","night","the Pride's desert cat, who keeps stealing her best rumors","the Pack's big-eared gossip, who keeps hearing her secrets"],
    ["shiba","jaguar","bakeoff","the Pride's fierce little warrior, every bit as stubborn as she is","the stubborn pup who never backs down"]];
  /* v249: the Synth and the Void: best friends inside each group, a secret girlfriend across the line, rivals across it,
     a little chosen family, and flings into the Academy (lore only) */
  let FAM=[],FLING=[];
  if(typeof SV249!=="undefined"){const r=SV249.rel;Object.entries(r.BF).forEach(([k,v])=>{if(!BF[k])BF[k]=v.slice()});
    r.SG.forEach(p=>{if(!SG.some(q=>(q[0]===p[0]&&q[1]===p[1])||(q[0]===p[1]&&q[1]===p[0])))SG.push(p.slice())});   /* v327: a girl may have several girlfriends; only the same pair twice is skipped */r.RV.forEach(p=>RV.push(p.slice()));FAM=r.FAM.map(p=>p.slice());FLING=r.FLING.map(p=>p.slice())}
  ACAD.RELDATA={BF,BF_OUT,SG,RV,SG_PENDING,FAM,FLING};
})();

/* ---- v253: a romantic partner has a kind. Seven kinds: girlfriend, secret girlfriend, wife and situationship between
   two girls; boyfriend, secret boyfriend and husband with a man (every girl's boyfriend off the House rolls is a plain
   boyfriend until the boyfriends become characters of their own). Each couple in the relationship table (R.SG, the name
   the table has always had) keeps its kind as its fifth entry: [a, b, what a says about b, what b says about a, kind].
   The couples are no longer secret by default. Those whose story is better kept secret stay secret girlfriends: girls
   who are also each other's rivals, and the couples whose own lines are about hiding it. Every kind is romantic, so the
   under-18 rule keeps every one of them from a girl under 18. ---- */
(function(){
  if(typeof ACAD==="undefined")return;
  const TYPES=[
    {id:"girlfriend",label:"Girlfriend",plural:"Girlfriends",with:"girl",secret:false},
    {id:"secretgf",label:"Secret girlfriend",plural:"Secret girlfriends",with:"girl",secret:true},
    {id:"wife",label:"Wife",plural:"Wives",with:"girl",secret:false},
    {id:"situationship",label:"Situationship",plural:"Situationships",with:"any",secret:false},
    {id:"boyfriend",label:"Boyfriend",plural:"Boyfriends",with:"man",secret:false},
    {id:"secretbf",label:"Secret boyfriend",plural:"Secret boyfriends",with:"man",secret:true},
    {id:"husband",label:"Husband",plural:"Husbands",with:"man",secret:false}];
  const BY=Object.fromEntries(TYPES.map(t=>[t.id,t]));
  const key=(a,b)=>[a,b].sort().join("|");
  /* the original couples whose own lines are about keeping it hidden (rivals who are girlfriends stay secret anyway) */
  const SECRET=new Set([["swan","butterfly"],["leopard","arcticfox"],["ladybug","serval"],["axolotl","turtle"],["frog","hyena"],["fennec","shiba"],
    ["eagle","vulture"],["ermine","eel"],["reindeer","angelfish"]].map(p=>key(p[0],p[1])));
  const OPEN=new Set([["hedgehog","redpanda"]].map(p=>key(p[0],p[1])));
  const R=()=>ACAD.RELDATA||{SG:[],RV:[]};
  function defaultType(p,rel){const k=key(p[0],p[1]);if(OPEN.has(k))return"girlfriend";if(SECRET.has(k))return"secretgf";
    return (rel.RV||[]).some(q=>key(q[0],q[1])===k)?"secretgf":"girlfriend"}
  const pairOf=(a,b)=>(R().SG||[]).find(p=>key(p[0],p[1])===key(a,b));
  ACAD.ROM={TYPES,BY,
    /* every couple gets its kind (once the canon changes layer has had its say) */
    settle:rel=>{(rel.SG||[]).forEach(p=>{if(!BY[p[4]])p[4]=defaultType(p,rel)})},
    defaultType:p=>defaultType(p,R()),
    typeOf:(a,b)=>{const p=pairOf(a,b);return p?(BY[p[4]]?p[4]:"girlfriend"):null},
    label:id=>(BY[id]||BY.girlfriend).label,
    plural:id=>(BY[id]||BY.girlfriend).plural,
    isSecret:id=>!!(BY[id]&&BY[id].secret),
    /* the kinds two girls can be to each other */
    girlTypes:()=>TYPES.filter(t=>t.with!=="man"),
    /* her partner among the girls: {who, type, mine, theirs}, or null */
    partnerOf:h=>{const p=(R().SG||[]).find(q=>q[0]===h||q[1]===h);if(!p)return null;
      return p[0]===h?{who:p[1],type:BY[p[4]]?p[4]:"girlfriend",mine:p[2],theirs:p[3]}:{who:p[0],type:BY[p[4]]?p[4]:"girlfriend",mine:p[3],theirs:p[2]}},
    /* "her girlfriend", "her secret girlfriend", "her wife", "a situationship with" */
    phrase:id=>id==="situationship"?"her situationship":"her "+(BY[id]||BY.girlfriend).label.toLowerCase(),
    counts:()=>{const c={};(R().SG||[]).forEach(p=>{const t=BY[p[4]]?p[4]:"girlfriend";c[t]=(c[t]||0)+1});return c}};
})();

/* ---- v213, merged into Secret Girlfriends in v215: four more Secret Girlfriends sets (Booty Call · Study Break · Steamy
   Shower · Same Time Next Week), every girl with her biography's secret girlfriend as character 2, in her own room and
   bathroom. Adult women; consensual; explicit, so held back by the safeguard like every explicit scene. The scenes are not
   canon: everyone takes part. */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.HUM||typeof PAIR==="undefined")return;
  const BUD0={griffin:"serpent",serpent:"griffin",raven:"crow",crow:"raven",wolf:"stag",stag:"wolf",swan:"butterfly",butterfly:"swan",dragon:"kraken",kraken:"dragon",
    shark:"salmon",salmon:"shark",badger:"fox",fox:"badger",arcticfox:"fox",lovebird:"flamingo",flamingo:"lovebird",owl:"rat",rat:"owl",lioness:"scorpion",scorpion:"lioness",
    tiger:"unicorn",unicorn:"tiger",phoenix:"jellyfish",jellyfish:"phoenix",panda:"lynx",lynx:"panda",hummingbird:"peacock",peacock:"hummingbird",dolphin:"crane",crane:"dolphin",
    panther:"coyote",coyote:"panther",firefly:"raccoon",raccoon:"firefly",orca:"narwhal",narwhal:"orca",harpseal:"leopard",leopard:"harpseal",jaguar:"cougar",cougar:"jaguar",
    cheetah:"caracal",caracal:"cheetah"};
  /* v215: the pairs come from the relationship table (every girl has one, Penguin included) */
  const BUD={};((ACAD.RELDATA&&ACAD.RELDATA.SG)||[]).forEach(([a,b])=>{BUD[a]=b;BUD[b]=a});if(!Object.keys(BUD).length)Object.assign(BUD,BUD0);
  ACAD.BUDDY=BUD;
  const HN=h=>(ACAD.HNAME&&ACAD.HNAME[h])||ACAD.cap(h);
  const dd=s=>[...new Set(String(s).split(",").map(x=>x.trim()).filter(Boolean))].join(", ");
  const ACCOF=h=>(ACAD.WAVEDATA&&ACAD.WAVEDATA[h]&&ACAD.WAVEDATA[h].g.acc)||(typeof SISLORE!=="undefined"&&SISLORE[h]&&SISLORE[h].acc)||"soft warm light";
  const EX={love:"flushed, loving, half-lidded expression",quiet:"biting her lip to stay quiet, eyes rolling back",cover:"covering her mouth to stay quiet, eyes rolled up in bliss",
    smug:"smug, breathless smirk",adore:"breathless, heart-eyed, adoring gaze",lost:"dazed, overwhelmed, drooling expression",tease:"teasing, sultry smile"};
  Object.values(EX).forEach(v=>START.option("expression",v,"Explicit (adult)"));
  const POS={
    scissor:{pose:"lying with her legs scissored with her lover's",act:"scissoring, tribadism",t:"scissoring, tribadism, legs entwined, pussy to pussy, yuri",
      text:"lie with their legs scissored together, grinding their wet pussies against each other with motion lines, fingers laced together"},
    oral:{pose:"leaning against the wall with one leg over her lover's shoulder",act:"cunnilingus",t:"cunnilingus, licking pussy, head between thighs, spread legs, yuri",
      text:"leans back against the wall with one leg over {partner}'s shoulder as {partner} kneels and licks her pussy, her hands buried in {partner}'s hair"},
    finger:{pose:"lying tangled with her lover, fingering each other",act:"fingering, mutual masturbation, kissing",t:"mutual masturbation, fingering, kissing, french kiss, tongue, saliva trail, yuri",
      text:"press together, kissing deeply with their tongues entwined, each with her fingers buried inside the other, wet sounds and motion lines"},
    sixtynine:{pose:"lying in a 69 with her lover",act:"69, cunnilingus",t:"69, cunnilingus, licking pussy, yuri, girl on top",
      text:"lie in a 69, {partner} on top, each with her face buried between the other's thighs, licking hungrily"}};
  Object.values(POS).forEach(p=>START.option("posture",p.pose,"Explicit (adult)"));
  const AROUSE={blushStyle:"heavy aroused blush",skinFinish:"wet, sweat-glistening skin",lipFinish:"wet glossy lips",nippleType:"hard and flushed with arousal",vaginaType:"flushed, swollen, and dripping wet with arousal"};
  const MUST="an anime style with high detail, a blurry background, a detailed foreground outlined in black, and particular emphasis on both women's faces and expressions, highly detailed skin, hair and eyes";
  [["top","{c} academy robe hanging open off the shoulders","L","costume,boudoir"],["top","{c} oversized hoodie pushed up over her breasts","L","casual,boudoir"]].forEach(([f,v,t,fam])=>START.item(f,v,t,fam));
  const ROBE={top:["{c} academy robe hanging open off the shoulders","@c1"],bottom:["skirt hiked up around the waist","@c2"],panties:["lace panties pulled aside","@c2"]};
  const HOOD={top:["{c} oversized hoodie pushed up over her breasts","@c1"],panties:["lace panties pulled down around one ankle","@c2"]};
  const face=(who,e)=>/^(covering|biting)/.test(e)?`${who} is ${e}`:`${who} has ${/^[aeiou]/i.test(e)?"an":"a"} ${e}`;
  const SC={
    "Academy Secret Girlfriends: Booty Call":{pre:"fb1",head:"\"u up?\"",pos:"scissor",ex1:"lost",ex2:"smug",
      place:h=>`${ACAD.HUM.HD[h][0]}, late at night, a single lamp glowing`,narr:["11:47 p.m. — \"u up?\"","She didn't even say hi."],
      detail:"Her phone lies face-up on the pillow with the text \"u up?\" glowing on the screen, and their clothes trail from the door to the bed.",
      g1:"Took you long enough♡",g2:"Missed this♡",t1:"spread legs, arched back",t2:"smirk, grinding",tags:"bedroom, night, phone, text message, clothes on floor, secret relationship, lovers",w1:HOOD,w2:{}},
    "Academy Secret Girlfriends: Study Break":{pre:"fb2",head:"\"Study Break?\"",pos:"finger",ex1:"quiet",ex2:"tease",
      place:()=>"a secluded corner of the Academy library after hours, between towering shelves, a single green lamp glowing",narr:["\"Study break?\"","We never actually study."],
      detail:"Textbooks and notes lie abandoned on the table beside them, their academy robes hanging open, a stack of books toppled to the floor.",
      g1:"Someone's going to hear...♡",g2:"Then be quiet♡",t1:"against bookshelf, hand over own mouth",t2:"hand between legs, kissing neck",tags:"library, bookshelf, night, lamp, academy robes, open clothes, secret relationship, lovers",w1:ROBE,w2:ROBE},
    "Academy Secret Girlfriends: Steamy Shower":{pre:"fb3",head:"Just a Quick Shower",pos:"oral",ex1:"cover",ex2:"adore",
      place:h=>`${ACAD.HUM.HD[h][3]}, steam everywhere`,narr:["\"Just a quick shower after practice.\"","It was not quick."],
      detail:"Hot water streams over them and steam fogs the glass, a little heart drawn in the condensation.",
      g1:"Don't stop... ahh♡",g2:"Mmh♡ you taste so good♡",t1:"wet hair, leg over shoulder, hand in another's hair",t2:"kneeling, licking, wet hair",tags:"shower, steam, wet, water, bathroom, nude, secret relationship, lovers",w1:{},w2:{}},
    "Academy Secret Girlfriends: Same Time Next Week":{pre:"fb4",head:"Same Time Next Week",pos:"sixtynine",ex1:"lost",ex2:"love",
      place:h=>`${ACAD.HUM.HD[h][0]}, morning sunlight through the curtains`,narr:["\"This doesn't mean anything, right?\"","\"Right.\" ...Same time next week."],
      detail:"Morning sun pours over the tangled sheets, two coffee mugs going cold on the nightstand.",
      g1:"Mmh♡ ...this means nothing♡",g2:"Nothing at all♡",t1:"licking, face between thighs",t2:"licking, face between thighs",tags:"bedroom, morning, sunlight, bed, messy sheets, secret relationship, lovers",w1:{},w2:{}}};
  let after=PRESET_GROUPS.start.some(g=>g.label==="Academy Secret Girlfriends: Dear Diary")?"Academy Secret Girlfriends: Dear Diary":"Academy Yuri";
  const labels=[];
  Object.entries(SC).forEach(([label,s])=>{
    const P=POS[s.pos],e1=EX[s.ex1],e2=EX[s.ex2];
    const rows=ACAD.HOUSES.filter(h=>BUD[h]).map(h=>{
      const fr=BUD[h],frId=(tplById(ACAD.robes(fr))||{}).id,rb=tplById(ACAD.robes(h));if(!frId||!rb||!ACAD.HUM.HD[h])return null;
      const T=PAIR.sceneColors(rb.pal,rb.c);
      const res=items=>{const o={};Object.entries(items).forEach(([f,a])=>{const b=a.slice();b[1]=PAIR.toneOf(b[1],T);if(b[3])b[3]=PAIR.toneOf(b[3],T);o[f]=b});return o};
      const both=/^(lie|press) /.test(P.text);
      const act=both?`The woman and {partner}, her secret girlfriend, ${P.text}.`:`The woman ${P.text}; {partner} is her secret girlfriend.`;
      const scene=`Narration caption boxes tell the story across the image: ${s.narr.map(n=>`"${n.replace(/"/g,"'")}"`).join(", ")}. Setting: ${s.place(h)}, blurry background, detailed foreground outlined in black. ${act} ${s.detail} ${face("The woman",e1)}; ${face("{partner}",e2)}. Two small speech bubbles: from the woman, "${s.g1}"; from {partner}, "${s.g2}". `+
        dd(`yuri, 2girls, secret relationship, lovers, narration, caption, text box, english text, black outline, blurry background, ${P.t}, ${s.tags}, blush, sweat, pussy juice, moaning, speech bubble, heart`);
      const c1=Object.assign({},AROUSE,{expression:e1,posture:P.pose});
      return{id:s.pre+h,base:ACAD.robes(h),name:s.head,c:Object.assign({age:"woman"},c1),
        outfit:{oname:"Secret girlfriends",look:"boudoir",items:res(s.w1),details:{},dcol:{}},more:[],nude:true,
        out:{framing:"full body",explicit:true,lewdtag:true,must:MUST,
          pair:{id:frId,outfit:"scene",scene,act:P.act,dir:"mutual",explicit:true,penis:false,couple:true,
            tags1:dd(`${s.t1}, looking at another`),tags2:dd(`${s.t2}, looking at another`),
            pc:{expression:e2,posture:null},c1,w1:{name:"Secret girlfriends",look:"boudoir",f:s.w1},w2:{name:"Secret girlfriends",look:"boudoir",f:s.w2||{},m:{}},compact:false,fit:true}},
        tags:["yuri","secret girlfriends","lovers","narrated","duo","pair","explicit",h,fr],
        blurb:`“${s.head.replace(/"/g,"").replace(/([^.?!])$/,"$1.")}” ${HN(h)} and her secret girlfriend ${HN(fr)} (character 2).`};
    }).filter(Boolean);
    START.add(label,rows,{after});after=label;labels.push(label);
  });
  /* the scene lists: right after the secret girlfriends */
  if(ACAD.SCENE_ORDER){const O=ACAD.SCENE_ORDER;labels.forEach(l=>{const i=O.indexOf(l);if(i>=0)O.splice(i,1)});
    let at=-1;O.forEach((l,i)=>{if(/^Academy Secret Girlfriends/.test(l)||l==="Academy Yuri Strap-on")at=i});O.splice(at<0?O.length:at+1,0,...labels)}
  window.BUDDIES213={sets:labels.length,each:Object.keys(BUD).length};
})();

/* ---- v176: everything the Academy uses, made available to any character (tail block, runs last).
   The Academy sets and scenes were built from the same fields as every other design, so every option and outfit item they use
   is already a normal choice in the studio. What was still tied to the Academy is opened up here:
   1. Option groups. Options added for the Academy sat in an "Academy" group (and a few in scene-named groups such as
      "Heartbreak"); each now sits in the ordinary group for its field (Posture, Overall Build, Bangs …).
   2. Outfit presets. Every distinct Academy outfit (pirate, knight, cafe maid, ballgown …) is an outfit preset in the
      Outfit step, grouped by theme. Colors follow the wearer's palette. The house crest badges and each girl's own props are
      left out so the outfit fits anyone. The scene outfits (an apron at the kitchen counter, a towel at the massage table …)
      are presets too.
   3. Face, eye, makeup and body presets. Each Academy girl's face, eyes, makeup and figure are presets in their steps.
   4. A setting library. Every place the Academy sets and scenes use (about 1,700) can be put into "Must include" for any
      design from the Prompt step.
   5. A scene library. Every scene (Scene tab) can be loaded onto any two characters, keeping both of them. Its action,
      direction, per-character Danbooru tags, scene outfits and settings come along, and the size comparisons work out who
      is bigger from the characters actually picked. */
(function(){
  if(typeof ACAD==="undefined")return;
  const H=ACAD.HOUSES.concat((ACAD.NEWHOUSES||[]).filter(h=>!ACAD.HOUSES.includes(h)));
  /* v217: two-word display names ("Arctic Fox") are house names too, longest first */
  const HN2=[...new Set(H.map(h=>(ACAD.HNAME&&ACAD.HNAME[h])||h).concat(H))].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/ /g,"\\s+"));
  const HRX=new RegExp("\\b("+HN2.join("|")+")\\b","i"),HRXG=new RegExp("\\b("+HN2.join("|")+")\\b","gi");
  const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
  const disp=l=>l==="Academy"?"House robes":String(l).replace(/^Academy /,"");
  const houseOf=id=>H.filter(h=>id.startsWith(h)).sort((a,b)=>b.length-a.length)[0]||"";
  const grp=l=>PRESET_GROUPS.start.find(g=>g.label===l);
  const tpls=l=>{const g=grp(l);return g?g.keys.map(k=>tplById(k)).filter(Boolean):[]};
  const ACATS=ACAD.CATS||[],SCATS=ACAD.SCENE_CATS||[];
  const G={};   /* counts, for the audit */

  /* ---------- 1. option groups ---------- */
  {
    const REN={"Heartbreak":"Sad and emotional","Couple scenes":"With a partner"};
    const SPECIAL=/adult|Popular tags|^Cute$|^Sweet$|^Sultry$|^Academy$|Heartbreak|Couple scenes|Adventure mishaps|Men/;
    const PICK={posture:"Posture",bodySoftness:"Overall Build",impression:null};
    let moved=0;
    Object.entries(CHAR).forEach(([f,a])=>{
      if(!Array.isArray(a))return;
      const cnt={};a.forEach(([,g])=>{if(g&&!SPECIAL.test(g))cnt[g]=(cnt[g]||0)+1});
      const best=PICK[f]||(Object.entries(cnt).sort((x,y)=>y[1]-x[1])[0]||[""])[0]||"More";
      a.forEach(e=>{if(e[1]==="Academy"){e[1]=best;moved++}else if(REN[e[1]]){e[1]=REN[e[1]];moved++}});
    });
    G.options=moved;
  }

  /* ---------- 2. outfit presets ---------- */
  const NEW=[],GROUPS=[];
  const itemIdx={},itemOf=(f,v)=>{const a=OUTFIT[f]||[];let e=itemIdx[f];if(!e||e.a!==a||e.n>a.length)e=itemIdx[f]={a,n:0,m:new Map()};
    for(;e.n<a.length;e.n++)if(!e.m.has(a[e.n].v))e.m.set(a[e.n].v,a[e.n]);return e.m.get(v)};
  const adultItem=(f,v)=>{const it=itemOf(f,v);return!!it&&!/[CU]/.test(it.t||"CUSL")};
  const sigOf=(items,det)=>Object.keys(items).sort().map(f=>f+"="+items[f][0]).join("|")+"#"+Object.keys(det||{}).sort().map(f=>f+"="+det[f]).join("|");
  const blurbOf=items=>cap(Object.values(items).map(a=>String(a[0]).replace(/\{c2?\}(-and-\{c2?\})?\s*/g,"").replace(/\s+/g," ").trim()).join(", ")+".");
  const CAT={"Robes and faculty":"Robes and faculty","Everyday life":"Everyday","Seasons and travel":"Seasons and travel","Sports and clubs":"Sports and clubs","Costumes":"Costumes",
    "Fantasy and sci-fi":"Fantasy and sci-fi","Heartbreak":"Moody","Sensual":"Sensual","Exhibition":"Exhibition","Explicit":"Explicit"};
  const ADULTCAT=/^(Sensual|Exhibition|Explicit)$/;
  const allSig=new Set(OUTFIT_PRESETS.map(p=>sigOf(Object.fromEntries(Object.entries(p.items||{}).map(([f,a])=>[f,a])),p.details)));
  let KEEPH=false;   /* v297: costume sets keep garments that name an animal House (fox ears, tiger print) */
  function outfitSet(label,cat,sex){
    const ts=tpls(label);if(!ts.length)return;
    const seen=new Set(),names={},keys=[],firsts={},used=new Set();let n=0;
    /* v210: a house copy (ACAD.CLONEOF) wears its sister's outfits, so only the originals are read */
    const read=new Set();
    ts.forEach(t=>!t._clone&&[START.view(t,"outfit")].concat(START.view(t,"more")||[]).forEach(o=>{
      if(!o||!o.items)return;
      /* an outfit the whole row shares is read once */
      if(!o.details||!Object.keys(o.details).length){if(read.has(o.items))return;read.add(o.items)}
      /* heldItem is each girl's own prop; a house crest or a house word only fits that house */
      const items={};Object.entries(o.items).forEach(([f,a])=>{const arr=Array.isArray(a)?a.slice():[a.v,a.c,a.w,a.c2];
        if(!arr[0]||f==="heldItem"||(!KEEPH&&HRX.test(arr[0]))||(f==="tagCharm"&&/crest/i.test(arr[0])))return;items[f]=arr});
      if(Object.keys(items).length<2)return;
      const det={};Object.entries(o.details||{}).forEach(([f,v])=>{if(v&&(KEEPH||!HRX.test(v)))det[f]=v});
      const sig=sigOf(items,det);if(seen.has(sig)||allSig.has(sig))return;seen.add(sig);allSig.add(sig);
      const base=cap(String(o.oname||disp(label)).replace(KEEPH?/$^/:HRXG,"").replace(/\s+/g," ").trim())||disp(label);
      names[base]=(names[base]||0)+1;
      /* two different outfits with the same name are told apart by the piece that differs, not by whose they were */
      const prev=firsts[base]||(firsts[base]=[]);
      let lab=base;
      if(prev.length){const ORD=["top","bottom","outerwear","legwear","bra","panties","corset","headwear","neckAccessory","belt"];
        const f=ORD.concat(Object.keys(items)).find(k=>items[k]&&prev.every(q=>!q[k]||q[k][0]!==items[k][0]))||ORD.concat(Object.keys(items)).find(k=>items[k]&&prev.some(q=>!q[k]||q[k][0]!==items[k][0]))||Object.keys(items)[0];
        lab=base+", with "+String(items[f][0]).replace(/\{c2?\}(-and-\{c2?\})?\s*/g,"").replace(/\s+/g," ").trim().split(" ").slice(0,6).join(" ").replace(/[,;]$/,"").replace(/^(a|an|the) /i,"")}
      prev.push(items);
      if(used.has(lab)){let i=2;while(used.has(lab+" ("+i+")"))i++;lab+=" ("+i+")"}used.add(lab);
      const adult=!!ADULTCAT.test(cat)||o.look==="boudoir"||Object.entries(items).some(([f,a])=>adultItem(f,a[0]))||Object.values(det).some(v=>adultItem("detailOne",v)||adultItem("detailTwo",v));
      const id="acad_o_"+(++n)+"_"+label.replace(/\W+/g,"").toLowerCase();
      const p={id,name:base,label:lab,blurb:blurbOf(items),look:o.look||"",season:"",items,details:det,dcol:JSON.parse(JSON.stringify(o.dcol||{})),pal:JSON.parse(JSON.stringify(START.peek(t,"pal")||{}))};
      if(adult)p.adultOnly=true;if(sex)p.sex=sex;else p.sex="f";
      if(o.showUnder)p.showUnder=true;
      NEW.push(p);keys.push(id);
    }));
    if(keys.length){const all=keys.every(k=>NEW.find(p=>p.id===k).adultOnly);
      GROUPS.push({label:`${CAT[cat]||cat}: ${disp(label)}`+(all&&!/adult/.test(cat)?" (adult only)":""),keys})}
  }
  ACATS.forEach(([cat,labels])=>labels.forEach(l=>outfitSet(l,cat)));
  outfitSet("Academy Men","Men's looks","m");
  /* the scene outfits (pair.w1 / pair.w2), with the scene tones turned into palette slots */
  {
    const TONE={"@c1":"@third","@c2":"@secondary","@c3":"@accent","@dark":"black","@light":"white","@metal":"gold","@hair":"@primary"};
    const tone=c=>TONE[c]||c;
    const seen={f:new Set(),m:new Set()},keys={f:[],m:[]};let n=0;
    TEMPLATES.forEach(t=>{if(t._clone)return;const o_=START.peek(t,"out"),p=o_&&o_.pair;if(!p)return;[p.w1,p.w2].forEach(w=>{if(!w)return;["f","m"].forEach(s=>{
      const src=w[s];if(!src||Object.keys(src).length<1)return;
      const items={};Object.entries(src).forEach(([f,a])=>{if(!a||!a[0]||f==="heldItem")return;items[f]=[a[0],tone(a[1]),a[2],tone(a[3])].slice(0,a[3]?4:2)});
      if(!Object.keys(items).length)return;
      const sig=sigOf(items,{});if(seen[s].has(sig)||allSig.has(sig))return;seen[s].add(sig);allSig.add(sig);
      const id="acad_w_"+(++n);
      NEW.push({id,name:cap(w.name||"Scene outfit"),label:cap(w.name||"Scene outfit"),blurb:blurbOf(items),look:w.look||"",season:"",items,details:{},dcol:{},sex:s,
        adultOnly:w.look==="boudoir"||Object.entries(items).some(([f,a])=>adultItem(f,a[0]))||undefined});
      keys[s].push(id)})})});
    if(keys.f.length)GROUPS.push({label:"Scene outfits",keys:keys.f});
    if(keys.m.length)GROUPS.push({label:"Scene outfits for men",keys:keys.m});
  }
  /* the safeguard has the last word: an outfit with anything it would hold back for a girl is marked adult only */
  {const keepS=S;try{S=normalize(blankState());S.c.age="girl";
    NEW.forEach(p=>{if(p.adultOnly)return;
      if(Object.entries(p.items).some(([f,a])=>!Policy.itemAllowed(f,a[0]))||Object.entries(p.details||{}).some(([f,v])=>!Policy.itemAllowed(f,v)))p.adultOnly=true})}
   catch(e){}finally{S=keepS}}
  NEW.forEach(p=>{if(!p.adultOnly)delete p.adultOnly});
  OUTFIT_PRESETS.push(...NEW);PRESET_GROUPS.outfit.push(...GROUPS);
  G.outfits=NEW.length;G.outfitGroups=GROUPS.length;
  /* v297: sets added by later files (data-casual, data-animals...) get their outfit presets the same way */
  ACAD.addOutfitSet=(label,cat,keep)=>{const n0=NEW.length,g0=GROUPS.length;KEEPH=!!keep;try{outfitSet(label,cat)}finally{KEEPH=false}
    const ps=NEW.slice(n0),gs=GROUPS.slice(g0);
    {const keepS=S;try{S=normalize(blankState());S.c.age="girl";
      ps.forEach(p=>{if(p.adultOnly)return;
        if(Object.entries(p.items).some(([f,a])=>!Policy.itemAllowed(f,a[0]))||Object.entries(p.details||{}).some(([f,v])=>!Policy.itemAllowed(f,v)))p.adultOnly=true})}
     catch(e){}finally{S=keepS}}
    ps.forEach(p=>{if(!p.adultOnly)delete p.adultOnly});
    OUTFIT_PRESETS.push(...ps);PRESET_GROUPS.outfit.push(...gs);return ps.length};

  /* ---------- 3. face, eye, makeup and body presets from each girl ---------- */
  {
    const bodyF=[...new Set(Object.values(BODY_PRESETS).flatMap(p=>Object.keys(p.v||{})))].filter(f=>f!=="posture");
    const SETS=[["face",FACE_PRESETS,FACE_FIELDS,"Academy faces","'s face",false],["eye",EYE_PRESETS,EYE_FIELDS,"Academy eyes","'s eyes",false],
      ["makeup",MAKEUP_PRESETS,MAKEUP_FIELDS,"Academy makeup","'s makeup",false],["body",BODY_PRESETS,bodyF,"Academy figures (adult only)","'s figure",true]];
    G.parts=0;
    SETS.forEach(([gk,P,F,label,suf,adult])=>{
      const keys=[],have=new Set(Object.values(P).map(p=>JSON.stringify(p.v||p)));
      H.forEach(h=>{const t=tplById(ACAD.robes(h))||tplById(h+"robes");if(!t)return;
        const v={};F.forEach(f=>{const x=t.c[f];if(typeof x==="string"&&x&&x[0]!=="@"&&!/\{c2?\}/.test(x)&&!HRX.test(x)&&CHAR[f]&&CHAR[f].some(e=>e[0]===x))v[f]=x});
        if(Object.keys(v).length<Math.min(3,F.length))return;
        const js=JSON.stringify(v);if(have.has(js))return;have.add(js);
        const k="acad_"+gk+"_"+h,blurb=F.map(f=>v[f]).filter(Boolean).slice(0,4).join(", ");
        P[k]={label:cap(h)+suf,blurb,v};if(adult)P[k].adultOnly=true;keys.push(k);G.parts++});
      if(keys.length&&PRESET_GROUPS[gk])PRESET_GROUPS[gk].push({label,keys});
    });
  }

  /* ---------- 4. the setting library ---------- */
  const HEAD=/^an anime style with high detail, (.*), and particular emphasis on (.*)$/,BARE=/^an anime style with high detail, and particular emphasis on (.*)$/;
  /* v210: built the first time the Setting picker opens (it reads every Academy entry's setting) */
  let SETTING_SECTIONS=null;
  function buildSettings(){
    SETTING_SECTIONS=[];
    const seen=new Set(),bySec=new Map();
    const add=(sec,x)=>{x=String(x||"").trim().replace(/[.,\s]+$/,"");if(!x||x.length<6||x.length>420)return;   /* v210: short ("a cozy cafe") and long studio-set settings count too */const k=x.toLowerCase();if(seen.has(k))return;seen.add(k);
      if(/^a setting /.test(x))sec="Moods and light";
      if(!bySec.has(sec))bySec.set(sec,[]);bySec.get(sec).push(x)};
    const order=ACATS.flatMap(([,l])=>l).concat(SCATS.flatMap(([,l])=>l.map(x=>"Academy "+x)));
    const labels=[...new Set(order.concat(PRESET_GROUPS.start.filter(g=>/^Academy/.test(g.label)).map(g=>g.label)))];
    labels.forEach(l=>tpls(l).forEach(t=>{
      const m=(t.out&&t.out.must)||"",a=m.match(HEAD);if(a)add(disp(l),a[1]);
      const p=t.out&&t.out.pair;if(p){const s=String(p.scene||p.solo||"").match(/^Setting: ([^.]+)\./);if(s)add(disp(l),s[1])}}));
    ["Moods and light"].concat([...bySec.keys()].filter(k=>k!=="Moods and light")).forEach(k=>{if(bySec.has(k))SETTING_SECTIONS.push([k,bySec.get(k)])});
    G.settings=seen.size;
  }
  /* v210: the rest of "Must include" as choices too: what the image puts its emphasis on, and the whole style lines some
     sets use (the Real and Anime close-ups, a few designs), so every starting point's Must include can be rebuilt from
     the pickers without typing */
  let MUST_SECTIONS=null;
  function buildMusts(){
    const emph=new Map(),lines=new Map();
    TEMPLATES.forEach(t=>{if(t._clone)return;const o_=START.peek(t,"out"),m=String(o_&&o_.must||"").trim();if(!m)return;
      const a=m.match(HEAD)||m.match(BARE);
      if(a){const e=a[a.length-1];emph.set(e,(emph.get(e)||0)+1)}else lines.set(m,(lines.get(m)||0)+1)});
    const by=mp=>[...mp].sort((x,y)=>y[1]-x[1]).map(([v])=>v);
    MUST_SECTIONS=[["Emphasis",by(emph).map(v=>({v:"e:"+v,label:cap(v)}))],["Whole style lines",by(lines).map(v=>({v:"l:"+v,label:cap(v.length>90?v.slice(0,88).replace(/\s+\S*$/,"")+"…":v),sub:v.length>90?v:""}))]];
  }
  function putEmphasis(e){
    const m=String(S.out.must||"").trim();let a,b;
    if(!m||(b=m.match(BARE)))return`an anime style with high detail, and particular emphasis on ${e}`;
    if((a=m.match(HEAD)))return`an anime style with high detail, ${a[1]}, and particular emphasis on ${e}`;
    if(/particular emphasis on /.test(m))return m.replace(/particular emphasis on .*$/,"particular emphasis on "+e);
    return`${m}, with particular emphasis on ${e}`;
  }
  window.MUST_LIBRARY={sections:()=>{if(!MUST_SECTIONS)buildMusts();return MUST_SECTIONS.map(([name,items])=>({name,items}))},
    put:x=>x.startsWith("e:")?putEmphasis(x.slice(2)):x.slice(2)};
  function putSetting(x){
    const m=String(S.out.must||"").trim();let a,b;
    if(!m)return`an anime style with high detail, ${x}, and particular emphasis on highly detailed skin, hair and eyes`;
    if((a=m.match(HEAD)))return`an anime style with high detail, ${x}, and particular emphasis on ${a[2]}`;
    if((b=m.match(BARE)))return`an anime style with high detail, ${x}, and particular emphasis on ${b[1]}`;
    return`${x}, ${m}`;
  }
  window.SETTING_LIBRARY={sections:()=>(SETTING_SECTIONS||(buildSettings(),SETTING_SECTIONS)).map(([name,xs])=>({name,items:xs.map(x=>({v:x,label:cap(x.replace(/^a setting /,""))}))})),put:putSetting};
  /* v285: the background inside "Must include", as its own value */
  {const HEADX=/^an anime style with high detail, ([\s\S]*?), and particular emphasis on ([\s\S]*)$/,BAREX=/^an anime style with high detail, and particular emphasis on ([\s\S]*)$/;
   const split=m=>{m=String(m||"").trim();const a=m.match(HEADX);return a?{bg:a[1].trim(),rest:"an anime style with high detail, and particular emphasis on "+a[2]}:{bg:"",rest:m}};
   const join=(rest,bg)=>{rest=String(rest||"").trim();bg=String(bg||"").trim().replace(/[,\s]+$/,"");if(!bg)return rest;
     const b=rest.match(BAREX);if(b)return`an anime style with high detail, ${bg}, and particular emphasis on ${b[1]}`;
     return rest?`${bg}, ${rest}`:bg};
   const BASICS=[["","No background line","Removes the background from the prompt"],
     ["transparent background","Transparent background","For cut-outs and stickers"],
     ["a plain white background, simple background","Simple white background","Clean and plain"],
     ["a simple, softly lit indoor room","Generic indoors","A plain room, nothing in particular"],
     ["a simple outdoor scene under a clear blue sky","Generic outdoors","Open air, blue sky"]];
   const set=v=>{mut(()=>{S.out.must=join(split(S.out.must).rest,v)},"bgSet")};
   const pick=(btn,after)=>openPop(btn,{title:"Background",searchPlaceholder:"Search settings",current:split(S.out.must).bg,
     sections:[{name:"Basics",items:BASICS.map(([v,label,sub])=>({v:v||"@none",label,sub}))}].concat(SETTING_LIBRARY.sections()),
     custom:{placeholder:"Or type your own background",use:t=>{set(t);if(after)after(t)}},
     onPick:x=>{const v=x==="@none"?"":x;set(v);if(after)after(v);toast(v?"Background set.":"Background removed.")}});
   ACAD.mustBg={split,join,set,pick,now:()=>split(S.out.must).bg}}
  if(typeof RENDER==="object"&&RENDER.finish){
    const fin=RENDER.finish;
    RENDER.finish=function(){
      const f=fin.apply(this,arguments);
      try{
        let ta=f.querySelector('textarea[aria-label="Must include"]');const row=ta&&ta.closest(".row");
        if(row){
          /* v285: Background is its own box. "Must include" keeps the style and the emphasis; the place between them
             ("an anime style with high detail, <background>, and particular emphasis on ...") is shown and edited in
             Background. Both still make one line, so the prompt reads exactly as before. */
          const BG=ACAD.mustBg,sp=BG.split(S.out.must);
          const ta2=h("textarea",{rows:2,placeholder:ta.placeholder||"","aria-label":"Must include",oninput:e=>{typing="main";mut(()=>{S.out.must=BG.join(e.target.value,BG.split(S.out.must).bg)},"tmust");typing=""}});
          ta2.value=sp.rest;ta.replaceWith(ta2);ta=ta2;
          const bgTa=h("textarea",{rows:2,id:"bgText","aria-label":"Background",placeholder:"e.g. a candlelit library at night. Empty: no background line.",
            oninput:e=>{typing="main";mut(()=>{S.out.must=BG.join(BG.split(S.out.must).rest,e.target.value)},"tbg");typing=""}});
          bgTa.value=sp.bg;
          const btn=h("button",{type:"button",class:"pick",id:"settingLib","aria-haspopup":"dialog","aria-expanded":"false",onclick:e=>BG.pick(e.currentTarget,v=>{bgTa.value=v})},
            h("span",{text:"Choose a setting…"}),h("i",{class:"caret","aria-hidden":"true"}));
          const bgRow=h("div",{class:"row"},h("div",{class:"lab"},h("label",{for:"bgText",text:"Background"}),h("small",{class:"hint",text:"Where she is and what is behind her. Edit it, clear it, or choose a setting below (transparent and plain backgrounds are at the top)."+(S.out.pair&&(S.out.pair.scene||S.out.pair.solo)?" A loaded scene's own place is changed with Where in the Scene step.":"")})),h("div",{class:"ctl"},bgTa));
          const setRow=h("div",{class:"row"},h("div",{class:"lab"},h("label",{for:"settingLib",text:"Setting"}),h("small",{class:"hint",text:"Every place from the Academy sets and scenes. It fills Background."})),h("div",{class:"ctl"},h("div",{class:"pickwrap"},btn)));
          row.after(bgRow);bgRow.after(setRow);
          /* v210: emphasis and whole style lines */
          const mb=h("button",{type:"button",class:"pick",id:"mustLib","aria-haspopup":"dialog","aria-expanded":"false",onclick:e=>openPop(e.currentTarget,{title:"Emphasis and style",searchPlaceholder:"Search",
            sections:MUST_LIBRARY.sections(),onPick:x=>{const v=MUST_LIBRARY.put(x);mut(()=>{S.out.must=v},"mustLib");ta.value=ACAD.mustBg.split(v).rest;toast(x.startsWith("e:")?"Emphasis set in “Must include”.":"Style line put into “Must include”.")}})},
            h("span",{text:"Choose an emphasis or style…"}),h("i",{class:"caret","aria-hidden":"true"}));
          setRow.after(h("div",{class:"row"},h("div",{class:"lab"},h("label",{for:"mustLib",text:"Emphasis and style"}),h("small",{class:"hint",text:"What the image dwells on (her face, her expression, tears, both women), or a whole style line from the close-up sets. Goes into “Must include”."})),h("div",{class:"ctl"},h("div",{class:"pickwrap"},mb))));
        }
      }catch(e){}
      return f;
    };
  }

  /* ---------- 5. the scene library ---------- */
  let LIB=null;
  /* v210: a library scene goes onto anyone, so the copy it applies leaves out what only described the girl it was written
     for: a close-up set's own look line (house name, hair, eyes, skin and figure) and her hair color in the scene text
     ("her long salmon hair" reads "her long hair"). The starting points themselves keep every word. */
  const HAIRCOL=/\b([Hh]er(?: [a-z]+)?) ([a-z]+(?:-[a-z]+)?) hair\b/g;
  const HAIRWORD=/^(dark|light|blonde|blond|brunette|platinum|raven|auburn|ginger|silver|golden|black|white|red|pink|blue|green|purple|violet|salmon|brown|copper|ash)$/;
  const isHairCol=w=>HAIRWORD.test(w)||HAIRWORD.test(w.split("-").pop())||!!(typeof COLORS==="object"&&COLORS[w]);
  function libCopy(t){
    const p=t.out.pair;let changed=false;
    const fix=s=>{if(!s)return s;let r=String(s);
      Object.entries(ACAD.REALG||{}).forEach(([h,G])=>{if(!G||!G.id||!r.includes(G.id))return;
        const H=h[0].toUpperCase()+h.slice(1),F=G.fig?G.fig+", ":"";
        [H+", "+G.id+", "+F,G.id+", "+F,G.id+", "].forEach(x=>{if(r.includes(x))r=r.split(x).join("")})});
      r=r.replace(HAIRCOL,(m,a,w)=>isHairCol(w)?a+" hair":m);
      if(r!==s)changed=true;return r};
    const q={...p,scene:fix(p.scene),solo:fix(p.solo)};
    return changed?{...t,out:{...t.out,pair:q}}:t;
  }
  function buildLib(){
    const secs=new Map(),byId=new Map(),names=new Map();
    const catOf=l=>{const d=disp(l);const s=SCATS.find(([,ls])=>ls.includes(d));if(s)return s[0];const a=ACATS.find(([,ls])=>ls.includes(l));return a?"From the Academy sets: "+a[0]:"More scenes"};
    const order=SCATS.map(c=>c[0]).concat(ACATS.map(c=>"From the Academy sets: "+c[0]),["More scenes"]);
    PRESET_GROUPS.start.forEach(g=>{
      if(ACAD.ARCHIVED&&ACAD.ARCHIVED.has(g.label))return;   /* v215: archived scene sets stay out of the library */
      const ts=g.keys.map(k=>tplById(k)).filter(t=>{if(!t||t._clone)return false;const p=t.out&&t.out.pair;return p&&(p.scene||p.solo||p.act)});
      if(!ts.length)return;
      const by=new Map();
      ts.forEach(t=>{const nm=String(t.name).replace(HRXG,"").replace(/^[\s&:,]*(?:(?:vs|and)\b)?[\s&:,]*/i,"").replace(/\s+/g," ").trim();
        const k=nm.toLowerCase();if(!by.has(k))by.set(k,{nm,ts:[]});by.get(k).ts.push(t)});
      const one=by.size===1,cat=catOf(g.label);
      by.forEach(({nm,ts:list})=>{
        const clean=list.find(t=>{const p=t.out.pair;return!HRX.test((p.scene||"")+" "+(p.solo||"")+" "+(p.act||""))})||list[0];
        const label=one?disp(g.label):cap(nm)+" ("+disp(g.label)+")";
        const lib=libCopy(clean),p=lib.out.pair;
        const prev=String(p.scene||p.solo||"").replace(/^Setting: [^.]+\.\s*/,"").replace(/\{(partner|lover)\}/gi,"the partner").replace(/\{(his)\}/gi,"the partner's").replace(/\{(he)\}/gi,"the partner").replace(/\{(him)\}/gi,"the partner").replace(/\{cock\}/gi,"penis").replace(/\{n\} /gi,"");   /* v216: "{n}" is the head count, worked out when the scene loads */
        const it={v:clean.id,label,sub:cap(prev.length>130?prev.slice(0,127).replace(/\s+\S*$/,"")+"…":prev),explicit:!!p.explicit};
        if(!secs.has(cat))secs.set(cat,[]);secs.get(cat).push(it);byId.set(clean.id,lib);names.set(clean.id,label)});
    });
    const ord=[...secs.keys()].sort((a,b)=>(order.indexOf(a)+1||999)-(order.indexOf(b)+1||999));
    LIB={secs:ord.map(k=>[k,secs.get(k)]),byId,names};
    return LIB;
  }
  window.SCENE_LIBRARY={
    sections(){const L=LIB||buildLib(),ok=Policy.explicitAllowed();
      return L.secs.map(([name,items])=>({name,items:items.map(it=>({v:it.v,label:it.label,sub:it.sub,dis:it.explicit&&!ok?(Policy.reason()||"Explicit scenes are held back for this design."):null}))}))},
    get:id=>(LIB||buildLib()).byId.get(id),
    nameOf:id=>(LIB||buildLib()).names.get(id),
    count:()=>{const L=LIB||buildLib();return L.byId.size}
  };
  ACAD.GENERIC=G;
})();

/* ---- v259: men's wardrobe and men's starting points.
   1. Menswear items the catalog was missing: team jerseys and sports kit, band tees, studded and chained pieces, formal
      tails, sleep and lounge wear, and more undergarments (undershirts, trunks, long johns).
   2. In male mode, women's pieces stay out of the lists: an item that names breasts, a bra, a skirt, a dress, heels and
      the like is a woman's item unless it was made for men.
   3. Piercings (face, ears and body), and a few more tattoos, fangs and horns, for anyone.
   4. Men's looks, grouped like the women's: Everyday, Smart, Formal, Sport, Beach, Lounge and sleep, Underwear, Winter,
      Work and uniforms, Fantasy. The boys' House robes, which the Academy groups had made a hundred near-copies of
      ("House robes, with leather oxford shoes (13)"), become one preset per cut.
   5. Men's starting points: twelve adult men outside the Academy, from the scholar to the merman. ---- */
(function(){
  if(typeof OUTFIT==="undefined"||typeof addMO!=="function"||typeof OUTFIT_PRESETS==="undefined"||typeof PRESET_GROUPS==="undefined")return;
  const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
  const G=window.MEN259={items:0,tagged:0,presets:0,starts:0,robes:0,options:0};

  /* ---------- 1. items: [value, tiers, looks, season] (both: worn by anyone) ---------- */
  const both=(field,list)=>{const before=(OUTFIT[field]||[]).length;addMO(field,list);list.forEach(([v])=>{OSEX[field][v]="b"});G.items+=(OUTFIT[field]||[]).length-before};
  const men=(field,list)=>{const before=(OUTFIT[field]||[]).length;addMO(field,list);G.items+=(OUTFIT[field]||[]).length-before};
  men("top",[["football jersey","CU","sporty"],["basketball jersey","CU","sporty","s"],["pinstriped baseball jersey","CU","sporty,preppy"],["soccer jersey","CU","sporty"],
    ["tennis polo","CU","sporty,preppy","s"],["striped rugby shirt","CU","sporty,preppy"],["varsity sweater","CU","preppy,sporty","w"],["scrub top","C","costume"],
    ["dress shirt with the collar open","CU","preppy,glam"],["henley pajama top","C","casual","w"],["long-sleeved rash guard","CU","sporty,resort","s"]]);
  both("top",[["faded vintage band tee","CU","edgy,casual"],["sleeveless band tee","CU","edgy","s"],["long-sleeved band tee","CU","edgy,casual"],["band tee under an open flannel shirt","CU","edgy,casual"],
    ["studded denim vest over a band tee","CU","edgy"]]);
  men("bottom",[["basketball shorts","CU","sporty","s"],["padded football pants","CU","sporty"],["baseball pants","CU","sporty"],["soccer shorts","CU","sporty","s"],["tennis shorts","CU","sporty","s"],
    ["boxing trunks","CU","sporty"],["plaid pajama pants","C","casual"],["flannel lounge pants","C","casual","w"],["scrub pants","C","costume"],["ski pants","CU","sporty","w"],
    ["tuxedo trousers with a satin stripe","CU","glam"],["work coveralls","CU","casual,costume"]]);
  men("outerwear",[["black tailcoat","CU","glam,costume"],["morning coat","CU","glam,costume"],["terrycloth bathrobe","C","casual"],["plaid flannel robe","C","casual","w"],["varsity jacket","CU","sporty,preppy"],
    ["ski jacket","CU","sporty","w"],["shearling aviator jacket","CU","casual,edgy","w"],["suede jacket","CU","casual,glam"],["harrington jacket","CU","preppy,casual"],["rain jacket","C","casual"]]);
  both("outerwear",[["studded leather jacket","CU","edgy"],["leather jacket with chains on the shoulders","CU","edgy"]]);
  men("legwear",[["slippers","C","casual"],["cleats","CU","sporty"],["ski boots","CU","sporty","w"],["boxing boots","CU","sporty"],["dress socks","C","preppy,glam"],
    ["wingtip brogues","CU","preppy,glam"],["boat shoes","CU","preppy,resort","s"],["skate shoes","CU","casual,edgy"]]);
  both("legwear",[["tube socks","C","casual,sporty"]]);
  both("neckAccessory",[["chain choker","CU","edgy"],["spiked leather choker","CU","edgy"],["padlock chain necklace","CU","edgy"],["Cuban link chain","CU","glam,edgy"],["rope chain necklace","CU","glam,casual"]]);
  both("wristAccessory",[["studded leather wristband","CU","edgy"],["spiked leather cuff","CU","edgy"],["chain bracelet","CU","edgy,glam"]]);
  both("belt",[["pyramid-studded belt","CU","edgy"],["belt hung with a loop of chain","CU","edgy"]]);
  both("earAccessory",[["an industrial bar across the upper ear","CU","edgy"],["small helix rings","CU","edgy,casual"],["a tragus stud","CU","edgy,casual"],["stretched ear tunnels","CU","edgy"],
    ["a daith ring","CU","edgy"],["piercings all the way up one ear","CU","edgy"],["a single stud earring","C","casual,edgy"]]);
  both("eyewear",[["ski goggles","CU","sporty","w"],["swim goggles","CU","sporty","s"]]);
  both("headwear",[["swim cap","CU","sporty","s"],["chef's toque","CU","costume"]]);
  /* undergarments: in male mode the bra and panties fields are the undershirt and the underwear */
  men("bra",[["white sleeveless undershirt","C","casual"],["crew-neck undershirt","C","casual"],["long-sleeved thermal undershirt","C","casual","w"]]);
  men("panties",[["trunks","C","casual,sporty"],["boxer shorts with a button fly","C","casual"],["thermal long johns","C","casual","w"],["briefs with a contrast waistband","CU","sporty"],["boxer briefs with a logo waistband","CU","sporty"]]);

  /* ---------- 2. women's pieces stay out of men's lists ---------- */
  const FEMWORD=/\b(breasts?|bust|busty|cleavage|nipples?|underboob|sideboob|bras?|bralette|bikini|skirts?|miniskirt|lingerie|garters?|thigh-highs?|stockings|pantyhose|heels|stilettos?|pumps|bodysuit|leotard|corset|camisole|chemise|negligee|babydoll|petticoat|blouse|dress(?!\s(shirt|trousers|pants|shoes|boots|socks|uniform)))\b/i;
  Object.entries(OUTFIT).forEach(([f,l])=>{OSEX[f]=OSEX[f]||{};l.forEach(i=>{if(!OSEX[f][i.v]&&FEMWORD.test(i.v)){OSEX[f][i.v]="f";G.tagged++}})});

  /* ---------- 3. piercings, tattoos, fangs and horns ---------- */
  const opt=(field,group,vals)=>{CHAR[field]=CHAR[field]||[];const have=new Set(CHAR[field].map(x=>x[0]));vals.forEach(v=>{if(!have.has(v)){CHAR[field].push([v,group]);G.options++}});if(typeof tagB==="function")tagB(field,vals)};
  opt("faceMark","Piercings",["a small nose stud","a thin nose hoop","a septum ring","a lip ring","a labret stud below the lower lip","snake-bite piercings at both corners of the lower lip","an eyebrow bar",
    "a bridge piercing across the top of the nose","a medusa piercing above the upper lip","small cheek piercings","a nose hoop, an eyebrow bar and a lip ring"]);
  opt("bodyMarkings","Piercings",["a navel ring","a navel bar with a small dangling charm","surface piercings along the collarbones","small dermal piercings on the hips"]);
  opt("markings","Scars and tattoos",["a full tattoo sleeve on one arm","full tattoo sleeves on both arms","old-school traditional tattoos on the forearms","a Japanese-style dragon tattoo across the back",
    "blackwork tattoos across the chest","small fineline tattoos on the wrists","knuckle tattoos","a neck tattoo","a chest-piece tattoo of an eagle with spread wings"]);
  opt("fangClawStyle","Fangs and claws",["long upper canines","a single chipped fang","werewolf fangs","small double fangs"]);
  opt("hornStyle","Horns / Antlers / Antennae",["one broken horn","long straight gazelle horns","curling demon horns hung with gold rings","short stubby horns"]);

  /* ---------- 4. men's looks ---------- */
  const itemIdx={},itemOf=(f,v)=>{const a=OUTFIT[f]||[];let e=itemIdx[f];if(!e||e.a!==a||e.n>a.length)e=itemIdx[f]={a,n:0,m:new Map()};
    for(;e.n<a.length;e.n++)if(!e.m.has(a[e.n].v))e.m.set(a[e.n].v,a[e.n]);return e.m.get(v)};
  const adultItem=(f,v)=>{const it=itemOf(f,v);return !!it&&!/[CU]/.test(it.t||"CUSL")};
  const blurbOf=items=>cap(Object.values(items).map(a=>String(a[0]).replace(/\{c2?\}\s*/g,"").replace(/\s+/g," ").trim()).join(", ")+".");
  const NEW=[],GROUPS=[];
  function look(group,id,label,lk,season,items,det){
    const p={id:"m259_"+id,name:label,label,blurb:blurbOf(items),look:lk,season:season||"",items,details:det||{},dcol:{},pal:{},sex:"m"};
    if(Object.entries(items).some(([f,a])=>adultItem(f,a[0])))p.adultOnly=true;
    if(items.bra||items.panties)p.showUnder=!(items.top||items.bottom);
    NEW.push(p);let g=GROUPS.find(x=>x.label===group);if(!g)GROUPS.push(g={label:group,keys:[]});g.keys.push(p.id)}
  const E="Men's looks: Everyday",SM="Men's looks: Smart",FO="Men's looks: Formal",SP="Men's looks: Sport",BE="Men's looks: Beach and resort",LO="Men's looks: Lounge and sleep",
    UN="Men's looks: Underwear",WI="Men's looks: Winter",WO="Men's looks: Work and uniforms",FA="Men's looks: Fantasy";
  look(E,"weekend","Weekend tee and jeans","casual","",{top:["plain crew-neck tee","@secondary"],bottom:["straight-leg jeans","navy blue"],legwear:["low-top canvas sneakers","white"],wristAccessory:["analog wristwatch","-"]});
  look(E,"hoodie","Hoodie and joggers","sporty","",{top:["pullover hoodie","@primary"],bottom:["jogger pants","charcoal gray"],legwear:["high-top sneakers","@secondary"],headwear:["baseball cap","@third"]});
  look(E,"henley","Henley and chinos","casual","",{top:["ribbed henley shirt","@secondary"],bottom:["chino trousers","@primary"],legwear:["chelsea boots","chocolate brown"],belt:["leather belt with a metal buckle","chocolate brown"]});
  look(E,"denim","Denim jacket","casual","",{top:["plain crew-neck tee","white"],outerwear:["denim jacket","navy blue"],bottom:["slim-fit jeans","black"],legwear:["leather ankle boots","chocolate brown"]});
  look(E,"flannel","Flannel and work boots","casual","w",{top:["plaid flannel shirt","@primary"],bottom:["relaxed-fit jeans","navy blue"],legwear:["work boots","chocolate brown"],headwear:["knit beanie","@secondary"]});
  look(E,"polo","Polo and shorts","preppy","s",{top:["polo shirt","@primary"],bottom:["chino shorts","@secondary"],legwear:["boat shoes","chocolate brown"],eyewear:["aviator sunglasses","-"]});
  look(E,"bomber","Bomber jacket","casual","",{top:["crewneck sweatshirt","@secondary"],outerwear:["bomber jacket","@primary"],bottom:["cargo pants","@third"],legwear:["high-top sneakers","white"]});
  look(E,"bandtee","Band tee and chains","edgy","",{top:["faded vintage band tee","black"],bottom:["slim-fit jeans","black"],legwear:["lace-up combat boots","black"],wristAccessory:["studded leather wristband","black"],
    loopItem:["wallet chain","silver"],earAccessory:["an industrial bar across the upper ear","silver"]});
  look(E,"studded","Studded leather","edgy","",{top:["sleeveless band tee","black"],outerwear:["studded leather jacket","black"],bottom:["slim-fit jeans","charcoal gray"],belt:["pyramid-studded belt","black"],
    neckAccessory:["padlock chain necklace","silver"],legwear:["lace-up combat boots","black"]});
  look(SM,"oxford","Oxford and blazer","preppy","",{top:["oxford shirt","white"],outerwear:["tailored blazer","navy blue"],bottom:["chino trousers","@secondary"],legwear:["loafers","chocolate brown"]});
  look(SM,"turtleneck","Turtleneck and overcoat","glam","w",{top:["turtleneck sweater","black"],outerwear:["long wool overcoat","camel"],bottom:["slim tailored trousers","charcoal gray"],legwear:["chelsea boots","black"]});
  look(SM,"threepiece","Three-piece suit","preppy","",{top:["crisp collared button-up shirt","white"],corset:["fitted waistcoat layer","@primary"],outerwear:["single-breasted suit jacket","@primary"],
    bottom:["tailored suit trousers","@primary"],neckAccessory:["slim necktie","@accent"],legwear:["leather oxford shoes","black"],waistAccessory:["pocket watch on a chain","gold"]});
  look(SM,"linensuit","Summer linen suit","resort","s",{top:["linen button-up shirt","white"],outerwear:["tailored blazer","@secondary"],bottom:["linen trousers","@secondary"],legwear:["loafers","chocolate brown"]});
  look(SM,"vneck","V-neck and chinos","preppy","w",{top:["V-neck sweater","@primary"],bottom:["chino trousers","@secondary"],legwear:["derby shoes","chocolate brown"],wristAccessory:["leather strap watch","-"]});
  look(SM,"business","Business suit","preppy","",{top:["formal shirt with French cuffs","white"],outerwear:["double-breasted blazer","charcoal gray"],bottom:["tailored suit trousers","charcoal gray"],
    neckAccessory:["slim necktie","@primary"],legwear:["leather oxford shoes","black"],wristAccessory:["analog wristwatch","silver"]});
  look(FO,"blacktie","Black tie","glam","",{top:["tuxedo shirt with a pleated front","white"],outerwear:["tuxedo jacket","black"],bottom:["tuxedo trousers with a satin stripe","black"],neckAccessory:["bow tie","black"],legwear:["leather oxford shoes","black"]});
  look(FO,"whitetie","White tie and tails","glam","",{top:["formal shirt with French cuffs","white"],corset:["fitted waistcoat layer","white"],outerwear:["black tailcoat","black"],bottom:["tuxedo trousers with a satin stripe","black"],
    neckAccessory:["bow tie","white"],gloves:["formal gloves","white"],legwear:["leather oxford shoes","black"]});
  look(FO,"velvet","Velvet dinner jacket","glam","",{top:["silk shirt with an open collar","black"],outerwear:["velvet tuxedo jacket","@primary"],bottom:["slim tailored trousers","black"],legwear:["loafers","black"],ringAccessory:["signet ring","gold"]});
  look(FO,"morning","Morning dress","glam","",{top:["crisp collared button-up shirt","white"],corset:["fitted waistcoat layer","@secondary"],outerwear:["morning coat","charcoal gray"],bottom:["tailored suit trousers","@third"],
    neckAccessory:["silk cravat","@accent"],legwear:["leather oxford shoes","black"]});
  look(FO,"dressuniform","Dress uniform","costume","",{top:["crisp collared button-up shirt","white"],outerwear:["officer's military coat","@primary"],bottom:["tailored suit trousers","@primary"],legwear:["riding boots","black"],
    gloves:["formal gloves","white"],tagCharm:["military medal bar","gold"]});
  look(SP,"gym","Gym","sporty","",{top:["muscle tank","@primary"],bottom:["gym shorts","@secondary"],legwear:["running shoes","@third"],wristAccessory:["sports wristband","@accent"]});
  look(SP,"running","Running","sporty","",{top:["athletic compression shirt","@primary"],bottom:["running shorts","@secondary"],legwear:["running shoes","white"],wristAccessory:["smartwatch","black"]});
  look(SP,"basketball","Basketball","sporty","",{top:["basketball jersey","@primary"],bottom:["basketball shorts","@primary"],legwear:["high-top sneakers","@secondary"],headwear:["sports headband","@secondary"]});
  look(SP,"football","Football","sporty","",{top:["football jersey","@primary"],bottom:["padded football pants","white"],legwear:["cleats","black"]});
  look(SP,"baseball","Baseball","sporty","",{top:["pinstriped baseball jersey","white"],bottom:["baseball pants","white"],legwear:["cleats","black"],headwear:["baseball cap","@primary"]});
  look(SP,"soccer","Soccer","sporty","",{top:["soccer jersey","@primary"],bottom:["soccer shorts","@secondary"],legwear:["cleats","@third"]});
  look(SP,"tennis","Tennis","sporty","s",{top:["tennis polo","white"],bottom:["tennis shorts","white"],legwear:["running shoes","white"],headwear:["sports headband","@primary"]});
  look(SP,"rugby","Rugby","sporty","",{top:["striped rugby shirt","@primary"],bottom:["gym shorts","white"],legwear:["cleats","black"]});
  look(SP,"boxing","Boxing","sporty","",{bottom:["boxing trunks","@primary"],legwear:["boxing boots","@primary"],gloves:["boxing hand wraps","white"]});
  look(SP,"swimteam","Swim team","sporty","s",{bottom:["fitted swim briefs","@primary"],headwear:["swim cap","@primary"],eyewear:["swim goggles","@secondary"]});
  look(SP,"varsity","Varsity jacket","preppy","",{top:["plain crew-neck tee","white"],outerwear:["varsity jacket","@primary"],bottom:["dark-wash jeans","navy blue"],legwear:["high-top sneakers","white"]});
  look(BE,"trunks","Swim trunks","resort","s",{top:["open Hawaiian-print shirt","@secondary"],bottom:["swim trunks","@primary"],legwear:["flip-flops","-"],eyewear:["aviator sunglasses","-"]});
  look(BE,"boardshorts","Board shorts","resort","s",{bottom:["board shorts","@primary"],neckAccessory:["puka shell necklace","-"],wristAccessory:["beaded bracelet","@accent"]});
  look(BE,"resort","Resort linen","resort","s",{top:["camp-collar short-sleeved shirt","@secondary"],bottom:["linen trousers","white"],legwear:["sandals","chocolate brown"],headwear:["wide-brimmed hat","@third"]});
  look(BE,"surf","Surf","sporty","s",{top:["long-sleeved rash guard","@primary"],bottom:["board shorts","@secondary"]});
  look(LO,"pajamas","Pajamas","casual","",{top:["button-up pajama top","@primary"],bottom:["plaid pajama pants","@primary"],legwear:["slippers","@secondary"]});
  look(LO,"bathrobe","Bathrobe","casual","",{outerwear:["terrycloth bathrobe","white"],bottom:["plaid pajama pants","@primary"],legwear:["slippers","@secondary"]});
  look(LO,"sweats","Sweats at home","casual","w",{top:["crewneck sweatshirt","@primary"],bottom:["sweatpants","gray"],legwear:["wool socks","@secondary"]});
  look(LO,"henleypj","Henley and lounge pants","casual","w",{top:["henley pajama top","@secondary"],bottom:["flannel lounge pants","@primary"],legwear:["slippers","chocolate brown"]});
  look(LO,"flannelrobe","Flannel robe","casual","w",{outerwear:["plaid flannel robe","@primary"],top:["plain crew-neck tee","white"],bottom:["sweatpants","charcoal gray"]});
  look(UN,"undershirt","Undershirt and boxers","casual","",{bra:["white sleeveless undershirt","white"],panties:["cotton boxers","@primary"]});
  look(UN,"boxerbriefs","Boxer briefs","casual","",{panties:["plain cotton boxer briefs","black"],wristAccessory:["analog wristwatch","-"]});
  look(UN,"briefs","Briefs","casual","",{panties:["classic briefs","white"]});
  look(UN,"trunks2","Trunks","sporty","",{panties:["trunks","@primary"]});
  look(UN,"logo","Logo waistband","sporty","",{bra:["crew-neck undershirt","white"],panties:["boxer briefs with a logo waistband","@primary"]});
  look(UN,"thermal","Thermals","casual","w",{bra:["long-sleeved thermal undershirt","@secondary"],panties:["thermal long johns","@secondary"],legwear:["wool socks","@primary"]});
  look(UN,"silk","Silk boxers and robe","glam","",{panties:["silk boxers","@primary"],outerwear:["silk robe","@primary"]});
  look(WI,"parka","Parka","casual","w",{top:["cable-knit sweater","@secondary"],outerwear:["parka with a fur-trimmed hood","@primary"],bottom:["dark-wash jeans","navy blue"],legwear:["hiking boots","chocolate brown"],gloves:["wool gloves","@secondary"]});
  look(WI,"peacoat","Peacoat and scarf","preppy","w",{top:["crew-neck sweater","@secondary"],outerwear:["peacoat","navy blue"],bottom:["wool trousers","charcoal gray"],neckAccessory:["knit scarf","@accent"],legwear:["chelsea boots","black"]});
  look(WI,"fisherman","Fisherman's sweater","cottage","w",{top:["fisherman's sweater","cream"],bottom:["corduroy trousers","@primary"],legwear:["work boots","chocolate brown"],headwear:["knit beanie","@secondary"]});
  look(WI,"ski","Ski slope","sporty","w",{top:["thermal waffle-knit henley","@secondary"],outerwear:["ski jacket","@primary"],bottom:["ski pants","black"],legwear:["ski boots","@primary"],eyewear:["ski goggles","@accent"],gloves:["wool gloves","black"]});
  look(WI,"shearling","Shearling aviator","edgy","w",{top:["turtleneck sweater","@secondary"],outerwear:["shearling aviator jacket","chocolate brown"],bottom:["slim-fit jeans","black"],legwear:["leather ankle boots","black"]});
  look(WO,"chef","Chef","costume","",{top:["crisp white chef's coat with {c2} piping","white"],bottom:["chino trousers","black"],headwear:["chef's toque","white"],legwear:["leather ankle boots","black"]});
  look(WO,"doctor","Doctor","costume","",{top:["scrub top","@primary"],bottom:["scrub pants","@primary"],outerwear:["lab coat","white"],legwear:["running shoes","white"]});
  look(WO,"mechanic","Mechanic","casual","",{bottom:["work coveralls","@primary"],top:["plain crew-neck tee","white"],legwear:["work boots","black"],gloves:["work gloves","@secondary"]});
  look(WO,"barista","Barista","casual","",{top:["ribbed henley shirt","@secondary"],bottom:["dark-wash jeans","navy blue"],legwear:["low-top canvas sneakers","white"],headwear:["flat cap","@primary"]});
  look(WO,"pilot","Pilot","costume","",{top:["crisp collared button-up shirt","white"],outerwear:["single-breasted suit jacket","navy blue"],bottom:["tailored suit trousers","navy blue"],neckAccessory:["slim necktie","black"],
    headwear:["military peaked cap","navy blue"],eyewear:["aviator sunglasses","-"],legwear:["leather oxford shoes","black"]});
  look(WO,"ranger","Park ranger","casual","",{top:["chambray work shirt","@secondary"],bottom:["cargo pants","@primary"],legwear:["hiking boots","chocolate brown"],headwear:["wide-brimmed hat","@primary"]});
  look(FA,"knight","Knight","costume","",{top:["armored breastplate over a padded shirt","silver"],shoulderPiece:["armored pauldrons","silver"],wristAccessory:["armored vambrace","silver"],bottom:["padded gambeson trousers","@primary"],
    legwear:["tall armored boots","silver"],hipAccessory:["sword in a scabbard","@accent"]});
  look(FA,"prince","Prince","costume","",{top:["formal shirt with French cuffs","white"],outerwear:["long frock coat","@primary"],bottom:["riding breeches","white"],legwear:["riding boots","black"],
    headwear:["circlet","gold"],neckAccessory:["silk cravat","@accent"]});
  look(FA,"wizard","Wizard","costume","",{top:["embroidered mage's tunic","@secondary"],outerwear:["flowing mage robe","@primary"],bottom:["rugged travel trousers","@third"],legwear:["cuffed leather boots","chocolate brown"],headwear:["wizard's pointed hat","@primary"]});
  look(FA,"woodsman","Woodland ranger","cottage","",{top:["laced-front linen tunic","@secondary"],outerwear:["hooded travel cloak","@primary"],bottom:["rugged travel trousers","@third"],legwear:["cuffed leather boots","chocolate brown"],
    wristAccessory:["leather bracer","chocolate brown"],hipAccessory:["quiver of arrows","chocolate brown"]});
  look(FA,"pirate","Pirate","costume","",{top:["laced-front pirate shirt","white"],corset:["buckled leather bandolier","chocolate brown"],bottom:["pirate-style breeches","@primary"],legwear:["cuffed leather boots","black"],
    headwear:["pirate tricorn hat","black"],hipAccessory:["sheathed dagger","@accent"]});
  look(FA,"samurai","Samurai","costume","",{top:["wrap-front kimono shirt","@primary"],outerwear:["haori jacket","@secondary"],bottom:["hakama trousers","@third"],legwear:["tabi socks with geta sandals","white"],waistAccessory:["cloth obi sash","@accent"]});
  look(FA,"vampire","Vampire lord","gothic","",{top:["formal shirt with French cuffs","white"],corset:["fitted waistcoat layer","black"],outerwear:["long frock coat","black"],bottom:["slim tailored trousers","black"],
    neckAccessory:["silk cravat","@primary"],legwear:["riding boots","black"],ringAccessory:["signet ring","@primary"]});
  look(FA,"sky","Sky captain","costume","",{top:["crisp collared button-up shirt","white"],outerwear:["officer's military coat","@primary"],bottom:["riding breeches","@secondary"],legwear:["riding boots","chocolate brown"],
    gloves:["leather driving gloves","chocolate brown"],headwear:["military peaked cap","@primary"]});
  /* drop anything a look names that the catalog doesn't have, so every look loads cleanly */
  G.dropped=[];NEW.forEach(p=>Object.entries(p.items).forEach(([f,a])=>{if(!a||!a[0]||!itemOf(f,a[0])){G.dropped.push(p.id+":"+f+"="+(a&&a[0]));delete p.items[f]}}));
  OUTFIT_PRESETS.push(...NEW);G.presets=NEW.length;

  /* the boys' House robes: one preset per cut, not one per boy */
  {const g=PRESET_GROUPS.outfit.find(x=>x.label==="Men's looks: Men");
    if(g){const P=k=>OUTFIT_PRESETS.find(p=>p.id===k);const sig=p=>Object.keys(p.items).sort().map(f=>f+"="+p.items[f][0]).join("|");
      const seen=new Map(),keep=[],robes=[];let n=0;
      g.keys.forEach(k=>{const p=P(k);if(!p)return;const s=sig(p);if(seen.has(s))return;seen.set(s,k);
        if(/^House robes\b/.test(p.label||p.name)){robes.push(p);return}
        p.label=String(p.label).replace(/\s\(\d+\)$/,"");keep.push(k)});
      robes.forEach(p=>{n++;const shoe=String((p.items.legwear||[])[0]||"").replace(/^leather /,"");p.name="House robes";p.label=robes.length>1&&shoe?`House robes, his, with ${shoe}`:"House robes, his";p.blurb=blurbOf(p.items)});
      g.keys=keep;g.label="Men's looks: The boys of the Houses";G.robes=robes.length;
      const at=PRESET_GROUPS.outfit.indexOf(g);
      PRESET_GROUPS.outfit.splice(at+1,0,{label:"Robes and faculty: House robes, his",keys:robes.map(p=>p.id)},...GROUPS)}
    else PRESET_GROUPS.outfit.push(...GROUPS)}

  /* ---------- 5. men's starting points ---------- */
  if(typeof TEMPLATES==="undefined"||!PRESET_GROUPS.start)return;
  const base={sex:"male",eyeConfig:"matching",pupilStyle:"round pupils",irisDetail:"clear iris detail",lashNatural:"short, dark eyelashes",nailStyle:"short, clean natural nails",hairBase:"@primary"};
  const START=[
    {id:"m_scholar",name:"The scholar",blurb:"Navy, cream and brass. Round glasses, a tweed jacket, ink on his fingers.",pal:{primary:"chocolate brown",secondary:"cream",third:"navy blue",accent:"gold",extra:""},
     c:{age:"man",faceShape:"narrow, refined face with a pointed chin",expression:"gentle, reserved smile",eyeShape:"steady, almond-shaped eyes",eyeOne:"hazel",impression:"a scholarly, composed presence",
       hairStyle:"classic side part",hairTexture:"soft and fine",facialHair:"clean-shaven",skinTone:"fair",heightStature:"tall and lanky stature",bodySoftness:"slender, elegant build",posture:"leaning on a bookshelf with an open book"},
     outfit:{oname:"Library",look:"preppy",items:{top:["oxford shirt","@secondary"],corset:["fitted waistcoat layer","@primary"],outerwear:["tailored blazer","@primary"],bottom:["corduroy trousers","@third"],legwear:["derby shoes","chocolate brown"],eyewear:["round wire glasses","@accent"]}}},
    {id:"m_athlete",name:"The athlete",blurb:"Team colors. A varsity jacket, a crooked grin and a gym bag.",pal:{primary:"crimson",secondary:"white",third:"black",accent:"gold",extra:""},
     c:{age:"young man",faceShape:"strong, square-jawed face",expression:"easy, lopsided grin",eyeShape:"bright, laughing eyes",eyeOne:"brown",impression:"a charismatic, playful charm",
       hairStyle:"low fade with a short top",hairTexture:"thick and coarse",facialHair:"clean-shaven",skinTone:"warm beige",heightStature:"tall, imposing stature",bodySoftness:"broad, muscular build",posture:"wide-legged confident stance"},
     outfit:{oname:"Varsity",look:"sporty",items:{top:["plain crew-neck tee","@secondary"],outerwear:["varsity jacket","@primary"],bottom:["jogger pants","@third"],legwear:["high-top sneakers","@secondary"]}}},
    {id:"m_rocker",name:"The rocker",blurb:"Black, silver and one red. A band tee, studs, chains and a lip ring.",pal:{primary:"black",secondary:"charcoal gray",third:"crimson",accent:"silver",extra:""},
     c:{age:"young man",faceShape:"lean, hollow-cheeked face with a sharp jaw",expression:"cocky half-smile",eyeShape:"heavy-lidded eyes",eyeOne:"gray",impression:"a dangerous, brooding allure",
       hairStyle:"messy short hair",hairTexture:"rough and tousled",facialHair:"light stubble",skinTone:"fair",heightStature:"tall and lanky stature",bodySoftness:"lean, wiry build",posture:"leaning back against a wall, arms folded",
       faceMark:"a lip ring",markings:"full tattoo sleeves on both arms",nailStyle:"chipped black nail polish"},
     outfit:{oname:"Gig night",look:"edgy",items:{top:["faded vintage band tee","@primary"],outerwear:["studded leather jacket","@primary"],bottom:["slim-fit jeans","@secondary"],belt:["pyramid-studded belt","@primary"],
       legwear:["lace-up combat boots","@primary"],neckAccessory:["padlock chain necklace","@accent"],earAccessory:["piercings all the way up one ear","@accent"]}}},
    {id:"m_gentleman",name:"The gentleman",blurb:"Charcoal, white and burgundy. A three-piece suit and a pocket watch.",pal:{primary:"charcoal gray",secondary:"white",third:"burgundy",accent:"gold",extra:""},
     c:{age:"mature man",faceShape:"sharp-featured, elegant face with a tapered jaw",expression:"patient, knowing smile",eyeShape:"steady, almond-shaped eyes",eyeOne:"blue",impression:"a sharp, polished gentleman's presence",
       hairStyle:"slicked-back hair",hairTexture:"sleek and slicked",facialHair:"neatly trimmed beard",skinTone:"light beige",heightStature:"broad-shouldered average height",bodySoftness:"slim, toned build with defined muscle",posture:"chin-up proud posture"},
     outfit:{oname:"Three-piece",look:"glam",items:{top:["crisp collared button-up shirt","@secondary"],corset:["fitted waistcoat layer","@primary"],outerwear:["single-breasted suit jacket","@primary"],bottom:["tailored suit trousers","@primary"],
       neckAccessory:["silk cravat","@third"],legwear:["leather oxford shoes","black"],waistAccessory:["pocket watch on a chain","@accent"]}}},
    {id:"m_surfer",name:"The surfer",blurb:"Sea blue and sand. Board shorts, a shell necklace and salt in his hair.",pal:{primary:"teal",secondary:"sand beige",third:"white",accent:"coral",extra:""},
     c:{age:"young man",faceShape:"oval face with a defined jaw and a cleft chin",expression:"warm, crinkle-eyed grin",eyeShape:"bright, laughing eyes",eyeOne:"blue",impression:"a laid-back, sun-soaked charm",
       hairStyle:"windswept hair",hairTexture:"sun-bleached and salty",facialHair:"light stubble",skinTone:"golden tan",skinFinish:"sun-kissed skin with a salty sheen",heightStature:"lean, tall stature",bodySoftness:"lean, defined surfer's build",posture:"relaxed, open stance"},
     outfit:{oname:"Beach",look:"resort",items:{bottom:["board shorts","@primary"],neckAccessory:["puka shell necklace","-"],wristAccessory:["beaded bracelet","@accent"]}}},
    {id:"m_woodsman",name:"The woodsman",blurb:"Forest green and rust. Flannel, a full beard and an axe-shoulder.",pal:{primary:"forest green",secondary:"rust",third:"chocolate brown",accent:"cream",extra:""},
     c:{age:"man",faceShape:"rugged, square face with a heavy jaw",expression:"slow, warm smile",eyeShape:"warm, deep-set eyes",eyeOne:"green",impression:"a rugged, weathered handsomeness",
       hairStyle:"short crop",hairTexture:"thick and wavy",facialHair:"full beard",skinTone:"warm beige",skinFinish:"weathered, sun-roughened skin",heightStature:"towering stature",bodySoftness:"broad, solid, cuddly-strong build",posture:"rolling up his sleeves",bodyHair:"moderate chest hair"},
     outfit:{oname:"Cabin",look:"cottage",items:{top:["plaid flannel shirt","@secondary"],bottom:["relaxed-fit jeans","navy blue"],legwear:["work boots","@third"],headwear:["knit beanie","@primary"]}}},
    {id:"m_knight",name:"The knight",blurb:"Steel, blue and gold. Plate over gambeson, a sword at his hip.",pal:{primary:"royal blue",secondary:"silver",third:"cream",accent:"gold",extra:""},
     c:{age:"man",faceShape:"handsome face with a strong brow and a square jaw",expression:"calm, assured gaze",eyeShape:"sharp, narrow eyes",eyeOne:"gray",impression:"a noble, heroic presence",
       hairStyle:"short curly hair",hairTexture:"thick and wavy",facialHair:"short boxed beard",skinTone:"light beige",heightStature:"tall, imposing stature",bodySoftness:"broad, powerful warrior's build",posture:"straight-backed military posture",browShape:"a scar cutting through one brow"},
     outfit:{oname:"Armor",look:"costume",items:{top:["armored breastplate over a padded shirt","@secondary"],shoulderPiece:["armored pauldrons","@secondary"],wristAccessory:["armored vambrace","@secondary"],bottom:["padded gambeson trousers","@primary"],
       legwear:["tall armored boots","@secondary"],hipAccessory:["sword in a scabbard","@accent"]}}},
    {id:"m_rogue",name:"The rogue",blurb:"Black and wine. A hooded cloak, a dagger and a smile he hasn't earned.",pal:{primary:"black",secondary:"wine red",third:"chocolate brown",accent:"silver",extra:""},
     c:{age:"young man",faceShape:"angular face with a defined jaw and pronounced cheekbones",expression:"roguish grin",eyeShape:"sharp, hawk-like eyes",eyeOne:"amber",impression:"a roguish charm",
       hairStyle:"side-swept undercut",hairTexture:"rough and tousled",facialHair:"designer stubble",skinTone:"warm beige",heightStature:"lean, tall stature",bodySoftness:"slim, sleek fencer's build",posture:"spinning a ring of keys on one finger",earAccessory:"",faceMark:"a small nose stud"},
     outfit:{oname:"Cloak",look:"costume",items:{top:["laced-front linen tunic","@secondary"],outerwear:["hooded travel cloak","@primary"],bottom:["rugged travel trousers","@primary"],legwear:["cuffed leather boots","@third"],
       hipAccessory:["sheathed dagger","@accent"],earAccessory:["single hoop earring","@accent"]}}},
    {id:"m_vampire",name:"The vampire lord",blurb:"Black and blood red. A frock coat, a cravat and long upper canines.",pal:{primary:"black",secondary:"crimson",third:"white",accent:"gold",extra:""},
     c:{age:"mature man",faceShape:"pale, sculpted face with a sharp jaw and high cheekbones",expression:"slow, devastating smirk",eyeShape:"piercing, hooded eyes",eyeOne:"crimson",impression:"a refined, aristocratic presence",
       hairStyle:"slicked-back hair",hairTexture:"glossy and heavy",facialHair:"clean-shaven",skinTone:"porcelain",heightStature:"tall and lanky stature",bodySoftness:"slender, elegant build",posture:"chin-up proud posture",fangClawStyle:"long upper canines"},
     outfit:{oname:"Court",look:"gothic",items:{top:["formal shirt with French cuffs","@third"],corset:["fitted waistcoat layer","@primary"],outerwear:["long frock coat","@primary"],bottom:["slim tailored trousers","@primary"],
       neckAccessory:["silk cravat","@secondary"],legwear:["riding boots","@primary"],ringAccessory:["signet ring","@accent"]}}},
    {id:"m_oni",name:"The oni",blurb:"Red, black and gold. Horns, a haori and a grin full of fangs.",pal:{primary:"crimson",secondary:"black",third:"cream",accent:"gold",extra:""},
     c:{age:"man",subjectType:"oni",faceShape:"heavy-jawed, broad-browed face",expression:"mischievous, toothy grin",eyeShape:"sharp, narrow eyes",eyeOne:"gold",impression:"a wild, untamed masculinity",
       hairStyle:"spiky hair",hairTexture:"wiry and unruly",facialHair:"clean-shaven",skinTone:"golden tan",heightStature:"towering stature",bodySoftness:"heavily muscled bodybuilder build",posture:"arms-crossed stance",
       hornStyle:"short oni horns",fangClawStyle:"werewolf fangs",markings:"a Japanese-style dragon tattoo across the back"},
     outfit:{oname:"Festival",look:"costume",items:{top:["wrap-front kimono shirt","@secondary"],outerwear:["haori jacket","@primary"],bottom:["hakama trousers","@secondary"],legwear:["tabi socks with geta sandals","@third"],waistAccessory:["cloth obi sash","@accent"]}}},
    {id:"m_runner",name:"The runner",blurb:"Neon and black. Techwear, a visor and a city at night.",pal:{primary:"black",secondary:"neon cyan",third:"charcoal gray",accent:"hot pink",extra:""},
     c:{age:"young man",faceShape:"chiseled face with a sharp jawline and high cheekbones",expression:"intense, steady stare",eyeShape:"sharp, narrow eyes",eyeOne:"ice blue",impression:"a cool, aloof handsomeness",
       hairStyle:"disconnected undercut",hairTexture:"sleek and slicked",facialHair:"clean-shaven",skinTone:"light beige",heightStature:"lean, tall stature",bodySoftness:"ripped, lean build",posture:"hands-in-pockets stance",faceMark:"a bridge piercing across the top of the nose"},
     outfit:{oname:"Night city",look:"cyber",items:{top:["techwear shirt with strap details","@primary"],outerwear:["tech shell jacket","@primary"],bottom:["techwear pants with strap details","@third"],legwear:["lace-up combat boots","@primary"],gloves:["tactical gloves","@secondary"]}}},
    {id:"m_merman",name:"The merman",blurb:"Deep sea blue and pearl. A tail, gold armbands and a shell crown.",pal:{primary:"sapphire blue",secondary:"teal",third:"pearl white",accent:"gold",extra:""},
     c:{age:"man",subjectType:"merman",faceShape:"striking, high-cheekboned face with a sculpted jaw",expression:"calm, assured gaze",eyeShape:"piercing, hooded eyes",eyeOne:"sea green",impression:"a commanding, authoritative presence",
       hairStyle:"windswept hair",hairTexture:"soft, loose waves",facialHair:"clean-shaven",skinTone:"golden tan",heightStature:"tall, imposing stature",bodySoftness:"lean, athletic swimmer's build",posture:"squared, confident posture"},
     outfit:{oname:"Reef",look:"costume",items:{headwear:["circlet","@accent"],wristAccessory:["armored vambrace","@accent"],neckAccessory:["puka shell necklace","@third"]}}}];
  /* a value the studio doesn't list is left for the studio to fill */
  const known=(f,v)=>!v||/^@/.test(v)||!CHAR[f]||CHAR[f].some(x=>x[0]===v);
  const keys=[];
  START.forEach(s=>{const c=Object.assign({},base,s.c);Object.keys(c).forEach(f=>{if(!c[f]||(f!=="eyeOne"&&f!=="hairBase"&&!known(f,c[f]))){if(c[f])G.dropped.push(s.id+":"+f+"="+c[f]);delete c[f]}});
    const items={};Object.entries(s.outfit.items).forEach(([f,a])=>{if(itemOf(f,a[0]))items[f]=a;else G.dropped.push(s.id+":"+f+"="+a[0])});
    TEMPLATES.push({id:s.id,name:s.name,blurb:s.blurb,pal:s.pal,c,outfit:{oname:s.outfit.oname,look:s.outfit.look,items,details:{},dcol:{}},more:[],
      out:{framing:"full body"},tags:["man","male"]});keys.push(s.id)});
  const at=PRESET_GROUPS.start.findIndex(g=>g.label==="Fantasy");
  PRESET_GROUPS.start.splice(at<0?PRESET_GROUPS.start.length:at+1,0,{label:"Men",keys});G.starts=keys.length;
})();

/* ---- 2026-12 (rework): the Scene Archive. Every set is one file in content/scenes; ev/build.js makes data-scenes.js from them (a
   piece of its own, fetched quietly once the app is open and read when a scene is) and data-scenes-index.js (each set's name
   and how many scenes it has, all the start-up needs). The order of the sets is content/shared/scene_order.json: saved designs
   name a scene by its numbers (rx:set:scene), so a new set goes at the end. Strings used more than once are pooled. ---- */
(function(){
  if(typeof ACAD==="undefined"||!(window.SCENE_INDEX||window.SCENES))return;
  const A=ACAD.ARCH233={P:[],S:[]},piece=PIECES.piece("scenes","SCENES"),ALL=(ACAD.HOUSES||[]).slice();let by=null;
  function scenes(label){
    if(!by){const R=piece.need();if(!R)return[];
      by=new Map();R.P.forEach(x=>A.P.push(x));R.S.forEach(s=>by.set(s.s,{raw:s.v}));
      try{delete window.SCENES}catch(e){window.SCENES=null}}
    const e=by.get(label);if(!e)return[];
    /* g "ALL": every girl's shelf; v292: p "PC" = the Player Character for every girl */
    if(!e.v){e.v=e.raw.map(v=>{if(v.g!=="ALL"&&v.p!=="PC")return v;const g=v.g==="ALL"?ALL.slice():v.g;return Object.assign({},v,{g,p:v.p==="PC"?g.map(()=>"playerchar"):v.p})});e.raw=null}
    return e.v}
  (window.SCENE_INDEX||window.SCENES.S.map(s=>[s.s,s.v.length])).forEach(([l,n])=>A.S.push({s:l,n,get v(){return scenes(l)}}));
  ACAD.ROMANCE_SET="Academy Romance";
})();

/* ---- v233: the Scene Archive's scenes, made general (tail block, after arch233data.js and generic210.js).
   The 6,580 archived scenes were one scene per girl; they are now 1,382 general scenes that go onto any characters.
   A general scene's text carries two kinds of token, filled when the prompt is written:
   - identity tokens, {@room} {@Pride} {@PET} {@p_name} ...: character 1's own room, bathroom, outdoor spot, title, role,
     pet name, accent light and name ({@p_...}: character 2's). An Academy girl brings her own; anyone else gets the
     Pre-made sentences' "Her details" (or a plain default: "her bedroom", "the proud beauty" ...).
   - slots, {@s1} ...: the parts the original girls' versions differed in (rotating headlines, speech lines, expressions,
     settings). Every original value is kept; pair.sv holds the ones chosen, and Pre-made sentences can change them.
   Loading a general scene onto an Academy girl who had it in the archive gives back her original scene word for word.
   Character 2 follows the scene's partner: her boyfriend, her secret girlfriend, best friend or rival, a faceless man,
   or nobody, unless you have already picked one. ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.ARCH233)return;
  const A=ACAD.ARCH233,POOL=A.P;
  const U=x=>typeof x==="string"?(x.charCodeAt(0)===1?POOL[+x.slice(1)]:x):Array.isArray(x)?x.map(U):x&&typeof x==="object"?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,U(v)])):x;
  const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
  const SMALL=new Set("in the of to no and a an any at on".split(" "));
  const titleCase=s=>cap(String(s).split(" ").map(w=>SMALL.has(w)?w:cap(w)).join(" "));
  const disp=l=>String(l).replace(/^Academy /,"");
  const HOUSES=()=>ACAD.HOUSES||[];

  /* ---------- the sets and their scenes ---------- */
  const SETS=A.S.map((s,si)=>({si,label:s.s,name:disp(s.s),n:s.n||s.v.length}));
  const VC={};
  const variant=(si,vi)=>{const k=si+":"+vi;if(VC[k])return VC[k];const raw=A.S[si]&&A.S[si].v[vi];if(!raw)return null;return VC[k]=U(raw)};

  /* ---------- identity ---------- */
  const IDC={};
  function identOf(h){
    if(!h)return null;if(IDC[h])return IDC[h];
    const o={},put=(k,v)=>{if(typeof v==="string"&&v)o[k]=v};
    const HD=(ACAD.HUM&&ACAD.HUM.HD||{})[h]||[];put("room",HD[0]);put("pride",HD[1]);put("pet",HD[2]);put("bath",HD[3]);
    const S0=typeof SISLORE!=="undefined"?SISLORE[h]:null,NG=typeof NEWGIRLS!=="undefined"?NEWGIRLS.find(g=>g.k===h):null,L=typeof NEWLORE!=="undefined"?NEWLORE[h]:null;
    const lore=(src,g)=>{put("touch",src.touch);put("sroom",src.room);put("rooml",src.roomL);put("out",src.out);["fx","mot","mot2","tmot","emb","pk"].forEach(k=>put(k,src[k]));
      if(src.g)["id","fig","col","out","light","room","bath"].forEach(k=>put("g"+k,src.g[k]))};
    if(S0){put("role",S0.role);put("acc",S0.acc);lore(S0);put("roomf",S0.roomF)}
    else if(NG&&L){if(!o.room)put("room",NG.room);if(!o.pride)put("pride",NG.pride);if(!o.pet)put("pet",NG.pet);if(!o.bath)put("bath",NG.bath);put("role",NG.role);put("acc",NG.acc);lore(L);put("roomf",L.roomL)}
    put("name",(ACAD.HNAME&&ACAD.HNAME[h])||cap(h));
    return IDC[h]=o}
  /* what anyone else gets */
  const FALLBACK={room:"her bedroom",rooml:"her bedroom",roomf:"her bedroom",sroom:"her bedroom",groom:"a cozy bedroom with soft curtains",bath:"her bathroom",gbath:"a candlelit bathtub",
    out:"a garden path at golden hour",gout:"a garden at golden hour",acc:"warm accent lights",touch:"with warm golden light",light:"",glight:"soft natural light",
    pride:"the proud beauty",role:"the proud one",pet:"Kitten",name:"",gid:"",gfig:"",gcol:"",fx:"",mot:"",mot2:"",tmot:"",emb:"",pk:""};
  const IDFIELDS=[["room","Her room","her trophy-lined bedroom"],["bath","Her bathroom","a marble bathroom"],["out","Her outdoor spot","a harbor promenade at golden hour"],
    ["pride","Her title","the undefeated champion"],["role","What she calls herself","the champion"],["pet","Her pet name","Goldie"],["acc","Her accent light","crimson-and-gold accents"],["name","Her name","Griffin"]];
  /* fields that follow another one when only that one is given (her room for every room phrase) */
  const FOLLOW={rooml:"room",roomf:"room",sroom:"room",groom:"room",gbath:"bath",gout:"out",touch:"acc"};

  /* ---------- who the characters are ---------- */
  const BYFULL=()=>{const m={};if(typeof BIOS!=="undefined")HOUSES().forEach(h=>{const b=BIOS[h];if(b&&b.fullName)m[b.fullName]=h});return m};
  let byFull=null;
  function girlOfState(st){if(!st)return null;const b=st.bio||{};if(!byFull||!Object.keys(byFull).length)byFull=BYFULL();
    if(b.fullName&&byFull[b.fullName])return byFull[b.fullName];
    /* v271: current designs carry the House key itself */
    if(typeof b.house==="string"&&HOUSES().includes(b.house)&&typeof BIOS!=="undefined"&&BIOS[b.house]&&b.fullName&&BIOS[b.house].fullName===b.fullName)return b.house;
    const hm=/^(.*) House$/.exec(b.house||"");if(hm){const h=HOUSES().find(x=>((ACAD.HNAME&&ACAD.HNAME[x])||cap(x))===hm[1]);if(h)return h}
    return null}
  const girlOfId=id=>{if(!id||typeof id!=="string")return null;if(id.startsWith("save:")){try{const sv=(readSaves()||[]).find(x=>"save:"+x.id===id);return sv?girlOfState(sv.state):null}catch(e){return null}}
    return HOUSES().filter(h=>id.startsWith(h)).sort((a,b)=>b.length-a.length)[0]||null};
  const nameOfState=st=>{if(!st)return"";const h=girlOfState(st);if(h)return identOf(h).name||"";const b=st.bio||{};return(b.nickname||"").split(",")[0].trim()||(st.name&&!/^(untitled|new design)/i.test(st.name)?st.name:"")};

  /* ---------- filling ---------- */
  const FORM=(v,f)=>!v?v:f==="^"?cap(v):f==="!"?v.toUpperCase():f==="~"?titleCase(v):v;
  function fieldValue(id,over,f,state){
    if(f==="rolew"){const r=fieldValue(id,over,"role",state);return String(r||"").replace(/^the /i,"")}
    if(over&&typeof over[f]==="string"&&over[f].trim())return over[f].trim();
    if(over&&FOLLOW[f]&&typeof over[FOLLOW[f]]==="string"&&over[FOLLOW[f]].trim())return over[FOLLOW[f]].trim();
    if(id&&typeof id[f]==="string")return id[f];
    if(id&&FOLLOW[f]&&id[FOLLOW[f]])return id[FOLLOW[f]];
    if(f==="name")return nameOfState(state);
    if(f==="gcol"){const pal=state&&state.pal||{};return pal.accent||pal.third||pal.primary||""}
    return FALLBACK[f]!=null?FALLBACK[f]:""}
  const TOKRX=/\{@(p_)?([a-z0-9]+)([\^!~]?)\}/g;
  const tidy=s=>String(s).replace(/(,\s*){2,}/g,", ").replace(/\s+,/g,",").replace(/^\s*,\s*/,"").replace(/,\s*([.;])/g,"$1").replace(/ {2,}/g," ");
  /* ctx: {sv, idv, idv2, h1, h2, st1, st2} */
  function resolve(s,ctx){
    if(typeof s!=="string"||s.indexOf("{@")<0)return s;
    let r=s;
    for(let i=0;i<3&&/\{@s\d+\}/.test(r);i++)r=r.replace(/\{@s(\d+)\}/g,(m,n)=>{const v=ctx.sv&&ctx.sv[n];return v==null?"":String(v)});
    const id1=identOf(ctx.h1),id2=identOf(ctx.h2);
    r=r.replace(TOKRX,(m,p,f,form)=>FORM(p?fieldValue(id2,ctx.idv2,f,ctx.st2):fieldValue(id1,ctx.idv,f,ctx.st1),form));
    return tidy(r)}
  const tplOf=id=>{try{return typeof id==="string"&&id?tplById(id):null}catch(e){return null}};
  function ctxNow(p){p=p||(S&&S.out&&S.out.pair)||{};
    const h2=girlOfId(p.id);let st2=null;try{const t=tplOf(p.id);st2=t?{name:t.name,pal:t.pal,bio:t.bio||null}:null}catch(e){}
    return{sv:p.sv||{},idv:p.idv||{},idv2:p.idv2||{},h1:girlOfState(S),h2,st1:S,st2}}
  window.SCENE_SLOTS={fill:(s,p)=>typeof s==="string"&&s.indexOf("{@")>=0?resolve(s,ctxNow(p)):s,resolve,identOf,girlOfState,girlOfId,FALLBACK,IDFIELDS,ctxNow};

  /* ---------- a general scene as a scene for the Scene tab ---------- */
  const INDEP=new Set(["title","headline","line","c1.expression","pc.expression","number","setting"]);
  const KLABEL={title:"Title",headline:"Headline",line:"Her line","c1.expression":"Her expression","pc.expression":"Character 2's expression",number:"Number",setting:"Setting"};
  /* the slot groups of a scene: slots of one kind change together, so each group is one choice of whole original versions */
  function groupsOf(v){const by=new Map();(v.sl||[]).forEach(([k],i)=>{if(!by.has(k))by.set(k,[]);by.get(k).push(i+1)});
    return[...by.entries()].map(([k,ns])=>{const seen=new Map();(v.g||[]).forEach((h,mi)=>{const tup=ns.map(n=>v.sl[n-1][1][mi]);const key=JSON.stringify(tup);if(!seen.has(key))seen.set(key,{tup,mis:[]});seen.get(key).mis.push(mi)});
      return{k,label:KLABEL[k]||cap(k),ns,opts:[...seen.values()]}})}
  const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
  function pickOpt(G,v,seed){
    /* settings that are written in the girl's own terms ("In {@rooml}") fit anyone best */
    if(G.k==="setting"){const own=G.opts.filter(o=>o.tup.some(x=>/\{@/.test(x)));if(own.length)return own.sort((a,b)=>b.mis.length-a.mis.length)[0]}
    const pool=G.opts.filter(o=>!o.tup.some(x=>/\b(Griffin|Dragon|Phoenix|Unicorn)\b/.test(x)));
    const L=pool.length?pool:G.opts;return L[hash(seed+"|"+G.k)%L.length]}
  function defaultSv(v,mi,seed){const sv={};groupsOf(v).forEach(G=>{const o=mi>=0?null:pickOpt(G,v,seed);G.ns.forEach((n,j)=>{sv[n]=mi>=0?v.sl[n-1][1][mi]:o.tup[j]})});return sv}
  /* character 2 for the scene's partner */
  function partnerFor(v,mi,h1){
    const R=ACAD.RELDATA||{BF:{},SG:[],RV:[]},q=mi>=0&&v.qv?v.qv[mi]:v.q;
    const orig=mi>=0?(v.p||[])[mi]:"";
    const robes=h=>h&&tplOf(h+"robes")?h+"robes":"";
    const sg=h=>{const x=(R.SG||[]).find(p=>p[0]===h||p[1]===h);return x?(x[0]===h?x[1]:x[0]):""};
    const bf=h=>((R.BF||{})[h]||[])[0]||"";const rv=h=>{const x=(R.RV||[]).find(p=>p[0]===h||p[1]===h);return x?(x[0]===h?x[1]:x[0]):""};
    /* v271: a scene written for her boyfriend, secret girlfriend, best friend, rival or headmistress follows who that is now
       (several pairings changed since the archive was written); the original partner is only the fallback */
    const REL=new Set(["boyfriend","headmistress","secretgf","partner","bestfriend","rival"]);
    if(orig&&tplOf(orig)&&!(h1&&REL.has(q)))return{id:orig};
    const firstGirl=()=>{const id=(orig&&tplOf(orig)&&!/man$/.test(orig)?orig:"")||(v.p||[]).find(x=>x&&tplOf(x)&&!/man$/.test(x)&&x.indexOf(h1||"\u0000")!==0);return id||""};
    switch(q){
      case"boyfriend":return h1&&tplOf(h1+"man")?{id:h1+"man"}:{id:"",gm:"far"};
      case"man":return{id:"",gm:"far"};
      case"headmistress":return h1&&tplOf(h1+"head")?{id:h1+"head"}:{id:""};
      /* another girl: hers if character 1 is an Academy girl, or the girl the scene was first written with */
      case"secretgf":return{id:robes(sg(h1))||robes(bf(h1))||firstGirl()};
      /* v253: her partner of any kind among the girls, otherwise her boyfriend, otherwise a man of your own */
      case"partner":return h1&&robes(sg(h1))?{id:robes(sg(h1))}:h1&&tplOf(h1+"man")?{id:h1+"man"}:{id:"",gm:"far"};
      case"bestfriend":return{id:robes(bf(h1))||firstGirl()};
      case"rival":return{id:robes(rv(h1))||firstGirl()};
      case"girl":case"woman":return{id:robes(bf(h1))||firstGirl()};
      default:return{id:""}}}
  function fieldsOf(v,mi){const m=mi>=0?mi:0;const f=Object.assign({},v.f||{});Object.entries(v.fv||{}).forEach(([k,vals])=>{f[k]=vals[m]});
    const r=Object.assign({},v.r||{});Object.entries(v.fv||{}).forEach(([k,vals])=>{if(!(k in (v.f||{}))&&(typeof vals[m]!=="string"||!(k in f)))r[k]=vals[m]});return{f,r}}
  const PAIRSTR=["scene","solo","tags1","tags2","count","soloCount","act","ex1","ex2","ctags"];   /* v293: ex2 too */
  /* v287: threesomes come through as one clear image. The old Threesomes set was two panels with speech bubbles and
     cross-sections, and the girl kept her robes on; the image generator lost track of who was where. Now: one image (the
     second panel, where the threesome is), no lines of speech or captions, no panel or text tags, and both women nude. */
  const TIDY3=new Set(["Academy Threesomes","Academy FFM Positions","Academy FMM Positions"]);
  const DROP3=new Set(["2koma","3koma","4koma","speech bubble","spoken heart","heart","english text","motion lines","cross-section","x-ray","internal cumshot","text","headline"]);
  function tidy3(p){
    const clean=s=>{if(!s)return s;let t=String(s);
      const m=/^The image is split into (?:two|three|four) (?:scenes|panels) (in|at|on) ([^.]+)\.\s*In the first scene,[\s\S]*?In the second scene,\s*([\s\S]*)$/.exec(t);
      if(m)t=m[1].charAt(0).toUpperCase()+m[1].slice(1)+" "+m[2]+", "+m[3];
      t=t.replace(/(?:,\s*)?(?:and\s+)?(?:the woman|she|both women|both of them|the other woman|the man|he)\s+(?:cries|cry|says|say|moans|moan|gasps|whispers|purrs|calls|shouts|shout|squeals)\s+"[^"]*"(?:\s+with (?:a heart|hearts))?/gi,"")
       .replace(/,?\s*(?:saying|crying|cries|moaning|whispering|gasping|purring|calling)\s+"[^"]*"(?:\s+with (?:a heart|hearts))?/gi,"")
         .replace(/(^|[.!?]\s+)[^.!?]*"[^"]*"[^.!?]*[.!?]/g,"$1")
         .replace(/(^|[.!?]\s+)[^.!?]*cross-section[^.!?]*[.!?]/gi,"$1")
         .replace(/\s+/g," ").trim();
      /* the closing tag list: drop panel, text and effect tags */
      const tm=/^([\s\S]*[.!?♡"])\s+([^.!?"]*,[^.!?"]*)$/.exec(t);
      if(tm)t=tm[1]+" "+tm[2].split(",").map(x=>x.trim()).filter(x=>x&&!DROP3.has(x)).join(", ");
      return t};
    p.scene=clean(p.scene);if(p.solo)p.solo=clean(p.solo);
    if(p.act)p.act=String(p.act).split(",").map(x=>x.trim()).filter(x=>x&&!DROP3.has(x)).join(", ");
    delete p.texts;delete p.layout;delete p.panels;
    const nude={name:"Nude",f:{},m:{}};p.w1=nude;p.w2=nude;p.outfit="nude";
    const add=(s,t)=>{const a=String(s||"").split(",").map(x=>x.trim()).filter(Boolean);if(!a.includes(t))a.push(t);return a.join(", ")};
    p.tags1=add(p.tags1,"completely nude");p.tags2=add(p.tags2,"completely nude")}
  function build(si,vi,opt){
    opt=opt||{};const v=variant(si,vi);if(!v)return null;
    const h1=opt.h1!==undefined?opt.h1:girlOfState(S);const mi=h1?(v.g||[]).indexOf(h1):-1;
    const sv=opt.sv||defaultSv(v,mi,(S&&S.name||"")+"|"+si+":"+vi);
    const part=opt.partner||partnerFor(v,mi,h1);
    const {f,r}=fieldsOf(v,mi);
    const ctx={sv,idv:opt.idv||{},idv2:{},h1,h2:girlOfId(part.id),st1:S,st2:null};
    const R=s=>resolve(s,ctx);
    const p={id:part.id||""};if(part.gm)p.gm=part.gm;
    PAIRSTR.forEach(k=>{if(typeof f[k]==="string")p[k]=k==="scene"||k==="solo"?f[k]:R(f[k])});
    ["c1","pc"].forEach(g=>{const o={};let any=false;Object.keys(f).filter(k=>k.startsWith(g+".")).forEach(k=>{o[k.slice(g.length+1)]=R(f[k]);any=true});
      Object.keys(r).filter(k=>k.startsWith(g+".")).forEach(k=>{o[k.slice(g.length+1)]=r[k];any=true});if(any)p[g]=o;else if(g in r)p[g]=r[g]});
    ["w1","w2","more","sz"].forEach(k=>{if(typeof f[k]==="string"&&f[k]&&f[k]!=="null"){try{p[k]=JSON.parse(R(f[k]))}catch(e){}}});
    const tn=r["texts.n"];if(tn){p.texts=[];for(let i=0;i<tn;i++){const it={};Object.keys(f).filter(k=>k.startsWith("texts."+i+".")).forEach(k=>{it[k.split(".")[2]]=R(f[k])});
      Object.keys(r).filter(k=>k.startsWith("texts."+i+".")).forEach(k=>{it[k.split(".")[2]]=r[k]});p.texts.push(it)}}
    ["dir","penis","explicit","couple","emph","ultra","qStyle","txTags","compact","fit","ex1k","ex2k","panels"].forEach(k=>{if(k in r)p[k]=r[k]});
    if(r.gm&&!p.id)p.gm=r.gm;
    if(r.gm||part.gm)p.gmSlot=r.gm||part.gm;   /* v339: character 2 is the faceless man in this scene, even after someone is picked */
    p.sv=sv;p.idv=opt.idv||{};p.arch={s:si,v:vi};
    if(TIDY3.has(SETS[si].label))tidy3(p);
    const nm=R(f.name||"").replace(/^\s*[,&:]\s*/,"").trim();
    return{id:"rx:"+si+":"+vi,name:nm||SETS[si].name,_rx:true,
      out:{framing:r.framing||"",must:r.must||"",lewdtag:!!r.lewdtag,explicit:!!(r.oexplicit||p.explicit),pair:p}}}

  /* ---------- labels: a short line that tells the scenes of a set apart ---------- */
  const LC={};
  function hookOf(si,vi){const k=si+":"+vi;if(LC[k])return LC[k];const v=variant(si,vi);if(!v)return"";
    const sv=defaultSv(v,-1,"label");const ctx={sv,idv:{},idv2:{},h1:null,h2:null,st1:null,st2:null};
    let t=resolve(String((v.f&&v.f.scene)||(v.f&&v.f.solo)||""),ctx).replace(/\{(partner|lover)\}/gi,"her partner").replace(/\{(his)\}/gi,"his").replace(/\{(he)\}/gi,"he").replace(/\{(him)\}/gi,"him").replace(/\{cock\}/gi,"cock").replace(/\{n\}/g,"");
    let m;
    if((m=/^A headline goes across the top of the image: "([^"]+)"/.exec(t)))t=m[1];
    else if((m=/^The image is split into (?:two|three|four) (?:scenes|panels) (?:in|at|on) ([^.]+)\./.exec(t)))t=cap(m[1]);
    else if((m=/^Setting: ([^.]+)\./.exec(t)))t=cap(m[1].split(",")[0]);
    else if((m=/^(?:In|On|At|Under) ([^,]+),/.exec(t)))t=cap(m[1]);
    else t=t.split(/(?<=[.!?])\s/)[0];
    t=t.replace(/\s+/g," ").trim();if(t.length>72)t=t.slice(0,70).replace(/\s+\S*$/,"")+"…";
    return LC[k]=t}
  function blurbOf(si,vi){const v=variant(si,vi);if(!v)return"";const ctx={sv:defaultSv(v,-1,"label"),idv:{},h1:null,h2:null,st1:null,st2:null};
    let t=resolve(String((v.f&&v.f.scene)||(v.f&&v.f.solo)||""),ctx).replace(/\{(partner|lover)\}/gi,"her partner").replace(/\{his\}/gi,"his").replace(/\{he\}/gi,"he").replace(/\{him\}/gi,"him").replace(/\{cock\}/gi,"cock");
    return t.length>260?t.slice(0,257).replace(/\s+\S*$/,"")+"…":t}
  const explicitOf=(si,vi)=>{const v=variant(si,vi);return!!(v&&v.r&&(v.r.explicit||v.r.oexplicit))||!!(v&&v.fv&&v.fv.explicit&&v.fv.explicit.some(Boolean))};

  /* ---------- loading ---------- */
  function apply(si,vi,opt){
    const t=build(si,vi,opt);if(!t||!window.PAIR||!PAIR.applyScene)return false;
    PAIR.applyScene(t);
    /* the scene's own style line and close-up quality come along */
    const must=t.out.must;if(must)mut(()=>{S.out.must=must},"rxMust");
    return true}
  function loadWith(si,vi,h){
    /* v272: a new character 1 gets the partner the scene is written for her (the studio carries the old pair over otherwise) */
    if(h){const t=tplOf(h+"robes");if(t){const st=stateFromTemplate(t);if(st.out){st.out.pair=null;delete st.out.c1look;delete st.out.c1wear}replaceState(st)}}
    else if(S&&S.out&&S.out.pair){/* keep the characters */}
    const ok=apply(si,vi,h?{h1:h}:{});
    try{setTab("pair");goStep("scene")}catch(e){}
    return ok}
  ACAD.RX={SETS,variant,build,apply,loadWith,hookOf,blurbOf,explicitOf,groupsOf,defaultSv,identOf,girlOfState,count:()=>A.S.reduce((n,s)=>n+(s.n||s.v.length),0),setIndex:l=>SETS.findIndex(s=>s.label===l||s.name===l)};

  /* ---------- the Scene library carries the general scenes, by the Scene Archive's categories ---------- */
  if(window.SCENE_LIBRARY){
    const L0=window.SCENE_LIBRARY;
    const secs=()=>{const RCAT={};(ACAD.RX_CATS||[]).forEach(([c,ls])=>ls.forEach(l=>RCAT[l]=c));const by=new Map();SETS.forEach(s=>{const c="Archive: "+(RCAT[s.name]||"Other");if(!by.has(c))by.set(c,[]);
        for(let vi=0;vi<s.n;vi++)by.get(c).push({v:"rx:"+s.si+":"+vi,label:s.name+(s.n>1?" "+(vi+1):""),sub:hookOf(s.si,vi),explicit:explicitOf(s.si,vi)})});return[...by.entries()]};
    let SC=null;
    window.SCENE_LIBRARY={
      sections(){const ok=Policy.explicitAllowed();SC=SC||secs();
        return L0.sections().concat(SC.map(([name,items])=>({name,items:items.map(it=>({v:it.v,label:it.label,sub:it.sub,dis:it.explicit&&!ok?(Policy.reason()||"Explicit scenes are held back for this design."):null}))})))},
      get:id=>{const m=/^rx:(\d+):(\d+)$/.exec(id||"");if(m){const t=build(+m[1],+m[2]);if(t&&t.out.must)setTimeout(()=>{try{mut(()=>{S.out.must=t.out.must},"rxMust")}catch(e){}},0);return t}return L0.get(id)},
      nameOf:id=>{const m=/^rx:(\d+):(\d+)$/.exec(id||"");if(m){const s=SETS[+m[1]];return s?s.name+(s.n>1?" "+(+m[2]+1):""):""}return L0.nameOf(id)},
      count:()=>L0.count()+ACAD.RX.count()};
  }
})();

/* ---- v233: the Scene builder, shown as "Pre-made sentences" since v235 (a section of the Scene step, tail block after pair216.js and arch233.js).
   Everything the archived scenes are made of is a choice here, so any of them can be made from scratch and any part of one
   can be used in a new one:
   - Start from an archived scene (all 1,382 general scenes), then change its choices: the rotating headlines, lines,
     expressions and settings its girls' versions differed in.
   - Her details: her room, bathroom, outdoor spot, title, what she calls herself, pet name, accent light and name, which the
     archived scenes write in from character 1 ({@room} …). An Academy girl has her own; anyone else can set them here.
   - Building blocks, each writing its sentence and tags: Setting (every place the archive uses, and hers), Layout and style,
     People and audience, Gear and restraints, Fluids and aftermath, Her body and state, Writing and signs, and the Sentence
     library (every sentence of every archived scene, by set).
   - Her pose and expression, character 2's, every scene outfit for either of them, every headline and line of speech, every
     tag, every count line, framing and style line the archive uses, and whether the scene is explicit.
   ACAD.SB.recipeOf / runRecipe take any archived scene apart into these choices and put it back together; the v233 audit
   does that for all of them. ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.RX||!window.PAIR_SCENE||!window.PAIR_ACTS)return;
  const RX=ACAD.RX,PS=window.PAIR_SCENE,PA=window.PAIR_ACTS,SL=window.SCENE_SLOTS;
  const splitTags=s=>String(s||"").split(",").map(x=>x.trim()).filter(Boolean);
  const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
  const uniqPush=(a,xs)=>{xs.forEach(x=>{if(x&&!a.includes(x))a.push(x)});return a};

  /* ---------- hand-written building blocks: [label, sentence, tags, flags] ----------
     flags: x explicit, pen needs a penis, two needs character 2, c1 sets character 1's fields, act adds actions */
  const B={
    layout:{label:"Layout and style",items:[
      ["Two scenes side by side","The image is split into two scenes side by side.","2koma",{}],
      ["Three panels","The image is split into three panels, read left to right.","3koma, comic",{}],
      ["Before and after","On the left she is composed and neatly dressed; on the right, afterwards, she is a flushed, disheveled mess.","before and after, 2koma",{}],
      ["Black outlines, blurry background","Blurry background, detailed foreground outlined in black.","black outline, blurry background",{}],
      ["Cross-section","A cross-section view shows {his} {cock} deep inside her as {he} cums.","cross-section, internal cumshot",{x:1,pen:1,two:1}],
      ["X-ray inset","An x-ray inset shows {his} {cock} pressed deep inside her.","x-ray",{x:1,pen:1,two:1}],
      ["Motion lines","Motion lines show every thrust.","motion lines",{x:1}],
      ["Point of view","The scene is seen from {partner}'s point of view.","pov",{two:1}],
      ["Phone screen frame","The whole image is framed as a phone screen recording, a red REC dot and a timestamp in the corner.","phone screen, recording, viewfinder, timestamp",{}],
      ["Selfie angle","She holds the camera out at arm's length for a selfie.","selfie, holding phone, from above",{}],
      ["Mirror reflection","A mirror behind her shows the scene from another angle.","mirror, reflection",{}],
      ["Lewd sound effects","Lewd sound effects float around them.","sound effects",{x:1}],
      ["Steam and heat","Steam and sweat fill the air.","steam, sweat",{}],
      ["Spotlight","A single spotlight picks her out of the dark.","spotlight, dark background",{}]]},
    people:{label:"People and audience",items:[
      ["Faceless men around her","Faceless men stand around her, only their muscular bodies and hard cocks in view.","multiple boys, faceless male, surrounded, multiple penises",{x:1,pen:1}],
      ["A crowd watching","A crowd of faceless onlookers watches from the background.","audience, crowd, faceless, onlookers",{}],
      ["Onlookers filming","Onlookers hold up their phones to film her.","holding phone, recording, filming, audience",{}],
      ["Camera on a tripod","A camera on a tripod records everything, its red light on.","camera, recording, tripod",{}],
      ["Livestream chat","A livestream overlay with hearts and a scrolling chat floats at the edge of the image.","livestream, chat log, hearts, english text",{}],
      ["Guests ignoring her","Faceless guests keep chatting around them as if nothing is happening.","party, faceless, multiple others, ignoring",{}],
      ["Caught in the doorway","Someone stands frozen in the open doorway, catching them in the act.","caught, doorway, open door, surprised",{}],
      ["Her phone ringing","Her phone lights up beside her with an incoming call from her boyfriend.","phone, incoming call, cheating (relationship)",{}],
      ["Wedding ring","Her wedding ring glints on her hand.","wedding ring, ring",{}],
      ["Framed photo turned down","A framed photo of her and her boyfriend lies face down on the nightstand.","photo (object), picture frame",{}],
      ["Someone in the next room","Through the half-open door, someone in the next room has no idea.","door ajar, cheating (relationship), netorare",{}],
      ["She is made to watch","She watches from the side with tears in her eyes, made to wait her turn, and loving it.","watching, cuckquean, tears, consensual",{}],
      ["Another woman joins","Another woman joins them, kissing her while {partner} takes her.","threesome, ffm threesome, 2girls",{x:1,two:1}],
      ["A second man joins","A second faceless man joins them, so she is taken from both ends.","threesome, mmf threesome, spitroast, faceless male",{x:1,pen:1}]]},
    gear:{label:"Gear and restraints",items:[
      ["Collar and leash","A leather collar is buckled around her throat, its leash held taut.","collar, leash, leash pull",{}],
      ["Collar with a name tag","A collar with a little name tag hangs at her throat.","collar, name tag",{}],
      ["Handcuffs","Her wrists are locked in handcuffs.","handcuffs, bound wrists",{}],
      ["Rope bondage","Red rope binds her in an intricate shibari harness.","shibari, rope, bondage, bound",{}],
      ["Wrists tied to the headboard","Her wrists are tied to the headboard with silk scarves.","bound wrists, arms up, tied to bed, scarf",{}],
      ["Spreader bar","A spreader bar locks her ankles wide apart.","spreader bar, spread legs",{}],
      ["Ball gag","A ball gag stretches her lips, drool running down her chin.","ball gag, gag, drooling",{}],
      ["Bit gag and bridle","A bit gag sits between her teeth, its bridle reins in {partner}'s hand.","bit gag, bridle, reins, pony play",{}],
      ["Panty gag","Her own panties are stuffed in her mouth.","panty gag, gag, improvised gag",{}],
      ["Blindfold","A satin blindfold covers her eyes.","blindfold",{}],
      ["Chastity belt","A locked metal chastity belt sits on her hips.","chastity belt, lock",{}],
      ["Nipple clamps","Jeweled clamps pinch her nipples, linked by a fine chain.","nipple clamps, chain",{x:1}],
      ["Wand vibrator","A buzzing wand vibrator is pressed between her thighs.","wand vibrator, vibrator, sex toy",{x:1}],
      ["Remote vibrator","The wire of a remote vibrator trails from between her thighs.","remote vibrator, vibrator, egg vibrator",{x:1}],
      ["Butt plug","A jeweled plug glints in her ass.","butt plug, jewel butt plug, anal object insertion",{x:1}],
      ["Tail plug","A fluffy tail plug wags behind her.","tail, anal tail, butt plug",{x:1}],
      ["Animal ears","She wears a headband with fake animal ears.","fake animal ears, animal ears",{}],
      ["Wooden stocks","Her head and wrists are locked in a wooden pillory.","pillory, stocks, bound",{}],
      ["Padded bench","She is strapped face-down over a padded black bench.","bondage bench, strapped down, bent over",{}],
      ["Riding crop","A riding crop rests against her reddened skin.","riding crop, spanking",{}],
      ["Milking machine","Clear milking cups on her breasts pump white milk into a big glass jug.","milking machine, lactation, breast pump",{x:1}],
      ["Glory hole wall","A hole in the stall wall lets anonymous cocks through.","glory hole, wall, anonymous",{x:1,pen:1}],
      ["Leather harness","A leather chest harness with metal rings frames her breasts.","harness, o-ring, leather",{}],
      ["Safeword ribbon","A red safeword ribbon is tied around her wrist.","ribbon, wrist ribbon, consensual",{}]]},
    fluids:{label:"Fluids and aftermath",items:[
      ["Facial","Thick cum is splattered across her face.","facial, cum on face",{x:1,pen:1}],
      ["Cum on her tongue","Cum pools on her outstretched tongue.","cum in mouth, cum on tongue, tongue out, open mouth",{x:1,pen:1}],
      ["Cum on her breasts","Cum drips down her breasts.","cum on breasts",{x:1,pen:1}],
      ["Cum in her hair","Strings of cum hang in her hair.","cum on hair",{x:1,pen:1}],
      ["Bukkake","She is drenched in cum from head to chest.","bukkake, cum on body, cum on face, excessive cum",{x:1,pen:1}],
      ["Creampie dripping","Cum drips out of her pussy.","cum in pussy, cum drip, creampie",{x:1,pen:1}],
      ["Cum overflowing","Cum overflows from her with every thrust.","cum overflow, excessive cum",{x:1,pen:1}],
      ["Cum on her thighs","Thick cum runs down her inner thighs.","cum on thighs, cum drip",{x:1,pen:1}],
      ["Cum in a glass","She holds a glass under her chin, already half full of cum.","cum in container, glass, holding glass",{x:1,pen:1}],
      ["Cum on her food","Her plate of food is glazed with cum, and she eats it happily.","cum on food, eating, plate",{x:1,pen:1}],
      ["Spit","A string of spit links her open mouth and {partner}'s.","spit, saliva, saliva trail",{x:1,two:1}],
      ["Drooling","She drools helplessly.","drooling, saliva",{}],
      ["Tears","Happy tears run down her flushed cheeks.","tears, crying with eyes open",{}],
      ["Running mascara","Her mascara runs in black streaks.","running mascara, makeup run, smeared makeup",{}],
      ["Smeared lipstick","Her lipstick is smeared across her mouth.","smeared lipstick",{}],
      ["Sweat","Her skin glistens with sweat.","sweat, shiny skin, wet",{}],
      ["Squirting","She squirts all over the sheets.","squirting, female ejaculation, pussy juice",{x:1}],
      ["Dripping wet","Pussy juice drips down her thighs.","pussy juice, pussy juice trail, dripping",{x:1}],
      ["Milk spraying","Milk sprays from her nipples.","lactation, breast milk, milk spray",{x:1}],
      ["Golden shower","She kneels under a warm golden stream, eyes closed and blissful, exactly as she asked.","peeing, urine, golden shower, consensual",{x:1}],
      ["Wet panties","Her panties are soaked through.","wet panties, pussy juice stain",{x:1}],
      ["Used condoms","Used, knotted condoms hang from her garter like trophies.","used condom, condom, condom on garter",{x:1,pen:1}],
      ["Spank marks","Red handprints glow on her ass.","handprint, spanked, red butt",{}],
      ["Hickeys","Hickeys and love bites dot her neck and breasts.","hickey, bite mark",{}],
      ["Afterglow","Afterwards she lies trembling, dazed and glowing.","afterglow, trembling, after sex, lying",{x:1}]]},
    state:{label:"Her body and state",items:[
      ["Heavily aroused","She is heavily aroused: flushed, sweat-glistening, wet and trembling.","blush, sweat, aroused, trembling",{c1:{blushStyle:"heavy aroused blush",skinFinish:"wet, sweat-glistening skin",lipFinish:"wet glossy lips",nippleType:"hard and flushed with arousal",vaginaType:"flushed, swollen, and dripping wet with arousal"}}],
      ["Heart-shaped pupils","Her pupils are hearts.","heart-shaped pupils",{c1:{pupilStyle:"heart pupils"}}],
      ["Ahegao","She makes a blissful, cross-eyed ahegao with her tongue out.","ahegao, crossed eyes, tongue out, rolling eyes",{x:1}],
      ["Blank, blissful stare","She stares blankly, blissed out and empty-eyed.","empty eyes, blank stare, drooling",{}],
      ["Trembling","Her whole body trembles.","trembling",{}],
      ["Huge, heavy breasts","Her breasts are enormous, heavy and swollen.","huge breasts, hanging breasts",{c1:{bustSize:"enormous, heavy, swollen breasts"}}],
      ["Lactating","Her swollen nipples leak milk.","lactation, breast milk",{x:1,c1:{nippleType:"puffy, swollen, and leaking milk"}}],
      ["Pregnant","Her belly is round with pregnancy.","pregnant, big belly",{}],
      ["Heavily pregnant","Her belly is huge and full, heavily pregnant.","pregnant, huge belly, ready to pop",{}],
      ["Womb tattoo","A glowing heart-shaped womb tattoo marks her lower belly.","womb tattoo, pubic tattoo, glowing tattoo",{}],
      ["Futanari","She has a thick, veiny, hard futanari penis and testicles above her pussy.","futanari, futa, erection, large penis, testicles",{x:1}],
      ["Bimbo makeover","She has been made over into a bimbo: plumped lips, heavy makeup, a vacant giggle.","bimbo, thick lips, heavy makeup, airhead",{}],
      ["Mind broken","Her eyes are glazed and empty, her mind blissfully broken.","mind break, empty eyes, ahegao",{x:1}],
      ["Completely nude","She is completely nude.","completely nude, nude",{x:1}],
      ["Clothes pushed aside","Her clothes are pushed aside and pulled down, nothing quite off.","clothes pull, clothing aside, partially undressed",{}]]},
    writing:{label:"Writing and signs",ask:true,items:[
      ["Words written on her body","Words are written all over her body in black marker: \"{w}\".","body writing, english text, marker",{}],
      ["Writing on her forehead","\"{w}\" is written across her forehead.","forehead writing, body writing, english text",{}],
      ["Tally marks on her thigh","Tally marks run down her thigh in marker, under the words \"{w}\".","tally, body writing, english text",{}],
      ["A sign around her neck","A cardboard sign hangs around her neck: \"{w}\".","sign, sign around neck, english text",{}],
      ["A sign on her back","A sign taped to her back reads \"{w}\".","sign, english text, from behind",{}],
      ["A price tag","A price tag dangles from her collar: \"{w}\".","price tag, english text",{}],
      ["A name tag","Her name tag reads \"{w}\".","name tag, english text",{}],
      ["A tattoo","A fresh tattoo on her lower back reads \"{w}\".","tattoo, lower back tattoo, english text",{}],
      ["A contract","A signed contract lies beside her: \"{w}\".","contract, paper, english text",{}],
      ["Graffiti on the wall","Lipstick graffiti on the wall reads \"{w}\".","graffiti, wall, english text",{}],
      ["A label on the glass","A label on the glass reads \"{w}\".","label, glass, english text",{}]]}};
  const WORDS=["FREE USE","CUM DUMP","PROPERTY OF {@NAME!}","RATE ME 1-10","GOOD GIRL","SOLD","TABLE","100% ADDICTED","USE ME","LOADS: 12"];

  /* ---------- the archive, gathered once ---------- */
  let H=null;
  const keyOf=s=>s.trim();
  function harvest(){
    if(H)return H;
    const t0=performance.now();
    H={sents:new Map(),tags:new Map(),settings:new Map(),heads:new Set(),lines:new Set(),words:new Set(),c1:new Map(),pc:new Map(),acts:new Set(),
      outfits:new Map(),outfits2:new Map(),counts:new Set(),framings:new Set(),musts:new Set()};
    const addM=(m,k,v)=>{if(!m.has(k))m.set(k,new Set());m.get(k).add(v)};
    RX.SETS.forEach(s=>{for(let vi=0;vi<s.n;vi++){const v=RX.variant(s.si,vi);const nm=Math.max(1,(v.g||[]).length);
      for(let mi=0;mi<nm;mi++){
        const sv={};(v.sl||[]).forEach(([k,vals],i)=>{sv[i+1]=vals[mi]});
        const fv=k=>v.fv&&k in v.fv?v.fv[k][mi]:v.f?v.f[k]:undefined;
        const R=x=>typeof x==="string"?x.replace(/\{@s(\d+)\}/g,(m,n)=>sv[n]==null?"":sv[n]):x;
        ["scene","solo"].forEach(k=>{const t=R(fv(k));if(!t)return;const sp=PS.split(t);
          sp.sents.forEach(x=>{addM(H.sents,s.name,keyOf(x));let m;
            if((m=/^Setting: ([^.]+?)\.?$/.exec(x)))H.settings.set(m[1],(H.settings.get(m[1])||0)+1);
            else if((m=/^The image is split into (?:two|three|four) (?:scenes|panels) (in|at|on) ([^.]+)\.$/.exec(x)))H.settings.set(m[2],(H.settings.get(m[2])||0)+1);
            const q=/headline[^"]*"([^"]+)"/i.exec(x);if(q)H.heads.add(q[1]);
            const l=/(?:speech bubble|bubble)[^"]*"([^"]+)"|"([^"]+)"[^"]*(?:speech bubble|bubble)/i.exec(x);if(l&&!q)H.lines.add(l[1]||l[2]);
            const w=/(?:sign|reads|written|writing|label|tag|tattoo)[^"]*"([^"]+)"/i.exec(x);if(w&&!q&&!l)H.words.add(w[1])});
          sp.tags.forEach(t2=>H.tags.set(t2,(H.tags.get(t2)||0)+1))});
        (v.sl||[]).forEach(([k,vals])=>{const x=vals[mi];if(!x)return;if(k==="setting")H.settings.set(x.replace(/^(In|On|At|Under) /,""),(H.settings.get(x)||0)+1);if(k==="headline"||k==="title")H.heads.add(x);if(k==="line")H.lines.add(x)});
        Object.keys(v.f||{}).concat(Object.keys(v.fv||{})).forEach(k=>{const m=/^(c1|pc)\.(\w+)$/.exec(k);if(!m)return;const x=R(fv(k));if(typeof x==="string"&&x)addM(m[1]==="c1"?H.c1:H.pc,m[2],x)});
        Object.keys(v.r||{}).forEach(k=>{const m=/^(c1|pc)\.(\w+)$/.exec(k);if(m&&typeof v.r[k]==="string")addM(m[1]==="c1"?H.c1:H.pc,m[2],v.r[k])});
        PA.parse({act:R(fv("act")),dir:(v.r&&v.r.dir)||(v.fv&&v.fv.dir&&v.fv.dir[mi])||"mutual"}).forEach(a=>H.acts.add(a.t));
        ["w1","w2"].forEach(k=>{const x=fv(k);if(typeof x!=="string"||x==="null"||!x)return;let o;try{o=JSON.parse(R(x))}catch(e){return}
          const items=k==="w1"?o.f:(o.m&&Object.keys(o.m).length?o.m:o.f);if(!items||!Object.keys(items).length)return;
          const key=JSON.stringify(o);(k==="w1"?H.outfits:H.outfits2).set(key,{o,set:s.name})});
        ["count","soloCount","ctags"].forEach(k=>{const x=R(fv(k));if(x)H.counts.add(k+"|"+x)});
        const r=Object.assign({},v.r||{});Object.entries(v.fv||{}).forEach(([k,vals])=>{if(!(k in (v.f||{})))r[k]=vals[mi]});
        if(r.framing)H.framings.add(r.framing);if(r.must)H.musts.add(r.must);
      }}});
    H.ms=Math.round(performance.now()-t0);
    return H}

  /* ---------- editing the scene ---------- */
  const P=()=>S&&S.out&&S.out.pair;
  /* with no character 2 the scene is the solo version (as the Scene editor shows it) */
  const keyNow=p=>!p.id&&!p.gm?"solo":"scene";
  function ensurePair(){if(!S.out.pair)S.out.pair={id:"",solo:"",scene:"",act:"",dir:"mutual",compact:false,fit:true}}
  let BATCH=false;
  const M=(fn,key)=>BATCH?fn():mut(fn,key);
  const edit=(fn,key)=>M(()=>{ensurePair();fn(S.out.pair)},key||"sbEdit");
  const HEADRX=/^A (?:big, bold banner )?headline goes across/;
  /* a single tag after the last sentence reads as part of it to the editor; the builder keeps it a tag */
  const splitX=t=>{const sp=PS.split(t);if(!sp.tags.length&&sp.sents.length){const last=sp.sents[sp.sents.length-1];const m=/^([\s\S]*[.!?"”♡])\s+([a-z0-9][^.!?"”♡]*)$/.exec(last);
    if(m&&!/[.!?]/.test(m[2])){sp.sents[sp.sents.length-1]=m[1];sp.tags=[m[2].trim()]}
    else if(sp.sents.length===1&&!/[.!?"”♡]/.test(last)){sp.tags=splitTags(last);sp.sents=[]}}return sp};
  function addSent(p,sent,where){const k=keyNow(p),sp=splitX(p[k]||"");if(sp.sents.some(x=>x.trim()===sent.trim()))return;
    if(where==="first"){let i=0;while(i<sp.sents.length&&HEADRX.test(sp.sents[i]))i++;sp.sents.splice(i,0,sent)}else sp.sents.push(sent);p[k]=PS.join(sp.sents,sp.tags)}
  function addTags(p,tags){const k=keyNow(p),sp=splitX(p[k]||"");uniqPush(sp.tags,splitTags(tags));p[k]=PS.join(sp.sents,sp.tags)}
  function dropSent(p,sent){const k=keyNow(p),sp=splitX(p[k]||"");sp.sents=sp.sents.filter(x=>x.trim()!==sent.trim());p[k]=PS.join(sp.sents,sp.tags)}
  function dropTags(p,tags){const k=keyNow(p),sp=splitX(p[k]||"");const d=new Set(splitTags(tags));sp.tags=sp.tags.filter(t=>!d.has(t));p[k]=PS.join(sp.sents,sp.tags)}
  const allowX=()=>Policy.explicitAllowed();
  function flags(p,f){if(!f)return;if(f.x){p.explicit=true;if(allowX()){S.out.explicit=true;S.out.lewdtag=true}}if(f.pen)p.penis=true;
    if(f.c1&&!isMale())Object.entries(f.c1).forEach(([k,v])=>{S.c[k]=v})}
  function addBlock(cat,it,words){const [label,sent0,tags,f]=it;
    if(f&&f.x&&!allowX()){toast(Policy.reason()||"Explicit parts are held back for this design.");return}
    const sent=sent0.replace(/\{w\}/g,String(words||WORDS[0]).replace(/"/g,""));
    edit(p=>{const first=cat==="layout"&&/^The image is split|^On the left/.test(sent);addSent(p,sent,first?"first":"");addTags(p,tags);flags(p,f);
      (p.sbAdded=p.sbAdded||[]).push({c:cat,l:label,s:sent,t:tags})},"sbBlock");
    if(f&&f.two){const p=P();if(p&&!p.id&&!p.gm)toast(`“${label}” is written for two. Pick a character 2, or it reads as “someone”.`)}
    else toast(`Added: ${label}.`)}
  function removeBlock(i){edit(p=>{const a=p.sbAdded||[],b=a[i];if(!b)return;a.splice(i,1);dropSent(p,b.s);
    const keep=new Set(a.flatMap(x=>splitTags(x.t)));dropTags(p,splitTags(b.t).filter(t=>!keep.has(t)).join(", "));if(!a.length)delete p.sbAdded},"sbDrop")}
  function setSetting(place){edit(p=>{const k=keyNow(p),sp=splitX(p[k]||"");const s="Setting: "+String(place).replace(/\.$/,"")+".";
    const i=sp.sents.findIndex(x=>/^Setting: /.test(x));if(i>=0)sp.sents[i]=s;else{let j=0;while(j<sp.sents.length&&HEADRX.test(sp.sents[j]))j++;sp.sents.splice(j,0,s)}p[k]=PS.join(sp.sents,sp.tags)},"sbSetting")}
  function addText(kind,t,st){edit(p=>{const K={head:"top",speech:"hearts",thought:"cloud",narr:"topc",sfx:"lewd"};
    p.texts=(p.texts||[]).concat([{k:kind,st:st||K[kind]||"",who:kind==="speech"||kind==="thought"?"c1":"",t}]);PS.syncTexts(p)},"sbText")}
  const setC1=(k,v)=>{if(isMale()){toast("Her pose and expression apply to a woman as character 1.");return}M(()=>{S.c[k]=v},"sbC1")};
  const setPc=(k,v)=>edit(p=>{p.pc=Object.assign({},p.pc||{},{[k]:v})},"sbPc");
  function setOutfit(o,who){if(who===2){edit(p=>{p.w2=JSON.parse(JSON.stringify(o));p.outfit="scene"},"sbW2");return}
    edit(p=>{p.w1=JSON.parse(JSON.stringify(o));const so=window.PAIR&&PAIR.sceneOutfit?PAIR.sceneOutfit(o,isMale(),S):null;if(so){so.name=so.name||o.name||"Scene outfit";S.outfits.push(so);S.cur=S.outfits.length-1}},"sbW1")}

  /* ---------- the panel ---------- */
  const SEC=h("section",{class:"scsec sbsec",id:"sceneBuilder"});
  const status=h("p",{class:"sbstatus"});
  const choices=h("div",{class:"sbchoices"});
  const idbox=h("div",{class:"sbid"});
  const added=h("div",{class:"sbadded"});
  const pop=(btn,cfg)=>openPop(btn,cfg);
  function popList(btn,title,items,onPick,opts){opts=opts||{};
    pop(btn,{title,searchPlaceholder:opts.ph||"Search",sections:items,onPick,custom:opts.custom||null})}
  const fold=(label,...kids)=>h("details",{class:"sbfold"},h("summary",{text:label}),...kids);
  const button=(label,fn,title)=>h("button",{type:"button",class:"btn sm sbbtn",title:title||null,onclick:e=>fn(e.currentTarget)},label);
  const XOK=()=>allowX();
  const dis=f=>f&&f.x&&!XOK()?(Policy.reason()||"Explicit parts are held back for this design."):null;

  /* start from the archive */
  function openArchive(btn){
    if(ACAD.pickScene)return ACAD.pickScene(btn,{archiveOnly:true,title:"Start from an archived scene",onPick:k=>{const m=/^rx:(\d+):(\d+)$/.exec(k);if(!m)return;RX.apply(+m[1],+m[2]);toast(`Started from “${RX.SETS[+m[1]].name}”. Its choices are at the top of Pre-made sentences.`)}});
    const cats=new Map();const RC={};(ACAD.RX_CATS||[]).forEach(([c,ls])=>ls.forEach(l=>RC[l]=c));
    RX.SETS.forEach(s=>{const c=RC[s.name]||"Other";if(!cats.has(c))cats.set(c,[]);for(let vi=0;vi<s.n;vi++)cats.get(c).push({v:s.si+":"+vi,label:s.name+(s.n>1?" "+(vi+1):""),sub:RX.hookOf(s.si,vi),dis:RX.explicitOf(s.si,vi)&&!XOK()?(Policy.reason()||"Explicit scenes are held back for this design."):null})});
    popList(btn,"Start from an archived scene",[...cats.entries()].map(([name,items])=>({name,items})),k=>{const [si,vi]=k.split(":").map(Number);RX.apply(si,vi);toast(`Started from “${RX.SETS[si].name}”. Its choices are at the top of Pre-made sentences.`)},{ph:"Search the archive"})}
  function restore(){const p=P();if(!p||!p.arch)return;const keep={id:p.id,gm:p.gm};const t=RX.build(p.arch.s,p.arch.v,{sv:p.sv,idv:p.idv,partner:keep});if(!t)return;
    PAIR.applyScene(t);toast("The scene's original wording is back, with your choices.")}
  function fromScratch(){mut(()=>{const p=S.out.pair;S.out.pair={id:p&&p.id||"",gm:p&&!p.id?p.gm:undefined,solo:"",scene:"",act:"",dir:"mutual",compact:p?!!p.compact:false,fit:p?p.fit!==false:true};if(!S.out.pair.gm)delete S.out.pair.gm},"sbScratch");
    toast("A blank scene: write it in the Scene section, or add pre-made sentences here.")}
  /* a choice: one of the original versions, or your own words */
  function renderChoices(p){choices.textContent="";
    if(!p||!p.arch){choices.hidden=true;return}choices.hidden=false;
    const v=RX.variant(p.arch.s,p.arch.v);if(!v)return;const G=RX.groupsOf(v);const s=RX.SETS[p.arch.s];
    status.textContent=`From the archive: ${s.name}${s.n>1?" "+(p.arch.v+1):""}.`;
    if(!G.length){choices.append(h("p",{class:"muted small",text:"This scene has no choices: every girl's version was the same, apart from her own details below."}));return}
    const ctx=SL.ctxNow(p);
    G.forEach(g=>{const cur=g.ns.map(n=>p.sv&&p.sv[n]);const sel=h("select",{"aria-label":g.label});
      g.opts.forEach((o,i)=>{const lab=o.tup.map(x=>SL.resolve(x,Object.assign({},ctx,{sv:{}}))).join(" · ");sel.append(h("option",{value:String(i),text:lab.length>110?lab.slice(0,108)+"…":lab}))});
      const idx=g.opts.findIndex(o=>o.tup.every((x,j)=>x===cur[j]));
      if(idx<0)sel.append(h("option",{value:"own",text:"Your own: "+cur.join(" · ")}));sel.value=idx<0?"own":String(idx);
      sel.addEventListener("change",()=>{const i=+sel.value;if(isNaN(i))return;const o=g.opts[i];const sv=Object.assign({},p.sv||{});g.ns.forEach((n,j)=>{sv[n]=o.tup[j]});applyChoice(sv)});
      const own=g.ns.length===1?h("input",{type:"text",placeholder:"Or your own words","aria-label":g.label+": your own words",onchange:e=>{const t=e.target.value.trim();if(!t)return;const sv=Object.assign({},p.sv||{});sv[g.ns[0]]=t;applyChoice(sv);e.target.value=""}}):null;
      choices.append(h("div",{class:"sbchoice"},h("label",{class:"sclab",text:g.label+(g.opts.length>1?" ("+g.opts.length+")":"")}),sel,own))})}
  function applyChoice(sv){const p=P();if(!p||!p.arch)return;
    const t=RX.build(p.arch.s,p.arch.v,{sv,idv:p.idv,partner:{id:p.id,gm:p.gm}});const q=t&&t.out.pair;
    const v=RX.variant(p.arch.s,p.arch.v);
    mut(()=>{const pp=S.out.pair;pp.sv=sv;if(q.texts&&pp.texts){pp.texts=q.texts;PS.syncTexts(pp)}
      /* fields that came from a choice (her expression …) follow it */
      const slotted=k=>{const raw=(v.f||{})["c1."+k];return typeof raw==="string"&&/\{@s\d+\}/.test(raw)};
      if(q.c1&&!isMale())Object.entries(q.c1).forEach(([k,x])=>{if(slotted(k))S.c[k]=x});
      if(q.pc)Object.entries(q.pc).forEach(([k,x])=>{const raw=(v.f||{})["pc."+k];if(typeof raw==="string"&&/\{@s\d+\}/.test(raw))pp.pc=Object.assign({},pp.pc||{},{[k]:x})})},"sbChoice")}
  /* her details */
  function renderId(p){idbox.textContent="";const ctx=SL.ctxNow(p||{});const id1=SL.identOf(ctx.h1);
    SL.IDFIELDS.forEach(([f,label,ex])=>{const auto=f==="name"?(id1&&id1.name)||"":(id1&&id1[f])||SL.FALLBACK[f]||"";
      const inp=h("input",{type:"text",placeholder:auto||ex,"aria-label":label});inp.value=(p&&p.idv&&p.idv[f])||"";
      inp.addEventListener("change",()=>edit(q=>{q.idv=Object.assign({},q.idv||{});const t=inp.value.trim();if(t)q.idv[f]=t;else delete q.idv[f]},"sbId"));
      const ins=h("button",{type:"button",class:"btn sm",title:"Write it into the scene",text:"+",onclick:()=>{const tok="{@"+f+"}";
        if(f==="room"||f==="bath"||f==="out")setSetting(tok);else edit(q=>addSent(q,{pride:"She is {@pride}.",role:"She calls herself {@role}.",pet:"Her pet name is {@pet}.",acc:"The room is lit with {@acc}.",name:"Her name is {@name}."}[f]||tok),"sbIdIns")}});
      idbox.append(h("label",{class:"sbidrow"},h("span",{text:label}),inp,ins))});
    idbox.append(h("p",{class:"muted small",text:(ctx.h1?"Filled in from "+ENC_HN(ctx.h1)+" unless you change them.":"Character 1 is not an Academy girl, so these use the defaults shown unless you set them.")+" Archived scenes write them in wherever they named a girl's own room, title or pet name."}))}
  const ENC_HN=h0=>(ACAD.HNAME&&ACAD.HNAME[h0])||cap(h0);
  /* building blocks */
  function blockPop(btn,cat){const C=B[cat],Hv=harvest();
    const own=C.items.map((it,i)=>({v:"b:"+i,label:it[0],sub:it[1].replace(/\{w\}/g,"…"),dis:dis(it[3])}));
    const tagItems=tagsFor(cat).map(t=>({v:"t:"+t,label:t,sub:"tag, "+Hv.tags.get(t)+" archived scenes"}));
    popList(btn,C.label,[{name:"Building blocks",items:own}].concat(tagItems.length?[{name:"Tags from the archive",items:tagItems}]:[]),k=>{
      if(k.startsWith("t:")){edit(p=>addTags(p,k.slice(2)),"sbTag");return}
      const it=C.items[+k.slice(2)];if(C.ask){wordsPop(btn,w=>addBlock(cat,it,w))}else addBlock(cat,it)})}
  function wordsPop(btn,use){const Hv=harvest();const items=WORDS.concat([...Hv.words].slice(0,600)).map(w=>({v:w,label:w}));
    popList(btn,"The words",[{name:"Words",items}],w=>use(w),{custom:{placeholder:"Type the words",use:t=>use(t)}})}
  function settingPop(btn){const Hv=harvest();const id=SL.ctxNow(P()||{});
    const mine=[["{@room}","Her room"],["{@bath}","Her bathroom"],["{@out}","Her outdoor spot"]].map(([v,l])=>({v,label:l,sub:SL.resolve(v,id)}));
    const arch=[...Hv.settings.entries()].sort((a,b)=>b[1]-a[1]).map(([v])=>({v,label:SL.resolve(v,id),sub:/\{@/.test(v)?"her own":""}));
    let lib=[];try{lib=(window.SETTING_LIBRARY&&SETTING_LIBRARY.sections?SETTING_LIBRARY.sections():[])}catch(e){}
    popList(btn,"Setting",[{name:"Hers",items:mine},{name:"Every place in the archive",items:arch}].concat(lib),v=>setSetting(String(v).replace(/^a setting /,"")),{ph:"Search places",custom:{placeholder:"Or describe a place",use:t=>setSetting(t)}})}
  let libCat="";
  function libraryPop(btn){const Hv=harvest();const RC={};(ACAD.RX_CATS||[]).forEach(([c,ls])=>ls.forEach(l=>RC[l]=c));
    const secs=[];Hv.sents.forEach((set,name)=>{if(libCat&&(RC[name]||"Other")!==libCat)return;const items=[...set].filter(x=>!/^Setting: /.test(x)).map(x=>({v:x,label:x.length>140?x.slice(0,138)+"…":x}));if(items.length)secs.push({name,items})});
    popList(btn,"Sentence library"+(libCat?": "+libCat:""),secs,x=>edit(p=>{addSent(p,x);if(/\{(partner|his|he|him|cock)\}/i.test(x)&&!p.id&&!p.gm)toast("That sentence is written for two; pick a character 2 or it reads as “someone”.")},"sbSent"),{ph:"Search every archived sentence"})}
  function poseExprPop(btn,who){const Hv=harvest(),M=who===2?Hv.pc:Hv.c1;
    const sec=(k,l)=>({name:l,items:[...(M.get(k)||[])].sort().map(x=>({v:k+"|"+x,label:x}))});
    popList(btn,who===2?"Character 2's pose and expression":"Her pose and expression",[sec("posture","Pose"),sec("expression","Expression")],k=>{const i=k.indexOf("|");(who===2?setPc:setC1)(k.slice(0,i),k.slice(i+1))},
      {custom:{placeholder:"Or describe her pose",use:t=>(who===2?setPc:setC1)("posture",t)}})}
  const C1LAB={blushStyle:"Blush",skinFinish:"Skin",lipFinish:"Lips",nippleType:"Nipples",vaginaType:"Pussy",bodyMarkings:"On her body",pupilStyle:"Pupils",bustSize:"Breasts",makeup:"Makeup",hairStyle:"Hair",eyeShape:"Eyes",impression:"Impression"};
  function statePop(btn){const Hv=harvest();const secs=[{name:"Building blocks",items:B.state.items.map((it,i)=>({v:"b:"+i,label:it[0],sub:it[1],dis:dis(it[3])}))}];
    [...Hv.c1.keys()].filter(k=>k!=="posture"&&k!=="expression").sort().forEach(k=>secs.push({name:C1LAB[k]||cap(k.replace(/([A-Z])/g," $1").toLowerCase()),items:[...Hv.c1.get(k)].sort().map(x=>({v:"c:"+k+"|"+x,label:x}))}));
    const tagItems=tagsFor("state").map(t=>({v:"t:"+t,label:t,sub:"tag"}));if(tagItems.length)secs.push({name:"Tags from the archive",items:tagItems});
    popList(btn,"Her body and state",secs,k=>{if(k.startsWith("b:")){addBlock("state",B.state.items[+k.slice(2)]);return}if(k.startsWith("t:")){edit(p=>addTags(p,k.slice(2)),"sbTag");return}
      const i=k.indexOf("|");setC1(k.slice(2,i),k.slice(i+1))})}
  function outfitPop(btn,who){const Hv=harvest(),M=who===2?Hv.outfits2:Hv.outfits;const by=new Map();
    M.forEach(({o,set},key)=>{if(!by.has(set))by.set(set,[]);const items=who===2?(o.m&&Object.keys(o.m).length?o.m:o.f):o.f;
      by.get(set).push({v:key,label:o.name||"Scene outfit",sub:Object.values(items||{}).map(a=>String(a[0]).replace(/\{c2?\}\s*/g,"")).join(", ").slice(0,140)})});
    popList(btn,who===2?"Character 2's scene outfit":"Her scene outfit",[...by.entries()].map(([name,items])=>({name,items})),key=>{const e=M.get(key);if(e)setOutfit(e.o,who)},{ph:"Search outfits"})}
  function textPop(btn,kind){const Hv=harvest();const src=kind==="head"?Hv.heads:Hv.lines;const id=SL.ctxNow(P()||{});
    popList(btn,kind==="head"?"Headline":"Her line",[{name:"From the archive",items:[...src].map(x=>({v:x,label:SL.resolve(x,id)}))}],x=>addText(kind,SL.resolve(x,id)),
      {ph:"Search",custom:{placeholder:kind==="head"?"Or write a headline":"Or write her line",use:t=>addText(kind,t)}})}
  function tagPop(btn){const Hv=harvest();const secs=Object.entries(TAGCATS()).map(([name,list])=>({name,items:list.map(t=>({v:t,label:t,sub:Hv.tags.get(t)+" scenes"}))}));
    popList(btn,"Tags",secs,t=>edit(p=>addTags(p,t),"sbTag"),{ph:"Search every archived tag",custom:{placeholder:"Or type tags, comma separated",use:t=>edit(p=>addTags(p,t),"sbTag")}})}
  function lookPop(btn){const Hv=harvest();
    const secs=[{name:"Who is in it (count line)",items:[...Hv.counts].sort().map(x=>{const i=x.indexOf("|");return{v:"n:"+x,label:x.slice(i+1),sub:{count:"with character 2",soloCount:"no character 2",ctags:"added to the count"}[x.slice(0,i)]}})},
      {name:"Framing",items:[...Hv.framings].map(x=>({v:"f:"+x,label:x}))},{name:"Style line",items:[...Hv.musts].map(x=>({v:"m:"+x,label:x.length>120?x.slice(0,118)+"…":x}))},
      {name:"Look",items:[{v:"l:anime",label:"Anime"},{v:"l:real",label:"Photoreal close-up"}]},
      {name:"Explicit",items:[{v:"x:1",label:"This scene is explicit",dis:XOK()?null:(Policy.reason()||"Explicit scenes are held back for this design.")},{v:"x:0",label:"Not explicit"},{v:"p:1",label:"The act needs a penis (a woman as character 2 becomes a futanari)"},{v:"p:0",label:"No penis needed"}]}];
    popList(btn,"Count, framing and look",secs,k=>{const [a,...r]=k.split(":");const v=r.join(":");
      if(a==="n"){const i=v.indexOf("|");setLook({[v.slice(0,i)]:v.slice(i+1)})}
      else if(a==="f")mut(()=>{S.out.framing=v},"sbFraming");else if(a==="m")mut(()=>{S.out.must=v},"sbMust");
      else if(a==="l")setLook(v==="real"?{ultra:true,qStyle:"real"}:{ultra:false,qStyle:""});
      else if(a==="x")setLook({explicit:v==="1"});else if(a==="p")setLook({penis:v==="1"})})}
  function setLook(o){if(o.explicit&&!XOK()){toast(Policy.reason()||"Explicit scenes are held back for this design.");return}
    edit(p=>{Object.entries(o).forEach(([k,v])=>{if(v===""||v===false&&k!=="explicit"&&k!=="penis")delete p[k];else p[k]=v})},"sbLook");
    if(o.explicit)mut(()=>{S.out.explicit=true;S.out.lewdtag=true},"sbLookX")}

  /* tags, by kind */
  let TC=null;
  const TAGRULES=[["layout",/koma|panel|comic|split|cross-section|x-ray|pov|motion lines|black outline|blurry background|before and after|viewfinder|screen|recording|timestamp|selfie|mirror|reflection|sound effects|spotlight|from (above|below|behind|side)|close-up|upper body|full body|portrait|depth of field|bokeh|realistic|photo/],
    ["people",/\d+(girls?|boys?)|multiple|faceless|audience|crowd|onlooker|party|caught|doorway|watching|cuck|threesome|gangbang|group|hetero|yuri|couple|stranger|husband|boyfriend|wife|bride|groom|netorare|ntr|cheating|infidelity|affair|filming|livestream|phone/],
    ["gear",/collar|leash|cuff|rope|shibari|bound|tied|spreader|gag|blindfold|chastity|clamp|vibrator|plug|tail|pillory|stocks|bench|crop|paddle|harness|bridle|reins|bit |machine|glory hole|sex toy|dildo|strap-on|chain|ribbon|lock/],
    ["fluids",/cum|facial|bukkake|creampie|spit|saliva|drool|tears|crying|mascara|lipstick|sweat|squirt|juice|lactation|milk|pee|urine|golden|wet|condom|handprint|spank|hickey|bite mark|afterglow|messy|sticky|dripping|overflow/],
    ["state",/blush|pupils|ahegao|eyes|tongue|trembl|breasts|pregnan|belly|womb|futa|penis|testicles|bimbo|mind break|nude|naked|topless|bottomless|undress|aroused|horny|moan|smile|smirk|grin|pout|expression|glare|angry|embarrass|shy|smug|crying/],
    ["writing",/text|writing|sign|tag|tally|tattoo|graffiti|label|contract|speech bubble|thought bubble|headline|caption|heart|spoken/]];
  function TAGCATS(){if(TC)return TC;const Hv=harvest();TC={};const NM={layout:"Layout and style",people:"People and audience",gear:"Gear and restraints",fluids:"Fluids and aftermath",state:"Her body and state",writing:"Writing, speech and signs",acts:"Acts and positions",place:"Places, props and everything else"};
    const POSX=/sex|vaginal|anal|oral|fellatio|cunnilingus|paizuri|handjob|footjob|missionary|cowgirl|doggy|press|prone|spoon|lotus|standing|69|sixty|scissor|tribbing|grind|kiss|hug|carry|fingering|masturbat|riding|straddl|on back|on stomach|all fours|kneeling|bent over|legs|spread|lying|sitting|position/;
    [...Hv.tags.keys()].sort((a,b)=>(Hv.tags.get(b)-Hv.tags.get(a))||a.localeCompare(b)).forEach(t=>{const r=TAGRULES.find(([,rx])=>rx.test(t));const k=r?r[0]:POSX.test(t)?"acts":"place";(TC[NM[k]]=TC[NM[k]]||[]).push(t)});
    const ord=Object.values(NM);const o={};ord.forEach(k=>{if(TC[k])o[k]=TC[k]});return TC=o}
  const CATNAME={layout:"Layout and style",people:"People and audience",gear:"Gear and restraints",fluids:"Fluids and aftermath",state:"Her body and state",writing:"Writing, speech and signs"};
  const tagsFor=cat=>(TAGCATS()[CATNAME[cat]]||[]).slice(0,400);

  /* the archive's actions in the action boxes' suggestions */
  function feedActs(){const dl=document.getElementById("pairActList");if(!dl||dl.dataset.sb)return;const Hv=harvest();const have=new Set([...dl.querySelectorAll("option")].map(o=>o.value));
    [...Hv.acts].sort().forEach(a=>{if(!have.has(a))dl.append(h("option",{value:a}))});dl.dataset.sb="1"}
  /* the archive's tags in the scene-tag box's suggestions */
  function feedTags(){let dl=document.getElementById("sbTagList");if(!dl){dl=h("datalist",{id:"sbTagList"});document.body.append(dl)}if(dl.dataset.done)return;
    const Hv=harvest();[...Hv.tags.keys()].sort().forEach(t=>dl.append(h("option",{value:t})));dl.dataset.done="1";
    const inp=document.getElementById("pairSceneTagAdd");if(inp)inp.setAttribute("list","sbTagList")}

  const libSel=h("select",{"aria-label":"Sentence library category",onchange:e=>{libCat=e.target.value}},h("option",{value:"",text:"Every set"}));
  const grid=h("div",{class:"sbgrid"},
    h("div",{class:"sbcol"},h("h4",{text:"Where and how"}),
      button("Setting…",settingPop,"Every place the archive uses, and hers"),button("Layout and style…",b=>blockPop(b,"layout")),button("Count, framing and look…",lookPop)),
    h("div",{class:"sbcol"},h("h4",{text:"What happens"}),
      h("div",{class:"sbrow"},button("Sentence library…",libraryPop,"Every sentence of every archived scene"),libSel),
      button("People and audience…",b=>blockPop(b,"people")),button("Gear and restraints…",b=>blockPop(b,"gear")),button("Fluids and aftermath…",b=>blockPop(b,"fluids")),button("Writing and signs…",b=>blockPop(b,"writing"))),
    h("div",{class:"sbcol"},h("h4",{text:"Her"}),
      button("Pose and expression…",b=>poseExprPop(b,1)),button("Body and state…",statePop),button("Scene outfit…",b=>outfitPop(b,1)),button("Headline…",b=>textPop(b,"head")),button("Her line…",b=>textPop(b,"line"))),
    h("div",{class:"sbcol"},h("h4",{text:"Character 2"}),
      button("Pose and expression…",b=>poseExprPop(b,2)),button("Scene outfit…",b=>outfitPop(b,2)),h("h4",{text:"Anything else"}),button("Tags…",tagPop,"Every tag the archive uses, by kind")));
  SEC.append(h("h3",{text:"Pre-made sentences"}),
    h("p",{class:"scnote",text:"Ready-written sentences and tags from the archive, plus places, poses, outfits, headlines and lines. Each one you pick is added to the Scene section above, where you can still edit every word. You can also start from a whole archived scene and change its choices."}),
    h("div",{class:"sbstart"},button("Start from an archived scene…",openArchive),button("Start from scratch",()=>fromScratch(),"Clears the scene text, keeps the characters"),status,button("Restore its original wording",restore,"Rewrites the scene from the archive with your choices")),
    choices,fold("Her details (filled in from character 1)",idbox),grid,added);
  const st=document.createElement("style");st.textContent=
    ".sbsec .sbstart{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}.sbsec .sbstatus{margin:0;font-size:13px;color:var(--muted)}"+
    ".sbsec .sbchoices{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin:6px 0 12px}.sbsec .sbchoice{display:flex;flex-direction:column;gap:4px;min-width:0}.sbsec .sbchoice select,.sbsec .sbchoice input{width:100%}"+
    ".sbsec .sbfold{margin:4px 0 12px}.sbsec .sbfold summary{font-weight:600;font-size:13px;cursor:pointer;padding:4px 0}"+
    ".sbsec .sbid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:8px 14px;margin-top:6px}.sbsec .sbidrow{display:grid;grid-template-columns:9.5em 1fr auto;gap:6px;align-items:center;font-size:13px}.sbsec .sbidrow input{min-width:0}"+
    ".sbsec .sbid p{grid-column:1/-1;margin:2px 0 0}"+
    ".sbsec .sbgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.sbsec .sbcol{display:flex;flex-direction:column;gap:6px;min-width:0}.sbsec .sbcol h4{margin:4px 0 0;font-size:12.5px;color:var(--muted);font-weight:600}"+
    ".sbsec .sbbtn{text-align:left;justify-content:flex-start}.sbsec .sbrow{display:flex;flex-direction:column;gap:4px}.sbsec .sbrow select{width:100%;font-size:12.5px}"+
    ".sbsec .sbadded{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.sbsec .sbadded:empty{display:none}.sbsec .sbadded .tchip{display:inline-flex;align-items:center;gap:4px}"+
    "@media (max-width:560px){.sbsec .sbidrow{grid-template-columns:1fr auto}.sbsec .sbidrow span{grid-column:1/-1}}";
  document.head.append(st);
  let feedQ=0;
  function render(){const p=P();
    if(!libSel.dataset.done&&ACAD.RX_CATS){ACAD.RX_CATS.forEach(([c])=>libSel.append(h("option",{value:c,text:c})));libSel.dataset.done="1"}
    status.textContent=p&&p.arch?status.textContent:"";SEC.querySelectorAll(".sbstart .sbbtn")[2].hidden=!(p&&p.arch);
    renderChoices(p);if(!idbox.contains(document.activeElement))renderId(p);
    added.textContent="";((p&&p.sbAdded)||[]).forEach((b,i)=>added.append(h("span",{class:"tchip",title:b.s},b.l,h("button",{type:"button","aria-label":"Remove "+b.l,title:"Remove",text:"×",onclick:()=>removeBlock(i)}))));
    /* reading every archived scene takes seconds on a phone, so it waits until someone is in one of the boxes it feeds */
    if(!feedQ){feedQ=1;document.addEventListener("focusin",e=>{const t=e.target;if(t&&t.getAttribute&&(t.getAttribute("list")==="pairActList"||t.id==="pairSceneTagAdd"))setTimeout(()=>{try{feedActs();feedTags()}catch(x){}},30)})}}
  /* place it in the Scene step, after the characters */
  /* v235: at the bottom of the Scene step, just above Prompt */
  function place(){const ed=document.getElementById("sceneEditor");if(!ed)return;const secs=[...ed.querySelectorAll(":scope>.scsec")].filter(x=>x!==SEC);
    const prompt=secs.find(x=>{const t=x.querySelector(":scope>h3");return t&&t.textContent==="Prompt"});
    if(prompt){if(SEC.nextElementSibling!==prompt)prompt.before(SEC)}else if(SEC.parentNode!==ed)ed.append(SEC)}
  place();
  {const rs=renderSide;renderSide=function(){rs();try{place();render()}catch(e){try{console.warn("[builder] "+e)}catch(_){}}}}

  /* ---------- an archived scene, taken apart into the builder's choices and put back together ---------- */
  function recipeOf(si,vi,h1){
    const t=RX.build(si,vi,{h1:h1||null});if(!t)return null;const p=t.out.pair;const R=x=>typeof x==="string"?x.replace(/\{@s(\d+)\}/g,(m,n)=>p.sv[n]==null?"":p.sv[n]):x;
    const steps=[];const k=p.id||p.gm?"scene":(p.solo?"solo":"scene");
    steps.push(["partner",{id:p.id||"",gm:p.gm||""}]);
    const sp=PS.split(R(p[k]||""));const tx=new Set((p.texts||[]).map(x=>x.s));
    sp.sents.forEach((s0,i)=>{const m=/^Setting: ([^.]+?)\.$/.exec(s0);if(m&&(i===0||sp.sents.slice(0,i).every(x=>HEADRX.test(x)||tx.has(x))))steps.push(["setting",m[1]]);else steps.push(["sentence",s0])});
    if(k==="scene"&&p.solo&&p.id===""&&!p.gm){}   /* a solo version is kept below */
    if(sp.tags.length)steps.push(["tag",sp.tags.join(", ")]);
    (p.texts||[]).forEach(it=>steps.push(["text",JSON.parse(JSON.stringify(it))]));
    PA.parse(p).forEach(a=>steps.push(["act",a]));
    Object.entries(p.c1||{}).forEach(([f,v])=>steps.push(["c1",[f,v]]));Object.entries(p.pc||{}).forEach(([f,v])=>steps.push(["pc",[f,v]]));
    if(p.w1)steps.push(["w1",p.w1]);if(p.w2)steps.push(["w2",p.w2]);
    ["count","soloCount","ctags"].forEach(f=>{if(p[f])steps.push(["look",{[f]:p[f]}])});
    if(p.explicit)steps.push(["look",{explicit:true}]);if(p.penis)steps.push(["look",{penis:true}]);if(p.ultra||p.qStyle)steps.push(["look",{ultra:!!p.ultra,qStyle:p.qStyle||""}]);
    ["tags1","tags2","ex1","ex1k","emph","couple","panels","dir","more","sz","txTags","compact","fit"].forEach(f=>{if(p[f]!==undefined)steps.push(["editor",[f,p[f]]])});
    if(t.out.framing)steps.push(["framing",t.out.framing]);if(t.out.must)steps.push(["must",t.out.must]);
    return{key:k,steps,want:t}}
  function runRecipe(rc){
    mut(()=>{BATCH=true;try{S.out.pair={id:"",solo:"",scene:"",act:"",dir:"mutual",compact:false,fit:true};
    rc.steps.forEach(([op,a])=>{
      if(op==="partner")edit(p=>{p.id=a.id;if(a.gm)p.gm=a.gm;else delete p.gm});
      else if(op==="setting")setSetting(a);
      else if(op==="sentence")edit(p=>addSent(p,a));
      else if(op==="tag")edit(p=>addTags(p,a));
      else if(op==="text")edit(p=>{p.texts=(p.texts||[]).concat([a])});   /* its sentence is already in, as written */
      else if(op==="act")edit(p=>{const l=PA.parse(p);l.push(a);PA.write(p,l)});
      else if(op==="c1")M(()=>{if(a[1]==null)delete S.c[a[0]];else S.c[a[0]]=a[1];(S.out.pair.c1=S.out.pair.c1||{})[a[0]]=a[1]},"sbR");
      else if(op==="pc")setPc(a[0],a[1]);
      else if(op==="w1")edit(p=>{p.w1=JSON.parse(JSON.stringify(a))});
      else if(op==="w2")setOutfit(a,2);
      else if(op==="look")edit(p=>{Object.entries(a).forEach(([k,v])=>{p[k]=v})});
      else if(op==="editor")edit(p=>{p[a[0]]=JSON.parse(JSON.stringify(a[1]))});
      else if(op==="framing")S.out.framing=a;else if(op==="must")S.out.must=a});
    /* v271: as the Scene step does it: an explicit scene turns the design's explicit and lewd tags on, and character 2
       without a scene outfit is put in her Nude outfit */
    const p=S.out.pair;if(p&&p.explicit&&allowX()){S.out.explicit=true;S.out.lewdtag=true;
      if(p.id&&p.outfit!=="scene"&&!p.outfit){const t=tplById(p.id);const i=t?[t.outfit].concat(t.more||[]).map(o=>o&&o.oname).indexOf("Nude"):-1;if(i>0)p.outfit=i}}
    else if(p&&rc.want&&rc.want.out&&rc.want.out.lewdtag&&allowX())S.out.lewdtag=true;
    }finally{BATCH=false}},"sbRecipe");
    return S.out.pair}
  ACAD.SB={harvest,recipeOf,runRecipe,blocks:B,TAGCATS,addBlock,setSetting,addText,render,el:SEC,poseExprPop};
})();
