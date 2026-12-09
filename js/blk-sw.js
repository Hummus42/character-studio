/*FAMSYNC-END*/
/*SW-BEGIN*/
/* v312: the art lives in assets/, and a service worker keeps what has been seen on the device. Off on localhost so a local test never serves stale art; add ?sw=1 to try it there. */
(function(){try{if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol))return;
  /* 3.83: the public site (everspire.app) has no sw.js; drop any worker a browser kept from an earlier visit */
  if(typeof EVERSPIRE_EDITION!=="undefined"&&EVERSPIRE_EDITION==="public"){navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister())).catch(()=>{});return}
  const local=/^(localhost|127.0.0.1|[::1])$/.test(location.hostname);if(local&&!/[?&]sw=1/.test(location.search))return;
  const go=()=>navigator.serviceWorker.register("sw.js").catch(()=>{});
  if(document.readyState==="complete")setTimeout(go,3000);else window.addEventListener("load",()=>setTimeout(go,3000))}catch(e){}})();
