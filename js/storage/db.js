/**
 * IndexedDB access. The only file in the app that knows IndexedDB exists.
 *
 * One object store, one record: the whole dictionary document. See
 * js/core/schema.js for why.
 */

const DB_NAME = 'wordsteps';
const DB_VERSION = 1;
const STORE_NAME = 'app';
const STATE_KEY = 'state';

export function isSupported() {
  return typeof indexedDB !== 'undefined';
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!isSupported()) {
      const error = new Error('This browser does not provide local storage for WordSteps.');
      error.code = 'no-indexeddb';
      reject(error);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Could not open local storage.'));
    request.onblocked = () => reject(new Error('Local storage is open in another tab. Close it and reload.'));
  });
}

let connection = null;

async function getConnection() {
  if (!connection) connection = await openDatabase();
  return connection;
}

/** Read the saved document, or null when this is a fresh install. */
export async function readState() {
  const db = await getConnection();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).get(STATE_KEY);
    request.onsuccess = () => resolve(request.result ?? null);
    request.onerror = () => reject(request.error ?? new Error('Could not read saved words.'));
  });
}

/** Persist the document. Resolves only once the write is committed. */
export async function writeState(state) {
  const db = await getConnection();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).put(state, STATE_KEY);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('Could not save your changes.'));
    transaction.onabort = () => reject(transaction.error ?? new Error('Saving was interrupted.'));
  });
}

/** Remove all local data. Used by tests and by a future "reset" action. */
export async function deleteDatabase() {
  if (connection) {
    connection.close();
    connection = null;
  }
  return new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(DB_NAME);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error ?? new Error('Could not delete local data.'));
    request.onblocked = () => resolve();
  });
}
