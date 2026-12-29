// Çevrimdışı çalışma: dosyalar bir kez saklanır, sonra internetsiz açılır. Kişinin verisi buradan geçmez.
const AD = 'para-3131fc45bd00', DOSYA = ['./', 'manifest.webmanifest', 'simge-180.png', 'simge-192.png', 'simge-512.png']
addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())))
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('para-') && k !== AD).map(k => caches.delete(k)))).then(() => clients.claim())))
addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }).then(r => r ?? fetch(e.request))) })
