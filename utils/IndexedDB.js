const DB_NAME = "IAUsersDB";
const STORE_NAME = "users";

export function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onerror = () => reject("No se pudo abrir IndexedDB");
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "username" });
      }
    };
  });
}

export function addUser(user) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const request = store.add(user);
        request.onsuccess = () => resolve(true);
        request.onerror = () => reject("Usuario ya existe");
      })
  );
}

export function getUser(username) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const request = store.get(username);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject("Error al obtener usuario");
      })
  );
}
