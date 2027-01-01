/* Copie hors connexion. Quand le réseau répond, la page vient toujours de lui : une mise à jour se voit dès l'ouverture suivante. */
const CACHE='renfo-2e96a06e',PAGE='./',FICHIERS=[PAGE,'app.js?v=9c0dd7c3','polices/rubik.woff2','icone-192.png','icone.png','icone-180.png','badge.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('renfo-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const garde=(q,r)=>{if(r.ok){const k=r.clone();caches.open(CACHE).then(c=>c.put(q,k))}return r};
const reseau=u=>Promise.race([fetch(u,{cache:'no-cache'}),new Promise((_,non)=>setTimeout(()=>non(new Error('trop long')),4000))]);
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin)return;
  if(q.mode==='navigate'){if(/\/(index\.html)?$/.test(u.pathname))e.respondWith(reseau(q.url).then(r=>garde(PAGE,r)).catch(()=>caches.match(PAGE)).then(r=>r||fetch(q)));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>garde(q,r))))});
/* rappel du soir : le texte vient du programme gardé dans le téléphone (soirs.json, écrit par la page) ; à défaut, du message reçu */
const SV='https://renfo-escalade-notifs.justdorith.workers.dev';
const affiche=async d=>{
  let n={},x;try{n=d.json().notification}catch{}
  if(n.tag!=='essai'){const t=new Date(),j=[t.getFullYear(),t.getMonth()+1,t.getDate()].map((v,i)=>String(v).padStart(i?2:4,'0')).join('-');try{x=(await(await caches.match('soirs.json',{cacheName:'rappel'})).json())[j]}catch{}}
  const rien=x===0,[titre,body]=x||(rien?["C'est déjà noté pour ce soir",'Rien à faire.']:[n.title||'Séance du soir',n.body||'15 minutes, quand tu veux.']);
  await self.registration.showNotification(titre,{body,tag:n.tag||'soir',renotify:!rien,silent:rien,icon:'icone-192.png',badge:'badge.png',lang:'fr'});
  for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))c.postMessage({recu:n.tag||'soir'})};
self.addEventListener('push',e=>e.waitUntil(affiche(e.data)));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow('./')}))});
/* le navigateur a changé d'adresse d'envoi : les réglages suivent */
self.addEventListener('pushsubscriptionchange',e=>e.waitUntil((async()=>{
  const a=e.oldSubscription;if(!a)return;
  const{endpoint,keys:{p256dh,auth}}=(e.newSubscription||await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:a.options.applicationServerKey})).toJSON();
  await fetch(SV+'/rappel',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint,p256dh,auth,ancien:a.endpoint,reprise:true})})})()));
