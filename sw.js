// Never cache account responses, private HTML, transcripts or API calls.
const version = "forge-pages9-"+self.registration.scope;
const paths = [
  "./studio9.js",
  "./routes9.js",
  "./offline9.html",
  "./cup.svg",
  "./icon192.png",
  "./icon512.png",
  "./style.css",
  "./course.css",
  "./data.js",
  "./turkish.js",
  "./lessons.js",
  "./clips.js",
  "./app.js",
  "./practice.js",
  "./course.js",
  "./speaking.js",
  "./lexicon.js",
  "./academy-data.js",
  "./academy.js",
  "./bonus.js",
  "./listening-data.js",
  "./listening.js",
  "./more-data.js",
  "./reference8.js",
  "./episodes.js",
  "./coach.js",
  "./games8.js",
  "./panel8.js",
  "./account.js",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(version)
      .then((c) =>
        c.addAll([
          "./offline9.html",
          "./routes9.js",
          "./icon192.png",
          "./icon512.png",
        ]),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k===version+"-old" && k !== version)
          await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Hesap ekranı veya API yanıtı kaydetmeden bağlantısız okuma sun.
  if (
    e.request.mode === "navigate" &&
    url.origin === location.origin &&
    ["./", "./index.html"].some(path=>new URL(path,self.registration.scope).pathname===url.pathname)
  ) {
    e.respondWith(fetch(e.request).catch(() => caches.match("./offline9.html")));
    return;
  }
  if (
    e.request.method !== "GET" ||
    url.origin !== location.origin ||
    !paths.some(path=>new URL(path,self.registration.scope).pathname===url.pathname)
  )
    return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(version);
      try {
        let r = await fetch(e.request);
        if (
          r.ok &&
          !r.redirected &&
          !r.headers.get("Content-Type")?.includes("text/html")
        )
          await cache.put(e.request, r.clone());
        return r;
      } catch {
        return (await cache.match(e.request)) || Response.error();
      }
    })(),
  );
});
