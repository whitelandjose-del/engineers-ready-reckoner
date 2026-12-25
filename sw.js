// Change this name with every release, so that phones fetch the new files.
const CACHE='ready-reckoner-v1';
const FILES=['./','index.html','logo.png','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','fonts/inter.woff2','fonts/inter-tight.woff2','fonts/noto-sans-malayalam.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
// github.io apps of one owner share an origin: delete only this app's old caches.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ready-reckoner-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
// Another app on the same origin (the Building Rule calculator) deletes every cache but its own when it updates.
// So refill whatever is missing each time the page opens.
const refill=async()=>{const c=await caches.open(CACHE);for(const f of FILES)if(!await c.match(f)){const r=await fetch(f);if(r.ok)await c.put(f,r)}};
// Saved copy first: a weak signal on site must not hold the page up.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const nav=e.request.mode==='navigate';
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>m||(nav?c.match('index.html'):null)).then(m=>m||fetch(e.request))));
 if(nav)e.waitUntil(refill().catch(()=>{}))});
