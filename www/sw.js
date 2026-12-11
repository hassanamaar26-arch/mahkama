const V='mahkama-1';
const FILES=['./','index.html','css/app.css','js/app.js','data/lessons.js','data/quiz.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png',
'fonts/plex-arabic-400-normal.woff2','fonts/plex-arabic-600-normal.woff2','fonts/plex-arabic-700-normal.woff2','fonts/plex-latin-400-normal.woff2','fonts/plex-latin-600-normal.woff2','fonts/plex-latin-700-normal.woff2',
'fonts/cairo-arabic-700-normal.woff2','fonts/cairo-arabic-800-normal.woff2','fonts/cairo-arabic-900-normal.woff2','fonts/cairo-latin-700-normal.woff2','fonts/cairo-latin-800-normal.woff2','fonts/cairo-latin-900-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res;})))});
