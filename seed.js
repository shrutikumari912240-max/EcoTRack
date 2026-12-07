// Fills data/db.json with clearly flagged sample data:  npm run seed
const fs = require('fs'), path = require('path');
const { DB_FILE } = require('../src/config');
const day = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const R = [['Computers & laptops', 8, 'Not working', 'More than 5 years', 'Lab 2 storage', 20, 'Stored safely', 150], ['Mobile phones & tablets', 14, 'Unknown / not checked', '2–5 years', 'Admin store', 3.5, 'To be verified', 120],
  ['Batteries', 12, 'Damaged', '2–5 years', 'Isolated cabinet', 1.2, 'To be verified', 40], ['Computers & laptops', 10, 'Working', 'Less than 2 years', 'Lab 1 storage', 25, 'Authorised channel contacted', 3]];
const db = { surveys: [], drives: [], records: R.map((r, i) => ({ id: 9e5 + i, demo: 1, date: day(r[7]), category: r[0], qty: r[1], condition: r[2], age: r[3], loc: r[4], weight: r[5], routing: r[6], notes: 'Sample entry' })) };
fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
console.log('Seeded', db.records.length, 'sample records into', DB_FILE);
