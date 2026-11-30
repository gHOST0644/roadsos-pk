/* RoadSOS PK — local database layer.
   Uses IndexedDB (a real, persistent browser database) with a localStorage
   fallback for browsers that block it. No server required. */
(function (global) {
  'use strict';

  var NAME = 'roadsos_pk_db';
  var VERSION = 1;
  var STORE = 'records';
  var FALLBACK = 'roadsos_db_fallback';

  function open() {
    return new Promise(function (resolve, reject) {
      if (!global.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      var req = indexedDB.open(NAME, VERSION);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          var s = db.createObjectStore(STORE, { keyPath: 'id' });
          s.createIndex('collection', 'collection', { unique: false });
          s.createIndex('savedAt', 'savedAt', { unique: false });
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error('Could not open database')); };
    });
  }

  function txDone(tx) {
    return new Promise(function (resolve, reject) {
      tx.oncomplete = function () { resolve(); };
      tx.onerror = function () { reject(tx.error || new Error('Transaction failed')); };
      tx.onabort = function () { reject(tx.error || new Error('Transaction aborted')); };
    });
  }

  function fallbackRead() {
    try { return JSON.parse(localStorage.getItem(FALLBACK)) || []; } catch (e) { return []; }
  }
  function fallbackWrite(rows) {
    try { localStorage.setItem(FALLBACK, JSON.stringify(rows)); } catch (e) {}
  }

  async function getAll() {
    try {
      var db = await open();
      return await new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, 'readonly');
        var req = tx.objectStore(STORE).getAll();
        req.onsuccess = function () { var rows = req.result || []; db.close(); resolve(rows); };
        req.onerror = function () { reject(req.error); };
      });
    } catch (e) {
      return fallbackRead();
    }
  }

  async function replaceCollection(collection, value) {
    var existing = await getAll();
    var rows = existing.filter(function (r) { return r.collection !== collection; });
    var items = Array.isArray(value) ? value : [value];
    var now = Date.now();
    items.forEach(function (item, i) {
      var rawId = (item && (item.id || item.key)) || i;
      rows.push({
        id: collection + ':' + rawId + ':' + i,
        collection: collection,
        data: item,
        savedAt: now
      });
    });
    fallbackWrite(rows);
    try {
      var db = await open();
      var tx = db.transaction(STORE, 'readwrite');
      var store = tx.objectStore(STORE);
      existing.filter(function (r) { return r.collection === collection; }).forEach(function (r) { store.delete(r.id); });
      rows.filter(function (r) { return r.collection === collection; }).forEach(function (r) { store.put(r); });
      await txDone(tx);
      db.close();
    } catch (e) { /* fallback copy already written */ }
    return rows.length;
  }

  async function backend() {
    try { var db = await open(); db.close(); return 'IndexedDB'; }
    catch (e) { return 'localStorage fallback'; }
  }

  async function hydrateLocalStorage() {
    var rows = await getAll();
    var map = {roadsos_requests:'requests', roadsos_services:'services', roadsos_lines:'lines', roadsos_profile:'profile'};
    for (var key of Object.keys(map)) {
      var raw = null;
      try { raw = JSON.parse(localStorage.getItem(key)); } catch (e) {}
      var empty = raw === null || raw === undefined || (Array.isArray(raw) && raw.length === 0);
      if (!empty) continue;
      var items = rows.filter(function (r) { return r.collection === key; }).map(function (r) { return r.data; });
      if (!items.length) continue;
      var value = key === 'roadsos_profile' ? items[items.length - 1] : items;
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }
    return getAll();
  }

  async function clearAll() {
    fallbackWrite([]);
    try {
      var db = await open();
      var tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).clear();
      await txDone(tx);
      db.close();
    } catch (e) {}
  }

  async function exportAll() {
    var rows = await getAll();
    var out = {};
    rows.forEach(function (r) {
      if (!out[r.collection]) out[r.collection] = [];
      out[r.collection].push(r.data);
    });
    return { app: 'RoadSOS PK', version: VERSION, exportedAt: new Date().toISOString(), collections: out };
  }

  async function importAll(payload) {
    if (!payload || !payload.collections) throw new Error('Not a RoadSOS backup file.');
    await clearAll();
    for (var key of Object.keys(payload.collections)) {
      await replaceCollection(key, payload.collections[key]);
    }
  }

  async function migrateFromLocalStorage() {
    var keys = ['roadsos_requests', 'roadsos_services', 'roadsos_lines', 'roadsos_profile'];
    var rows = await getAll();
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (rows.some(function (r) { return r.collection === key; })) continue;
      var raw = null;
      try { raw = JSON.parse(localStorage.getItem(key)); } catch (e) {}
      if (raw !== null && raw !== undefined) await replaceCollection(key, raw);
    }
    return getAll();
  }

  global.RoadSOSDB = {
    open: open,
    getAll: getAll,
    replaceCollection: replaceCollection,
    clearAll: clearAll,
    exportAll: exportAll,
    importAll: importAll,
    backend: backend,
    hydrateLocalStorage: hydrateLocalStorage,
    migrateFromLocalStorage: migrateFromLocalStorage
  };
})(window);
