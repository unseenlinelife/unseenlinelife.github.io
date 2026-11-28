/* 정리용 서비스 워커 (홈페이지 v3, 2026-11-27).
   v3는 앱 설치(PWA)를 쓰지 않는다. v2를 열었던 기기에 남은 서비스 워커를 정리하려고 이 파일만 남긴다.
   설치 즉시 활성화 → 이 사이트의 캐시를 모두 지움 → 등록 해제 → 열린 창을 새로고침해 v3를 받게 한다.
   fetch 처리기가 없으므로 요청은 가로채지 않는다. 모든 기기가 정리된 뒤(수개월 후) 이 파일을 지워도 된다. */
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      await Promise.all(wins.map(c => (c.navigate ? c.navigate(c.url).catch(() => {}) : null)));
    } catch (err) {}
  })());
});
