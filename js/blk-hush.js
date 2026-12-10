/* 4.16 (owner): The Hush. A secret group: canon.js leaves its girls out until the word has been said on this device
   (localStorage ev_hush). The word is typed into the Encyclopedia search; the crews each whisper one letter of it. */
(()=>{
  const KEY="ev_hush",OPEN="ev_hush_open",WORD="hushed",PAGE="group:velvethush",KEY2="ev_thorns",WORD2="thorns",PAGE2="group:velvetthorns";
  const has=()=>{try{return localStorage.getItem(KEY)==="1"}catch(e){return false}};
  const has2=()=>{try{return localStorage.getItem(KEY2)==="1"}catch(e){return false}};
  function reveal(second){
    try{localStorage.setItem(second?KEY2:KEY,"1");sessionStorage.setItem(OPEN,second?"2":"1")}catch(e){}
    const v=document.createElement("div");
    v.setAttribute("role","alert");
    v.style.cssText="position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;"+
      "background:radial-gradient(ellipse at center,#3a0a1a 0%,#14060c 62%,#050204 100%);color:#e9c98a;opacity:0;transition:opacity 1.2s ease;"+
      "font:italic 300 28px/1.3 Georgia,'Times New Roman',serif;text-align:center;padding:24px";
    const l1=document.createElement("div");l1.textContent=second?"Careful.":"Shh.";
    const l2=document.createElement("div");l2.style.cssText="font-size:17px;letter-spacing:.12em;color:#c98a9a;opacity:0;transition:opacity 1.4s ease 1s";
    l2.textContent=second?"Below the Velvet Hall, something sharp is waiting.":"The velvet door opens.";
    v.append(l1,l2);document.body.append(v);
    requestAnimationFrame(()=>{v.style.opacity="1";l2.style.opacity="1"});
    setTimeout(()=>location.reload(),3200)}
  /* the word, typed into the Encyclopedia search */
  document.addEventListener("input",e=>{
    const t=e.target;if(!t||!t.classList||!t.classList.contains("enc-search"))return;
    const v=String(t.value).trim().toLowerCase();
    if(v===WORD&&!has()){t.blur();reveal()}
    /* 4.21: the second word, only for those already inside */
    else if(v===WORD2&&has()&&!has2()){t.blur();reveal(true)}
  },true);
  /* after the reveal, open the Hush's page */
  let tries=0;
  const go=()=>{let o="";try{o=sessionStorage.getItem(OPEN)||""}catch(e){}
    if(!o||!has())return;
    if(window.ENC&&ENC.go&&ENC.search){try{sessionStorage.removeItem(OPEN)}catch(e){}ENC.search("");ENC.go(o==="2"&&has2()?PAGE2:PAGE);return}
    if(++tries<60)setTimeout(go,250)};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(go,600));else setTimeout(go,600);
})();
