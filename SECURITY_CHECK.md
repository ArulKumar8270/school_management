# Security check (2026-12-27, before any push/deploy)

## Passed / verified
- No `.env` tracked in Git (only `frontend/.env.example`); `.env` gitignored. Secret pattern scan (Mongo URI with password, AWS key, private key) found no files in repo or Flutter app.
- Passwords hashed with bcrypt (admin/teacher/student controllers); login compares hashes.
- API base is HTTPS (`https://nicknameinfo.net/SchoolManagement`); VPS responds with CSP `default-src 'none'` and `X-Content-Type-Options: nosniff`.
- CORS is origin-allowlisted (env `CORS_ORIGINS`, localhost, Codespaces previews). Added default origins `https://school.nicknameinfotech.com` and `https://nicknameinfo.net` in `School_manageent/index.js` for the Hostinger subdomain — VPS backend must be redeployed/restarted by Gokul to pick this up.
- No `console.log` of password/token/secret found in backend.
- Flutter: no secrets in code; API base configurable; token (if returned) sent as Bearer; session in shared_preferences (not secure storage — see below).
- Frontend build zip contains only static build + `.htaccess` SPA fallback; API base baked as HTTPS VPS URL, no secrets.

## Findings to fix before production push/deploy
1. **No API auth/authorisation middleware found** (no JWT/session check on routes) — module CRUD endpoints appear callable without a token. Add auth + role/school authorisation on every non-login route. Flutter already sends Bearer token when the API returns one.
2. **Dependency audit**: frontend 79 vulnerabilities (5 critical, 44 high, 18 moderate, 12 low); backend 17 (4 critical, 11 high, 2 moderate) — `npm audit` (prod). Upgrade/fix, do not blindly `audit fix --force`.
3. **No input-validation library / rate limiting / helmet** in backend; add express-validator (or zod), express-rate-limit on login, helmet, and disable `X-Powered-By`.
4. **Uploads**: multer used without visible size limits/file-type filter; uploads served statically. Add limits, MIME/extension allowlist, random filenames, auth on download.
5. **CORS** still allows any `*.app.github.dev` preview origin — restrict/remove in production env.
6. **Flutter session storage**: shared_preferences is not encrypted; move token to flutter_secure_storage for production; guest preview must stay disabled or clearly non-authenticated in release if policy requires.
7. Backend is a Git submodule (`School_manageent`) with local modifications — commit/push it in its own repo only after Gokul confirms.

Rule: GitHub for all code; push only after Gokul confirmation. Nothing pushed/deployed in this run.
