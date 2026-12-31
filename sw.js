// 직장판 키우기 PWA 서비스 워커 (p-light) — 빌드 버전: 7726f4e7
const BUILD_ID = "7726f4e7";
// 이 GitHub Pages 경로에서 만든 캐시만 관리한다. 같은 도메인 아래 다른 게임은 별도다.
const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = 'capy-light:' + SCOPE.pathname + ':';
const CACHE_NAME = CACHE_PREFIX + BUILD_ID;
const matchHere = (req, opts) => caches.match(req, { ...opts, cacheName: CACHE_NAME });
// 먼저 받는 것은 껍데기와 앞 묶음, 글꼴, 첫 화면 그림뿐이다. 나머지는 게임이 다 켜진 뒤 하나씩 받는다(화면이 LATER23을 보낸다)
const CSSFIRST23 = new Set(["./assets/shared.9a00d1652d2b2a3c.css","./assets/shared.eb43c3af2e47ea04.css","./assets/shared.48d5269916943c47.css","./assets/shared.b914354d16886978.css","./assets/shared.c5e423a0ee5d95ca.css","./assets/shared.15d2f0f9a3790cf1.css","./assets/shared.8156d554ee40121f.css","./assets/shared.b27988957a12b421.css","./assets/shared.453234bed29b8cd6.css","./assets/shared.e40478991b91baa8.css","./assets/shared.98b99b3d8d409a2f.css"])
const FIRST23 = (p) => CSSFIRST23.has(p) || p==='./rooftop/heroine22/film-hero.webp' || /^[.][/]($|index|play|manifest|icons[/](?!og[.])|assets[/]core|fonts[/]|bg23[/]title-)/.test(p);
let later23 = null;
// 서버가 잠깐 막으면(429) 기다렸다 다시 부른다. 게임 코드는 먼저 쉬지 않고, 그림과 소리는 0.25초에 하나씩
const wait23 = (ms) => new Promise((ok) => setTimeout(ok, ms));
const get23 = async (req, n = 0) => { const r = await fetch(req); if (r.status !== 429 || n > 4) return r; await wait23([3000, 8000, 20000, 45000, 85000][n] + Math.random() * 1500); return get23(req, n + 1) };
const LATER23 = async () => { const c = await caches.open(CACHE_NAME), has = new Set((await c.keys()).map((r) => r.url)); const code23 = (p) => !/[.](webp|png|jpg|svg|mp3|ogg|m4a|woff2)$/.test(p), rest23 = PRECACHE.filter((p) => !FIRST23(p)); for (const p of [...rest23.filter(code23), ...rest23.filter((p) => !code23(p))]) { const u = new URL(p, SCOPE).href; if (has.has(u)) continue; try { const r = await get23(u); if (r.ok) await c.put(u, r); else if (r.status === 429) return } catch (e) { return } if (!code23(p)) await wait23(250) } };
const PRECACHE = ["./rooftop/heroine22/film-hero.webp","./prime/art/p/bust-c.webp","./icons/apple-touch-icon.png","./icons/favicon-16.png","./icons/favicon-32.png","./icons/icon-192.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/og.png","./rooftop/sky22/day.webp","./rooftop/sky22/dusk.webp","./rooftop/sky22/night.webp","./rooftop/sky22/den.webp","./rooftop/sky22/petskills.webp","./rooftop/sky22/pets.webp","./rooftop/sky22/petgoods.webp","./rooftop/sky22/welcome.webp","./rooftop/sky22/rest-desk.webp","./rooftop/uikit22/ribbon-coral.webp","./rooftop/uikit22/btn-close.webp","./rooftop/uikit22/bar-fill-teal.webp","./rooftop/uikit22/bar-cap.webp","./rooftop/uikit22/slot-common.webp","./rooftop/uikit22/panel-teal.webp","./bg23/ic-atk.webp","./bg23/ic-ckey.webp","./bg23/ic-crown.webp","./bg23/ic-def.webp","./bg23/ic-dia.webp","./bg23/ic-exp.webp","./bg23/ic-gold.webp","./bg23/ic-hp.webp","./bg23/ic-key.webp","./bg23/ic-lock.webp","./bg23/ic-note.webp","./bg23/ic-part.webp","./bg23/ic-pow.webp","./bg23/ic-sheet.webp","./bg23/ic-star.webp","./bg23/ic-star0.webp","./bg23/ic-text.webp","./bg23/ic-ticket.webp","./bg23/ic-time.webp","./bg23/mn-boss.webp","./bg23/mn-box.webp","./bg23/mn-closet.webp","./bg23/mn-dept.webp","./bg23/mn-event.webp","./bg23/mn-gift.webp","./bg23/mn-guild.webp","./bg23/mn-help.webp","./bg23/mn-info.webp","./bg23/mn-menu.webp","./bg23/mn-mission.webp","./bg23/mn-office.webp","./bg23/mn-pet.webp","./bg23/mn-potion.webp","./bg23/mn-raffle.webp","./bg23/mn-rank.webp","./bg23/mn-relic.webp","./bg23/mn-rest.webp","./bg23/mn-ride.webp","./bg23/mn-road.webp","./bg23/mn-sbook.webp","./bg23/mn-seat.webp","./bg23/mn-set.webp","./bg23/mn-skill.webp","./bg23/mn-sound.webp","./bg23/mn-team.webp","./bg23/mn-tower.webp","./bg23/nav-gear.webp","./bg23/nav-promo.webp","./bg23/nav-shop.webp","./bg23/nav-supply.webp","./bg23/nav-work.webp","./bg23/pat-coral.webp","./bg23/pat-deep.webp","./bg23/pat-navy.webp","./bg23/pat-paper.webp","./bg23/pat-teal.webp","./bg23/title-key-f.webp","./bg23/title-key.webp","./bg23/title-logo.webp","./scene23/home-gate-far.webp","./scene23/home-gate-mid.webp","./scene23/home-gate-front.webp","./rooftop/sky22/crew.webp","./bg23/petroof.webp","./rooftop/first-week.webp","./cut/mob3-cute/mob3-home-01/4.webp","./prime/art/p/k-lamp.webp","./prime/art/p/pile.webp","./cut/cur2/book.webp","./cut/cur2/key.webp","./","./index.html","./play.html","./manifest.webmanifest","./assets/core.4e58e1b6.css","./assets/shared.9a00d1652d2b2a3c.css","./assets/shared.eb43c3af2e47ea04.css","./assets/shared.48d5269916943c47.css","./assets/shared.b914354d16886978.css","./assets/shared.c5e423a0ee5d95ca.css","./assets/shared.15d2f0f9a3790cf1.css","./assets/shared.8156d554ee40121f.css","./assets/shared.b27988957a12b421.css","./assets/shared.453234bed29b8cd6.css","./assets/shared.e40478991b91baa8.css","./assets/shared.98b99b3d8d409a2f.css","./assets/shared.2a39bafb85a5db45.css","./assets/shared.4979541924ea5182.css","./assets/shared.317f139302ba3015.css","./assets/shared.1edd0600d23239c4.css","./assets/shared.50668cd7edcf19a1.css","./assets/shared.1dae53a0bb1dbdda.css","./assets/core.cf01c0c7.js","./assets/core.d051974a.js","./assets/core.3d111c48.js","./assets/core.6dca2470.js","./assets/core.26a2166a.js","./assets/core.93a7efac.js","./assets/core.1ba7a131.js","./assets/core.e0ba894f.js","./assets/core.a8e4d157.js","./assets/core.45004e39.js","./assets/core.3abc53c7.js","./assets/core.7158b974.js","./assets/core.a46d4082.js","./assets/core.76c0aeb0.js","./assets/core.a0051e92.js","./assets/core.04411634.js","./assets/rest.361ca5a7.css","./assets/rest.14e75439.js","./assets/rest.e553d9eb.js","./assets/rest.e7245896.js","./assets/rest.09450531.js","./assets/rest.ffa582f5.js","./assets/rest.d368caae.js","./assets/rest.6e6f9447.js","./assets/rest.b0f2a599.js","./assets/rest.0cc54b6c.js","./fonts/pretendard-bold-a.5909daa0.woff2","./fonts/pretendard-bold-b.ec4306bf.woff2","./fonts/nanumsquareroundeb-a.6dab30de.woff2","./fonts/nanumsquareroundeb-b.285f402b.woff2","./gen/cozy/monday.webp","./art-intro/1-bg-c.webp","./art-intro/1-cat.webp","./art-intro/1-hand.webp","./cut/mob3/mob3-05/5.webp","./cut/mob3/mob3-05/6.webp","./cut/mini/turtle-idle.webp","./prime/bg/it-1-far.webp","./prime/bg/it-1-mid.webp","./prime/bg/it-1-floor.webp","./cut/rig/body-c1/1.webp","./cut/rig/body-c1/2.webp","./cut/rig/body-c1/3.webp","./cut/rig/body-c1/4.webp","./cut/rig/heads-1/1.webp","./cut/s/tiers/1.webp","./cut/face/h-common-0-normal.webp","./cut/face-hold/h-common-0-hold1.webp","./cut/face/c-common-0-normal.webp"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE.filter(FIRST23).map((p) =>
        isImmutable(p) ? p : new Request(new URL(p, SCOPE), { cache: 'reload' })
      )))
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
  if (event.data && event.data.type === 'LATER23') event.waitUntil(later23 = later23 || LATER23().finally(() => { later23 = null }));
});

const isImmutable = (pathname) => /\/[a-z0-9_-]+\.[0-9a-f]{8}\.[a-z0-9]+$/i.test(pathname);

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname) || url.pathname.includes('/movie.')) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('/play.html') || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .catch(() => matchHere('./index.html', { ignoreSearch: true })
          .then((hit) => hit || matchHere(req, { ignoreSearch: true }))
          .then((hit) => hit || matchHere('./play.html', { ignoreSearch: true }))
        )
    );
    return;
  }

  if (isImmutable(url.pathname)) {
    event.respondWith(
      matchHere(req).then((cached) => {
        if (cached) return cached;
        return get23(req).then((res) => {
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
      return get23(req).then((res) => {
        if (res && res.ok && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      });
    })
  );
});
