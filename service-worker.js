
const CACHE_NAME = "roshan-cache-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./education.html",
    "./jobs.html",
    "./women.html",
    "./children.html",
    "./help.html",
    "./volunteer.html",
    "./contact.html",
    "./register.html",
    "./login.html",
    "./about.html",
    "./news.html",
    "./courses.html",
    "./manifest.json"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});
