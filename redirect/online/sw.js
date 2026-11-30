// 旧网址的 service worker 换成这个：删掉旧网站存的离线文件、注销自己，再把打开着的页面跳到新网址
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const scope = self.registration.scope
    // 缓存是整个域名共用的，新网站也在用，只删旧网址下的文件
    for (const name of await caches.keys()) {
      const cache = await caches.open(name)
      for (const req of await cache.keys()) if (req.url.startsWith(scope)) await cache.delete(req)
    }
    await self.registration.unregister()
    const pages = await self.clients.matchAll({ type: 'window' })
    for (const page of pages) {
      const url = new URL(page.url)
      let p = url.pathname.replace(/^\/storytellerplus/, '').replace(/^\/pro(\/|$)/, '/online$1')
      page.navigate('/botc-storyteller' + (p || '/') + url.search + url.hash)
    }
  })())
})
