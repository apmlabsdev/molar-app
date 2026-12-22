const NAME = "molar-d07216965229";
addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(["./","assets/index-BRzOgyAO.js","assets/baloo-2-latin-ext-wght-normal-Dz43yst_.woff2","assets/baloo-2-latin-wght-normal-B_TVFhwJ.woff2","assets/index-CNJmcfef.css","assets/onest-latin-ext-wght-normal-QAhDxQuo.woff2","assets/onest-latin-wght-normal-Dun_Rd-l.woff2","icon-192.png","icon-512.png","icon-maskable.png","manifest.webmanifest","molar.svg"])).then(() => skipWaiting())));
addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith("molar-") && n !== NAME).map((n) => caches.delete(n)))).then(() => clients.claim())));
// Files are named by content, so a "Vary: Origin" header must not hide the saved copy.
const saved = (r) => caches.match(r, { ignoreVary: true });
addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(e.request.mode === "navigate"
    ? fetch(e.request).catch(async () => (await saved("./")) ?? Response.error())
    : saved(e.request).then((hit) => hit ?? fetch(e.request)));
});
