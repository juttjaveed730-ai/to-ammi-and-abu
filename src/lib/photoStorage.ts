import { LetterPhotoConfig, MemoryPhoto } from '../types/keepsake';

const DB_NAME = 'ammi_abu_led_keepsake_db';
const DB_VERSION = 1;
const STORE_NAME = 'state';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function saveKeepsakeValue<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Write failed'));
    });
    db.close();
  } catch {
    try {
      window.localStorage.setItem(`${DB_NAME}:${key}`, JSON.stringify(value));
    } catch {
      // Gracefully ignore storage quota errors so uploads still display in session
    }
  }
}

export async function loadKeepsakeValue<T>(key: string): Promise<T | null> {
  try {
    const db = await openDB();
    const result = await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error ?? new Error('Read failed'));
    });
    db.close();
    if (result !== null) return result;
  } catch {
    // Fallback to localStorage below
  }
  try {
    const raw = window.localStorage.getItem(`${DB_NAME}:${key}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function removeKeepsakeValue(key: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Delete failed'));
    });
    db.close();
  } catch {
    // Ignore
  }
  try {
    window.localStorage.removeItem(`${DB_NAME}:${key}`);
  } catch {
    // Ignore
  }
}

/**
 * Resize and gently compress an uploaded photo file to a crisp data URL
 * so large mobile photos load smoothly inside LED acrylic letter cutouts
 * and persist reliably in IndexedDB.
 */
export function processImageFile(file: File, maxDimension = 1400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected photo.'));
    reader.onload = () => {
      const src = reader.result as string;
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.88));
        } catch {
          resolve(src);
        }
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

export const STORAGE_KEYS = {
  mamaLetters: 'mama_letters_v1',
  dadLetters: 'dad_letters_v1',
  memories: 'memories_v1',
  memorySlots: 'memory_slots_v2',
  parentSlots: 'parent_slots_v2',
  personalPhotos: 'personal_photos_v3',
  lighting: 'lighting_mode_v1',
  ameenCount: 'ameen_count_v1',
} as const;

export type StoredMamaLetters = LetterPhotoConfig[];
export type StoredDadLetters = LetterPhotoConfig[];
export type StoredMemories = MemoryPhoto[];
