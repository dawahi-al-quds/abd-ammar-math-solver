// network first, cached copy when offline
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open("v1").then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
