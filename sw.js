const PREFIX='daley-games:'+self.registration.scope+':';
const CACHE=PREFIX+'1.0.0-audio-little-20261205-1';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('message',event=>{if(event.data==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;const root=new URL('./',self.registration.scope);if(event.request.mode==='navigate'){event.respondWith(caches.open(CACHE).then(cache=>cache.match(new URL('index.html',root).href)).then(r=>r||fetch(event.request)));return}if(FILES.some(f=>new URL(f,root).href===url.href))event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(r=>r||fetch(event.request)))});
