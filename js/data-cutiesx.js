/* ---- v323: Cuties. Ten extremely cute outfits for every Academy girl (sailor, magical girl, sweet frills, neko,
   bunny pajamas, pop idol, strawberry maid, cloud angel, candy princess, pastel witch), defined once here as
   window.CUTIES so the wardrobe (data-cuties.js, a "Cuties" shelf) and the Scene Archive share them. The archive gets
   "Cuties, Ruined": ten matching single-image scenes where she is fucked silly by a muscular, dark-skinned faceless man in that same
   outfit, wrecked, messy and blissed out. Her outfit and its disheveled state live only in the scene's wardrobe (w1),
   never in the scene text; text is limited to sound effects. These are grown women in cute fashion: every look is
   marked adult, no school settings, no childlike tags. Consensual. Loads after data-publicsex.js and before part-13. ---- */
(function(){
  /* [key, set label, outfit name, items, expressions, poses, setting, tags (no clothing), theme] */
  window.CUTIES=[
    ["cusailor","Sailor Sweetheart","Sailor",{top:["{c} sailor-collar blouse with a big satin bow","@primary"],bottom:["{c} pleated skirt","@secondary"],legwear:["white thighhigh socks and {c} mary jane shoes","@primary"],headwear:["two {c} hair ribbons","@accent"]},
      ["bright, bubbly smile with a wink","shy, adoring smile, hands clasped","cheerful peace sign grin"],
      ["standing on her toes, hands clasped behind her back","giving a peace sign by her cheek, leaning forward","twirling with one foot kicked up"],
      "a sunny park by a duck pond in spring","cute, adorable, smile, peace sign, sparkles, cherry blossoms, park, sunlight, outdoors","a sailor sweetheart"],
    ["cumagical","Magical Girl","Magical girl",{top:["frilly {c} magical girl dress with puffy sleeves and a heart brooch","@primary"],gloves:["white ribbon-trimmed gloves","white"],legwear:["{c} knee-high boots with bows","@secondary"],headwear:["star-shaped hair clips","@accent"],heldItem:["heart-topped magical wand","@accent"]},
      ["determined, sparkly-eyed smile","cheerful wink","starry-eyed, beaming grin"],
      ["striking a magical pose, wand raised","leaping mid-air in a burst of sparkles","blowing a kiss over her wand"],
      "a starlit rooftop swirling with glowing hearts and sparkles","magical girl, cute, adorable, sparkles, glowing hearts, stars, night sky, rooftop, magic","a magical girl"],
    ["cufrills","Sweet Frills","Sweet frills",{top:["pastel {c} frilly dress with layered petticoats and lace trim","@primary"],headwear:["{c} lace bonnet with ribbon bows","@secondary"],legwear:["frilly white socks and {c} platform mary janes","@secondary"],heldItem:["lace parasol","white"]},
      ["sweet, doll-like smile","dainty giggle behind her hand","dreamy, rosy-cheeked look"],
      ["curtsying, holding out her skirts","sitting prettily at a tea table","twirling under her parasol"],
      "a rose garden set for an afternoon tea party","cute, adorable, tea party, teacup, cake, roses, garden, sunlight, outdoors","sweet frills"],
    ["cuneko","Neko Cutie","Neko",{top:["oversized {c} cat-ear hoodie","@primary"],bottom:["{c} ruffled shorts","@secondary"],gloves:["fluffy cat paw mittens","@third"],neckAccessory:["{c} ribbon choker with a jingle bell","@accent"],tailPiece:["fluffy cat tail attached at the lower back","@primary"]},
      ["playful, fang-tooth grin","sleepy cat-like smile","mischievous, purring look"],
      ["making paw gestures by her face","curled up on a cushion like a cat","stretching on all fours with a big yawn"],
      "a cozy room piled with cushions and sunbeams","cute, adorable, paw pose, fang, cat girl, cushions, sunbeam, indoors, smile","a neko cutie"],
    ["cubunny","Bunny Pajamas","Bunny pajamas",{top:["fluffy {c} bunny-ear hooded pajama onesie","@primary"],legwear:["fuzzy bunny slippers","white"],heldItem:["plush bunny","@third"]},
      ["sleepy, snuggly smile","yawning, eyes half-closed","giggling into her plushie"],
      ["hugging a plush bunny tight","sitting in bed with her knees drawn up","flopping onto a pile of pillows"],
      "a pastel bedroom full of plushies and fairy lights","cute, adorable, stuffed toy, fairy lights, pillows, bed, bedroom, indoors, sleepy, smile","bunny pajamas"],
    ["cuidol","Pop Idol","Idol",{top:["frilly {c} idol dress with a tiered skirt and heart sequins","@primary"],legwear:["white thighhigh socks and {c} heeled boots","@secondary"],headwear:["{c} star hair clip","@accent"],heldItem:["heart-shaped microphone","@accent"]},
      ["dazzling idol smile","winking with her tongue out","shining, joyful grin"],
      ["singing into the microphone, one hand reaching out","posing with a heart shape made with her hands","mid-dance spin"],
      "a small stage glowing with heart-shaped lights and confetti","idol, cute, adorable, singing, heart hands, stage, stage lights, confetti, sparkles","a pop idol"],
    ["cumaid","Strawberry Maid","Strawberry maid",{top:["pink {c} cafe maid dress with puff sleeves","@primary"],waistAccessory:["frilly strawberry-print apron","white"],headwear:["frilly maid headband with strawberry clips","white"],legwear:["white thighhigh socks and {c} mary janes","@secondary"],heldItem:["tray with a strawberry parfait","-"]},
      ["sugary, welcoming smile","cheerful wink","flustered, shy smile"],
      ["serving a parfait with a curtsy","making a heart with her hands over a dessert","leaning on the counter, chin in her hands"],
      "a pastel themed cafe full of strawberry desserts","cute, adorable, cafe, strawberry, parfait, heart hands, indoors, smile","a strawberry cafe maid"],
    ["cuangel","Cloud Angel","Angel",{top:["frilly white angel dress with gold trim","white"],headwear:["glowing golden halo","gold"],wingPiece:["small fluffy white feathered wings","white"],legwear:["white ribbon sandals","white"]},
      ["serene, angelic smile","soft, sleepy smile","bright, heavenly grin"],
      ["floating with her hands clasped","lying back on a cloud, kicking her feet","reaching down with an open hand"],
      "a soft dreamy sky of fluffy clouds and golden light","angel, cute, adorable, clouds, sky, light rays, feathers, sparkles, smile","a cloud angel"],
    ["cuprincess","Candy Princess","Candy princess",{top:["pastel {c} princess ballgown with candy-shaped jewels","@primary"],headwear:["sparkling candy tiara","@accent"],gloves:["white satin gloves","white"],heldItem:["giant swirl lollipop","@secondary"]},
      ["sweet, regal smile","giggling, licking her lollipop","proud, sparkly grin"],
      ["sitting on a throne, licking a lollipop","curtsying with her gown spread","skipping through the candy garden"],
      "a candy kingdom throne room of lollipops, frosting and gumdrops","cute, adorable, candy, lollipop, sweets, throne, sparkles, pastel colors, indoors","a candy princess"],
    ["cuwitch","Pastel Witch","Pastel witch",{top:["{c} frilly witch dress","@primary"],headwear:["oversized {c} witch hat with a star charm","@secondary"],outerwear:["short pastel cape","@third"],legwear:["striped thighhigh socks and {c} boots","@secondary"],heldItem:["little broom with a ribbon","@accent"]},
      ["cheeky, sparkly grin","clumsy, flustered smile","sleepy, dreamy smile"],
      ["riding a broom sidesaddle","stirring a bubbling cauldron of hearts","peeking out from under her hat brim with a wand"],
      "a cozy little witch's cottage with a bubbling cauldron of pink hearts","witch, cute, adorable, cauldron, potion, magic, sparkles, indoors, smile","a pastel witch"]];

})();
