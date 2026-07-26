# Smart Contact Management

This repository contains **two independent backend services**. There is
**no separate React/Next.js frontend** in this project — the Spring Boot app
serves its own UI via Thymeleaf templates.

```
smart_contact_management/
├── backend/    → Spring Boot app (Java 17, MongoDB, OAuth2, Cloudinary,
│                 Thymeleaf server-rendered UI). This IS the user-facing app.
└── frontend/   → Node.js/Express + MongoDB REST API (JWT auth, contact CRUD).
                  Despite the folder name, this is NOT a frontend — it's a
                  separate API service. See frontend/README-DEPLOYMENT.md.
```

## Services

| Folder | Actually is | Deploy as |
|---|---|---|
| `backend/` | Spring Boot full-stack web app (Java, MongoDB, OAuth2, Cloudinary, Thymeleaf) | Render Docker web service — see `backend/README-DEPLOYMENT.md` |
| `frontend/` | Node.js/Express REST API (JWT auth, contact CRUD) | Render Node web service — see `frontend/README-DEPLOYMENT.md` |

These two services are currently **independent** — they each have their own
MongoDB collections/models and their own auth systems (Spring Security
session/OAuth2 vs. JWT). They are not wired together in the source code as
uploaded.

## Deploying to Render

Deploy each folder as its own Render **Web Service**, pointing "Root
Directory" at `backend` or `frontend` respectively. Full details, exact
build/start commands, and required environment variables are in:

- [`backend/README-DEPLOYMENT.md`](./backend/README-DEPLOYMENT.md)
- [`frontend/README-DEPLOYMENT.md`](./frontend/README-DEPLOYMENT.md)

## Security Note

The uploaded project had real OAuth (Google, GitHub) and Cloudinary
credentials hardcoded in `backend/src/main/resources/application.properties`.
These have been moved to environment variables. **Rotate all of those
credentials** — see the Security section in `backend/README-DEPLOYMENT.md`.
