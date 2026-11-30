# Data model

## 1. Storage layers

RoadSOS PK uses two layers:

1. **Working state** — localStorage keys used directly by the UI.
2. **Durable mirror** — IndexedDB object store used by `database.js`.

Writes go to both. Reads come from localStorage first; IndexedDB is used for hydration, backup, import and fallback.

## 2. localStorage keys

| Key | Shape | Purpose |
|---|---|---|
| `roadsos_requests` | Array of request objects | Main request/ride history |
| `roadsos_services` | Array of custom service objects | User-added services |
| `roadsos_lines` | Array of helpline objects | User-added helplines |
| `roadsos_profile` | Object `{name, phone, city}` | Driver profile and city defaults |
| `roadsos_db_fallback` | Array of DB row envelopes | Used when IndexedDB is unavailable |

## 3. IndexedDB schema

```text
Database: roadsos_pk_db
Version:  1
Store:    records   keyPath: "id"
Indexes:  collection (non-unique), savedAt (non-unique)
```

### Row envelope

```json
{
  "id": "roadsos_requests:1712345678901:0",
  "collection": "roadsos_requests",
  "data": { "...": "entity object" },
  "savedAt": 1712345678901
}
```

- `id` is generated from collection + source id/key + array index.
- Replacing a collection deletes prior rows for that collection and writes fresh rows.
- `savedAt` is a write timestamp used for ordering and diagnostics.

## 4. Entity definitions

### 4.1 Request

Created by `addRequest(obj)` in `index.html`.

| Field | Type | Notes |
|---|---|---|
| `id` | number/string | `uid()` timestamp-based id |
| `created` | number | `Date.now()` |
| `status` | string | `Requested` → `Accepted` → `On the way` → `Arrived` → `Completed` |
| `type` | string | `repair`, `ride` or other label |
| `title` | string | Short issue/ride title |
| `detail` | string | Location, urgency and source context |
| `summary` | string | WhatsApp dispatch text |
| `severity` | number | 1–10; fixed card or Gemini-clamped |
| `cost` | string | PKR range or estimate |
| `time` | number | Estimated minutes |
| `priority` | number | 0–100 computed from severity + urgency |
| `eta` | number | Estimated help minutes |
| `fare` | string | Ride fare range when applicable |
| `map` | string | Optional map link |
| `source` | string | `Offline` or `Gemini <model>` |
| `rideId` | number/string | Present on repair request when a ride ticket is linked |

### 4.2 Ride ticket

Stored in the same `roadsos_requests` collection with `type: 'ride'` and linked back to the repair request.

### 4.3 Custom service

| Field | Type | Notes |
|---|---|---|
| `name` | string | Provider display name |
| `service` | string | Description/ETA note |
| `phone` | string | Phone number used for WhatsApp link |
| `type` | enum | `mechanic`, `tow`, `tire`, `fuel`, `ride` |
| `city` | enum | One of the supported city keys |

### 4.4 Helpline

| Field | Type | Notes |
|---|---|---|
| `title` | string | Label shown in UI |
| `number` | string | Phone number |
| `note` | string | Short context |

### 4.5 Profile

```json
{ "name": "Ahmed", "phone": "0300-1234567", "city": "Lahore" }
```

City must be one of the supported city keys; invalid values fall back to `Other city`.

## 5. Domain constants

| Constant | Location | Meaning |
|---|---|---|
| `ISSUES` | `index.html` | Issue name, severity, time, cost, advice |
| `CITIES` | `index.html` | City → starter services |
| `FARES` / `BASE` | `index.html` | Ride fare ranges and base fares |
| `VEHICLES` | `index.html` | Vehicle multiplier and ETA |
| `PREFERRED` | `index.html` | Issue → preferred service type |
| `STATUS` | `index.html` | Request lifecycle values |
| `URGENCY_MULT` | `index.html` | ETA adjustment for urgency |

## 6. Lifecycle

```text
created → stored in localStorage → mirrored to IndexedDB
→ listed in Requests tab → status updated/deleted/cleared
→ included in export → restored by import
```

## 7. Migration and hydration

`database.js` exposes:

- `migrateFromLocalStorage()` — copies existing localStorage collections into IndexedDB.
- `hydrateLocalStorage()` — restores localStorage keys from IndexedDB when they are empty or missing.
- `getAll()` — reads IndexedDB, falling back to `roadsos_db_fallback`.
- `exportAll()` / `importAll()` — backup and restore.
- `clearAll()` — clears both layers.

## 8. Backup format

```json
{
  "app": "RoadSOS PK",
  "version": 1,
  "exportedAt": "2026-11-30T12:00:00.000Z",
  "collections": {
    "roadsos_requests": [],
    "roadsos_services": [],
    "roadsos_lines": [],
    "roadsos_profile": []
  }
}
```

## 9. Privacy and retention

- Data never leaves the device unless the user exports it or submits a Gemini request.
- There is no account, server-side analytics or cross-device sync.
- Clearing browser storage permanently removes data.
- Users should avoid entering sensitive CNIC or payment details.
- Photo data is sent to Gemini only after explicit user selection and submission.
