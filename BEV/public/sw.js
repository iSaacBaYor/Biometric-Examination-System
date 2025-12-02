const CACHE_NAME = "bevs-v1.0.0";
const STATIC_CACHE = `${CACHE_NAME}-static`;
const DYNAMIC_CACHE = `${CACHE_NAME}-dynamic`;
const API_CACHE = `${CACHE_NAME}-api`;

// Assets to cache immediately
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/offline.html",
  // Add other critical assets
];

// API endpoints to cache
const API_ENDPOINTS = ["/api/user/profile", "/api/exams", "/api/dashboard"];

// Install event - cache static assets
self.addEventListener("install", (event) => {
  console.log("Service Worker: Installing...");

  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE).then((cache) => {
        console.log("Service Worker: Caching static assets");
        return cache.addAll(STATIC_ASSETS);
      }),
      caches.open(API_CACHE),
      caches.open(DYNAMIC_CACHE),
    ]),
  );

  // Force activation
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  console.log("Service Worker: Activating...");

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (
            cacheName !== STATIC_CACHE &&
            cacheName !== DYNAMIC_CACHE &&
            cacheName !== API_CACHE
          ) {
            console.log("Service Worker: Deleting old cache", cacheName);
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );

  // Take control of all clients
  self.clients.claim();
});

// Fetch event - serve from cache or network
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Handle different types of requests
  if (request.method === "GET") {
    // API requests
    if (url.pathname.startsWith("/api/")) {
      event.respondWith(handleApiRequest(request));
    }
    // Static assets and pages
    else {
      event.respondWith(handleStaticRequest(request));
    }
  }
  // Handle POST requests for offline queue
  else if (request.method === "POST") {
    event.respondWith(handlePostRequest(request));
  }
});

// Handle API requests with network-first strategy
async function handleApiRequest(request) {
  const url = new URL(request.url);

  try {
    // Try network first
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      // Cache successful responses
      const cache = await caches.open(API_CACHE);
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }

    throw new Error("Network response not ok");
  } catch (error) {
    console.log("Service Worker: Network failed, trying cache", error);

    // Fallback to cache
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    // Return offline response for critical endpoints
    if (API_ENDPOINTS.some((endpoint) => url.pathname.includes(endpoint))) {
      return new Response(
        JSON.stringify({
          error: "Offline",
          message: "This data is not available offline",
          cached: false,
        }),
        {
          status: 503,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    throw error;
  }
}

// Handle static requests with cache-first strategy
async function handleStaticRequest(request) {
  try {
    // Try cache first
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    // Fallback to network
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      // Cache the response
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }

    throw new Error("Network response not ok");
  } catch (error) {
    console.log("Service Worker: Request failed", request.url, error);

    // Return offline page for navigation requests
    if (request.mode === "navigate") {
      return caches.match("/offline.html");
    }

    throw error;
  }
}

// Handle POST requests - queue for later
async function handlePostRequest(request) {
  try {
    // Try network first
    return await fetch(request);
  } catch (error) {
    console.log("Service Worker: POST request failed, queuing for later");

    // Clone the request to read the body
    const requestClone = request.clone();
    const body = await requestClone.text();

    // Store in IndexedDB for later sync
    await queueRequest({
      url: request.url,
      method: request.method,
      headers: Object.fromEntries(request.headers.entries()),
      body: body,
      timestamp: Date.now(),
    });

    // Return a response indicating the request was queued
    return new Response(
      JSON.stringify({
        message: "Request queued for when online",
        queued: true,
      }),
      {
        status: 202,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}

// Background sync for queued requests
self.addEventListener("sync", (event) => {
  if (event.tag === "background-sync") {
    console.log("Service Worker: Background sync triggered");
    event.waitUntil(syncQueuedRequests());
  }
});

// Queue request in IndexedDB
async function queueRequest(requestData) {
  try {
    const db = await openDB();
    const transaction = db.transaction(["requests"], "readwrite");
    const store = transaction.objectStore("requests");
    await store.add(requestData);
    console.log("Service Worker: Request queued", requestData.url);

    // Register for background sync
    self.registration.sync.register("background-sync");
  } catch (error) {
    console.error("Service Worker: Failed to queue request", error);
  }
}

// Sync queued requests when online
async function syncQueuedRequests() {
  try {
    const db = await openDB();
    const transaction = db.transaction(["requests"], "readwrite");
    const store = transaction.objectStore("requests");
    const requests = await store.getAll();

    for (const requestData of requests) {
      try {
        const response = await fetch(requestData.url, {
          method: requestData.method,
          headers: requestData.headers,
          body: requestData.body,
        });

        if (response.ok) {
          // Remove successful request from queue
          await store.delete(requestData.id);
          console.log("Service Worker: Synced request", requestData.url);

          // Notify the client
          self.clients.matchAll().then((clients) => {
            clients.forEach((client) => {
              client.postMessage({
                type: "sync-success",
                url: requestData.url,
              });
            });
          });
        }
      } catch (error) {
        console.log("Service Worker: Failed to sync request", error);
      }
    }
  } catch (error) {
    console.error("Service Worker: Failed to sync queued requests", error);
  }
}

// Open IndexedDB for storing queued requests
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("bevs-offline", 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains("requests")) {
        const store = db.createObjectStore("requests", {
          keyPath: "id",
          autoIncrement: true,
        });
        store.createIndex("timestamp", "timestamp");
      }
    };
  });
}

// Push notification handling
self.addEventListener("push", (event) => {
  console.log("Service Worker: Push received");

  const options = {
    body: "You have new notifications",
    icon: "/icons/icon-192x192.png",
    badge: "/icons/badge-72x72.png",
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: "explore",
        title: "View Details",
        icon: "/icons/checkmark.png",
      },
      {
        action: "close",
        title: "Close notification",
        icon: "/icons/xmark.png",
      },
    ],
  };

  if (event.data) {
    const data = event.data.json();
    options.body = data.body || options.body;
    options.title = data.title || "BEVS Notification";
  }

  event.waitUntil(self.registration.showNotification("BEVS", options));
});

// Notification click handling
self.addEventListener("notificationclick", (event) => {
  console.log("Service Worker: Notification clicked");

  event.notification.close();

  if (event.action === "explore") {
    // Open the app
    event.waitUntil(clients.openWindow("/dashboard"));
  }
});

// Message handling from clients
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

console.log("Service Worker: Loaded");
