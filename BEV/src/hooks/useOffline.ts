import { useState, useEffect, useCallback } from "react";

export interface OfflineState {
  isOnline: boolean;
  isOfflineReady: boolean;
  hasQueuedRequests: boolean;
  lastSyncTime: Date | null;
}

export interface QueuedRequest {
  id: string;
  url: string;
  method: string;
  headers: Record<string, string>;
  body?: string;
  timestamp: number;
  retries: number;
}

export function useOffline() {
  const [state, setState] = useState<OfflineState>({
    isOnline: navigator.onLine,
    isOfflineReady: false,
    hasQueuedRequests: false,
    lastSyncTime: null,
  });

  const [queuedRequests, setQueuedRequests] = useState<QueuedRequest[]>([]);

  // Update online status
  const updateOnlineStatus = useCallback(() => {
    setState((prev) => ({ ...prev, isOnline: navigator.onLine }));
  }, []);

  // Register service worker
  const registerServiceWorker = useCallback(async () => {
    if ("serviceWorker" in navigator) {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js");

        // Listen for service worker updates
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "installed") {
                setState((prev) => ({ ...prev, isOfflineReady: true }));
              }
            });
          }
        });

        // Listen for messages from service worker
        navigator.serviceWorker.addEventListener("message", (event) => {
          if (event.data.type === "sync-success") {
            setState((prev) => ({
              ...prev,
              lastSyncTime: new Date(),
            }));
            loadQueuedRequests();
          }
        });

        console.log("Service Worker registered successfully");
      } catch (error) {
        console.error("Service Worker registration failed:", error);
      }
    }
  }, []);

  // Load queued requests from IndexedDB
  const loadQueuedRequests = useCallback(async () => {
    try {
      const db = await openDB();
      const transaction = db.transaction(["requests"], "readonly");
      const store = transaction.objectStore("requests");
      const requests = await store.getAll();

      setQueuedRequests(requests);
      setState((prev) => ({
        ...prev,
        hasQueuedRequests: requests.length > 0,
      }));
    } catch (error) {
      console.error("Failed to load queued requests:", error);
    }
  }, []);

  // Clear queued requests
  const clearQueuedRequests = useCallback(async () => {
    try {
      const db = await openDB();
      const transaction = db.transaction(["requests"], "readwrite");
      const store = transaction.objectStore("requests");
      await store.clear();

      setQueuedRequests([]);
      setState((prev) => ({ ...prev, hasQueuedRequests: false }));
    } catch (error) {
      console.error("Failed to clear queued requests:", error);
    }
  }, []);

  // Force sync queued requests
  const forcSync = useCallback(async () => {
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
      try {
        // Trigger background sync
        const registration = await navigator.serviceWorker.ready;
        await registration.sync.register("background-sync");
        console.log("Background sync triggered");
      } catch (error) {
        console.error("Failed to trigger sync:", error);
      }
    }
  }, []);

  // Cache critical data for offline use
  const cacheData = useCallback(async (key: string, data: any) => {
    try {
      const cache = await caches.open("bevs-user-data");
      const response = new Response(JSON.stringify(data), {
        headers: { "Content-Type": "application/json" },
      });
      await cache.put(`/offline-data/${key}`, response);
    } catch (error) {
      console.error("Failed to cache data:", error);
    }
  }, []);

  // Retrieve cached data
  const getCachedData = useCallback(async (key: string) => {
    try {
      const cache = await caches.open("bevs-user-data");
      const response = await cache.match(`/offline-data/${key}`);
      if (response) {
        return await response.json();
      }
      return null;
    } catch (error) {
      console.error("Failed to get cached data:", error);
      return null;
    }
  }, []);

  // Set up event listeners
  useEffect(() => {
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, [updateOnlineStatus]);

  // Register service worker and load initial data
  useEffect(() => {
    registerServiceWorker();
    loadQueuedRequests();
  }, [registerServiceWorker, loadQueuedRequests]);

  // Auto-sync when back online
  useEffect(() => {
    if (state.isOnline && state.hasQueuedRequests) {
      forcSync();
    }
  }, [state.isOnline, state.hasQueuedRequests, forcSync]);

  return {
    ...state,
    queuedRequests,
    clearQueuedRequests,
    forcSync,
    cacheData,
    getCachedData,
  };
}

// Helper function to open IndexedDB
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("bevs-offline", 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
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

// Hook for managing offline data persistence
export function useOfflineData<T>(key: string, defaultValue: T) {
  const [data, setData] = useState<T>(defaultValue);
  const [isLoading, setIsLoading] = useState(true);
  const { getCachedData, cacheData } = useOffline();

  // Load data from cache on mount
  useEffect(() => {
    const loadCachedData = async () => {
      setIsLoading(true);
      try {
        const cachedData = await getCachedData(key);
        if (cachedData !== null) {
          setData(cachedData);
        }
      } catch (error) {
        console.error("Failed to load cached data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCachedData();
  }, [key, getCachedData]);

  // Update data and cache it
  const updateData = useCallback(
    async (newData: T) => {
      setData(newData);
      await cacheData(key, newData);
    },
    [key, cacheData],
  );

  return {
    data,
    setData: updateData,
    isLoading,
  };
}

// Hook for offline-aware API requests
export function useOfflineRequest() {
  const { isOnline } = useOffline();

  const makeRequest = useCallback(
    async (url: string, options: RequestInit = {}) => {
      if (!isOnline) {
        // Try to get cached response first
        try {
          const cache = await caches.open("bevs-v1.0.0-api");
          const cachedResponse = await cache.match(url);
          if (cachedResponse) {
            const data = await cachedResponse.json();
            return {
              ...data,
              fromCache: true,
              message: "Data served from cache (offline)",
            };
          }
        } catch (error) {
          console.error("Failed to get cached response:", error);
        }

        throw new Error("No internet connection and no cached data available");
      }

      // Online - make normal request
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    },
    [isOnline],
  );

  return { makeRequest, isOnline };
}
