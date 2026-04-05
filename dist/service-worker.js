/**
 * @file service-worker.js
 * @description Phase 9: Offline Matrix (Cache Bumped for Edge Config JSON)
 */

// Bump version to flush old files and secure new architecture
const CACHE_NAME = 'terrain-matrix-OPTIMIZED-v11'; 
const ASSETS = [
    './',
    './index.html',
    './css/core.css',
    './js/app.js',
    './js/core/Engine.js',
    './js/core/WebGLMatrix.js',
    './js/core/WebGLWorker.js',
    './js/core/Math3D.js',
    './js/core/GLBParser.js',
    './js/core/UIManager.js',
    './js/core/CursorManager.js',
    './js/utils/EventBus.js',
    './js/utils/Performance.js',
    './assets/shaders/terrain.vert',
    './assets/shaders/terrain.frag',
    './assets/shaders/model.vert',
    './assets/shaders/model.frag',    './api/portfolio-data.json' // NEW: Cached API response
];

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[Service Worker] Caching Application Matrix v3...');
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('[Service Worker] Flushing obsolete cache matrix:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            const fetchPromise = fetch(event.request).then((networkResponse) => {
                // Ensure query parameters (like ?v=Date.now) don't break strict caching
                if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                    const responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        // Strip query string for cache key normalization if needed, but match() usually handles it
                        cache.put(event.request, responseToCache);
                    });
                }
                return networkResponse;
            }).catch(() => {
                return cachedResponse;
            });
            
            return cachedResponse || fetchPromise;
        })
    );
});













