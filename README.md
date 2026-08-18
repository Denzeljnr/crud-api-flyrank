# Task API

A CRUD API for managing a to-do list, built with Node.js + Express, backed
by Postgres, with Supabase Auth for user authentication.

## Run it

```bash
cp .env.example .env
docker compose up
```

Server runs at http://localhost:3000. Swagger docs at http://localhost:3000/docs.

**Environment variables:** see `.env.example` for the required `DATABASE_URL`
and Supabase keys.

## Endpoints

| Method | Path | Auth required | Description |
|---|---|---|---|
| GET | /tasks | No | List all tasks |
| GET | /tasks/:id | No | Get one task |
| POST | /tasks | No | Create a task |
| PUT | /tasks/:id | No | Update a task |
| DELETE | /tasks/:id | No | Delete a task |
| POST | /auth/signup | No | Create a new user |
| POST | /auth/login | No | Log in, get access/refresh tokens |
| POST | /auth/logout | Yes (Bearer token) | Log out |
| GET | /protected/profile | Yes (Bearer token) | Get current user's profile |
| GET | /protected/dashboard | Yes (Bearer token) | Get dashboard welcome message |
| GET | /public/info | No | Public info message |

## Example

```
$ curl -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Buy milk\"}"
HTTP/1.1 201 Created
{"id":4,"title":"Buy milk","done":false}
```

## Authentication

This API uses Supabase Auth as its Identity Provider — passwords are never
hashed or stored by this server directly.

**Setup:** create a free Supabase project, copy your Project URL and anon
key into `.env` (see `.env.example` for the required keys).

Protected routes (`/auth/logout`, `/protected/profile`, `/protected/dashboard`)
require an `Authorization: Bearer <access_token>` header, verified against
Supabase on every request via shared `requireAuth` middleware.

## Database

This project runs Postgres in a Docker container. Data persists in a named
Docker volume across restarts and full stack teardowns.

**Architecture note:** the route logic is unchanged from earlier assignments —
only the storage layer was swapped, from an in-memory array, to SQLite, to
Postgres. This proves storage is just an implementation detail behind a
stable API.

**Persistence proof:** created a task, ran `docker compose down` then
`docker compose up` again — the task was still present, confirming the
named volume preserves data across a full stack restart, not just an app
restart.

**Example SQL query:**
```sql
SELECT * FROM tasks WHERE done = 1;
```
Returns only completed tasks.

## Swagger UI

![Swagger screenshot](./swagger-screenshot.png)
![Auth Swagger screenshot](./auth-swagger-screenshot.png)

## Database viewer

![Postgres screenshot](./postgres-viewer-screenshot.png)