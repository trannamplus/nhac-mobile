'use strict';
/* Nhạc Mobile — service worker chỉ cache vỏ app (app shell).
   Không cache YouTube/video/âm thanh. */
var PREFIX = 'nhac-mobile:' + self.registration.scope + ':';
var CACHE = PREFIX + 'v3';
var SHELL = ['index.html', 'google-config.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png']
  .map(function (path) { return new URL(path, self.registration.scope).href; });

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.startsWith(PREFIX) && k !== CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  /* Chỉ xử lý file cùng origin thuộc vỏ app; YouTube và mọi thứ khác đi thẳng mạng. */
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  url.search = '';
  var key = url.href === self.registration.scope ? SHELL[0] : url.href;
  if (!SHELL.includes(key)) return;
  e.respondWith(
    fetch(e.request).catch(function () {
      return caches.open(CACHE).then(function (c) { return c.match(key); });
    })
  );
});
