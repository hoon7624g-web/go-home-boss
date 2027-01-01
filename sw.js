
const BUILD_ID = "d2ccc76a";
const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = 'capy-light:' + SCOPE.pathname + ':';
const CACHE_NAME = CACHE_PREFIX + BUILD_ID;
const matchHere = (req, opts) => caches.match(req, { ...opts, cacheName: CACHE_NAME });
const CSSFIRST23 = new Set(["./assets/shared.9c95b5f325520d4e.css","./assets/shared.228ed98c828410a3.css","./assets/shared.b914354d16886978.css","./assets/shared.f9c210e80e407301.css","./assets/shared.15d2f0f9a3790cf1.css","./assets/shared.8156d554ee40121f.css","./assets/shared.b27988957a12b421.css","./assets/shared.453234bed29b8cd6.css","./assets/shared.e40478991b91baa8.css","./assets/shared.78e1accd00dde170.css"])
const FIRST23 = (p) => CSSFIRST23.has(p) || p==='./rooftop/heroine22/film-hero.webp' || /^[.][/]($|index|play|manifest|icons[/](?!og[.])|assets[/]core|fonts[/]|bg23[/]title-)/.test(p);
let later23 = null;
const wait23 = (ms) => new Promise((ok) => setTimeout(ok, ms));
const get23 = async (req, n = 0) => { const r = await fetch(req); if (r.status !== 429 || n > 4) return r; await wait23([3000, 8000, 20000, 45000, 85000][n] + Math.random() * 1500); return get23(req, n + 1) };
const ART24 = "assets/art.2b621746.bin";
const unpack24 = async (c) => {
  try {
    const mark = new URL(ART24, SCOPE).href; if (await c.match(mark)) return;
    const r = await get23(mark); if (!r.ok) return;
    const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
    let at = 4 + n; const put = head.map(([p, size, type]) => { const s = b.slice(at, at + size); at += size; return [p, s, type] });
    if (at !== b.byteLength) return;
    for (let i = 0; i < put.length; i += 40) await Promise.all(put.slice(i, i + 40).map(([p, s, type]) => c.put(new URL(p, SCOPE).href, new Response(s, { headers: { 'content-type': type, 'content-length': String(s.byteLength) } }))));
    await c.put(mark, new Response('1'));
  } catch (e) {}
};
let art24 = null;
const LATER23 = async () => { const c = await caches.open(CACHE_NAME), has = new Set((await c.keys()).map((r) => r.url)); const code23 = (p) => !/[.](webp|png|jpg|svg|mp3|ogg|m4a|woff2)$/.test(p), rest23 = PRECACHE.filter((p) => !FIRST23(p)); for (const p of [...rest23.filter(code23), ...rest23.filter((p) => !code23(p))]) { const u = new URL(p, SCOPE).href; if (has.has(u) || await c.match(u)) continue; try { const r = await get23(u); if (r.ok) await c.put(u, r); else if (r.status === 429) return } catch (e) { return } if (!code23(p)) await wait23(250) } };
const PRECACHE = ["./rooftop/heroine22/film-hero.webp","./prime/art/p/bust-c.webp","./icons/apple-touch-icon.png","./icons/favicon-16.png","./icons/favicon-32.png","./icons/icon-192.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/og.png","./rooftop/sky22/day.webp","./rooftop/sky22/dusk.webp","./rooftop/sky22/night.webp","./rooftop/sky22/den.webp","./rooftop/sky22/petskills.webp","./rooftop/sky22/pets.webp","./rooftop/sky22/petgoods.webp","./rooftop/sky22/welcome.webp","./rooftop/sky22/rest-desk.webp","./rooftop/uikit22/ribbon-coral.webp","./rooftop/uikit22/btn-close.webp","./rooftop/uikit22/bar-fill-teal.webp","./rooftop/uikit22/bar-cap.webp","./rooftop/uikit22/slot-common.webp","./rooftop/uikit22/panel-teal.webp","./bg23/ic-atk.webp","./bg23/ic-ckey.webp","./bg23/ic-crown.webp","./bg23/ic-def.webp","./bg23/ic-dia.webp","./bg23/ic-exp.webp","./bg23/ic-gold.webp","./bg23/ic-hp.webp","./bg23/ic-key.webp","./bg23/ic-lock.webp","./bg23/ic-note.webp","./bg23/ic-part.webp","./bg23/ic-pow.webp","./bg23/ic-sheet.webp","./bg23/ic-star.webp","./bg23/ic-star0.webp","./bg23/ic-text.webp","./bg23/ic-ticket.webp","./bg23/ic-time.webp","./bg23/mn-boss.webp","./bg23/mn-box.webp","./bg23/mn-closet.webp","./bg23/mn-dept.webp","./bg23/mn-event.webp","./bg23/mn-gift.webp","./bg23/mn-guild.webp","./bg23/mn-help.webp","./bg23/mn-info.webp","./bg23/mn-menu.webp","./bg23/mn-mission.webp","./bg23/mn-office.webp","./bg23/mn-pet.webp","./bg23/mn-potion.webp","./bg23/mn-raffle.webp","./bg23/mn-rank.webp","./bg23/mn-relic.webp","./bg23/mn-rest.webp","./bg23/mn-ride.webp","./bg23/mn-road.webp","./bg23/mn-sbook.webp","./bg23/mn-seat.webp","./bg23/mn-set.webp","./bg23/mn-skill.webp","./bg23/mn-sound.webp","./bg23/mn-team.webp","./bg23/mn-tower.webp","./bg23/nav-gear.webp","./bg23/nav-promo.webp","./bg23/nav-shop.webp","./bg23/nav-supply.webp","./bg23/nav-work.webp","./bg23/pat-coral.webp","./bg23/pat-deep.webp","./bg23/pat-navy.webp","./bg23/pat-paper.webp","./bg23/pat-teal.webp","./bg23/title-back.webp","./bg23/title-cast.webp","./bg23/title-f.webp","./bg23/title-face.webp","./bg23/title-m.webp","./bg23/title-ui.webp","./bg23/title-wide.webp","./scene23/home-gate-far.webp","./scene23/home-gate-mid.webp","./scene23/home-gate-front.webp","./rooftop/sky22/crew.webp","./bg23/petroof.webp","./kit25/check.webp","./kit25/pat.webp","./kit25/ic/aa.webp","./kit25/ic/atk.webp","./kit25/ic/bag.webp","./kit25/ic/book.webp","./kit25/ic/boss.webp","./kit25/ic/box.webp","./kit25/ic/charm.webp","./kit25/ic/ckey.webp","./kit25/ic/closet.webp","./kit25/ic/cloth.webp","./kit25/ic/crown.webp","./kit25/ic/def.webp","./kit25/ic/dex.webp","./kit25/ic/dia.webp","./kit25/ic/event.webp","./kit25/ic/feast.webp","./kit25/ic/fish.webp","./kit25/ic/gift.webp","./kit25/ic/gold.webp","./kit25/ic/help.webp","./kit25/ic/hp.webp","./kit25/ic/info.webp","./kit25/ic/key.webp","./kit25/ic/lock.webp","./kit25/ic/menu.webp","./kit25/ic/mission.webp","./kit25/ic/mix.webp","./kit25/ic/next.webp","./kit25/ic/note.webp","./kit25/ic/part.webp","./kit25/ic/pet.webp","./kit25/ic/pow.webp","./kit25/ic/rank.webp","./kit25/ic/relic.webp","./kit25/ic/rest.webp","./kit25/ic/ride.webp","./kit25/ic/road.webp","./kit25/ic/rt.webp","./kit25/ic/s.webp","./kit25/ic/set.webp","./kit25/ic/skill.webp","./kit25/ic/sound.webp","./kit25/ic/star.webp","./kit25/ic/team.webp","./kit25/ic/time.webp","./kit25/ic/tonic.webp","./kit25/ic/tower.webp","./kit25/ic/x.webp","./front25/gate-autumn.webp","./front25/gate-rain.webp","./front25/gate-sakura.webp","./front25/gate-snow.webp","./front25/gate.webp","./front25/lobby.webp","./front25/night.webp","./front25/office.webp","./front25/roof.webp","./front25/top.webp","./gear25/room.webp","./shop25/desk.webp","./shop25/dia0.webp","./shop25/dia1.webp","./shop25/dia2.webp","./shop25/dia3.webp","./shop25/dusk.webp","./shop25/envelope.webp","./shop25/plate.webp","./bg23/shop-gem.webp","./bg23/shop-pass.webp","./bg23/shop-roulette.webp","./bg23/shop-stall.webp","./bg23/shop-tailor.webp","./bg23/meeting.webp","./rooftop/shop23/ic-adskip.webp","./rooftop/shop23/lan_01.webp","./rooftop/shop23/lan_02.webp","./rooftop/shop23/lan_03.webp","./rooftop/shop23/lan_05.webp","./rooftop/shop23/lan_06.webp","./rooftop/shop23/lan_07.webp","./rooftop/shop23/lan_08.webp","./rooftop/shop23/lan_09.webp","./rooftop/shop23/lan_10.webp","./rooftop/shop23/lan_11.webp","./rooftop/shop23/lan_13.webp","./rooftop/shop23/lan_14.webp","./rooftop/shop23/stp_01.webp","./rooftop/shop23/stp_02.webp","./rooftop/shop23/stp_03.webp","./rooftop/shop23/stp_04.webp","./rooftop/shop23/stp_05.webp","./rooftop/shop23/stp_06.webp","./rooftop/shop23/stp_07.webp","./rooftop/shop23/stp_08.webp","./rooftop/shop23/stp_09.webp","./rooftop/shop23/stp_11.webp","./rooftop/shop23/stp_12.webp","./rooftop/shop23/stp_13.webp","./cut/gear2/badge-1.webp","./cut/gear2/badge-2.webp","./cut/gear2/badge-3.webp","./cut/gear2/badge-4.webp","./cut/gear2/badge-5.webp","./cut/gear2/badge-6.webp","./cut/gear2/cup-1.webp","./cut/gear2/cup-2.webp","./cut/gear2/cup-3.webp","./cut/gear2/cup-4.webp","./cut/gear2/cup-5.webp","./cut/gear2/cup-6.webp","./cut/gear2/ear-1.webp","./cut/gear2/ear-2.webp","./cut/gear2/ear-3.webp","./cut/gear2/ear-4.webp","./cut/gear2/ear-5.webp","./cut/gear2/ear-6.webp","./cut/gear2/glasses-1.webp","./cut/gear2/glasses-2.webp","./cut/gear2/glasses-3.webp","./cut/gear2/glasses-4.webp","./cut/gear2/glasses-5.webp","./cut/gear2/glasses-6.webp","./cut/gear2/jacket-1.webp","./cut/gear2/jacket-2.webp","./cut/gear2/jacket-3.webp","./cut/gear2/jacket-4.webp","./cut/gear2/jacket-5.webp","./cut/gear2/jacket-6.webp","./cut/gear2/jumper-1.webp","./cut/gear2/jumper-2.webp","./cut/gear2/jumper-3.webp","./cut/gear2/jumper-4.webp","./cut/gear2/jumper-5.webp","./cut/gear2/jumper-6.webp","./cut/gear2/keyboard-1.webp","./cut/gear2/keyboard-2.webp","./cut/gear2/keyboard-3.webp","./cut/gear2/keyboard-4.webp","./cut/gear2/keyboard-5.webp","./cut/gear2/keyboard-6.webp","./cut/gear2/pen-1.webp","./cut/gear2/pen-2.webp","./cut/gear2/pen-3.webp","./cut/gear2/pen-4.webp","./cut/gear2/pen-5.webp","./cut/gear2/pen-6.webp","./cut/gear2/shoes-1.webp","./cut/gear2/shoes-2.webp","./cut/gear2/shoes-3.webp","./cut/gear2/shoes-4.webp","./cut/gear2/shoes-5.webp","./cut/gear2/shoes-6.webp","./cut/gear2/stapler-1.webp","./cut/gear2/stapler-2.webp","./cut/gear2/stapler-3.webp","./cut/gear2/stapler-4.webp","./cut/gear2/stapler-5.webp","./cut/gear2/stapler-6.webp","./cut/gear2/suit-1.webp","./cut/gear2/suit-2.webp","./cut/gear2/suit-3.webp","./cut/gear2/suit-4.webp","./cut/gear2/suit-5.webp","./cut/gear2/suit-6.webp","./cut/gear2/watch-1.webp","./cut/gear2/watch-2.webp","./cut/gear2/watch-3.webp","./cut/gear2/watch-4.webp","./cut/gear2/watch-5.webp","./cut/gear2/watch-6.webp","./cut/ui/stat-icons-1/5.webp","./rooftop/skins22/a_coffee_lord-face.webp","./rooftop/skins22/a_coffee_lord.webp","./rooftop/skins22/a_hanbok_gat-face.webp","./rooftop/skins22/a_hanbok_gat.webp","./rooftop/skins22/album_sunset-face.webp","./rooftop/skins22/album_sunset.webp","./rooftop/skins22/c_rain_poncho-face.webp","./rooftop/skins22/c_rain_poncho.webp","./rooftop/skins22/cute_bear_suit-face.webp","./rooftop/skins22/cute_bear_suit.webp","./rooftop/skins22/cute_chick_rain-face.webp","./rooftop/skins22/cute_chick_rain.webp","./rooftop/skins22/cute_seal_mochi-face.webp","./rooftop/skins22/cute_seal_mochi.webp","./rooftop/skins22/s_autumn_coat-face.webp","./rooftop/skins22/s_autumn_coat.webp","./rooftop/skins22/s_bear_leave-face.webp","./rooftop/skins22/s_bear_leave.webp","./rooftop/skins22/s_castle_prince-face.webp","./rooftop/skins22/s_castle_prince.webp","./rooftop/skins22/s_singer_today-face.webp","./rooftop/skins22/s_singer_today.webp","./rooftop/skins22/s_wind_corridor-face.webp","./rooftop/skins22/s_wind_corridor.webp","./rooftop/skins22/ss_beach_parasol-face.webp","./rooftop/skins22/ss_beach_parasol.webp","./rooftop/skins22/ss_frost_ac-face.webp","./rooftop/skins22/ss_frost_ac.webp","./rooftop/skins22/ss_moon_rabbit-face.webp","./rooftop/skins22/ss_moon_rabbit.webp","./rooftop/skins22/sss_golden_clock-face.webp","./rooftop/skins22/sss_golden_clock.webp","./rooftop/skins22/sss_rocket_chair-face.webp","./rooftop/skins22/sss_rocket_chair.webp","./rooftop/forge23/forge-mole-1.webp","./rooftop/forge23/forge-mole-2.webp","./rooftop/forge23/forge.webp","./rooftop/menu22/career.webp","./rooftop/away22/chest-empty.webp","./rooftop/away22/chest-full.webp","./rooftop/away22/chest-mid.webp","./cut/box2/parcel-closed.webp","./cut/box2/parcel-open.webp","./rooftop/fight25/tape-normal.webp","./rooftop/fight25/tape-warning.webp","./rooftop/fight25/snip-slash.webp","./prime/art/p/k-bell.webp","./prime/art/p/k-boxes.webp","./prime/art/p/k-cat.webp","./prime/art/p/k-chair.webp","./prime/art/p/k-coffee.webp","./prime/art/p/k-fist.webp","./prime/art/p/k-lamp.webp","./prime/art/p/k-memo.webp","./prime/art/p/k-nap.webp","./prime/art/p/k-pen.webp","./prime/art/p/k-plane.webp","./prime/art/p/k-staple.webp","./prime/art/p/shield.webp","./rooftop/abilities-17.webp","./rooftop/cards22/alarm.webp","./rooftop/cards22/bench.webp","./rooftop/cards22/blind.webp","./rooftop/cards22/board.webp","./rooftop/cards22/boxes.webp","./rooftop/cards22/brace.webp","./rooftop/cards22/bread.webp","./rooftop/cards22/button.webp","./rooftop/cards22/can.webp","./rooftop/cards22/cart.webp","./rooftop/cards22/choco.webp","./rooftop/cards22/closet-key.webp","./rooftop/cards22/closet-keys.webp","./rooftop/cards22/coupon.webp","./rooftop/cards22/donkatsu.webp","./rooftop/cards22/drawer.webp","./rooftop/cards22/elevator.webp","./rooftop/cards22/gift-open.webp","./rooftop/cards22/gimbap.webp","./rooftop/cards22/give.webp","./rooftop/cards22/gukbap.webp","./rooftop/cards22/hansik.webp","./rooftop/cards22/iceame.webp","./rooftop/cards22/jacket.webp","./rooftop/cards22/jeyuk.webp","./rooftop/cards22/keys.webp","./rooftop/cards22/leaf.webp","./rooftop/cards22/lostbox.webp","./rooftop/cards22/lots.webp","./rooftop/cards22/medkit.webp","./rooftop/cards22/memo.webp","./rooftop/cards22/minutes.webp","./rooftop/cards22/mix.webp","./rooftop/cards22/mystery.webp","./rooftop/cards22/nap.webp","./rooftop/cards22/note.webp","./rooftop/cards22/phone.webp","./rooftop/cards22/pot.webp","./rooftop/cards22/roof.webp","./rooftop/cards22/samgak.webp","./rooftop/cards22/share.webp","./rooftop/cards22/shoes.webp","./rooftop/cards22/shot.webp","./rooftop/cards22/snackbag.webp","./rooftop/cards22/soup.webp","./rooftop/cards22/spicy.webp","./rooftop/cards22/stairs.webp","./rooftop/cards22/stretch.webp","./rooftop/cards22/tangerine.webp","./rooftop/cards22/teabag.webp","./rooftop/cards22/tumbler.webp","./rooftop/cards22/wallet.webp","./rooftop/cards22/water.webp","./rooftop/cards22/window.webp","./rooftop/endx22/confetti-burst.webp","./rooftop/sf25/_hit-ink.webp","./rooftop/sf25/_hit-metal.webp","./rooftop/sf25/_hit-paper.webp","./rooftop/sf25/_hit-soft.webp","./rooftop/sf25/_hit-thump.webp","./rooftop/meta22/cast_c.webp","./rooftop/meta22/cast_h.webp","./rooftop/meta22/cast_k.webp","./rooftop/meta22/cast_m.webp","./rooftop/film20/sol-stand.webp","./rooftop/first-week.webp","./cut/mob3-cute/mob3-home-01/4.webp","./prime/art/p/k-lamp.webp","./prime/art/p/pile.webp","./cut/cur2/book.webp","./cut/cur2/key.webp","./","./index.html","./play.html","./manifest.webmanifest","./assets/core.bd0dbce6.css","./assets/shared.9c95b5f325520d4e.css","./assets/shared.228ed98c828410a3.css","./assets/shared.b914354d16886978.css","./assets/shared.f9c210e80e407301.css","./assets/shared.15d2f0f9a3790cf1.css","./assets/shared.8156d554ee40121f.css","./assets/shared.b27988957a12b421.css","./assets/shared.453234bed29b8cd6.css","./assets/shared.e40478991b91baa8.css","./assets/shared.78e1accd00dde170.css","./assets/shared.f493481a1312c854.css","./assets/shared.317f139302ba3015.css","./assets/shared.1edd0600d23239c4.css","./assets/shared.50668cd7edcf19a1.css","./assets/shared.1dae53a0bb1dbdda.css","./assets/core.93c20e5b.js","./assets/core.cbdb27d9.js","./assets/core.2c9866b7.js","./assets/core.a9c68b9e.js","./assets/core.49a0fd16.js","./assets/core.68b903f1.js","./assets/core.140baf2f.js","./assets/core.1ba7a131.js","./assets/core.e0ba894f.js","./assets/core.669ad233.js","./assets/core.45004e39.js","./assets/core.6ebc96c7.js","./assets/core.1dd579cf.js","./assets/core.a46d4082.js","./assets/core.e24c0663.js","./assets/core.a0051e92.js","./assets/core.04411634.js","./assets/rest.eb7e6e39.css","./assets/rest.8d100c21.js","./assets/rest.85accbf5.js","./assets/rest.3bcc2b10.js","./assets/rest.a8bc6473.js","./assets/rest.bfafb50d.js","./assets/rest.734d6113.js","./assets/rest.65304c78.js","./assets/rest.d9c790c1.js","./assets/rest.19c2525f.js","./assets/rest.b0f2a599.js","./assets/rest.595d0475.js","./fonts/pretendard-bold-a.0aa01b2d.woff2","./fonts/pretendard-bold-b.88b5a20e.woff2","./fonts/nanumsquareroundeb-a.677ae418.woff2","./fonts/nanumsquareroundeb-b.a198ab4f.woff2","./gen/cozy/monday.webp","./art-intro/1-bg-c.webp","./art-intro/1-cat.webp","./art-intro/1-hand.webp","./cut/mob3/mob3-05/5.webp","./cut/mob3/mob3-05/6.webp","./cut/mini/turtle-idle.webp","./prime/bg/it-1-far.webp","./prime/bg/it-1-mid.webp","./prime/bg/it-1-floor.webp","./cut/rig/body-c1/1.webp","./cut/rig/body-c1/2.webp","./cut/rig/body-c1/3.webp","./cut/rig/body-c1/4.webp","./cut/rig/heads-1/1.webp","./cut/s/tiers/1.webp","./cut/face/h-common-0-normal.webp","./cut/face-hold/h-common-0-hold1.webp","./cut/face/c-common-0-normal.webp"];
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
  if (event.data && event.data.type === 'ART24') event.waitUntil(art24 = (art24 || caches.open(CACHE_NAME).then(unpack24)).then(() => { event.ports[0]?.postMessage(1) }).finally(() => { art24 = null }));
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
  if (url.pathname.endsWith('/live.json')) return;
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
