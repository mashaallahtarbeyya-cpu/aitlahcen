const CACHE = "alba9yat-v4";
const HOME = "/aitlahcen/alba9yat.html";

const CORE_FILES = [
  HOME,
  "/aitlahcen/manifest.json",
  "/aitlahcen/"
  // أضف هنا ملف المفكرة، مع فاصلة في السطر الذي قبله:
  // "/aitlahcen/اسم-ملف-المفكرة.html"
];

// التثبيت: كل ملف وحده، فإذا غاب ملف لا يفشل الباقي
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.allSettled(CORE_FILES.map(f => c.add(f))))
  );
});

// التفعيل: يمسح النسخ القديمة الخاصة بهذا الملف فقط
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith("alba9yat-") && k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function save(req, res) {
  // opaque = ملفات المواقع الأخرى (خطوط، مكتبات)
  if (res.ok || res.type === "opaque") {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
  }
  return res;
}

// الصفحات: الإنترنت أولاً، وإذا انقطع أو تأخر 4 ثوان فالنسخة المحفوظة
async function page(req) {
  const cached = await caches.match(req, { ignoreSearch: true });
  const net = fetch(req).then(res => save(req, res));
  if (!cached) return net.catch(async () => (await caches.match(HOME)) || Response.error());
  const slow = new Promise(ok => setTimeout(() => ok(cached), 4000));
  return Promise.race([net.then(r => r.ok ? r : cached).catch(() => cached), slow]);
}

// باقي الملفات: المحفوظ أولاً، مع تحديثه في الخلفية
async function asset(req) {
  const cached = await caches.match(req);
  const net = fetch(req).then(res => save(req, res));
  if (cached) { net.catch(() => {}); return cached; }
  return net.catch(() => Response.error());
}

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;
  e.respondWith(e.request.mode === "navigate" ? page(e.request) : asset(e.request));
});
