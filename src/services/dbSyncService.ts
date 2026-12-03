import {
  Bytes,
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  DatabaseId,
  ExerciseProgressItem,
  ExerciseProgressStatus,
  SavedQueryItem,
} from '@/types';
import { getFirebaseFirestore, isFirebaseConfigured } from './firebase';

export const MAX_FIRESTORE_SNAPSHOT_BYTES = 900 * 1024; // 900KB Spark plan safe limit

const IDB_NAME = 'practice_sql2026_workbench_idb';
const IDB_VERSION = 1;
const IDB_SNAPSHOT_STORE = 'db_snapshots';

const LS_PROGRESS_KEY = 'ssms_workbench_progress_v1';
const LS_SAVED_QUERIES_KEY = 'ssms_workbench_saved_queries_v1';

// ---------------------------------------------------------------------------
// IndexedDB helpers for offline binary SQLite snapshot caching
// ---------------------------------------------------------------------------
function openSnapshotIdb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const idb = req.result;
        if (!idb.objectStoreNames.contains(IDB_SNAPSHOT_STORE)) {
          idb.createObjectStore(IDB_SNAPSHOT_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGetSnapshot(key: string): Promise<Uint8Array | null> {
  const idb = await openSnapshotIdb();
  if (!idb) return null;
  return new Promise((resolve) => {
    try {
      const tx = idb.transaction(IDB_SNAPSHOT_STORE, 'readonly');
      const store = tx.objectStore(IDB_SNAPSHOT_STORE);
      const req = store.get(key);
      req.onsuccess = () => {
        const val = req.result;
        idb.close();
        if (val instanceof Uint8Array) resolve(val);
        else if (val instanceof ArrayBuffer) resolve(new Uint8Array(val));
        else resolve(null);
      };
      req.onerror = () => {
        idb.close();
        resolve(null);
      };
    } catch {
      idb.close();
      resolve(null);
    }
  });
}

async function idbPutSnapshot(key: string, bytes: Uint8Array): Promise<void> {
  const idb = await openSnapshotIdb();
  if (!idb) return;
  return new Promise((resolve) => {
    try {
      const tx = idb.transaction(IDB_SNAPSHOT_STORE, 'readwrite');
      const store = tx.objectStore(IDB_SNAPSHOT_STORE);
      store.put(bytes, key);
      tx.oncomplete = () => {
        idb.close();
        resolve();
      };
      tx.onerror = () => {
        idb.close();
        resolve();
      };
    } catch {
      idb.close();
      resolve();
    }
  });
}

async function idbDeleteSnapshot(key: string): Promise<void> {
  const idb = await openSnapshotIdb();
  if (!idb) return;
  return new Promise((resolve) => {
    try {
      const tx = idb.transaction(IDB_SNAPSHOT_STORE, 'readwrite');
      const store = tx.objectStore(IDB_SNAPSHOT_STORE);
      store.delete(key);
      tx.oncomplete = () => {
        idb.close();
        resolve();
      };
      tx.onerror = () => {
        idb.close();
        resolve();
      };
    } catch {
      idb.close();
      resolve();
    }
  });
}

function getLocalSnapshotKey(dbName: DatabaseId, uid?: string | null): string {
  return `${uid || 'local'}_${dbName}`;
}

export interface SnapshotLoadResult {
  bytes: Uint8Array;
  source: 'cloud' | 'local';
  updatedAt?: Date;
}

export interface SnapshotSaveResult {
  ok: boolean;
  target: 'cloud' | 'local';
  sizeBytes: number;
  reason?: 'SIZE_LIMIT_EXCEEDED' | 'FIRESTORE_ERROR';
  errorMessage?: string;
  timestampStr: string;
}

function formatNowHHMM(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// 1. Database Binary Snapshot Sync: users/{uid}/databases/{dbName}
// ---------------------------------------------------------------------------
export async function loadDatabaseSnapshot(
  dbName: DatabaseId,
  uid?: string | null
): Promise<SnapshotLoadResult | null> {
  const localKey = getLocalSnapshotKey(dbName, uid);

  if (uid && isFirebaseConfigured) {
    const firestore = getFirebaseFirestore();
    if (firestore) {
      try {
        const ref = doc(firestore, 'users', uid, 'databases', dbName);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          if (data?.binaryData && typeof data.binaryData.toUint8Array === 'function') {
            const bytes: Uint8Array = data.binaryData.toUint8Array();
            await idbPutSnapshot(localKey, bytes);
            const updatedAt =
              data.updatedAt instanceof Timestamp ? data.updatedAt.toDate() : undefined;
            return { bytes, source: 'cloud', updatedAt };
          }
        }
      } catch (err) {
        console.warn('Firestore load snapshot failed, falling back to IndexedDB:', err);
      }
    }
  }

  // Fallback to IndexedDB (offline or signed-out mode)
  const localBytes = await idbGetSnapshot(localKey);
  if (localBytes && localBytes.byteLength > 0) {
    return { bytes: localBytes, source: 'local' };
  }

  return null;
}

export async function saveDatabaseSnapshot(
  dbName: DatabaseId,
  bytes: Uint8Array,
  uid?: string | null
): Promise<SnapshotSaveResult> {
  const localKey = getLocalSnapshotKey(dbName, uid);
  const sizeBytes = bytes.byteLength;
  const timestampStr = formatNowHHMM();

  // Always persist to IndexedDB locally
  await idbPutSnapshot(localKey, bytes);

  if (!uid || !isFirebaseConfigured) {
    return {
      ok: true,
      target: 'local',
      sizeBytes,
      timestampStr,
    };
  }

  // Enforce 900KB limit before uploading to Firestore document (1MB max doc limit)
  if (sizeBytes > MAX_FIRESTORE_SNAPSHOT_BYTES) {
    return {
      ok: false,
      target: 'local',
      sizeBytes,
      reason: 'SIZE_LIMIT_EXCEEDED',
      errorMessage: `Snapshot CSDL '${dbName}' đạt ${(sizeBytes / 1024).toFixed(1)} KB, vượt ngưỡng an toàn 900 KB của Firestore Spark. Chỉ lưu cục bộ vào IndexedDB; hãy bấm Reset DB hoặc xóa bớt dữ liệu tạm để đồng bộ lại.`,
      timestampStr,
    };
  }

  const firestore = getFirebaseFirestore();
  if (!firestore) {
    return { ok: true, target: 'local', sizeBytes, timestampStr };
  }

  try {
    const ref = doc(firestore, 'users', uid, 'databases', dbName);
    await setDoc(ref, {
      binaryData: Bytes.fromUint8Array(bytes),
      sizeBytes,
      updatedAt: serverTimestamp(),
    });
    return {
      ok: true,
      target: 'cloud',
      sizeBytes,
      timestampStr,
    };
  } catch (err: any) {
    return {
      ok: false,
      target: 'local',
      sizeBytes,
      reason: 'FIRESTORE_ERROR',
      errorMessage: err?.message || 'Lỗi ghi snapshot lên Cloud Firestore.',
      timestampStr,
    };
  }
}

export async function resetDatabaseSnapshot(
  dbName: DatabaseId,
  uid?: string | null
): Promise<void> {
  await idbDeleteSnapshot(getLocalSnapshotKey(dbName, uid));
  await idbDeleteSnapshot(getLocalSnapshotKey(dbName, null));

  if (uid && isFirebaseConfigured) {
    const firestore = getFirebaseFirestore();
    if (firestore) {
      try {
        const ref = doc(firestore, 'users', uid, 'databases', dbName);
        await deleteDoc(ref);
      } catch (err) {
        console.warn('Firestore delete snapshot warning:', err);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 2. Debounced Auto-Save Controller (1500ms after DDL/DML mutations)
// ---------------------------------------------------------------------------
let autoSaveTimer: ReturnType<typeof setTimeout> | null = null;

export function cancelPendingSnapshotAutoSave(): void {
  if (autoSaveTimer) {
    clearTimeout(autoSaveTimer);
    autoSaveTimer = null;
  }
}

export function scheduleSnapshotAutoSave(
  task: () => Promise<void>,
  delayMs = 1500
): void {
  cancelPendingSnapshotAutoSave();
  autoSaveTimer = setTimeout(() => {
    autoSaveTimer = null;
    task();
  }, delayMs);
}

// ---------------------------------------------------------------------------
// 3. Exercise Progress Sync: users/{uid}/progress/{exerciseId}
// ---------------------------------------------------------------------------
export function readLocalProgress(): Record<string, ExerciseProgressItem> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(LS_PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeLocalProgress(map: Record<string, ExerciseProgressItem>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LS_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export async function loadAllExerciseProgress(
  uid?: string | null
): Promise<Record<string, ExerciseProgressItem>> {
  const localMap = readLocalProgress();
  if (!uid || !isFirebaseConfigured) return localMap;

  const firestore = getFirebaseFirestore();
  if (!firestore) return localMap;

  try {
    const colRef = collection(firestore, 'users', uid, 'progress');
    const snap = await getDocs(colRef);
    const merged: Record<string, ExerciseProgressItem> = { ...localMap };

    snap.forEach((docSnap) => {
      const data = docSnap.data();
      const exId = docSnap.id;
      const cloudStatus = (data.status as ExerciseProgressStatus) || 'attempted';
      const cloudUpdatedAt =
        data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now();
      const existing = merged[exId];

      // Preserve 'passed' status across local/cloud merge
      const finalStatus: ExerciseProgressStatus =
        existing?.status === 'passed' || cloudStatus === 'passed' ? 'passed' : 'attempted';

      if (!existing || cloudUpdatedAt >= existing.updatedAt || finalStatus === 'passed') {
        merged[exId] = {
          exerciseId: exId,
          status: finalStatus,
          lastSql: String(data.lastSql || existing?.lastSql || ''),
          updatedAt: Math.max(cloudUpdatedAt, existing?.updatedAt || 0),
        };
      }
    });

    writeLocalProgress(merged);
    return merged;
  } catch (err) {
    console.warn('Firestore loadAllExerciseProgress error:', err);
    return localMap;
  }
}

export async function syncExerciseProgress(
  exerciseId: string,
  status: ExerciseProgressStatus,
  lastSql: string,
  uid?: string | null
): Promise<boolean> {
  const localMap = readLocalProgress();
  const prev = localMap[exerciseId];
  const nextStatus: ExerciseProgressStatus =
    prev?.status === 'passed' && status === 'attempted' ? 'passed' : status;

  localMap[exerciseId] = {
    exerciseId,
    status: nextStatus,
    lastSql,
    updatedAt: Date.now(),
  };
  writeLocalProgress(localMap);

  if (!uid || !isFirebaseConfigured) return true;
  const firestore = getFirebaseFirestore();
  if (!firestore) return true;

  try {
    const ref = doc(firestore, 'users', uid, 'progress', exerciseId);
    await setDoc(
      ref,
      {
        status: nextStatus,
        lastSql,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn('Firestore syncExerciseProgress error:', err);
    return false;
  }
}

// ---------------------------------------------------------------------------
// 4. Saved Queries CRUD: users/{uid}/savedQueries/{queryId}
// ---------------------------------------------------------------------------
function readLocalSavedQueries(): SavedQueryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LS_SAVED_QUERIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalSavedQueries(items: SavedQueryItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LS_SAVED_QUERIES_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export async function listSavedQueries(uid?: string | null): Promise<SavedQueryItem[]> {
  const localItems = readLocalSavedQueries();
  if (!uid || !isFirebaseConfigured) return localItems;

  const firestore = getFirebaseFirestore();
  if (!firestore) return localItems;

  try {
    const colRef = collection(firestore, 'users', uid, 'savedQueries');
    const q = query(colRef, orderBy('updatedAt', 'desc'));
    const snap = await getDocs(q);
    const cloudItems: SavedQueryItem[] = [];
    snap.forEach((d) => {
      const data = d.data();
      cloudItems.push({
        id: d.id,
        title: String(data.title || 'Untitled.sql'),
        dbName: (data.dbName as DatabaseId) || 'QL_SinhVien',
        sqlContent: String(data.sqlContent || ''),
        updatedAt:
          data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now(),
      });
    });
    writeLocalSavedQueries(cloudItems);
    return cloudItems;
  } catch (err) {
    console.warn('Firestore listSavedQueries error:', err);
    return localItems;
  }
}

export async function saveUserQuery(
  title: string,
  dbName: DatabaseId,
  sqlContent: string,
  uid?: string | null,
  existingId?: string
): Promise<SavedQueryItem> {
  const id = existingId || `q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const item: SavedQueryItem = {
    id,
    title: title.trim() || `Query_${new Date().toISOString().slice(11, 19)}.sql`,
    dbName,
    sqlContent,
    updatedAt: Date.now(),
  };

  const localItems = readLocalSavedQueries().filter((x) => x.id !== id);
  const nextLocal = [item, ...localItems];
  writeLocalSavedQueries(nextLocal);

  if (uid && isFirebaseConfigured) {
    const firestore = getFirebaseFirestore();
    if (firestore) {
      try {
        const ref = doc(firestore, 'users', uid, 'savedQueries', id);
        await setDoc(ref, {
          title: item.title,
          dbName: item.dbName,
          sqlContent: item.sqlContent,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        console.warn('Firestore saveUserQuery error:', err);
      }
    }
  }

  return item;
}

export async function deleteUserQuery(queryId: string, uid?: string | null): Promise<void> {
  const localItems = readLocalSavedQueries().filter((x) => x.id !== queryId);
  writeLocalSavedQueries(localItems);

  if (uid && isFirebaseConfigured) {
    const firestore = getFirebaseFirestore();
    if (firestore) {
      try {
        const ref = doc(firestore, 'users', uid, 'savedQueries', queryId);
        await deleteDoc(ref);
      } catch (err) {
        console.warn('Firestore deleteUserQuery error:', err);
      }
    }
  }
}
