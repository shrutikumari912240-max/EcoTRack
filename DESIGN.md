# EcoTrack: Design

## Architecture
```mermaid
flowchart LR
  B[Browser<br/>HTML + CSS + JS + Chart.js] -- REST / JSON --> A[Express app<br/>src/app.js]
  A --> R[Routes<br/>src/routes/api.js]
  R --> V[Validation<br/>src/validate.js]
  R --> U[Auth + roles<br/>src/auth.js]
  R --> D[(db.json<br/>src/db.js)]
  B -. offline fallback .-> L[(localStorage)]
```

## Use cases
```mermaid
flowchart LR
  Admin((Admin)) --> UC1[Login] & UC2[Add audit record] & UC3[View / filter inventory] & UC4[Update routing status] & UC5[Plan collection drive] & UC6[Export CSV / backup] & UC7[Delete record or plan] & UC8[Restore / delete all data]
  Vol((Volunteer)) --> UC1 & UC2 & UC3 & UC4 & UC5 & UC6
```

## DFD Level 0
```mermaid
flowchart LR
  U[User: Admin / Volunteer] -- inputs --> S((0. EcoTrack System))
  S -- reports, alerts --> U
  S <--> D1[(D1 Records)]
  S <--> D2[(D2 Surveys)]
  S <--> D3[(D3 Drives)]
```

## DFD Level 1
```mermaid
flowchart LR
  U[User] -- password, role --> P1((1.0 Authenticate))
  U -- audit data --> P2((2.0 Manage records)) <--> D1[(D1 Records)]
  U -- survey answers --> P3((3.0 Collect survey)) <--> D2[(D2 Surveys)]
  U -- drive plan --> P5((5.0 Plan drives)) <--> D3[(D3 Drives)]
  D1 --> P4((4.0 Analyse and report))
  D2 --> P4
  D3 --> P4
  P4 -- score, alerts, exports --> U
```

## Data model (ER)
```mermaid
erDiagram
  USER ||--o{ AUDIT_RECORD : creates
  USER ||--o{ SURVEY_RESPONSE : submits
  USER ||--o{ DRIVE_PLAN : plans
  AUDIT_RECORD { number id PK  string date  string category  number qty  string condition  string age  string loc  number weight  string routing  string notes }
  SURVEY_RESPONSE { string aware  string disposal  string risk  string barrier  string suggestion  string date }
  DRIVE_PLAN { string name  string date  string venue  string lead  string type  string notes }
  USER { string role }
```

## Class diagram
```mermaid
classDiagram
  class User { +role : Admin|Volunteer  +login()  +logout() }
  class AuditRecord { +id  +category  +qty  +routing  +add()  +setRoute()  +delete() }
  class SurveyResponse { +aware  +barrier  +submit() }
  class DrivePlan { +name  +date  +venue  +add()  +remove() }
  User "1" --> "*" AuditRecord
  User "1" --> "*" SurveyResponse
  User "1" --> "*" DrivePlan
```

## Sequence: login and sync
```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: POST /api/login {role, password}
  S-->>B: 200 {token, role}
  B->>S: GET /api/state (Bearer token)
  S-->>B: records, surveys, drives
  B->>S: PUT /api/records (after each change)
  S-->>B: 200 saved, or 403 if a Volunteer removes data
```
