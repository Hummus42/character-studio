/* ---- 2026-12 (3.54): the Account menu (owner, 2026-12-02: "put basic settings under the account popup to clean up our top
   bar"). One Account button in the header opens a small dialog: Settings (light or dark, 32x32 or 16x16 pixel art), and
   on the public site the signed-in account (sign out, change password, delete; added by ev-session.js through
   window.EV_ACCOUNT_SECTION). The top bar's Light/Dark and 32x32 buttons are hidden; their code still does the work. ---- */
(function(){
  if(typeof document==="undefined")return;
  const css=`#evAcctBtn{}
  #evAcct{position:fixed;inset:0;margin:auto;width:min(420px,92vw);height:fit-content;max-height:90vh;overflow:auto;border:1px solid #3a3f6b;border-radius:16px;background:#181a32;color:#ece9f8;
    padding:22px 22px 18px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5)}
  #evAcct::backdrop{background:rgba(5,6,15,.6)}#evAcct h2{font:700 22px/1.2 Georgia,serif;margin:0 0 10px}
  #evAcct h3{font-size:14px;margin:16px 0 6px;color:#d8b25a}#evAcct .seg{display:inline-flex;border:1px solid #474c80;border-radius:10px;overflow:hidden}
  #evAcct .seg button{font:inherit;font-weight:600;padding:7px 14px;border:0;background:transparent;color:#cfcbe8;cursor:pointer;margin:0;border-radius:0}
  #evAcct .seg button[aria-pressed="true"]{background:#d8b25a;color:#1b1408}#evAcct .set{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 0}
  #evAcct input{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:9px;border:1px solid #474c80;background:#11132a;color:#fff;font:inherit}
  #evAcct .btnx{font:inherit;font-weight:600;padding:9px 14px;border-radius:9px;border:1px solid #474c80;background:#232848;color:#ece9f8;cursor:pointer;margin-top:8px}
  #evAcct .btnx.main{background:#d8b25a;color:#1b1408;border-color:transparent}#evAcct .row{display:flex;gap:8px;flex-wrap:wrap}
  #evAcct .msg{font-size:13.5px;min-height:1.2em;margin:6px 0 0}#evAcct .ok{color:#9fe3b0}#evAcct .err{color:#ff9d9d}#evAcct .note{font-size:13px;color:#9a96bd;margin:4px 0}
  #evAcct a{color:#b9b4ff}#evAcct .who{color:#b8b3d6;font-size:14px;margin:0;word-break:break-all}
  #evAcct .x{position:absolute;top:10px;right:12px;border:0;background:none;color:#ece9f8;font-size:22px;line-height:1;padding:4px 8px;cursor:pointer}`;
  const theme=()=>document.documentElement.dataset.theme==="dark"?"dark":"light";
  function seg(opts,cur,pick){const s=document.createElement("div");s.className="seg";
    opts.forEach(([v,l])=>{const b=document.createElement("button");b.type="button";b.textContent=l;b.setAttribute("aria-pressed",v===cur()?"true":"false");
      b.onclick=()=>{pick(v);[...s.children].forEach((c,i)=>c.setAttribute("aria-pressed",opts[i][0]===cur()?"true":"false"))};s.append(b)});return s}
  function row(label,ctl){const r=document.createElement("div");r.className="set";const l=document.createElement("span");l.textContent=label;r.append(l,ctl);return r}
  function open(){let d=document.getElementById("evAcct");if(d)d.remove();d=document.createElement("dialog");d.id="evAcct";d.setAttribute("aria-label","Account and settings");
    const x=document.createElement("button");x.className="x";x.type="button";x.setAttribute("aria-label","Close");x.textContent="×";x.onclick=()=>d.close();
    const h=document.createElement("h2");h.textContent="Account";
    const st=document.createElement("h3");st.textContent="Settings";
    const set=[row("Appearance",seg([["light","Light"],["dark","Dark"]],theme,v=>{if(typeof setTheme==="function")setTheme(v);else document.documentElement.dataset.theme=v}))];
    if(typeof ACAD!=="undefined"&&ACAD.setPxSize&&ACAD.pxSize)set.push(row("Pixel art",seg([[32,"32×32"],[16,"16×16"]],()=>ACAD.pxSize(),v=>ACAD.setPxSize(v))));
    d.append(x,h);
    /* the signed-in account (public site), or a line saying which edition this is */
    const acct=document.createElement("div");
    if(typeof window.EV_ACCOUNT_SECTION==="function")window.EV_ACCOUNT_SECTION(acct);
    else{const p=document.createElement("p");p.className="who";p.textContent=typeof ACAD!=="undefined"&&ACAD.isAdmin&&ACAD.isAdmin()?"This is the owner's edition. Signing in is only needed on everspire.app.":"Not signed in.";acct.append(p)}
    d.append(acct,st,...set);document.body.append(d);d.showModal()}
  function place(){if(document.getElementById("evAcctBtn"))return true;const tb=document.getElementById("themeBtn");if(!tb||!tb.parentNode)return false;
    const b=document.createElement("button");b.type="button";b.id="evAcctBtn";b.className=tb.className||"btn";b.textContent="Account";b.title="Account and settings: light or dark, pixel art size"+(typeof window.EV_ACCOUNT_SECTION==="function"?", sign out":"");b.onclick=open;
    tb.parentNode.insertBefore(b,tb);
    /* the old buttons stay (their code still runs), out of the top bar */
    tb.style.display="none";[...tb.parentNode.children].forEach(c=>{if(c!==b&&c.tagName==="BUTTON"&&/^(32|16)×(32|16)$/.test(c.textContent.trim()))c.style.display="none"});
    if(!document.getElementById("evAcctCss")){const s=document.createElement("style");s.id="evAcctCss";s.textContent=css;document.head.append(s)}return true}
  const go=()=>{if(!place()){const t=setInterval(()=>{if(place())clearInterval(t)},300);setTimeout(()=>clearInterval(t),20000)}};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
  window.EV_ACCOUNT={open};
})();
