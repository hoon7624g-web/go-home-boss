// 직장판 키우기 PWA 서비스 워커 (p-light) — 빌드 버전: b811f2d7
const BUILD_ID = "b811f2d7";
// 이 GitHub Pages 경로에서 만든 캐시만 관리한다. 같은 도메인 아래 다른 게임은 별도다.
const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = 'capy-light:' + SCOPE.pathname + ':';
const CACHE_NAME = CACHE_PREFIX + BUILD_ID;
const matchHere = (req, opts) => caches.match(req, { ...opts, cacheName: CACHE_NAME });
const PRECACHE = ["./","./index.html","./play.html","./manifest.webmanifest","./assets/core.e62d8786.css","./assets/core.f8c996d5.js","./assets/rest.6e7f9a17.css","./assets/rest.663aaa5b.js","./fonts/pretendard-bold-a.3e90cbd4.woff2","./fonts/pretendard-bold-b.4c0f2b70.woff2","./fonts/nanumsquareroundeb-a.548c3190.woff2","./fonts/nanumsquareroundeb-b.c4b2ff43.woff2","./gen/cozy/title.webp","./gen/cozy/monday.webp","./art-intro/1-bg-c.webp","./art-intro/1-cat.webp","./art-intro/1-hand.webp","./cut/mob3/mob3-05/5.webp","./cut/mob3/mob3-05/6.webp","./cut/mini/turtle-idle.webp","./prime/bg/it-1-far.webp","./prime/bg/it-1-mid.webp","./prime/bg/it-1-floor.webp","./cut/rig/body-c1/1.webp","./cut/rig/body-c1/2.webp","./cut/rig/body-c1/3.webp","./cut/rig/body-c1/4.webp","./cut/rig/heads-1/1.webp","./cut/s/tiers/1.webp","./cut/face/h-common-0-normal.webp","./cut/face-hold/h-common-0-hold1.webp","./cut/face/c-common-0-normal.webp"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map(async (key) => {
        if (key === CACHE_NAME) return;
        if (key.startsWith(CACHE_PREFIX)) return caches.delete(key);
        if (!/^capy-light-[0-9a-f]{8}$/.test(key)) return;
        const oldCache = await caches.open(key);
        const files = await oldCache.keys();
        if (files.some(x=>x.url===SCOPE.href) && files.every(x=>x.url.startsWith(SCOPE.href))) return caches.delete(key);
      })))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

const isImmutable = (pathname) => /\/[a-z0-9_-]+\.[0-9a-f]{8}\.[a-z0-9]+$/i.test(pathname);

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname) || url.pathname.includes('/movie.')) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('/play.html') || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./index.html', clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => matchHere(req, { ignoreSearch: true })
          .then((hit) => hit || matchHere('./index.html', { ignoreSearch: true }))
          .then((hit) => hit || matchHere('./play.html', { ignoreSearch: true }))
        )
    );
    return;
  }

  if (isImmutable(url.pathname)) {
    event.respondWith(
      matchHere(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    matchHere(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      });
    })
  );
});
