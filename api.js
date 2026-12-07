// REST routes for the three resources: records, surveys, drives.
const express = require('express');
const { RESOURCES, MAX_ITEMS } = require('../config'), { db, persist } = require('../db');
const { clean } = require('../validate'), { login, auth, adminOnly } = require('../auth');
const router = express.Router();

router.get('/health', (q, s) => s.json({ ok: true }));
router.post('/login', login);
router.get('/state', auth, (q, s) => s.json(db));

RESOURCES.forEach(k => {
  router.get('/' + k, auth, (q, s) => s.json(db[k]));
  router.post('/' + k, auth, (q, s) => {
    if (db[k].length >= MAX_ITEMS) return s.status(400).json({ error: 'Storage limit reached' });
    const item = clean[k](q.body || {}); db[k].push(item); persist(); s.status(201).json(item);
  });
  router.put('/' + k, auth, (q, s) => { // bulk replace, used by the front-end sync
    if (!Array.isArray(q.body) || q.body.length > MAX_ITEMS) return s.status(400).json({ error: 'Expected an array (max ' + MAX_ITEMS + ')' });
    if (q.user.role !== 'Admin' && q.body.length < db[k].length) return s.status(403).json({ error: 'Admin permission required to remove data' });
    db[k] = q.body.map(clean[k]); persist(); s.json({ saved: db[k].length });
  });
  router.delete('/' + k + '/:key', auth, adminOnly, (q, s) => {
    const i = k === 'records' ? db[k].findIndex(x => String(x.id) === q.params.key) : +q.params.key;
    if (!Number.isInteger(i) || i < 0 || i >= db[k].length) return s.status(404).json({ error: 'Not found' });
    db[k].splice(i, 1); persist(); s.json({ deleted: true });
  });
});
module.exports = router;
