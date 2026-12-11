# Dockerized Full-Stack To-Do List

A task manager built with React, Flask, Prisma Client Python and PostgreSQL. The frontend, backend and database run in separate Docker containers connected through a Docker Compose bridge network.

## Architecture

Browser -> React frontend (Nginx, port 8081) -> `/api` reverse proxy -> Flask backend (port 5000) -> Prisma Client Python -> PostgreSQL (persistent Docker volume).

## Run

Requirements: Docker Desktop running.

From this folder:

```powershell
docker compose up --build
```

Open http://localhost:8081. Backend health check: http://localhost:5000/api/health.

Stop containers: `docker compose down`.

Remove containers and database volume (deletes saved tasks): `docker compose down -v`.

Useful commands:

```powershell
docker compose ps
docker compose logs -f
docker compose logs -f backend
```

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/todos` | List tasks |
| POST | `/api/todos` | Create task |
| PATCH | `/api/todos/<id>` | Update task |
| DELETE | `/api/todos/<id>` | Delete task |

## Prisma note

This Flask project uses `prisma-client-py`, a community Python implementation, not the official Prisma Client for Node.js. Its compatibility may vary. The backend image uses Python 3.11.
