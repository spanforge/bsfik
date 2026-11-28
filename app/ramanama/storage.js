export const preferences = { theme: "system", comfort: false, vibration: false, sound: false, history: false, mantra: "sri-rama-jaya-rama" };
export const initial = { revision: 0, active: null, history: [], journal: [], routine: null, checks: {}, geetavali: null, bookmarks: {}, journeys: {}, favourites: {}, readingStatus: {} };
export const routine = [
  { id: "waking", name: "Waking", time: "07:00", target: 11, enabled: true },
  { id: "morning", name: "Morning japa", time: "08:00", target: 108, enabled: true },
  { id: "day", name: "Mental remembrance", time: "12:00", target: 0, enabled: true },
  { id: "evening", name: "Evening japa", time: "18:00", target: 108, enabled: true },
  { id: "bedtime", name: "Bedtime reflection", time: "21:00", target: 11, enabled: true },
];

let database;
function open() {
  database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("rama-nama", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("practice");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return database;
}

export async function transact(update) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("practice", update ? "readwrite" : "readonly");
    const store = transaction.objectStore("practice");
    const request = store.get("state");
    let result;
    request.onsuccess = () => {
      const state = request.result ?? initial;
      const next = update?.(state);
      result = next ? { ...next, revision: state.revision + 1 } : state;
      if (next) store.put(result, "state");
    };
    transaction.oncomplete = () => resolve(result);
    transaction.onabort = transaction.onerror = () => reject(transaction.error);
  });
}

export function localDate(time = Date.now()) {
  const date = new Date(time);
  return new Date(time - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function elapsed(session, now = Date.now()) {
  return session.ms + (session.running ? Math.max(0, now - session.running) : 0);
}

export function finish(state, session, history, completed, now = Date.now()) {
  const duration = session.mode === "timer" ? Math.min(elapsed(session, now), session.target * 60000) : elapsed(session, now);
  return {
    ...state,
    active: null,
    history: history ? [{ ...session, ms: duration, running: null, ended: now, completed }, ...state.history] : state.history,
  };
}

const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const string = (value, size = 10000) => typeof value === "string" && value.length <= size;
const integer = (value, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= 0 && value <= max;
const date = (value) => string(value, 10) && /^\d{4}-\d{2}-\d{2}$/.test(value);
export function validateBackup(input, mantras) {
  if (!object(input) || ![1, 2].includes(input.version) || !object(input.data)) throw Error("Choose a valid Rama Nama backup.");
  const { history, journal, routine: items, checks, geetavali, bookmarks = {}, journeys = {}, favourites = {}, readingStatus = {} } = input.data;
  const valid = Array.isArray(history) && history.every((row) => object(row) && string(row.id, 100) && date(row.date) && string(row.zone, 100) && integer(row.started) && integer(row.ended) && integer(row.ms) && integer(row.count) && integer(row.target) && ["count", "timer", "continuous"].includes(row.mode) && mantras.some((mantra) => mantra.slug === row.mantra) && typeof row.completed === "boolean")
    && Array.isArray(journal) && journal.every((row) => object(row) && string(row.id, 100) && date(row.date) && string(row.title, 120) && string(row.content) && integer(row.updated))
    && (items === null || (Array.isArray(items) && items.every((row) => object(row) && string(row.id, 100) && string(row.name, 80) && string(row.time, 5) && /^([01]\d|2[0-3]):[0-5]\d$/.test(row.time) && integer(row.target, 100000) && typeof row.enabled === "boolean")))
    && object(checks) && Object.entries(checks).every(([key, value]) => string(key, 120) && typeof value === "boolean")
    && (geetavali == null || (object(geetavali) && (geetavali.last === null || integer(geetavali.last, 6)) && Array.isArray(geetavali.finished) && geetavali.finished.every((talk) => integer(talk, 6))));
  const validReading = object(bookmarks) && Object.entries(bookmarks).every(([id, value]) => /^RN\d{3}$/.test(id) && value === true) && object(journeys) && Object.entries(journeys).every(([id, days]) => /^[a-z0-9-]{1,100}$/.test(id) && Array.isArray(days) && days.every((day) => integer(day, 108)));
  const validFavourites = object(favourites) && Object.entries(favourites).every(([id, value]) => /^[a-z0-9-]{1,100}$/.test(id) && value === true);
  const validStatus = object(readingStatus) && Object.entries(readingStatus).every(([id, value]) => /^RN\d{3}$/.test(id) && ["reading", "read"].includes(value));
  if (!valid || !validReading || !validFavourites || !validStatus) throw Error("This backup contains invalid practice records.");
  const unique = (rows) => [...new Map(rows.map((row) => [row.id, row])).values()];
  return { history: unique(history), journal: unique(journal), routine: items && unique(items), checks, bookmarks, journeys, favourites, readingStatus, ...(geetavali !== undefined && { geetavali: geetavali && { last: geetavali.last, finished: [...new Set(geetavali.finished)] } }) };
}

