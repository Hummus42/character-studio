/* ---- v298: House costumes. One signature lewd costume per Academy girl, designed around her own House: Griffin's
   feathered gold bikini, Kitsune's sideless shrine-maiden robes, Penguin's tailcoat and pasties, the Synth's latex
   frames, the Void's starfield silks, the Clockwork's corsets and the Vigil's veils. Lives in her regular wardrobe at the
   front of "Costumes and cosplay". All adult women (18+ by their biographies; the faction girls are ageless adults);
   the studio's minor safeguard still applies. Ears, tails, wings and horns are costume pieces. Each look's Notes hold
   a line of Danbooru tags checked against the Danbooru tag list (scratch: tagcheck.js). Key suffix "hcx" ends in no
   House name. ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.set||typeof tplById!=="function")return;
  const must=s=>`an anime style with high detail, ${s}, and particular emphasis on highly detailed skin, hair and eyes`;
  const BASE="revealing clothes, costume";
  /* house: [costume name, theme, posture, setting, "field=piece|colour; ...", Danbooru tags] (colour defaults to @primary) */
  const D={};
  /* v304: the Great Waking's hundred girls (data-expansion-looks.js) */
  if(window.HOUSE_COSTUME_EXTRA)Object.entries(window.HOUSE_COSTUME_EXTRA).forEach(([h,v])=>{if(!D[h])D[h]=v});
  const SET="Academy House Costume";
  const ex=["teasing, confident smile","flustered blush, but proud","sultry, half-lidded look"];
  const parse=s=>{const o={};s.split(";").forEach(x=>{const i=x.indexOf("=");if(i<0)return;const f=x.slice(0,i).trim(),[d,c]=x.slice(i+1).split("|");o[f]=[d.trim(),(c||"@primary").trim()]});return o};
  const H=ACAD.HOUSES.filter(h=>D[h]);
  const seen=new Set();
  H.forEach(h=>{const it=parse(D[h][4]);D[h].items=it;
    Object.entries(it).forEach(([f,a])=>{const k=f+"|"+a[0];if(seen.has(k))return;seen.add(k);try{ACAD.items(f,[a[0]],"LS","costume")}catch(e){}});
    try{ACAD.opts("posture",[D[h][2]],"House costumes")}catch(e){}});
  try{ACAD.opts("expression",ex,"House costumes")}catch(e){}
  ACAD.set(SET,"Academy Pokemon Trainers","hcx","house costume","costume",{tags:["house costume","revealing","lewd costume"],oname:"House costume",c:{age:"woman"}},
    EV_MAP("housecostume",H,(h,i)=>[h,D[h].items,ex[i%ex.length],D[h][2],D[h][1],{}]));
  H.forEach(h=>{const t=tplById(h+"hcx");if(!t)return;t.name=D[h][0]+" ("+ACAD.cap(h)+")";if(t.outfit)t.outfit.oname=D[h][0];
    t.out=Object.assign({},t.out,{must:must(D[h][3]),notes:D[h][5]+", "+BASE});if(typeof t.blurb==="string")t.blurb=t.blurb.replace(/: \. /,". ")});
  ACAD.HOUSE_COSTUMES={girls:H.length,missing:ACAD.HOUSES.filter(h=>!D[h]),setting:Object.fromEntries(H.map(h=>[h,D[h][3]]))};
})();
