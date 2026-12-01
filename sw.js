/**
 * Enjaz — Service worker: offline app shell, cached CDN libraries and notification
 * clicks.
 *
 * Copyright (C) 2026 Omariooo
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * This file is part of Enjaz, free software released under the GNU General
 * Public License v3.0 or later. See the LICENSE file for details.
 */

// Enjaz service worker: offline app shell + notification clicks.
// Bump CACHE_VERSION when the list of shell files changes.
const CACHE_VERSION = 'enjaz-v6';
// Must match the ?v= on CSS/JS links in index.html and enjaz.html. Bump both
// (and CACHE_VERSION) on every release so a new page never runs old scripts.
const ASSET_VERSION = '6';
const APP_SHELL = [
  'enjaz.html',
  'index.html',
  'manifest.webmanifest',
  'css/base.css?v=' + ASSET_VERSION,
  'css/animations.css?v=' + ASSET_VERSION,
  'css/components.css?v=' + ASSET_VERSION,
  'css/home.css?v=' + ASSET_VERSION,
  'js/state.js?v=' + ASSET_VERSION,
  'js/i18n.js?v=' + ASSET_VERSION,
  'js/ui.js?v=' + ASSET_VERSION,
  'js/auth.js?v=' + ASSET_VERSION,
  'js/data.js?v=' + ASSET_VERSION,
  'js/render.js?v=' + ASSET_VERSION,
  'js/projects-tasks.js?v=' + ASSET_VERSION,
  'js/ai-assistant.js?v=' + ASSET_VERSION,
  'js/features.js?v=' + ASSET_VERSION,
  'js/ai-files.js?v=' + ASSET_VERSION,
  'js/app.js?v=' + ASSET_VERSION,
  'js/landing.js?v=' + ASSET_VERSION,
  'js/tailwind-config.js?v=' + ASSET_VERSION,
  'assets/logo.png',
  'assets/brand-logo.png',
  'assets/icon-192.png',
  'assets/icon-512.png'
];

// Third-party libraries and fonts the page loads; cached so the app opens offline.
const CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'cdn.jsdelivr.net',
  'js.puter.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdn.sheetjs.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/**
 * Fetches a request, retrying once after a short pause if the network fails.
 *
 * @param {Request} req
 * @returns {Promise<Response>}
 */
function fetchWithRetry(req) {
  return fetch(req).catch(() => new Promise(resolve => setTimeout(resolve, 400)).then(() => fetch(req)));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Own files: network first (always fresh online), cache when offline.
  // A failed request is retried once before falling back to the cache, and
  // the fallback matches the exact URL (including ?v=) so an updated page is
  // never paired with an older cached script. Only page navigations ignore
  // the query string, so /?project=… still opens offline.
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetchWithRetry(req)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' }))
    );
    return;
  }

  // CDN libraries/fonts: serve from cache, refresh in the background.
  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(cache =>
        cache.match(req).then(cached => {
          const network = fetch(req)
            .then(res => {
              if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
              return res;
            })
            .catch(() => cached);
          return cached || network;
        })
      )
    );
  }
  // Everything else (Supabase API, AI requests) goes straight to the network.
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || 'enjaz.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      return self.clients.openWindow(target);
    })
  );
});
