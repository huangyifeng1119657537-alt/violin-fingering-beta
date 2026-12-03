/**
 * 小提琴指法标注 — Service Worker
 *
 * 策略：
 * - JS/CSS 等 _next/static 块：Stale-While-Revalidate（立即返回缓存，后台拉取最新写回，
 *   避免旧 chunk 与新 RSC payload 错位导致 React.lazy 解析失败）
 * - 页面导航（HTML）：Network First（确保拿到最新 HTML，离线时回落缓存）
 * - 公共资源（icon、manifest 等）：Cache First
 * - 其余请求：透传不缓存
 *
 * 版本：从注册 URL 查询参数 ?v= 读取（由 ServiceWorker.tsx 注入 NEXT_PUBLIC_BUILD_VERSION）。
 * 每次构建版本变 → SW URL 变 → 浏览器视为新 SW 触发 update → activate 阶段清理旧命名空间缓存。
 */
const CACHE_VERSION = (() => {
  try {
    const params = new URLSearchParams(self.location.search);
    return params.get('v') || 'unknown';
  } catch (_e) {
    return 'unknown';
  }
})();
const APP_ROOT = new URL(self.registration.scope).pathname;
const CACHE_PREFIX = `violin-${APP_ROOT}-`;
const STATIC_CACHE  = `${CACHE_PREFIX}static-${CACHE_VERSION}`;
const PAGE_CACHE    = `${CACHE_PREFIX}pages-${CACHE_VERSION}`;

// 安装时预缓存核心页面
// /profile 与 /personas 自算法 56 起只做跳转，不再预缓存。
const PRECACHE_PAGES = [APP_ROOT, `${APP_ROOT}library/`, `${APP_ROOT}score/`];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(PAGE_CACHE).then(cache => cache.addAll(PRECACHE_PAGES).catch(() => {}))
  );
});

// 激活时清理所有旧版本 violin-* 缓存（命名空间不匹配 = 旧版）
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k.startsWith(CACHE_PREFIX) && k !== STATIC_CACHE && k !== PAGE_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 只处理同源 GET 请求
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_ROOT)) return;

  // _next/static（JS/CSS 块）：Stale-While-Revalidate
  if (url.pathname.startsWith(`${APP_ROOT}_next/static/`)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async cache => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request).then(response => {
          if (response.ok) cache.put(request, response.clone());
          return response;
        });
        if (cached) {
          // 已有缓存：立即返回，后台静默 revalidate（用 waitUntil 保活 SW 直至 cache.put 完成）
          event.waitUntil(networkPromise.catch(() => {}));
          return cached;
        }
        return networkPromise;
      })
    );
    return;
  }

  // 页面导航：Network First（确保用户总能拿到最新版本，离线时回落缓存）
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const clone = response.clone();
            // The score ID is local application state, not a different HTML shell.
            const key = url.pathname === `${APP_ROOT}score/` ? `${APP_ROOT}score/` : request;
            event.waitUntil(caches.open(PAGE_CACHE).then(cache => cache.put(key, clone)));
          }
          return response;
        })
        .catch(async () => {
          const pages = await caches.open(PAGE_CACHE);
          const cached = await pages.match(request);
          if (cached) return cached;
          if (url.pathname === `${APP_ROOT}score/`) {
            const shell = await pages.match(`${APP_ROOT}score/`);
            if (shell) return shell;
          }
          return await pages.match(APP_ROOT) || Response.error();
        })
    );
    return;
  }

  // 公共静态资源（icon、manifest 等）：Cache First
  if (url.pathname.startsWith('/') && !url.pathname.startsWith('/api/')) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async cache => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      })
    );
  }
});
