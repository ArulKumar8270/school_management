# Deploy 27 Dec 2026
## Frontend (hPanel)
1. Backup current public_html for school.nicknameinfotech.com.
2. Upload school-frontend-build-dec27.zip, extract into public_html, ensure .htaccess SPA fallback to index.html.
3. Verify https://school.nicknameinfotech.com/Adminlogin loads new UI and login reaches https://nicknameinfo.net/SchoolManagement/AdminLogin.
## Backend (VPS/Hostinger Node)
1. Backup current backend folder and .env (do not overwrite .env).
2. Upload school-backend-dec27.zip (excludes node_modules and .env), extract, run npm install --omit=dev, restart Node app (PM2/hosting panel).
3. Verify POST /SchoolManagement/ParentLogin (invalid user should not 404), /DashboardSummary/:id, and validation errors return 400 not 500.
## GitHub workflows
Manual workflows: deploy-frontend.yml (FTP hPanel) and deploy-backend.yml; run from GitHub Actions after push if secrets are configured.
