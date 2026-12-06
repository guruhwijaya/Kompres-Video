/* Mengaktifkan multi-thread (SharedArrayBuffer) di GitHub Pages lewat header COOP/COEP.
   Taruh di folder yang sama dengan index.html. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  let r=e.request;
  if(r.cache==='only-if-cached'&&r.mode!=='same-origin')return;
  if(r.mode==='no-cors')r=new Request(r,{credentials:'omit'});
  e.respondWith(fetch(r).then(res=>{
    if(res.status===0)return res;
    const h=new Headers(res.headers);
    h.set('Cross-Origin-Embedder-Policy','credentialless');
    h.set('Cross-Origin-Opener-Policy','same-origin');
    return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h});
  }).catch(()=>fetch(e.request)));
});
