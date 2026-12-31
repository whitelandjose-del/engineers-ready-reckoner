// Change this name with every release, so that phones fetch the new files.
const CACHE='ready-reckoner-v13';
const FILES=['./','index.html','en.js','pwd.html','latest.json','logo.png','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','photos/perumbalam.webp','photos/kumar-bhaskar-varma.webp','photos/sagrada-familia.webp','photos/gordie-howe.webp','photos/crosslake.webp','fonts/inter.woff2','fonts/inter-tight.woff2','fonts/noto-sans-malayalam.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
// github.io apps of one owner share an origin: delete only this app's old caches.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ready-reckoner-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
// Another app on the same origin (the Building Rule calculator) deletes every cache but its own when it updates.
// So refill whatever is missing each time the page opens.
const refill=async()=>{const c=await caches.open(CACHE);for(const f of FILES)if(!await c.match(f)){const r=await fetch(f);if(r.ok)await c.put(f,r)}};
const fresh=async e=>{const c=await caches.open(CACHE),old=await c.match('latest.json');
 const net=fetch(e.request).then(async r=>{if(r.ok)await c.put('latest.json',r.clone());else if(old)return old.clone();return r});
 if(!old)return net;
 e.waitUntil(net.catch(()=>{}));
 return Promise.race([net.catch(()=>old.clone()),new Promise(d=>setTimeout(()=>d(old.clone()),4000))])};
// Saved copy first: a weak signal on site must not hold the page up.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 // News and prices change daily: newest copy first, the saved one when offline or after 4 seconds.
 if(new URL(e.request.url).pathname.endsWith('/latest.json')){e.respondWith(fresh(e));return}
 const nav=e.request.mode==='navigate';
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>m||(nav?c.match('index.html'):null)).then(m=>m||fetch(e.request))));
 if(nav)e.waitUntil(refill().catch(()=>{}))});
