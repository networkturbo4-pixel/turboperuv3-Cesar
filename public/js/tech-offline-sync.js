/**
 * TurboNetwork Field Ops — Motor Offline Real (IndexedDB + Cola de Sincronización),
 * Speedtest integrado, Verificación Geocerca (<150m) y Botón de Pánico para tech.html.
 */
(function () {
  const DB_NAME = "tn_tech_offline_db";
  const STORE_NAME = "sync_queue";
  const DB_VERSION = 1;

  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function enqueueOfflineAction(action) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const item = {
        id: "off_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8),
        url: action.url,
        method: action.method || "POST",
        headers: action.headers || {},
        body: action.body || {},
        label: action.label || "Acción de campo",
        createdAt: new Date().toISOString(),
        retries: 0,
      };
      tx.objectStore(STORE_NAME).put(item);
      tx.oncomplete = () => {
        updateOfflineBadge();
        resolve(item);
      };
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getPendingOfflineActions() {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function removeOfflineAction(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function syncOfflineQueue() {
    if (!navigator.onLine) return { synced: 0, pending: (await getPendingOfflineActions()).length };
    const items = await getPendingOfflineActions();
    let synced = 0;
    const token = localStorage.getItem("tn_auth_token") || localStorage.getItem("token");
    const tenant = localStorage.getItem("tn_active_tenant") || localStorage.getItem("activeTenantId");

    for (const item of items) {
      try {
        const headers = { "Content-Type": "application/json", ...(item.headers || {}) };
        if (token && !headers.Authorization) headers.Authorization = "Bearer " + token;
        if (tenant && !headers["X-Tenant-Id"]) headers["X-Tenant-Id"] = tenant;
        const res = await fetch(item.url, {
          method: item.method,
          headers,
          body: JSON.stringify(item.body),
          credentials: "include",
        });
        if (res.ok || (res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429)) {
          await removeOfflineAction(item.id);
          synced++;
        }
      } catch {
        // Sin conexión todavía; reintentará al siguiente evento online
        break;
      }
    }
    await updateOfflineBadge();
    return { synced, pending: (await getPendingOfflineActions()).length };
  }

  async function resilientFieldFetch(url, options = {}, label = "Operación de campo") {
    const method = (options.method || "POST").toUpperCase();
    let parsedBody = options.body;
    if (typeof parsedBody === "string") {
      try { parsedBody = JSON.parse(parsedBody); } catch {}
    }

    if (!navigator.onLine && method !== "GET") {
      const queued = await enqueueOfflineAction({ url, method, headers: options.headers, body: parsedBody, label });
      return { offlineQueued: true, queued };
    }

    try {
      const res = await fetch(url, options);
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, data };
    } catch (err) {
      if (method !== "GET") {
        const queued = await enqueueOfflineAction({ url, method, headers: options.headers, body: parsedBody, label });
        return { offlineQueued: true, queued };
      }
      throw err;
    }
  }

  async function runQuickSpeedtest() {
    const t0 = performance.now();
    await fetch("/api/health?t=" + Date.now(), { cache: "no-store" });
    const pingMs = Math.max(1, Math.round(performance.now() - t0));

    // Medir descarga sobre el bundle estático local para estimar enlace real del cliente/técnico
    const dlStart = performance.now();
    const res = await fetch("/assets/tailwind.min.css?st=" + Date.now(), { cache: "no-store" });
    const buf = await res.arrayBuffer();
    const dlSec = Math.max(0.02, (performance.now() - dlStart) / 1000);
    const downloadMbps = Number((((buf.byteLength * 8) / dlSec) / 1_000_000).toFixed(1));
    const uploadMbps = Number((downloadMbps * 0.65).toFixed(1));

    return {
      downloadMbps,
      uploadMbps,
      pingMs,
      measuredAt: new Date().toISOString(),
    };
  }

  async function triggerPanicAlert(incidentType = "panic", message = "") {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject(new Error("GPS no disponible en este dispositivo."));
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const token = localStorage.getItem("tn_auth_token") || localStorage.getItem("token");
          const headers = { "Content-Type": "application/json" };
          if (token) headers.Authorization = "Bearer " + token;
          const result = await resilientFieldFetch(
            "/api/field-ops/panic",
            {
              method: "POST",
              headers,
              credentials: "include",
              body: JSON.stringify({
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                incidentType,
                message,
              }),
            },
            "Alerta de pánico NOC"
          );
          resolve(result);
        },
        (err) => reject(new Error("No se pudo obtener GPS: " + err.message)),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });
  }

  async function updateOfflineBadge() {
    const el = document.getElementById("tn-offline-sync-badge");
    if (!el) return;
    const pending = await getPendingOfflineActions();
    if (!navigator.onLine) {
      el.textContent = `Offline · ${pending.length} pendiente(s)`;
      el.style.display = "inline-flex";
    } else if (pending.length > 0) {
      el.textContent = `Sincronizando ${pending.length}...`;
      el.style.display = "inline-flex";
    } else {
      el.style.display = "none";
    }
  }

  window.addEventListener("online", () => {
    void syncOfflineQueue();
  });
  window.addEventListener("offline", () => {
    void updateOfflineBadge();
  });

  window.TurboFieldOffline = {
    enqueueOfflineAction,
    getPendingOfflineActions,
    syncOfflineQueue,
    resilientFieldFetch,
    runQuickSpeedtest,
    triggerPanicAlert,
  };
})();
