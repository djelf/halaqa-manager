const V="halaqa-v36b",STATIC=["quran.txt","warsh.ttf","warsh_maghribi.ttf","icon-192.png","icon-512.png","manifest.webmanifest"],CDN=["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await Promise.allSettled([(async()=>{const r=await fetch("./",{cache:"reload"});if(r&&r.ok)await c.put(new Request("./"),await clean(r))})(),...STATIC.map(async u=>{const r=await fetch(u,{cache:"reload"});if(r&&r.ok)await c.put(u,r)}),...CDN.map(async u=>c.put(u,await fetch(u,{mode:"no-cors"})))]);self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
const clean=async r=>{if(!r||!r.redirected)return r;const b=await r.blob();return new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})};
/* القشرة: من الذاكرة فورًا ثم تحديث في الخلفية (لا انتظار للشبكة إطلاقًا) */
const shell=(e,key,req)=>{const p=(async()=>{const c=await caches.open(V),m=await c.match(key,{ignoreSearch:true});
 const upd=(async()=>{try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),8000);const r=await clean(await fetch(req,{signal:ctl.signal}));clearTimeout(t);if(r&&r.ok)await c.put(key,r.clone());return r}catch(x){return null}})();
 e.waitUntil(upd);if(m)return m;const r=await upd;return r||Response.error()})();return p};
const cacheFirst=async req=>{const c=await caches.open(V),m=await c.match(req);if(m)return m;const r=await fetch(req);if(r&&(r.ok||r.type==="opaque"))c.put(req,r.clone());return r};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){const p=u.pathname,nav=r.mode==="navigate"||p.endsWith("/")||p.endsWith("index.html");
  if(nav)return e.respondWith(shell(e,new Request("./"),new Request("./")));
  if(p.endsWith("manifest.webmanifest"))return e.respondWith(shell(e,r,r));
  return e.respondWith(cacheFirst(r))}
 if(/googleapis\.com|gstatic\.com|cdnjs\.cloudflare\.com/.test(u.host))e.respondWith(cacheFirst(r).catch(()=>Response.error()))});
self.addEventListener("notificationclick",e=>{e.notification.close();const go=(e.notification.data||{}).go||"";e.waitUntil((async()=>{const cs=await clients.matchAll({type:"window",includeUncontrolled:true});for(const c of cs){try{await c.focus()}catch(_){}c.postMessage({hq:"go",go});return}await clients.openWindow("./"+(go?"?go="+go:""))})())});
