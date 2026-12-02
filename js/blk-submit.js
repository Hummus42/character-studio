/* ---- 2026-12 (3.51): My Everspire, the one place to make, change and submit (owner, 2026-12-02: "users should have the
   ability to make/change anything from a faction all the way down to a girl. Submission should be consolidated into a
   single place"). Three steps:
     1. Make or change: start something new (Add to Everspire) or find anything already here (a faction, group, House,
        girl, place, lost group, dean, lore or the history) and open its editor; a girl's page style too.
     2. Your changes: everything in this browser's drafts, page styles and Keeper picks, each removable.
     3. Submit (a player): name, two promises, the checks, one file for the owner. The owner's edition instead sends it
        all to canon in one file (installed by node ev/submission.js), and reviews players' files here.
   A change to something already in Everspire is a player's proposal; the owner's review decides, in parts.
   Closed Houses (content/shared/closed.json) take no new girls from players. ---- */
(function(){
  if(typeof ACAD==="undefined"||!ACAD.admin||!ACAD.admin.kit||!ACAD.changeset)return;
  const K=ACAD.admin.kit,{h,clone,say,drafts,commit,download}=K,C=ACAD.canon;
  const HN=x=>(typeof ENC!=="undefined"&&ENC.HN?ENC.HN(x):x);
  const OWNER=()=>ACAD.isAdmin&&ACAD.isAdmin();
  const KEEPKEY="everspire.keepers";
  const keepers=()=>{try{return JSON.parse(localStorage.getItem(KEEPKEY)||"{}")||{}}catch(e){return {}}};
  const styles=()=>(typeof ENC!=="undefined"&&ENC.pageStyle&&ENC.pageStyle.localKeys)?ENC.pageStyle.localKeys():[];
  const nameOf=g=>{const a=(((drafts().add||{}).girls)||{})[g];return (a&&a.name)||HN(g)};

  /* ---------- closed Houses ---------- */
  const CLOSED=()=>new Set(window.EVERSPIRE_CLOSED||[]);
  ACAD.isClosed=house=>CLOSED().has(house);
  ACAD.credit=g=>((window.EVERSPIRE_CREDITS||{})[g])||"";

  /* how many things wait in My Everspire */
  const count=()=>{let n=0;try{n=K.changesOf(drafts()).length}catch(e){}return n+styles().length+Object.keys(keepers()).length};

  /* ---------- everything that can be changed, for the finder ---------- */
  const LORE=[["culture.year","The Everspire year"],["culture.cup","The Spire Cup"],["culture.dress","When regalia is worn"],["culture.names","Names and address"],
    ["culture.rules","The unwritten rules"],["cast.customs","Customs of the heart"],["ref.rules","Rules every story keeps"],["ref.gloss","The glossary"],["conflicts.myst","The mysteries and open questions"]];
  const KIND={girl:"House and girl",group:"Group",faction:"Faction",place:"Place",lost:"Lost group",staff:"Dean or Headmaster",lore:"Lore",history:"History"};
  function things(){const out=[];
    try{(ACAD.records&&ACAD.records.list?ACAD.records.list():[]).forEach(r=>{if(KIND[r.kind])out.push({kind:r.kind,id:r.id,name:r.name})})}catch(e){}
    LORE.forEach(([k,n])=>out.push({kind:"lore",id:k,name:n}));
    (ACAD.GROUPS||[]).forEach(g=>{out.push({kind:"lore",id:"group.traditions."+g.id,name:g.name+": traditions"});out.push({kind:"lore",id:"conflicts.seeds."+g.id,name:g.name+": story seeds"})});
    out.push({kind:"history",id:"history",name:"The history of Everspire"});
    return out}
  const OPEN={girl:id=>ACAD.admin.edit(id),group:id=>ACAD.admin.group(id),faction:id=>ACAD.admin.faction(id),place:id=>ACAD.admin.place(id),
    lost:id=>ACAD.admin.lost(id),staff:id=>ACAD.admin.staff(id),lore:id=>ACAD.admin.lore(id),history:()=>ACAD.admin.history()};

  /* ---------- the package ---------- */
  async function pages(){const o={};for(const g of styles()){try{o[g]=await ENC.pageStyle.pack(g,ENC.pageStyle.get(g))}catch(e){}}return o}
  function extraChecks(d){const P=[];if(OWNER())return P;
    Object.entries(((d.add||{}).girls)||{}).forEach(([g,a])=>{const pl=(a&&a.place)||{};if(pl.kind==="house"&&pl.house&&ACAD.isClosed(pl.house))P.push(`${a.name||g}: ${HN(pl.house)} House is closed to new girls. Choose another House, or found a new one.`)});
    Object.entries(keepers()).forEach(([hs,g])=>{if(ACAD.isClosed(hs))P.push(`The Keeper of ${HN(hs)} House can't be changed: the House is closed.`)});
    return P}

  /* ---------- the dialog ---------- */
  const CSS=`
  #myEv .me-steps{display:flex;gap:6px;margin:4px 0 14px;flex-wrap:wrap}
  #myEv .me-steps button{font:inherit;font-weight:700;font-size:14px;padding:8px 14px;border-radius:999px;border:1px solid var(--rule2,#444);background:transparent;color:inherit;cursor:pointer;display:inline-flex;gap:8px;align-items:center}
  #myEv .me-steps button[aria-selected="true"]{background:var(--gold,#d8b25a);color:#1a1408;border-color:transparent}
  #myEv .me-steps b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(127,127,127,.25);font-size:12px}
  #myEv .me-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
  #myEv .me-card{border:1px solid var(--rule2,#444);border-radius:12px;padding:14px 16px}
  #myEv .me-card h3{margin:0 0 6px}
  #myEv .me-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  #myEv .me-chips button{font:inherit;font-size:12.5px;padding:4px 10px;border-radius:999px;border:1px solid var(--rule2,#444);background:transparent;color:inherit;cursor:pointer}
  #myEv .me-chips button[aria-pressed="true"]{border-color:var(--gold,#d8b25a);font-weight:700}
  #myEv .me-res{list-style:none;margin:8px 0 0;padding:0;max-height:300px;overflow:auto}
  #myEv .me-res li{display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid rgba(127,127,127,.18)}
  #myEv .me-res li span{flex:1}
  #myEv .me-res small{opacity:.7}
  #myEv .me-tag{font-size:11px;font-weight:700;padding:1px 7px;border-radius:999px;background:rgba(216,178,90,.2);margin-left:6px}
  #myEv .me-promise{display:flex;gap:8px;align-items:flex-start;margin:6px 0}
  #myEv .me-next{margin-top:14px;display:flex;justify-content:flex-end}`;
  let dlg=null,step=0;
  /* append, leaving out the empty slots */
  const A=(el,...xs)=>el.append(...xs.flat(3).filter(v=>v!=null&&v!==false&&v!==""));
  function hub(at){if(!document.getElementById("myEvCss"))document.head.append(h("style",{id:"myEvCss"},CSS));
    if(dlg)dlg.remove();const owner=OWNER();
    if(typeof at==="number")step=at;else step=count()?1:0;
    dlg=h("dialog",{class:"adm-dlg adm-wide",id:"myEv","aria-label":"My Everspire"});
    const body=h("div",{class:"adm-body"});
    const STEPS=["Make or change",owner?"Your changes":"Your changes",owner?"Send to canon":"Submit"];
    const tabs=h("div",{class:"me-steps",role:"tablist"});
    const pane=h("div");
    const go=i=>{step=i;draw()};
    function draw(){tabs.textContent="";STEPS.forEach((s,i)=>tabs.append(h("button",{type:"button",role:"tab","aria-selected":i===step?"true":"false",onclick:()=>go(i)},h("b",null,String(i+1)),s+(i===1&&count()?` (${count()})`:""))));
      pane.textContent="";[stepMake,stepList,owner?stepCanon:stepSubmit][step](pane)}
    const close=()=>{dlg.close();try{ACAD.admin.refreshBtn&&ACAD.admin.refreshBtn()}catch(e){}};
    const leave=fn=>()=>{dlg.close();fn()};
    const next=(lab,i)=>h("div",{class:"me-next"},h("button",{type:"button",class:"adm-btn primary",onclick:()=>go(i)},lab));

    /* step 1 */
    function stepMake(p){
      A(p,h("p",{class:"adm-muted",style:"margin-top:0"},owner?"Make or change anything. Your changes wait here until you send them to canon."
        :"Make your own, or change anything already in Everspire. Everything waits here, in this browser, until you submit it; changes to what's already here are proposals the owner reviews."));
      const newCard=h("div",{class:"me-card"},h("h3",null,"Make something new"),
        h("p",{class:"adm-muted"},"A girl, with her House, group or faction if they're new too; a new group, faction, place or lost group; or a piece of lore."),
        h("button",{type:"button",class:"adm-btn primary",onclick:leave(()=>ACAD.admin.addTo())},"Start"));
      const all=things();let kind="",q="";
      const res=h("ul",{class:"me-res"});
      const chips=h("div",{class:"me-chips"});
      const kinds=[["","Everything"],["faction","Factions"],["group","Groups"],["girl","Houses and girls"],["place","Places"],["lost","Lost groups"],["staff","Deans"],["lore","Lore"],["history","History"]];
      const drawChips=()=>{chips.textContent="";kinds.forEach(([k,n])=>chips.append(h("button",{type:"button","aria-pressed":k===kind?"true":"false",onclick:()=>{kind=k;drawChips();list()}},n)))};
      const list=()=>{res.textContent="";const s=q.trim().toLowerCase();
        const hits=all.filter(t=>(!kind||t.kind===kind)&&(!s||t.name.toLowerCase().includes(s))).slice(0,40);
        if(!hits.length){res.append(h("li",null,h("span",{class:"adm-muted"},s?"Nothing by that name.":"Type a name above.")));return}
        hits.forEach(t=>res.append(h("li",null,t.kind==="girl"&&ENC.pixel?ENC.pixel(t.id,22):null,h("span",null,t.name," ",h("small",null,KIND[t.kind])),
          h("button",{type:"button",class:"adm-btn sm",onclick:leave(()=>OPEN[t.kind](t.id))},"Change"),
          t.kind==="girl"&&ENC.pageStyle?h("button",{type:"button",class:"adm-btn sm",onclick:leave(()=>{ENC.open("house:"+t.id);setTimeout(()=>ENC.pageStyle.edit(t.id),400)})},"Style her page"):null)))};
      const inp=h("input",{class:"adm-in",type:"search",placeholder:"Find anything: a faction, group, House, girl, place or lore","aria-label":"Find something to change",oninput:e=>{q=e.target.value;list()}});
      const chCard=h("div",{class:"me-card"},h("h3",null,"Change something that's already here"),
        h("p",{class:"adm-muted"},"Find it, then Change opens its editor. A House's Keeper is chosen on the House's page."),inp,chips,res);
      drawChips();list();
      A(p,h("div",{class:"me-cards"},newCard,chCard),count()?next("See your changes →",1):null)}

    /* step 2 */
    function stepList(p){const d=drafts(),L=K.changesOf(d),st=styles(),kp=Object.entries(keepers());
      if(!L.length&&!st.length&&!kp.length){A(p,h("p",{class:"adm-muted"},"Nothing yet. Start in step 1."),next("← Make or change something",0));return}
      const isNew=c=>c.path&&c.path[0]==="add";
      const row=(lab,tag,rm,view)=>h("li",null,h("span",null,lab,tag?h("span",{class:"me-tag"},tag):null),view?h("button",{type:"button",class:"adm-btn sm",onclick:view},"View"):null,
        h("button",{type:"button",class:"adm-btn sm",onclick:rm},"Remove"));
      const rmPath=c=>()=>{if(!window.confirm(`Remove “${c.label}” from your changes?`))return;const x=drafts();K.delPath(x,c.path);commit(x,{admin:true});hub(1)};
      const nw=L.filter(isNew),ch=L.filter(c=>!isNew(c));
      if(nw.length)A(p,h("h3",null,`New (${nw.length})`),h("ul",{class:"adm-changes"},nw.map(c=>row(c.label,"",rmPath(c)))));
      if(ch.length)A(p,h("h3",null,`Changes to what's already here (${ch.length})`),!owner?h("p",{class:"adm-muted"},"Proposals: the owner decides on each one."):null,
        h("ul",{class:"adm-changes"},ch.map(c=>row(c.label,owner?"":"proposal",rmPath(c)))));
      if(st.length)A(p,h("h3",null,`Page styles (${st.length})`),h("ul",{class:"adm-changes"},st.map(g=>row(nameOf(g),"",async()=>{if(!window.confirm(`Remove your page style for ${nameOf(g)}?`))return;await ENC.pageStyle.removeLocal(g);hub(1)},
        leave(()=>ENC.open("house:"+g))))));
      if(kp.length)A(p,h("h3",null,`Keeper picks (${kp.length})`),h("ul",{class:"adm-changes"},kp.map(([hs,g])=>row(`${HN(hs)} House: ${nameOf(g)}`,"",()=>{ACAD.setKeeper(hs,"");hub(1)},leave(()=>ENC.open("house:"+g))))));
      A(p,next(owner?"Send to canon →":"Submit →",2))}

    /* step 3, a player */
    function stepSubmit(p){const d=drafts();
      const mineBox=h("div");if(window.EV_CLOUD&&window.EV_CLOUD.online())drawMine(mineBox);
      if(!count()){A(p,h("p",{class:"adm-muted"},"Nothing to submit yet. Start in step 1."),next("← Make or change something",0),mineBox);return}
      setTimeout(()=>p.append(mineBox),0);
      const nm=h("input",{class:"adm-in",type:"text",value:ACAD.submit.name?ACAD.submit.name():"",placeholder:"The name your work is credited to","aria-label":"Your name",
        oninput:e=>{try{localStorage.setItem("everspire.player.name",e.target.value.trim())}catch(er){}}});
      const note=h("textarea",{class:"adm-in",rows:2,placeholder:"A note for the owner (optional)"},d.note||"");
      note.addEventListener("change",()=>{const x=drafts();x.note=note.value.trim();if(!x.note)delete x.note;C.saveDrafts(x)});
      const a1=h("input",{type:"checkbox"}),a2=h("input",{type:"checkbox"});
      const box=h("div");
      const run=()=>{box.textContent="";const cs=ACAD.changeset.make(drafts(),nm.value.trim()||"(your name)",note.value.trim());const r=ACAD.changeset.check(cs);
        const P=[...(nm.value.trim()?[]:["Write your name: your work is credited to it."]),...(a1.checked&&a2.checked?[]:["Tick both promises."]),...r.problems,...extraChecks(drafts())];
        A(box,P.length?h("div",{class:"adm-checks",role:"alert"},h("b",null,"Before you submit"),h("ul",null,P.map(x=>h("li",null,x)))):h("p",{class:"adm-ok"},"Ready: it passes every check."),
          r.pending.length?[h("p",{class:"adm-muted"},"These relationships name another author's girl; each waits for her author after approval:"),h("ul",{class:"adm-changes"},r.pending.map(x=>h("li",null,h("span",null,x.label))))]:null);
        sub.disabled=!!P.length;return P};
      const sub=h("button",{type:"button",class:"adm-btn primary",onclick:async()=>{if(run().length)return;
        const cs=ACAD.changeset.make(drafts(),nm.value.trim(),note.value.trim());cs.pages=await pages();cs.keepers=keepers();cs.agree={adults:true,ownWork:true,date:new Date().toISOString().slice(0,10)};
        const cloud=window.EV_CLOUD&&window.EV_CLOUD.online();
        if(cloud){const labels=K.changesOf(drafts()).map(c=>c.label).concat(Object.keys(cs.pages||{}).map(g=>"Page style: "+nameOf(g)),Object.entries(cs.keepers||{}).map(([hs,g])=>"Keeper of "+HN(hs)+" House: "+nameOf(g)));
          sub.disabled=true;sub.textContent="Sending…";
          try{await window.EV_CLOUD.send(cs,{title:labels.slice(0,2).join("; ")+(labels.length>2?" and "+(labels.length-2)+" more":""),labels});say("Sent to the owner. Your work stays here until it's approved; its status is below.");hub(2)}
          catch(e){sub.disabled=false;sub.textContent="Send to the owner";say("It couldn't be sent: "+e.message)}return}
        download(`everspire_submission_${nm.value.trim().replace(/[^A-Za-z0-9]+/g,"_")}.json`,JSON.stringify(cs,null,1),"application/json");
        say("Saved. Send the file to the owner; your work stays here until it's approved.")}},window.EV_CLOUD&&window.EV_CLOUD.online()?"Send to the owner":"Save my submission");
      [nm,a1,a2].forEach(x=>x.addEventListener("input",run));[a1,a2].forEach(x=>x.addEventListener("change",run));
      A(p,h("h3",{style:"margin-top:0"},"Your name"),nm,h("h3",null,"Two promises"),
        h("label",{class:"me-promise"},a1,h("span",null,"Every character in it is 18 or older.")),
        h("label",{class:"me-promise"},a2,h("span",null,"The writing and pictures are my own, and Everspire may use them.")),
        h("h3",null,"A note (optional)"),note,h("h3",null,"Checks"),box,
        h("p",{class:"adm-muted"},window.EV_CLOUD&&window.EV_CLOUD.online()?"Everything goes to the owner in one submission: what you made, your proposals, page styles and Keeper picks. The owner reviews it and may approve all of it or parts; you'll see the answer here."
          :"One file holds everything: what you made, your proposals, page styles and Keeper picks. Send it to the owner, who reviews it and may approve all of it or parts."),
        h("div",{class:"adm-actions"},sub,h("button",{type:"button",class:"adm-btn danger",onclick:async()=>{if(!window.confirm("Discard everything in My Everspire?"))return;
          commit(C.empty(),{admin:true});for(const g of styles())await ENC.pageStyle.removeLocal(g);try{localStorage.removeItem(KEEPKEY)}catch(e){}hub(0)}},"Discard everything")));
      run()}

    /* a player's submissions online, newest first, with the owner's answers */
    const STATUS={submitted:"Waiting for review",in_review:"In review",changes:"Changes asked",approved:"Approved",partly_approved:"Partly approved",declined:"Declined",withdrawn:"Withdrawn"};
    async function drawMine(box){box.textContent="";box.append(h("h3",null,"Your submissions"),h("p",{class:"adm-muted"},"Loading…"));
      try{const rows=await window.EV_CLOUD.mine();box.textContent="";box.append(h("h3",null,"Your submissions"));
        if(!rows.length){box.append(h("p",{class:"adm-muted"},"None yet."));return}
        box.append(h("ul",{class:"adm-changes"},rows.map(r=>h("li",null,h("span",null,h("b",null,STATUS[r.status]||r.status)," · ",r.title||"Submission"," · ",new Date(r.created_at).toLocaleDateString(),
          r.review_note?h("span",{style:"display:block;font-size:13px;opacity:.85;margin-top:4px"},"The owner: “"+r.review_note+"”"):null),
          ["submitted","changes"].includes(r.status)?h("button",{type:"button",class:"adm-btn sm",onclick:async()=>{if(!window.confirm("Withdraw this submission?"))return;try{await window.EV_CLOUD.withdraw(r.id);drawMine(box)}catch(e){say(e.message)}}},"Withdraw"):null))))}
      catch(e){box.textContent="";box.append(h("p",{class:"adm-muted"},"Your submissions couldn't be loaded: "+e.message))}}

    /* the owner's queue (signs in to the same project as everspire.app) */
    function queueCard(){const card=h("div",{class:"me-card"},h("h3",null,"Review queue"));const body=h("div");card.append(body);
      const draw=async()=>{body.textContent="";if(!window.EV_CLOUD){body.append(h("p",{class:"adm-muted"},"The online queue isn't in this edition."));return}
        body.append(h("p",{class:"adm-muted"},"Checking…"));let u=null;try{u=await window.EV_CLOUD.user()}catch(e){}
        body.textContent="";
        if(!u){const em=h("input",{class:"adm-in",type:"email",placeholder:"Your everspire.app email",autocomplete:"email"}),pw=h("input",{class:"adm-in",type:"password",placeholder:"Password",autocomplete:"current-password"});
          body.append(h("p",{class:"adm-muted"},"Sign in with your everspire.app account to see players' submissions."),em,pw,
            h("button",{type:"button",class:"adm-btn primary",onclick:async()=>{try{await window.EV_CLOUD.signIn(em.value.trim(),pw.value);draw()}catch(e){say(e.message)}}},"Sign in"));return}
        if(!(await window.EV_CLOUD.isOwner())){body.append(h("p",{class:"adm-muted"},"Signed in as "+u.email+", which isn't the owner's account."),h("button",{type:"button",class:"adm-btn sm",onclick:async()=>{await window.EV_CLOUD.signOut();draw()}},"Sign out"));return}
        let rows=[];try{rows=(await window.EV_CLOUD.queue()).filter(r=>r.status!=="withdrawn")}catch(e){body.append(h("p",{class:"adm-muted"},e.message));return}
        const open=rows.filter(r=>["submitted","in_review"].includes(r.status)),done=rows.filter(r=>!["submitted","in_review"].includes(r.status));
        body.append(h("p",{class:"adm-muted"},open.length?open.length+" waiting.":"Nothing waiting."));
        const item=r=>h("li",null,h("span",null,h("b",null,r.author)," · ",r.title||"Submission"," · ",new Date(r.created_at).toLocaleDateString()," · ",STATUS[r.status]||r.status),
          h("button",{type:"button",class:"adm-btn sm",onclick:async()=>{try{const pkg=await window.EV_CLOUD.open(r);if(r.status==="submitted")await window.EV_CLOUD.setStatus(r.id,"in_review","");
            dlg.close();ACAD.reviewSubmission(pkg,{onVerdict:(st,note)=>window.EV_CLOUD.setStatus(r.id,st,note)})}catch(e){say("Couldn't open it: "+e.message)}}},"Open"));
        if(open.length)body.append(h("ul",{class:"adm-changes"},open.map(item)));
        if(done.length)body.append(h("details",null,h("summary",null,"Answered ("+done.length+")"),h("ul",{class:"adm-changes"},done.map(item))));
        body.append(h("button",{type:"button",class:"adm-btn sm",onclick:draw},"Refresh"))};
      draw();return card}

    /* step 3, the owner */
    function stepCanon(p){const d=drafts();
      const imp=h("input",{type:"file",accept:"application/json,.json",style:"display:none",onchange:e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{let x=null;try{x=JSON.parse(t)}catch(er){}
        dlg.close();if(ACAD.reviewSubmission)ACAD.reviewSubmission(x||{});else say("The review tool isn't in this edition.")})}});
      A(p,h("div",{class:"me-cards"},
        h("div",{class:"me-card"},h("h3",null,"Send to canon"),
          h("p",{class:"adm-muted"},count()?"One file with everything here: new things, changes, page styles and Keeper picks. Give it to Claude; it goes into the girls' files and goes live for everyone.":"Nothing waiting. Make or change something first."),
          h("button",{type:"button",class:"adm-btn primary",disabled:!count(),onclick:async()=>{const x=drafts();
            const bundle={format:"everspire-canon",v:2,made:new Date().toISOString(),drafts:{edits:x.edits||{},add:x.add||{},credits:x.credits||{},note:x.note||""},styles:await pages(),keepers:keepers()};
            download("everspire_canon_changes.json",JSON.stringify(bundle,null,1),"application/json");say("Saved everspire_canon_changes.json. Give it to Claude to install.")}},"Save the canon file"),
          count()?h("p",{class:"adm-muted",style:"margin-top:10px"},"Once it's live, clear them here so they aren't sent twice: ",h("button",{type:"button",class:"adm-btn sm",onclick:async()=>{if(!window.confirm("Clear everything in My Everspire? Do this only after it's live."))return;
            commit(C.empty(),{admin:true});for(const g of styles())await ENC.pageStyle.removeLocal(g);try{localStorage.removeItem(KEEPKEY)}catch(e){}hub(0)}},"Clear")):null),
        queueCard(),
        h("div",{class:"me-card"},h("h3",null,"Review a submission file"),
          h("p",{class:"adm-muted"},"Open a file a player sent you some other way. The checks run first; then approve all of it or the parts you tick, send it back, or reject it. Approved parts join your changes here."),
          h("button",{type:"button",class:"adm-btn",onclick:()=>imp.click()},"Open a submission"),imp),
        h("div",{class:"me-card"},h("h3",null,"Owner tools"),h("p",{class:"adm-muted"},"Records, moderators, relationships waiting for an author, image prompts and saved editions."),
          h("button",{type:"button",class:"adm-btn",onclick:leave(()=>ACAD.admin.open())},"Open"))))}

    body.append(h("h2",null,"My Everspire"),tabs,pane);
    dlg.append(h("button",{type:"button",class:"adm-x","aria-label":"Close",onclick:close},"×"),body);
    document.body.append(dlg);draw();dlg.showModal();
    dlg.addEventListener("close",()=>{try{ACAD.admin.refreshBtn&&ACAD.admin.refreshBtn()}catch(e){}})}

  ACAD.submit=Object.assign(ACAD.submit||{},{hub,open:()=>hub(),count,name:(ACAD.submit&&ACAD.submit.name)||(()=>{try{return localStorage.getItem("everspire.player.name")||""}catch(e){return ""}})});
  /* the header button counts what waits here */
  try{ACAD.admin.refreshBtn&&ACAD.admin.refreshBtn()}catch(e){}
  document.addEventListener("everspire:keeper",()=>{try{ACAD.admin.refreshBtn&&ACAD.admin.refreshBtn()}catch(e){}});
})();
