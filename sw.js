/* 언씬라인 서비스 워커. 같은 출처의 파일만 다룬다(구글폼·카카오·글꼴 CDN 요청은 가로채지 않음).
   HTML: 네트워크 우선 → 실패하면 캐시 → 그래도 없으면 offline.html. 그 밖의 파일(manifest·아이콘): 캐시 우선.
   파일을 바꿔 다시 올릴 때는 아래 VERSION 날짜를 바꾼다. 옛 캐시는 activate에서 지운다. */
const VERSION = "unln-v2-20261127";
const CORE = [
  "./",
  "index.html",
  "guide.html",
  "offline.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png"
];

/* 주소가 바뀌어 온 응답(예: guide.html → /guide)은 그대로 캐시하면 화면 이동에 쓸 수 없어 새 응답으로 감싼다 */
const clean = async res => {
  if (!res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
};

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    /* 하나가 없어도(예: 아이콘을 아직 안 올림) 설치는 계속한다 */
    await Promise.all(CORE.map(async u => {
      try {
        const res = await fetch(u, { cache: "reload" });
        if (res.ok) await c.put(u, await clean(res));
      } catch (err) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("unln-") && k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* 외부 요청은 손대지 않음 */

  const isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  if (isHTML) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok && res.type === "basic") {
          const c = await caches.open(VERSION);
          c.put(req, await clean(res.clone()));
        }
        return res;
      } catch (err) {
        const c = await caches.open(VERSION);
        const hit = await c.match(req, { ignoreSearch: true })
          || (url.pathname.endsWith("/") ? await c.match("index.html") || await c.match("./") : null)
          || (/\/guide$/.test(url.pathname) ? await c.match("guide.html") : null);
        return hit || (await c.match("offline.html")) || new Response("오프라인입니다.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    return fetch(req);
  })());
});
