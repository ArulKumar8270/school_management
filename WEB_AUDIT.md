# Web frontend validation / functionality audit (2026-12-27)

## Checked
- Routes: App.js (landing, choose user, Admin/Teacher/Student/Parent login, Admin register) + role dashboards (Admin/SuperAdmin/Teacher/Student/Parent) + shared SchoolModulePage; feature catalogue and schoolModules config drive module screens.
- Forms: 15 files with <form>, 109 validation-related hits (required/type/pattern/min-max). LoginPage validates email/username, password, roll number and student name with inline errors. AdminRegisterPage validates admin name, school name, email and password (required + helper text).
- Backend: 88 routes vs frontend/Flutter inventory (17 modules, Admin 25 / Parent 18 / Teacher 13 / Student 22 functions).

## Fixed / verified in this run
- Live site https://school.nicknameinfotech.com and /Adminlogin render over HTTPS (SPA .htaccess fallback works).
- Production build uses https://nicknameinfo.net/SchoolManagement (no trailing slash, matches code concatenation).
- Flutter end-user UI: onboarding, role login with validation, bottom navigation (Home/Calendar/Tasks/More/Profile), quick-action cards, search, all 17 modules in More, module list/detail/create/edit/delete with loading/empty/error states; API explorer/guest/API-settings removed from end-user UI.

## Pending (needs Gokul/backend decisions)
- Backend has no auth/authorisation middleware, validation library, rate limiting or helmet (see SECURITY_CHECK.md); role access is UI-level only.
- ParentLogin route missing on deployed VPS backend (404); deploy current backend.
- Email fields accept non-standard usernames (e.g. demo yogendra@12) by design; strict email/phone/date validation should be added server-side first, then mirrored in web/Flutter.
- Dependency vulnerabilities: frontend 79, backend 17 (npm audit prod).
- Bespoke native screens for core CRUD (classes/students/teachers/attendance/marks) beyond module screens; secure token storage in Flutter.
