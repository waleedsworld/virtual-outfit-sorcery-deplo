/**
 * lookbookService
 *
 * Persists virtual try-on results so users can revisit, compare, download and
 * share them across sessions. Try-on results are produced as in-memory blob
 * object URLs that are lost on refresh; this service stores the actual image
 * bytes (as a data URL) plus lightweight metadata in IndexedDB, giving the app
 * a durable "wardrobe" of past looks.
 */

export interface LookbookEntry {
  id: string;
  createdAt: number;
  /** Data URL of the generated try-on result (durable, survives reloads). */
  resultDataUrl: string;
  /** Optional thumbnail / URL of the garment that was tried on. */
  garmentThumbUrl?: string;
  /** Human readable label for the garment, if known. */
  garmentTitle?: string;
  /** Where the look was generated, e.g. "try-on" or "islamic-try-on". */
  source?: string;
}

const DB_NAME = 'virtualfit-lookbook';
const STORE_NAME = 'looks';
const DB_VERSION = 1;

const isBrowser = typeof window !== 'undefined' && 'indexedDB' in window;

let dbPromise: Promise<IDBDatabase> | null = null;

function openDB(): Promise<IDBDatabase> {
  if (!isBrowser) {
    return Promise.reject(new Error('IndexedDB is not available in this environment'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open lookbook database'));
  });

  return dbPromise;
}

function tx(db: IDBDatabase, mode: IDBTransactionMode): IDBObjectStore {
  return db.transaction(STORE_NAME, mode).objectStore(STORE_NAME);
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `look-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Convert an image source (blob object URL, remote URL or data URL) into a
 * self-contained data URL so it can be stored without external dependencies.
 */
export async function toDataUrl(src: string): Promise<string> {
  if (src.startsWith('data:')) return src;

  const response = await fetch(src);
  const blob = await response.blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read image data'));
    reader.readAsDataURL(blob);
  });
}

export async function saveLook(input: {
  resultImage: string;
  garmentThumbUrl?: string;
  garmentTitle?: string;
  source?: string;
}): Promise<LookbookEntry> {
  const resultDataUrl = await toDataUrl(input.resultImage);

  let garmentThumbUrl = input.garmentThumbUrl;
  // Persist blob-based garment previews too, so thumbnails survive reloads.
  if (garmentThumbUrl && garmentThumbUrl.startsWith('blob:')) {
    try {
      garmentThumbUrl = await toDataUrl(garmentThumbUrl);
    } catch {
      garmentThumbUrl = undefined;
    }
  }

  const entry: LookbookEntry = {
    id: generateId(),
    createdAt: Date.now(),
    resultDataUrl,
    garmentThumbUrl,
    garmentTitle: input.garmentTitle,
    source: input.source,
  };

  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const req = tx(db, 'readwrite').add(entry);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error('Failed to save look'));
  });

  return entry;
}

export async function getAllLooks(): Promise<LookbookEntry[]> {
  const db = await openDB();
  const entries = await new Promise<LookbookEntry[]>((resolve, reject) => {
    const req = tx(db, 'readonly').getAll();
    req.onsuccess = () => resolve((req.result as LookbookEntry[]) ?? []);
    req.onerror = () => reject(req.error ?? new Error('Failed to load looks'));
  });

  // Newest first.
  return entries.sort((a, b) => b.createdAt - a.createdAt);
}

export async function deleteLook(id: string): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const req = tx(db, 'readwrite').delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error('Failed to delete look'));
  });
}

export async function clearLooks(): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const req = tx(db, 'readwrite').clear();
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error ?? new Error('Failed to clear lookbook'));
  });
}

export async function getLookCount(): Promise<number> {
  const db = await openDB();
  return await new Promise<number>((resolve, reject) => {
    const req = tx(db, 'readonly').count();
    req.onsuccess = () => resolve(req.result ?? 0);
    req.onerror = () => reject(req.error ?? new Error('Failed to count looks'));
  });
}
