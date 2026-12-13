// 바베챗 프롬프트 스튜디오 서비스워커
// v1: 앱 첫 배포 — index.html·manifest·icon을 캐시하고 오프라인에서도 열리게 한다.
//     Gemini API(generativelanguage.googleapis.com)는 캐시하지 않고 네트워크로만 보낸다.
const CACHE = "babechat-studio-v1";
const CORE = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];

// 캐시를 거치지 않고 바로 네트워크로 보낼 호스트(외부 API)
const NETWORK_ONLY_HOSTS = ["generativelanguage.googleapis.com", "aistudio.google.com"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  // 외부 API는 캐시하지 않는다
  if (url.origin !== self.location.origin) return;
  if (NETWORK_ONLY_HOSTS.indexOf(url.hostname) >= 0) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) {
        // 캐시본을 먼저 보여 주고, 뒤에서 네트워크로 갱신
        fetch(req).then((res) => {
          if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
        }).catch(() => {});
        return hit;
      }
      return fetch(req).then((res) => {
        if (res && res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "skipWaiting") self.skipWaiting();
});
