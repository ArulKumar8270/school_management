# Full test report - 28 Dec 2026
Web: https://school.nicknameinfotech.com API: https://nicknameinfo.net/SchoolManagement Mobile: flutter_app (same API base, /{role}Login; flutter/dart not installed in Codespace, so mobile verified by code + API, not built)
Demo: Admin testadmin@nicknameinfotech.com, Teacher testteacher.dec27@example.com, Student Test Student Dec27 roll 27, Parent testparent.dec27@example.com (parent set via ParentLoginSet during test, then login passed)
Same data: Dashboard Students 1 Classes 2 Teachers 1 = Students list 1 (Test Student Dec27 roll27), Classes list 2 (test, Test Class Dec27), Teachers list 1 (Test Teacher Dec27). Teacher class = Test Class Dec27 with same student. Parent child = Test Student Dec27 roll27 Test Class Dec27. Service Requests 1 in all dashboards after QA create.

| Menu | Screen | Function | Pass/Fail | Fix | Same data |
|---|---|---|---|---|---|
| Admin Home | Dashboard | counts/charts | Pass (cards blank in screenshot, text in DOM) | - | Yes 1/2/1 |
| Admin Academic | Classes/Subjects/Students/Period/Timetable | list/search/create | Pass; Subjects empty no empty-state; class edit API 404 | Backend PUT /Sclass/:id added (needs deploy) | Yes |
| Admin Employee | Teachers/Timesheet | list | Pass | - | Yes teacher 1 |
| Admin Exam/Fees | Exams/Exam Schedule/Fees History/Collect/Statements | list | Pass; API feesBySchool GET 404 | Backend GET /feesBySchool/:id alias added (needs deploy) | Yes empty |
| Admin Resource/Transport/Communication/Calendar/Gallery/ParentLogin | Assignment/Diary/Material/LessonPlan/Transport/TransportAttendance/Notices/Chat/Discussion/Complains/Notifications/Calendar/Tasks/Mess/EditRequest/Gallery | load/create/validation | Pass load; Service create pass, title not shown in list, form not cleared | ScrollToTop added; title/form noted | Yes |
| Admin Home | Leave/Service/Report | validation/create/search | Pass validation (Title required), create QA service | QA cleaned after test | Yes |
| Teacher | Home/Class/Leave/Timesheet/Exam/Resource/Transport/Communication/Calendar/Gallery/Profile | all menus load | Pass | - | Yes same student/class |
| Student | Home/Leave/Service/Edit/Attendance/Timetable/Complain/Exam/Fees/Resource/Transport/Communication/Calendar/Gallery | all menus load | Pass except Subjects blank white crash | StudentSubjects guards (sclassName optional, subjectsList/examResult array) | Yes |
| Student | Profile | personal info | Fail hard-coded John Doe | Use currentUser fields / Not provided | Fixed in code |
| Parent | Home/Leave/Service/Edit/Attendance/Marks/Timetable/Exam/Fees/Resource/Transport/Communication/Calendar/Mess/Tasks/Gallery | login + all menus | Initially Fail Parent not found; after ParentLoginSet Pass | Demo parent data created | Yes same child |
| API Auth | Admin/Teacher/Student/Parent Login | login/bad/empty | Pass; bad password 200 Invalid password, empty 400 | Login inline error added | Yes |
| API CRUD | Class/Subject/Notice | create/edit/delete/validation | Class create/delete pass, edit 404; Subject object payload 500, array payload expected; Notice create/edit/delete pass; empty payloads 400 | Backend subject validation 400 + duplicate check fix + class update route (needs deploy) | Yes counts restored 2 classes |
| API Lists | Dashboard/Classes/Students/Teachers/Subjects/Notices/Fees/Exams/Gallery/Complaints + generic Leave/Service/Assignment/Diary/Material/LessonPlan/Transport/Event/Task/Mess/EditRequest/Discussion/Timetable/Period/Timesheet | GET list | Pass 200 (mostly empty); Notification/Chat/Report guessed names 404 (actual api names differ) | - | Yes |
| Mobile | Flutter login/dashboard/menus | code/API | Partial: same base + role login endpoints, catalog menus; cannot build (no flutter in Codespace) | - | Same API/data by design |

Deploy needed: frontend build upload to hPanel (git push alone does not deploy static site, per earlier instruction do not upload without asking); backend deploy for PUT /Sclass/:id, GET /feesBySchool/:id, subject validation. Backend is a submodule; push may be denied for this account - check git output.
