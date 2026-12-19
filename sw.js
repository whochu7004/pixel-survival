// 예전 주소의 오프라인 저장을 지우고 스스로 꺼져요. 게임은 https://whochu7004.github.io/pixel-survival/ 로 옮겼어요.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())await caches.delete(k);await self.registration.unregister();for(const c of await self.clients.matchAll({type:"window"}))c.navigate(c.url)})())});
