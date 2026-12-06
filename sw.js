const CACHE='mai-private-shell-v9:'+self.registration.scope;
const SHELL=['./','./index.html','./app.js?v=9','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('mai-private-shell-')||k.startsWith('mai-github-shell-'))&&k.endsWith(self.registration.scope)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
// Configuración siempre desde la red: nunca usar configuración vieja ni demo por error.
if(u.pathname.endsWith('/firebase-config.js')){e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('window.MAI_CONFIG={enabled:true};',{headers:{'Content-Type':'application/javascript'}})));return;}
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match(new URL('./index.html',self.registration.scope).href)));return;}
if(!SHELL.includes(u.href))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r}).catch(()=>caches.match(e.request)))
});
