# Backend Deployment (Spring Boot) — Render

This is the **Spring Boot** application: the primary Smart Contact Management
system (authentication, contact CRUD, Google/GitHub OAuth2 login, Cloudinary
image upload). It is a full server-rendered app (Thymeleaf templates) plus a
small REST endpoint under `/api`.

## Render Web Service Configuration

| Setting | Value |
|---|---|
| Environment | Docker |
| Root Directory | `backend` |
| Dockerfile Path | `backend/Dockerfile` (or `Dockerfile` if Root Directory is `backend`) |
| Build Command | *(leave blank — Docker build handles it)* |
| Start Command | *(leave blank — Dockerfile `ENTRYPOINT` handles it)* |
| Health Check Path | `/login` (public page; see note below) |

> **Note on health check:** This app has no dedicated `/api/health`-style
> endpoint that is guaranteed to be public and side-effect free besides the
> login page. `/login` is `permitAll()` in `SecurityConfig` and returns 200,
> so it is safe to use as a Render health check target. If you add a
> dedicated `/healthz` endpoint later, point Render at that instead.

## Required Environment Variables

Set these under Render → your service → **Environment**:

| Variable | Description |
|---|---|
| `MONGODB_URI` | Full MongoDB connection string (e.g. MongoDB Atlas SRV URI) |
| `SPRING_PROFILES_ACTIVE` | Set to `production` |
| `GOOGLE_CLIENT_ID` | Google OAuth2 client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth2 client secret |
| `GITHUB_CLIENT_ID` | GitHub OAuth2 client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth2 client secret |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

`PORT` is injected automatically by Render — the app already reads it via
`server.port=${PORT:8080}`.

## OAuth Redirect / Callback URLs

Update your OAuth app settings (Google Cloud Console / GitHub Developer
Settings) to use your **Render** URL instead of `localhost`:

- Google: `https://<your-backend>.onrender.com/login/oauth2/code/google`
- GitHub: `https://<your-backend>.onrender.com/login/oauth2/code/github`

(Spring Security's default OAuth2 login callback path is
`/login/oauth2/code/{registrationId}`.)

## ⚠️ Rotate These Credentials

The uploaded project had **real OAuth and Cloudinary secrets hardcoded** in
`application.properties`. Those values must be treated as compromised:

1. Rotate/regenerate the Google OAuth client secret in Google Cloud Console.
2. Rotate/regenerate the GitHub OAuth client secret in GitHub Developer Settings.
3. Rotate/regenerate the Cloudinary API key/secret in the Cloudinary dashboard.
4. If this repository was ever pushed to GitHub with those values present,
   assume they are exposed in Git history even after this fix — history
   rewriting (e.g. `git filter-repo` or BFG Repo-Cleaner) plus rotation is
   required, not just removing them from the latest commit.

## Local Development

```bash
cd backend
cp .env.example .env   # fill in local/dev values, then export them, e.g.:
export $(grep -v '^#' .env | xargs)
./mvnw spring-boot:run
```

(Spring Boot does not auto-load `.env` — it's provided here purely as
documentation of the variables the app needs.)

## Build Verification

```bash
./mvnw clean package -DskipTests
```
