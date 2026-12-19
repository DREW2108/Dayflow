const CACHE_NAME = "dayflow-shell-v9";
const APP_SHELL = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./icons.js",
    "./manifest.webmanifest",
    "./icon.svg",
    "./icon-192.png",
    "./icon-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => Promise.all(APP_SHELL.map(async path => {
                const request = new Request(new URL(path, self.registration.scope), {
                    cache: "reload"
                });
                const response = await fetch(request);
                if (!response.ok) {
                    throw new Error(`Could not cache ${path}: ${response.status}`);
                }
                await cache.put(request, response);
            })))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(key => key.startsWith("dayflow-shell-") && key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

    event.respondWith(
        caches.match(request).then(cached => {
            if (cached) return cached;
            return fetch(request).catch(error => {
                if (request.mode === "navigate") return caches.match("./index.html");
                throw error;
            });
        })
    );
});
