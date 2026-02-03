/*
 * ═══════════════════════════════════════════════════════════════════════
 * PLC LADDER EDITOR PRO - SERVICE WORKER
 * Copyright (c) 2025 - All Rights Reserved
 * ═══════════════════════════════════════════════════════════════════════
 * 
 * PROPRIETARY AND CONFIDENTIAL
 * Unauthorized copying, modification, distribution is STRICTLY PROHIBITED.
 * This software is protected by copyright laws and international treaties.
 * Violators will be prosecuted to the fullest extent of the law.
 * 
 * Build ID: SW-20250203-ORIGINAL
 * ═══════════════════════════════════════════════════════════════════════
 */

const CACHE_NAME = 'plc-editor-pro-v1.0.0-protected';
const COPYRIGHT_NOTICE = '© 2025 PLC Ladder Editor Pro - All Rights Reserved';

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// Install - Cache assets
self.addEventListener('install', (event) => {
  console.log('[SW] Installing...', COPYRIGHT_NOTICE);
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching protected assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate - Clean old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...', COPYRIGHT_NOTICE);
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[SW] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch - Serve from cache (offline support)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        
        return fetch(event.request).then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          
          return response;
        });
      })
      .catch(() => {
        // Offline fallback
        return caches.match('/index.html');
      })
  );
});

// Message handler for copyright verification
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'GET_COPYRIGHT') {
    event.ports[0].postMessage({
      copyright: COPYRIGHT_NOTICE,
      protected: true
    });
  }
});
