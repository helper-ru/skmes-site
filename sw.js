// Мгновенный запуск сайта: оболочка и файлы сборки хранятся на устройстве.
// Страница — «сначала сеть» (новая версия видна сразу, без сети — открывается сохранённая),
// файлы сборки с хешем в имени не меняются — берём из кеша без запроса. version.json всегда из сети.
const CACHE = 'skmes-shell-v1'
const MAX = 150

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('skmes-shell-') && k !== CACHE) await caches.delete(k)   // аватарки и медиа лежат в своих кэшах
  await self.clients.claim()
})()))

async function put(req, res) {
  if (!res || !res.ok || res.type === 'opaque') return
  const c = await caches.open(CACHE)
  await c.put(req, res)
  const keys = await c.keys()
  for (let i = 0; i < keys.length - MAX; i++) await c.delete(keys[i])   // старые сборки вытесняются
}

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== location.origin || url.pathname.endsWith('/version.json') || url.pathname.endsWith('/sw.js')) return

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      // карта группы и страница входа открываются своими адресами — под адресом приложения их не сохраняем
      const root = new URL('./', self.registration.scope), own = url.pathname === root.pathname || url.pathname === root.pathname + 'index.html'
      const page = own ? root.href : url.origin + url.pathname
      try {
        // медленная сеть — через 3 с показываем сохранённую версию, свежая подтянется в фоне
        const net = fetch(req)
        e.waitUntil(net.then((r) => put(page, r.clone())).catch(() => {}))
        const r = await Promise.race([net, new Promise((_, no) => setTimeout(() => no(Error('slow')), 3000))])
        return r
      } catch {
        return (await caches.match(page)) || fetch(req)
      }
    })())
    return
  }

  if (url.pathname.includes('/assets/')) {
    e.respondWith((async () => {
      const hit = await caches.match(req)
      if (hit) return hit
      const r = await fetch(req)
      e.waitUntil(put(req, r.clone()))
      return r
    })())
    return
  }

  // иконки и фон: сразу из кеша, обновление — в фоне
  e.respondWith((async () => {
    const hit = await caches.match(req)
    const net = fetch(req).then((r) => { put(req, r.clone()); return r }).catch(() => hit)
    return hit || net
  })())
})
