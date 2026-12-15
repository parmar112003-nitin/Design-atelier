const V='atelier-v22';
const CORE=['./','index.html','css/app.css','js/app.js','vendor/firebase/firebase-app.js','vendor/firebase/firebase-auth.js','vendor/firebase/firebase-firestore.js','js/firebase-config.js','manifest.webmanifest','fonts/jakarta-latin.woff2','fonts/jakarta-latin-ext.woff2','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png','data/curriculum.js','data/paths.js','data/illus-01-15.js','data/illus-16-30.js','data/illus-31-45.js','data/illus-46-60.js','data/illus-61-75.js','data/illus-76-90.js','fonts/caveat-latin.woff2','data/extras-01-15.js','data/extras-16-30.js','data/extras-31-45.js','data/extras-46-60.js','data/extras-61-75.js','data/extras-76-90.js','data/days-01-15.js','data/days-16-30.js','data/days-31-45.js','data/days-46-60.js','data/days-61-75.js','data/days-76-90.js','data/overview-01-15.js','data/overview-16-30.js','data/overview-31-45.js','data/overview-46-60.js','data/overview-61-75.js','data/overview-76-90.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.includes('/audio/'))return;
  // network first so updates always show up; cache is the offline fallback
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
});
