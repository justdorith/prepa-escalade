/* Copie hors connexion. Quand le réseau répond, la page vient toujours de lui : une mise à jour se voit dès l'ouverture suivante. */
const CACHE='renfo-d12961bb',PAGE='./',FICHIERS=[PAGE,'app.js?v=19739c4f','polices/rubik.woff2','icone-192.png','icone.png','icone-180.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('renfo-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const garde=(q,r)=>{if(r.ok){const k=r.clone();caches.open(CACHE).then(c=>c.put(q,k))}return r};
const reseau=u=>Promise.race([fetch(u,{cache:'no-cache'}),new Promise((_,non)=>setTimeout(()=>non(new Error('trop long')),4000))]);
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin)return;
  if(q.mode==='navigate'){if(/\/(index\.html)?$/.test(u.pathname))e.respondWith(reseau(q.url).then(r=>garde(PAGE,r)).catch(()=>caches.match(PAGE)).then(r=>r||fetch(q)));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>garde(q,r))))});
