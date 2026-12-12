import type { SessionRecord, UserProfile } from '../../types';

/**
 * Persistencia local:
 *  - IndexedDB: perfil completo del usuario + historial de sesiones.
 *  - localStorage: preferencias ligeras (idioma de UI, flags).
 *
 * Todo es local: no hay servidor ni claves. Se ofrece export/import JSON.
 */

const DB_NAME = 'lingo-db';
const DB_VERSION = 1;
const KV_STORE = 'kv';
const SESSION_STORE = 'sessions';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(KV_STORE)) db.createObjectStore(KV_STORE);
      if (!db.objectStoreNames.contains(SESSION_STORE)) {
        const s = db.createObjectStore(SESSION_STORE, { keyPath: 'id', autoIncrement: true });
        s.createIndex('byDate', 'date');
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function tx<T>(db: IDBDatabase, store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, mode);
    const req = fn(t.objectStore(store));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    t.onerror = () => reject(t.error);
  });
}

export async function idbGet<T>(key: string): Promise<T | undefined> {
  const db = await openDb();
  try {
    return (await tx(db, KV_STORE, 'readonly', (s) => s.get(key) as IDBRequest<T | undefined>)) ?? undefined;
  } finally {
    db.close();
  }
}

export async function idbSet(key: string, value: unknown): Promise<void> {
  const db = await openDb();
  try {
    await tx(db, KV_STORE, 'readwrite', (s) => s.put(value, key) as IDBRequest<IDBValidKey>);
  } finally {
    db.close();
  }
}

export async function idbDel(key: string): Promise<void> {
  const db = await openDb();
  try {
    await tx(db, KV_STORE, 'readwrite', (s) => s.delete(key) as IDBRequest<undefined>);
  } finally {
    db.close();
  }
}

export async function addSession(record: SessionRecord): Promise<void> {
  const db = await openDb();
  try {
    await tx(db, SESSION_STORE, 'readwrite', (s) => s.add(record) as IDBRequest<IDBValidKey>);
  } finally {
    db.close();
  }
}

export async function getAllSessions(): Promise<SessionRecord[]> {
  const db = await openDb();
  try {
    return await tx(db, SESSION_STORE, 'readonly', (s) => s.getAll() as IDBRequest<SessionRecord[]>);
  } finally {
    db.close();
  }
}

export async function clearSessions(): Promise<void> {
  const db = await openDb();
  try {
    await tx(db, SESSION_STORE, 'readwrite', (s) => s.clear() as IDBRequest<undefined>);
  } finally {
    db.close();
  }
}

// ---------- Perfil ----------

const PROFILE_KEY = 'profile';

export async function loadProfile(): Promise<UserProfile | null> {
  try {
    return (await idbGet<UserProfile>(PROFILE_KEY)) ?? null;
  } catch {
    return null;
  }
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  await idbSet(PROFILE_KEY, profile);
}

export async function deleteProfile(): Promise<void> {
  await idbDel(PROFILE_KEY);
  await clearSessions();
}

// ---------- Export / import ----------

export interface ExportBundle {
  app: 'LINGO';
  version: number;
  exportedAt: string;
  profile: UserProfile;
  sessions: SessionRecord[];
}

export async function exportData(): Promise<ExportBundle> {
  const profile = await loadProfile();
  const sessions = await getAllSessions();
  return {
    app: 'LINGO',
    version: 1,
    exportedAt: new Date().toISOString(),
    profile: profile as UserProfile,
    sessions,
  };
}

/** Valida y restaura un backup. Lanza Error si el archivo no es un backup LINGO válido. */
export async function importData(json: unknown): Promise<UserProfile> {
  const b = json as ExportBundle;
  if (!b || b.app !== 'LINGO' || !b.profile || typeof b.profile !== 'object') {
    throw new Error('Not a LINGO backup');
  }
  const p = b.profile;
  if (!p.id || !p.uiLanguage || typeof p.xp !== 'number' || !p.courses || !p.preferences) {
    throw new Error('Invalid profile shape');
  }
  await clearSessions();
  for (const s of b.sessions ?? []) {
    if (s && typeof s.date === 'string' && typeof s.xp === 'number') await addSession(s);
  }
  await saveProfile(p);
  return p;
}

// ---------- localStorage helpers ----------

export function lsGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function lsSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* noop */
  }
}
