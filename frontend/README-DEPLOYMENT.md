# Node.js/Express API Deployment — Render

> **Naming note:** This folder is called `frontend/` but it is **not** a
> frontend application. It's a standalone Node.js + Express + MongoDB REST
> API (JWT auth, contact CRUD) — its own `package.json` even names it
> `"server"`. There is no React/Next.js (or any other client-rendered)
> frontend anywhere in this project. If you want the folder name to reflect
> what it actually is, rename it to something like `node-api/` — just
> remember to also update the **Root Directory** setting for this service in
> Render afterwards, since they must match.

## Render Web Service Configuration

| Setting | Value |
|---|---|
| Environment | Node |
| Root Directory | `frontend` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |

## Required Environment Variables

Set these under Render → your service → **Environment**:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string (MongoDB Atlas SRV URI in production) |
| `JWT_SECRET` | Long random secret used to sign JWTs |
| `NODE_ENV` | `production` |
| `ALLOWED_ORIGINS` | *(optional)* Comma-separated list of allowed CORS origins |

`PORT` is injected automatically by Render — the app already reads it via
`process.env.PORT`.

## Root & Health Endpoints

- `GET /` → `{ "message": "Smart Contact Management API is running", "status": "OK" }`
  (fixes the previous `{"message":"Not Found - /"}` response)
- `GET /api/health` → `{ "status": "OK" }`

## Local Development

```bash
cd frontend
cp .env.example .env   # fill in real local values
npm install
npm run dev             # nodemon, auto-restarts on changes
```

## Production

```bash
npm install
npm start                # runs `node src/server.js`
```

## Build/Run Verification

```bash
npm install
npm start
```
