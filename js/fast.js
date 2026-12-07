// The fast one-page sheets: photo slots that can be filled on screen. A picture chosen from the tablet or the PC is
// made smaller, kept on this device only (in the browser's own store, never sent anywhere) and printed with the page.
// <div class="photo slot" data-slot="walk-h1">stick a photo here</div> becomes a slot; without a picture it prints
// as an empty frame to stick a paper photo in.
const DB = 'astravic-photos', STORE = 'p';
const memory = new Map();                                // (used if the browser will not open a store: private windows)
function open() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function tx(mode, run) {
  const db = await open();
  return new Promise((res, rej) => { const t = db.transaction(STORE, mode), q = run(t.objectStore(STORE)); t.oncomplete = () => res(q.result); t.onerror = () => rej(t.error); });
}
async function load(key) { try { return await tx('readonly', s => s.get(key)) || memory.get(key); } catch (e) { return memory.get(key); } }
async function save(key, blob) { memory.set(key, blob); try { await tx('readwrite', s => s.put(blob, key)); } catch (e) { /* kept for this visit only */ } }
async function drop(key) { memory.delete(key); try { await tx('readwrite', s => s.delete(key)); } catch (e) { /* nothing stored */ } }

// A phone photo is several megabytes: 1400 pixels on the long side is plenty for a frame half a page wide
async function shrink(file, max = 1400) {
  let src;
  try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch (e) { src = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); }); }
  const k = Math.min(1, max / Math.max(src.width, src.height)), cv = document.createElement('canvas');
  cv.width = Math.round(src.width * k); cv.height = Math.round(src.height * k);
  cv.getContext('2d').drawImage(src, 0, 0, cv.width, cv.height);
  return new Promise(res => cv.toBlob(res, 'image/jpeg', 0.86));
}

export function photoSlots(root = document) {
  root.querySelectorAll('.slot[data-slot]').forEach(async slot => {
    const key = slot.dataset.slot;
    const pick = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', hidden: true });
    const acts = document.createElement('div'); acts.className = 'acts screen';
    const add = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Add a photo' });
    const del = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Take it out', className: 'ghost', hidden: true });
    acts.append(add, del); slot.append(pick, acts);
    const show = blob => {
      slot.querySelector('img')?.remove();
      slot.classList.toggle('has', !!blob);
      add.textContent = blob ? 'Change' : 'Add a photo'; del.hidden = !blob;
      if (blob) { const img = new Image(); img.alt = ''; img.src = URL.createObjectURL(blob); slot.prepend(img); }
    };
    add.addEventListener('click', () => pick.click());
    pick.addEventListener('change', async () => { const f = pick.files[0]; pick.value = ''; if (!f) return; const b = await shrink(f); await save(key, b); show(b); });
    del.addEventListener('click', async () => { await drop(key); show(null); });
    show(await load(key));
  });
}
photoSlots();
