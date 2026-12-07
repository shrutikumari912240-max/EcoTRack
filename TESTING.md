# Testing

| Level | Tool | Command / location |
|---|---|---|
| API integration (9 tests) | Node `node:test` + fetch | `npm test`, `test/api.test.js` |
| Unit: validation (4 tests) | Node `node:test` | `test/validate.test.js` |
| In-browser logic tests (16 tests) | custom runner | app > Testing page |
| Manual UI tests | tester | inventory filter, mobile layout, backup and restore, wrong password |

Continuous integration runs `npm test` on every push (`.github/workflows/ci.yml`).
