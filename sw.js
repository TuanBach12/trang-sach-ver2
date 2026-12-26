/* Trang Sách — service worker scoped to the hosting subdirectory. */
const BASE=self.registration.scope;
const PREFIX='trang-sach-pwa-'+encodeURIComponent(BASE)+'-';
const CACHE=PREFIX+'v3-flat-20261226';
const FILES=[
  "./",
  "index.html",
  "manifest.webmanifest",
  "app-icon.png",
  "app-icon-192.png",
  "pdf.min.mjs",
  "pdf.worker.min.mjs",
  "pdf-assets.mjs",
  "CGATS001Compat-v2-micro.icc",
  "qcms_bg.wasm",
  "openjpeg_nowasm_fallback.js"
];
const absolute=path=>new URL(path,BASE).href;
const known=new Set(FILES.map(absolute));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    for(let i=0;i<FILES.length;i+=20){
      await cache.addAll(FILES.slice(i,i+20).map(p=>new Request(absolute(p),{cache:'reload'})));
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(BASE))return;
  const u=new URL(req.url);if(u.origin!==self.location.origin)return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{const network=await fetch(req);if(network.ok)return network;}catch{}
      return (await cache.match(absolute('index.html'))) || (await cache.match(absolute('./'))) || Response.error();
    })());return;
  }
  const key=u.origin+u.pathname;
  if(!known.has(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE),cached=await cache.match(key);
    if(cached)return cached;
    const res=await fetch(req);
    if(res.ok)await cache.put(key,res.clone());
    return res;
  })());
});
