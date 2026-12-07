# REST API

All routes except `/api/health` and `/api/login` need `Authorization: Bearer <token>`.

| Method | Path | Role | Description |
|---|---|---|---|
| GET | /api/health | any | liveness check |
| POST | /api/login | any | body `{role, password}`, returns `{token, role}` |
| GET | /api/state | any | all three collections |
| GET / POST / PUT | /api/records, /api/surveys, /api/drives | any | list, add one, replace list (a Volunteer cannot shrink a list) |
| DELETE | /api/records/:id | Admin | delete by id |
| DELETE | /api/surveys/:index, /api/drives/:index | Admin | delete by position |

Errors: `400` bad input, `401` login required or invalid, `403` role not allowed, `404` not found, `429` too many login attempts.
