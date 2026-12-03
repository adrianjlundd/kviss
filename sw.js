const prefix = "kviss-pwa:" + self.registration.scope + ":";
const cacheName = prefix + "f1ec7fbe2dbde144";
const urls = ["app.webmanifest","assets/EnglishFlashcards-CV-MAU0n.js","assets/EnglishFlashcards-CdDGaI-P.css","assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2","assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","assets/index-BPrn12fL.css","assets/index-Cl5-Fd0V.js","icon-192.png","icon-512.png","index.html","kviss.svg"].map(file => new URL(file, self.registration.scope).href);
self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(urls.map(url => new Request(url, {cache: "reload"})))
  ));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const root = self.registration.scope;
  const navigation = request.mode === "navigate" && [root, root + "index.html"].includes(url.origin + url.pathname);
  if (!navigation && !urls.includes(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(navigation ? root + "index.html" : request) || fetch(request);
  })());
});
