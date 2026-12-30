/* 예시장 AI (Paddock AI) PWA 서비스워커 — paddock-ai-v4
   앱 껍데기(HTML·매니페스트·아이콘)만 캐시해 오프라인 설치를 지원합니다.
   Google Gemini API(generativelanguage.googleapis.com)·OpenAI Vision API(api.openai.com)·
   공공데이터포털(apis.data.go.kr) 등 다른 출처 요청은 가로채지 않고 그대로 네트워크로 보냅니다. */
const CACHE_NAME = "paddock-ai-v4";
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];
/* 앱 껍데기 경로 — 화면 이동(navigate) 응답을 index.html 캐시에 덮어쓰는 것은 이 경로뿐입니다.
   소개 페이지(./intro.html) 등 다른 페이지 navigation이 캐시된 index.html을 바꾸지 않도록 막습니다. */
const SHELL_PATHS = [new URL("./", self.location.href).pathname, new URL("./index.html", self.location.href).pathname];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  // 다른 출처(Gemini API, OpenAI API, data.go.kr, 논문 링크)는 서비스워커가 가로채지 않음
  if (url.origin !== self.location.origin) return;

  // 화면 이동(navigation): 네트워크 우선. 앱 껍데기 응답만 캐시에 저장하고,
  // 오프라인이면 요청한 페이지 캐시 → 없으면 캐시된 앱 껍데기(index.html) 순서로 보여 줍니다.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && SHELL_PATHS.includes(url.pathname)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then((hit) => hit || caches.match("./index.html"))
          .then((hit) => hit || caches.match("./")))
    );
    return;
  }

  // 같은 출처 정적 자산(아이콘·소개 페이지 이미지 등): 캐시 우선, 없으면 네트워크 후 캐시 저장
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
