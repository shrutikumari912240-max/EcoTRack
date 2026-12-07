# EcoTrack: Web-Based Campus E-Waste Management System

Software Engineering project. Tracks campus e-waste audits, routing status, awareness surveys and collection drives.

**Tech stack:** HTML5, CSS3, JavaScript (ES6+), Chart.js, Node.js, Express, REST API, JSON-file storage, `node:test`, GitHub Actions, Docker.

## Project structure
```
EcoTrack/
├── public/                 front end (served statically)
│   ├── index.html
│   ├── css/style.css
│   └── js/                 core, analytics, engagement, se-docs-tests, se-toolkit, traceability-dfd, api-sync
├── src/                    backend
│   ├── app.js  config.js  db.js  validate.js  auth.js
│   └── routes/api.js
├── server.js               entry point
├── test/                   api.test.js, validate.test.js
├── scripts/seed.js         sample data
├── docs/                   SRS, DESIGN (Mermaid diagrams), API, TESTING, PROJECT_MANAGEMENT
├── .github/workflows/ci.yml
├── Dockerfile, docker-compose.yml, .env.example
└── LICENSE, CHANGELOG.md
```

## Run
```bash
npm install
npm start          # http://localhost:3000
npm test           # 13 tests
npm run seed       # optional sample data
```
Login: role Admin or Volunteer; default password `EcoTrack@123`. Set your own with `ECOTRACK_PASSWORD=... npm start`.

Docker: `docker compose up --build` (not tested in the build environment).

## Roles
Admin has full access. Volunteer can read and add data but cannot delete or shrink data (enforced on the server).

## Documentation
See `docs/`. Diagrams are Mermaid and render on GitHub.

## Limitations
JSON file storage (use a database for multi-user production), single shared password, weight/COCOMO/recovery figures are estimates.
If `public/index.html` is opened without the server, the app falls back to browser localStorages.
