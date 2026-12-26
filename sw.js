// Çevrim dışı çalışma: önce ağ (yeni sürüm hemen gelir), ağ yoksa ya da 4 sn'de yanıt gelmezse son kopya.
const CACHE = "brickbreaker-1";
const FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // Aynı adreste başka projeler olabilir: yalnızca bu oyunun eski kopyaları silinir
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("brickbreaker-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const page = r.mode === "navigate" && /\/(index\.html)?$/.test(url.pathname), key = page ? "./" : r;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), old = await cache.match(key, { ignoreSearch: true });
    const net = fetch(r).then(res => {
      if (res.ok && res.status === 200) e.waitUntil(cache.put(key, res.clone()));
      return res;
    });
    if (!old) return net;
    net.catch(() => {});
    const late = new Promise(ok => setTimeout(ok, 4000, old));
    return Promise.race([net.catch(() => old), late]);
  })());
});
