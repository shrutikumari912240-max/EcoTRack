# Software Requirements Specification (summary)

**Users:** Admin (full access), Volunteer (can read and add, cannot delete).  **Environment:** modern browser plus Node.js server.

## Functional requirements
| ID | Requirement | Where |
|---|---|---|
| FR1 | Role-based login | `src/auth.js`, login screen |
| FR2 | Record an audit entry with validation | audit form, `src/validate.js` |
| FR3 | Search, filter and review inventory | Inventory page |
| FR4 | Update routing status of a record | Inventory page |
| FR5 | Only the Admin may delete records and plans | `adminOnly` middleware, role guard |
| FR6 | Collect anonymous survey responses | Survey page, `/api/surveys` |
| FR7 | Readiness score, alerts, charts, findings | `public/js/analytics.js` |
| FR8 | Drive planning with readiness checklist | Collection Drive page |
| FR9 | CSV, JSON backup and summary report export | Report & Data page |
| FR10 | Quiz, sorting game and poster maker | Quiz, Eco Lab |

## Non-functional requirements
| ID | Requirement | How it is met |
|---|---|---|
| NFR1 | Usable and responsive | `public/css/style.css` media queries |
| NFR2 | Privacy and output escaping | no personal data; `esc()` on output; server sanitising |
| NFR3 | Performance | small payloads, client-side analytics |
| NFR4 | Portability | any browser; Node 18+ server; Docker image |
| NFR5 | Reliability | atomic file writes, backup and restore, offline fallback |
| NFR6 | Security | token sessions, login throttling, server-side roles, `ECOTRACK_PASSWORD` |

Requirement-to-test mapping is shown live on the SE Toolkit page (traceability matrix).
