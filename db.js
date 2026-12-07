// JSON-file persistence layer. Swap this module for SQLite/MongoDB without touching the routes.
const fs = require('fs'), path = require('path'), { DB_FILE } = require('./config');
const db = { records: [], surveys: [], drives: [] };
try { Object.assign(db, JSON.parse(fs.readFileSync(DB_FILE, 'utf8'))); } catch (e) { /* first run: start empty */ }
function persist() {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE); // atomic write
}
module.exports = { db, persist };
