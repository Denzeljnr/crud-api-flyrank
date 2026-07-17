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

\`\`\`
$ curl -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"Buy milk"}'
HTTP/1.1 201 Created
{"id":4,"title":"Buy milk","done":false}
\`\`\`

## Swagger UI

![Swagger screenshot](./swagger-screenshot.png)