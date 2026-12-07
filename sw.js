const BASE=new URL("./",self.location.href);
const CACHE="joker-security-shell-v8";
const CORE=["./","./index.html","./auth.html","./dashboard.html","./scanner.html","./accounts.html","./devices.html","./devicecheck.html","./checklist.html","./emergency.html","./settings.html","./style.css","./app.js","./manifest.webmanifest","./joker.svg"].map(path=>new URL(path,BASE).href);
const INDEX=new URL("./index.html",BASE).href;
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)));self.skipWaiting()});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))));self.clients.claim()});
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET")return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(CORE.includes(req.url)){event.respondWith(fetch(req).then(res=>{if(res.ok)caches.open(CACHE).then(cache=>cache.put(req,res.clone()));return res}).catch(()=>caches.match(req).then(hit=>hit||caches.match(INDEX))));return}
 if(req.mode==="navigate"){event.respondWith(fetch(req).catch(()=>caches.match(req).then(hit=>hit||caches.match(INDEX))))}
});