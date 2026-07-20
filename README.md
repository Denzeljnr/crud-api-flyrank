# Task API

A minimal CRUD API for managing a to-do list, built with Node.js + Express.
Data is stored in memory only — it resets when the server restarts.

## Run it

\`\`\`bash
npm install
node server.js
\`\`\`
Server runs at http://localhost:3000. Swagger docs at http://localhost:3000/docs.

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | /tasks | List all tasks |
| GET | /tasks/:id | Get one task |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

## Example

```
$ curl -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Buy milk\"}"
HTTP/1.1 201 Created
{"id":4,"title":"Buy milk","done":false}
```

## Swagger UI

![Swagger screenshot](./swagger-screenshot.png)

## Database

This project now uses SQLite instead of an in-memory array. Data persists
across server restarts.

**Why SQLite:** no separate database server to install or configure — it's
a single file (`tasks.db`) that's created automatically the first time the
app runs.

**Database file location:** `./tasks.db`, created automatically in the
project root on first run. The `tasks` table is also created automatically
if it doesn't exist, and 3 example tasks are seeded only if the table is empty.

**Run it:** same as before —
```bash
npm install
node server.js
```

**Example SQL query:**
```sql
SELECT * FROM tasks WHERE done = 1;
```
Returns only completed tasks.

## Database viewer

![Database screenshot](./db-viewer-screenshot.png)