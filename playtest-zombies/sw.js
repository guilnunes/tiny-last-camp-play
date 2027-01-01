// Tiny Last Camp: keeps this companion's own page on the phone; network first, so updates show at once.
const C="tiny-last-camp-0.148.0-zombies3b",MINE=['./','manifest.webmanifest',"icon.svg","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"]
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(MINE)));self.skipWaiting()})
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()})
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),s=new URL(self.registration.scope);if(e.request.method!='GET'||u.origin!=s.origin||!u.pathname.startsWith(s.pathname)||u.search)return
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))})
