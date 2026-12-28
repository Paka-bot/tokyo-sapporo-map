// 한 번 연 화면을 남겨 두어 인터넷이 끊겨도 열리게 한다
const N='map-1',KEEP=/\/(tiles|photo|thumb)\/|cdn\.jsdelivr\.net|fonts\.gstatic\.com/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const save=(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(N).then(x=>x.put(q,c)).catch(()=>{})}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith('http'))return;
  if(KEEP.test(q.url))e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>save(q,r))));
  else e.respondWith(fetch(q).then(r=>save(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||Response.error())))});
