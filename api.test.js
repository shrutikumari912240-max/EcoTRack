const os = require('os'), path = require('path');
process.env.ECOTRACK_DB = path.join(os.tmpdir(), 'eco-test-' + Date.now() + '.json');
const { test, before, after } = require('node:test'), assert = require('node:assert');
const app = require('../src/app');
let srv, base, admin, vol;
const call = async (m, p, body, tok) => {
  const r = await fetch(base + p, { method: m, headers: { 'Content-Type': 'application/json', ...(tok ? { Authorization: 'Bearer ' + tok } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json().catch(() => ({})) };
};
before(async () => {
  srv = app.listen(0); base = 'http://127.0.0.1:' + srv.address().port;
  admin = (await call('POST', '/api/login', { role: 'Admin', password: 'EcoTrack@123' })).body.token;
  vol = (await call('POST', '/api/login', { role: 'Volunteer', password: 'EcoTrack@123' })).body.token;
});
after(() => srv.close());

test('health endpoint responds', async () => assert.equal((await call('GET', '/api/health')).status, 200));
test('wrong password is rejected', async () => assert.equal((await call('POST', '/api/login', { role: 'Admin', password: 'x' })).status, 401));
test('data routes need a token', async () => assert.equal((await call('GET', '/api/state')).status, 401));
test('admin can add and read a record', async () => {
  const r = await call('POST', '/api/records', { date: '2026-01-01', category: 'Batteries', qty: 2, condition: 'Working', age: 'Unknown', loc: 'Lab', routing: 'Stored safely' }, admin);
  assert.equal(r.status, 201);
  assert.ok((await call('GET', '/api/state', null, admin)).body.records.some(x => x.id === r.body.id));
});
test('input is sanitised and length-limited', async () => {
  const r = await call('POST', '/api/records', { category: 'x'.repeat(500), qty: -5 }, admin);
  assert.equal(r.body.category.length, 80); assert.equal(r.body.qty, 0);
});
test('volunteer cannot delete or shrink data', async () => {
  const list = (await call('GET', '/api/records', null, vol)).body;
  assert.equal((await call('DELETE', '/api/records/' + list[0].id, null, vol)).status, 403);
  assert.equal((await call('PUT', '/api/records', [], vol)).status, 403);
});
test('volunteer can add data', async () => assert.equal((await call('POST', '/api/surveys', { aware: 'Yes', barrier: 'Other / no barrier' }, vol)).status, 201));
test('admin can delete a record', async () => {
  const id = (await call('GET', '/api/records', null, admin)).body[0].id;
  assert.equal((await call('DELETE', '/api/records/' + id, null, admin)).status, 200);
});
test('bulk replace rejects non-arrays', async () => assert.equal((await call('PUT', '/api/drives', { a: 1 }, admin)).status, 400));
