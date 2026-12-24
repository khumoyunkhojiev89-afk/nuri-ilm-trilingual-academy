// Shared by the login page and the service worker. The password never leaves the phone: it only opens the key that opens the files.
const text = (s) => new TextEncoder().encode(s), raw = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
/** Read aloud or typed on a phone: case, spaces and dashes do not matter, O is 0 and I or L is 1. */
const tidy = (s) => s.toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/[^0-9A-Z]/g, '');
const store = (mode, f) => new Promise((ok, no) => {
  const r = indexedDB.open('nuri-ilm-lock', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('k');
  r.onerror = () => no(r.error);
  r.onsuccess = () => { const t = r.result.transaction('k', mode), q = f(t.objectStore('k')); t.oncomplete = () => { r.result.close(); ok(q.result); }; t.onerror = t.onabort = () => { r.result.close(); no(t.error); }; };
});
const getKey = () => store('readonly', (s) => s.get('key'));
const putKey = (x) => store('readwrite', (s) => s.put(x, 'key'));
const dropKey = () => store('readwrite', (s) => s.delete('key'));
const unseal = (key, bytes) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, key, bytes.slice(12));
/** The key of the files, or undefined when the login or the password is wrong. It is kept so that no script can read it out again. */
async function openLock(lock, user, pass) {
  const base = await crypto.subtle.importKey('raw', text(user.trim().toLowerCase() + '\n' + tidy(pass)), 'PBKDF2', false, ['deriveKey']);
  const mine = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: raw(lock.salt), iterations: lock.rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  try { return await crypto.subtle.importKey('raw', await unseal(mine, raw(lock.key)), 'AES-GCM', false, ['decrypt']); } catch { return undefined; }
}
