const root = "/ramanama";
const version = "rama-core-v2-" + new URL(location.href).searchParams.get("v");
const paths = ["", "/chant", "/chant/timer", "/chant/continuous", "/learn", "/learn/first-chant", "/listen", "/watch", "/watch/geetavali-ramayan", "/listen/tharaka-mantramu", "/listen/rama-coronation-recitation", "/more", "/mantras", "/mantras/rama-rama", "/mantras/sri-rama", "/mantras/sri-rama-jaya-rama", "/mantras/sita-rama", "/mantras/om-sri-ram", "/wisdom", "/scriptures", "/practice", "/sadhana", "/journal", "/journal/entry", "/settings", "/settings/backup", "/offline", "/install", "/about", "/privacy", "/offering", "/hanuman", "/ramayana", "/masters", "/journeys", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/maskable-512.png"].map((path) => root + path);
const files = [...paths, "/ramanama/lord-rama.webp", "/ramanama/lord-rama-mobile.webp", ...["rama-hero", "rama-hero-portrait", "hanuman-hero", "library-hero"].flatMap((name) => [720, 1200].flatMap((width) => ["avif", "webp"].map((format) => root + "/artwork/" + name + "-" + width + "." + format)))];
const indexKey = root + "/offline-index";

async function prepare() {
  const cache = await caches.open(version);
  const assets = new Set();
  const catalogue = await fetch(root + "/library/precache.json", { cache: "reload" });
  if (!catalogue.ok) throw Error("Library offline index unavailable");
  const libraryPaths = (await catalogue.json()).filter((path) => /^\/ramanama\/library(?:\/[a-z0-9-]+)?$/.test(path));
  const pages = [...files, ...libraryPaths];
  for (const path of pages) {
    const response = await fetch(path, { cache: "reload" });
    if (!response.ok) throw Error("Offline file unavailable");
    if (response.headers.get("Content-Type")?.includes("text/html")) {
      const source = await response.clone().text();
      for (const [, filename] of source.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) {
        assets.add(filename.replaceAll("&amp;", "&"));
      }
    }
    await cache.put(path, response);
  }
  await Promise.all([...assets].map(async (path) => {
    const response = await fetch(path, { cache: "reload" });
    if (!response.ok) throw Error("Offline asset unavailable");
    await cache.put(path, response);
  }));
  await cache.put(indexKey, Response.json([...pages, ...assets]));
}

async function ready() {
  const cache = await caches.open(version);
  const index = await cache.match(indexKey);
  return !!index && (await Promise.all((await index.json()).map((path) => cache.match(path)))).every(Boolean);
}

self.addEventListener("install", (event) => event.waitUntil(prepare()));
self.addEventListener("activate", (event) => event.waitUntil((async () => {
  const old = (await caches.keys()).filter((key) => key.startsWith("rama-core-") && key !== version);
  await Promise.all(old.map((key) => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener("message", (event) => {
  if (event.data !== "readiness" && event.data !== "prepare") return;
  event.waitUntil((async () => {
    if (event.data === "prepare" && !(await ready())) await prepare().catch(() => {});
    event.source?.postMessage({ type: "rama-readiness", ready: await ready().catch(() => false) });
  })());
});

async function audio(request) {
  const cache = await caches.open("rama-audio");
  const response = await cache.match(request.url);
  if (!response) return fetch(request);
  const range = request.headers.get("range");
  if (!range) return response;
  const bytes = await response.arrayBuffer();
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const start = match?.[1] ? Number(match[1]) : Math.max(0, bytes.byteLength - Number(match?.[2]));
  const end = match?.[1] && match[2] ? Math.min(bytes.byteLength - 1, Number(match[2])) : bytes.byteLength - 1;
  if (!match || (!match[1] && !match[2]) || start > end || start >= bytes.byteLength) return new Response(null, { status: 416, headers: { "content-range": "bytes */" + bytes.byteLength } });
  return new Response(bytes.slice(start, end + 1), { status: 206, headers: { "content-type": "audio/mpeg", "accept-ranges": "bytes", "content-length": String(end - start + 1), "content-range": "bytes " + start + "-" + end + "/" + bytes.byteLength } });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const address = new URL(request.url);
  if (request.method !== "GET" || address.origin !== location.origin) return;
  if (address.pathname.startsWith(root + "/audio/")) { event.respondWith(audio(request)); return; }
  if (request.mode === "navigate" && (address.pathname === root || address.pathname.startsWith(root + "/"))) {
    const article = /^\/ramanama\/(learn|wisdom|scriptures)\/[a-z0-9-]+$/.test(address.pathname);
    const response = fetch(request);
    if (article || address.pathname.startsWith(root + "/library/book/")) {
      event.waitUntil(response.then(async (result) => {
        if (result.ok) await (await caches.open(version)).put(address.pathname, result.clone());
      }).catch(() => {}));
    }
    event.respondWith(response.catch(async () => {
      const cache = await caches.open(version);
      return await cache.match(address.pathname.replace(/\/$/, "")) || (address.pathname.startsWith(root + "/library/") && await cache.match(root + "/library")) || await cache.match(root + "/offline") || new Response("Rama Nama is offline. Reconnect to prepare offline practice.", { status: 503, headers: { "content-type": "text/plain" } });
    }));
    return;
  }
  if (address.pathname.startsWith("/_next/static/") || files.includes(address.pathname)) {
    event.respondWith(caches.open(version).then(async (cache) => await cache.match(request) || fetch(request)));
  }
});









