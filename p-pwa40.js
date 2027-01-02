// p-pwa40.js — PWA 홈화면 설치 · iOS/안드로이드 안전영역 · 공유 메타 진단 런타임 (전역 window.PWA40)
// 끄기: FLAG24.pwa40 = false (끄면 html.pwa40-* 클래스 및 CSS 변수 제거, fit2/FIT39/bootfail39/BIP22 무간섭)
;(() => {
  'use strict'
  const G = globalThis
  if (G.PWA40) return

  const on = () => G.FLAG24?.pwa40 !== false
  const ev = (fn, def) => { try { return fn() ?? def } catch { return def } }
  const D = typeof document !== 'undefined' ? document : null
  const H = D?.documentElement || null

  const detect = () => {
    const nav = typeof navigator !== 'undefined' ? navigator : null
    const ua = String(nav?.userAgent || '')
    const plat = String(nav?.platform || '')
    const touch = Number(nav?.maxTouchPoints || 0)
    const mm = (q) => ev(() => typeof matchMedia === 'function' && matchMedia(q).matches, false)
    const standalone = !!(nav?.standalone === true || mm('(display-mode: standalone)') || mm('(display-mode: fullscreen)'))
    const ios = /iP(hone|ad|od)/.test(ua) || (plat === 'MacIntel' && touch > 1)
    const android = /Android/i.test(ua)
    const inApp = /KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\/|Blind/i.test(ua)
    return { standalone, ios, android, inApp }
  }

  // env(safe-area-inset-*) 실측 픽셀(fit2.js / FITS22 / FIT39 좌표계는 절대 건드리지 않음)
  let probe = null
  const readSafeArea = () => {
    if (!D || !H || typeof getComputedStyle !== 'function') return { top: 0, right: 0, bottom: 0, left: 0 }
    return ev(() => {
      if (!probe || !probe.isConnected) {
        probe = D.createElement('div')
        probe.id = 'pwa40-safe-probe'
        probe.setAttribute('aria-hidden', 'true')
        probe.style.cssText =
          'position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1;' +
          'padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) ' +
          'env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'
        H.appendChild(probe)
      }
      const cs = getComputedStyle(probe)
      const px = (v) => { const n = parseFloat(v); return Number.isFinite(n) && n > 0 ? Math.round(n) : 0 }
      return {
        top: px(cs.paddingTop),
        right: px(cs.paddingRight),
        bottom: px(cs.paddingBottom),
        left: px(cs.paddingLeft),
      }
    }, { top: 0, right: 0, bottom: 0, left: 0 })
  }

  let installed = false
  let rafId = 0
  let lastSafe = { top: 0, right: 0, bottom: 0, left: 0 }

  const clearClasses = () => {
    if (!H) return
    H.classList.remove('pwa40-on', 'pwa40-standalone', 'pwa40-ios', 'pwa40-android', 'pwa40-inapp', 'pwa40-sab')
    for (const k of ['--pwa40-sat', '--pwa40-sar', '--pwa40-sab', '--pwa40-sal']) H.style.removeProperty(k)
    if (probe && probe.isConnected) { probe.remove(); probe = null }
  }

  const sync = () => {
    if (!on()) {
      clearClasses()
      return { active: false, env: detect(), safeArea: { top: 0, right: 0, bottom: 0, left: 0 } }
    }
    const env = detect()
    const sa = readSafeArea()
    lastSafe = sa
    if (H) {
      H.classList.add('pwa40-on')
      H.classList.toggle('pwa40-standalone', env.standalone)
      H.classList.toggle('pwa40-ios', env.ios)
      H.classList.toggle('pwa40-android', env.android)
      H.classList.toggle('pwa40-inapp', env.inApp)
      H.classList.toggle('pwa40-sab', env.standalone && sa.bottom > 0)
      H.style.setProperty('--pwa40-sat', sa.top + 'px')
      H.style.setProperty('--pwa40-sar', sa.right + 'px')
      H.style.setProperty('--pwa40-sab', sa.bottom + 'px')
      H.style.setProperty('--pwa40-sal', sa.left + 'px')
    }
    return { active: true, env, safeArea: sa }
  }

  const scheduleSync = () => {
    if (!on()) { clearClasses(); return }
    if (typeof requestAnimationFrame === 'function') {
      if (rafId) ev(() => cancelAnimationFrame(rafId))
      rafId = requestAnimationFrame(() => { rafId = 0; sync() })
    } else {
      sync()
    }
  }

  const meta = () => {
    if (!D) return {}
    const m = (sel) => D.querySelector(sel)?.getAttribute('content') || ''
    const l = (sel) => D.querySelector(sel)?.getAttribute('href') || ''
    const vp = m('meta[name="viewport"]')
    return {
      title: D.title || '',
      description: m('meta[name="description"]'),
      robots: m('meta[name="robots"]'),
      viewport: vp,
      hasWidth390: /\bwidth\s*=\s*390\b/.test(vp),
      hasViewportFitCover: /\bviewport-fit\s*=\s*cover\b/.test(vp),
      themeColor: m('meta[name="theme-color"]'),
      ogTitle: m('meta[property="og:title"]'),
      ogDescription: m('meta[property="og:description"]'),
      ogImage: m('meta[property="og:image"]'),
      ogType: m('meta[property="og:type"]'),
      ogLocale: m('meta[property="og:locale"]'),
      twitterCard: m('meta[name="twitter:card"]'),
      twitterTitle: m('meta[name="twitter:title"]'),
      twitterImage: m('meta[name="twitter:image"]'),
      appleCapable: m('meta[name="apple-mobile-web-app-capable"]'),
      appleStatusBar: m('meta[name="apple-mobile-web-app-status-bar-style"]'),
      appleTitle: m('meta[name="apple-mobile-web-app-title"]'),
      appleTouchIcon: l('link[rel="apple-touch-icon"]'),
      manifest: l('link[rel="manifest"]'),
    }
  }

  const canInstall = () => {
    if (!on() || installed) return false
    const env = detect()
    return !env.standalone && !env.inApp && !!G.BIP22
  }

  const promptInstall = async () => {
    if (!canInstall()) return { ok: false, outcome: 'unavailable' }
    const b = G.BIP22
    G.BIP22 = null
    try {
      await b.prompt()
      const choice = await b.userChoice
      const outcome = choice?.outcome || 'dismissed'
      if (outcome === 'accepted') installed = true
      return { ok: outcome === 'accepted', outcome }
    } catch (e) {
      return { ok: false, outcome: 'error', error: String(e?.message || e) }
    }
  }

  if (typeof G.addEventListener === 'function') {
    // p-keep22.js와 window.BIP22 공유(이미 수집됐으면 덮지 않음)
    G.addEventListener('beforeinstallprompt', (e) => {
      if (!on()) return
      if (!G.BIP22) {
        if (typeof e?.preventDefault === 'function') e.preventDefault()
        G.BIP22 = e
      }
    })
    G.addEventListener('appinstalled', () => {
      installed = true
      G.BIP22 = null
      scheduleSync()
    })
    G.addEventListener('resize', scheduleSync)
    G.addEventListener('orientationchange', scheduleSync)
    // iOS standalone 핀치줌 오동작 방지(일반 스크롤·버튼 무간섭)
    G.addEventListener('gesturestart', (e) => {
      if (!on()) return
      if (detect().standalone && typeof e?.preventDefault === 'function') e.preventDefault()
    }, { passive: false })
  }

  ev(() => {
    if (typeof matchMedia === 'function') {
      const mq = matchMedia('(display-mode: standalone)')
      if (typeof mq.addEventListener === 'function') mq.addEventListener('change', scheduleSync)
    }
  })

  if (D && D.readyState === 'loading' && typeof G.addEventListener === 'function') {
    G.addEventListener('DOMContentLoaded', () => sync(), { once: true })
  }
  sync()

  G.PWA40 = {
    v: 1,
    on,
    detect,
    sync,
    safeArea: () => ({ ...lastSafe }),
    canInstall,
    promptInstall,
    meta,
    get installed() { return installed },
  }
})()
