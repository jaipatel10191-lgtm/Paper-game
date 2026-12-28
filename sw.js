// Keeps a copy of the game on the phone so it opens with no signal.
// When online it fetches the newest copy, which shows the next time the game is opened.
const CACHE='paper-game';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','gochi.woff2','lilita.woff2','nunito.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const live=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(e.request,r.clone())}return r});
  e.waitUntil(live.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||live));
});
