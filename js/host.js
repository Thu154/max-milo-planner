/*
 * The planner talks to its surroundings through one small object, window.host.
 * This version keeps everything in the visitor's own browser (localStorage).
 * To use a real database, replace `db` and `files` here. The planner itself doesn't change.
 *
 *   host.use('db')        documents: collection(path).doc(id).set / delete, collection(path).onSnapshot
 *   host.use('user')      who is signed in
 *   host.use('assets')    pictures: upload / delete
 *   host.use('downloads') save a file to the device
 *   host.use('mcp')       calendar and email (sample data here)
 */
(() => {
  const KEY = 'planner-demo', FILE = KEY + '-file-', VERSION = 1;
  const memory = {}; // used when the browser blocks localStorage
  const read = k => { try { return localStorage.getItem(k) ?? memory[k] ?? null; } catch { return memory[k] ?? null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { if (e?.name === 'QuotaExceededError') throw { code: 'quota_exceeded' }; memory[k] = v; } };
  const remove = k => { delete memory[k]; try { localStorage.removeItem(k); } catch { /* blocked */ } };

  const day = new Date().toDateString();
  let store = null;
  try { store = JSON.parse(read(KEY)); } catch { /* damaged: start again */ }
  // Sample dates are relative to today, so refresh them until the visitor changes something.
  if (store?.v !== VERSION || !store.data || (!store.edited && store.day !== day)) store = { v: VERSION, day, edited: false, data: window.sampleData() };

  const save = next => { write(KEY, JSON.stringify(next)); store = next; };
  const change = (col, id, value) => {
    const docs = { ...store.data[col] };
    if (value) docs[id] = value; else delete docs[id];
    save({ ...store, edited: true, data: { ...store.data, [col]: docs } });
  };

  const db = {
    collection(path) {
      const col = path.split('/').pop();
      const query = {
        orderBy: () => query,
        limit: () => query,
        doc: id => ({ set: async v => change(col, id, v), delete: async () => change(col, id, null) }),
        onSnapshot(next) {
          const docs = Object.entries(store.data[col] || {}).map(([id, v]) => ({ id, data: () => v }));
          queueMicrotask(() => next({ metadata: { fromCache: false }, docs }));
          return () => {};
        },
      };
      return query;
    },
  };

  const files = {
    async upload(blob) {
      const url = await new Promise((done, fail) => { const r = new FileReader(); r.onload = () => done(r.result); r.onerror = fail; r.readAsDataURL(blob); });
      const id = crypto.randomUUID?.() || String(Date.now());
      try { write(FILE + id, url); } catch { throw { code: 'quota_or_state' }; }
      return { id };
    },
    async delete(id) { remove(FILE + id); },
  };

  const downloads = {
    async save({ filename, data }) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    },
  };

  const reply = items => ({ content: items.map(x => ({ type: 'text', text: JSON.stringify(x) })) });
  const mcp = {
    watchTool(_server, tool, input, next) {
      let on = true;
      const items = tool === 'outlook_email_search' ? window.sampleEmails() : window.sampleMeetings(input.afterDateTime.slice(0, 10), input.beforeDateTime.slice(0, 10));
      setTimeout(() => on && next({ type: 'data', result: reply(items) }), 150);
      return () => { on = false; };
    },
  };

  const parts = { db, user: { id: async () => 'demo' }, assets: files, downloads, mcp };
  window.host = {
    use: async name => parts[name] ?? null,
    fileURL: id => { const u = read(FILE + id) || ''; return /^data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+$/.test(u) ? u : ''; },
    reset() {
      try { Object.keys(localStorage).filter(k => k.startsWith(KEY)).forEach(remove); } catch { /* blocked */ }
      location.hash = '';
      location.reload();
    },
  };

  document.addEventListener('click', e => {
    if (e.target.closest('#demo-reset') && confirm('Start over with the sample data? Your changes in this demo will be removed.')) window.host.reset();
  });
})();
