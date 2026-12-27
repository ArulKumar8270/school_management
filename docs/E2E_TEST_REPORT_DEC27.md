# E2E Test Report - 27 Dec 2026

Mobile link (public): https://shiny-system-746xxjvwjq9fwxxp-5052.app.github.dev/ (also 5050)
Web live: https://school.nicknameinfotech.com/Adminlogin (old build, login hangs - deploy new build pending hPanel)
Web rebuilt preview: https://shiny-system-746xxjvwjq9fwxxp-3001.app.github.dev/
Backend: https://nicknameinfo.net/SchoolManagement
Test data created: Test Class Dec27 (mobile, id 6b314ee776187600255c8628) in NickName Test School; existing class test.

## Mobile Admin
| Menu | Screen | Function tested | Result | Fix done | Same data web/mobile |
|---|---|---|---|---|---|
| Onboarding/Login | Login | Admin login testadmin | Pass | Codespace restarted, port 5050/5052 public, mobile-width UI | Same backend |
| Home | Dashboard | Counts, search, quick actions | Pass | Modern maroon theme, 480px width, rounded cards | Counts 0 except classes |
| Academic | Classes | List, Add Test Class Dec27, refresh | Pass after fix | Added core module, adminID body, title sclassName, removed API debug subtitle | Created in mobile, same API for web |
| Academic | Subjects/Students/Teachers/Exams/Notices/Gallery/Complaints/Fees | Module list/create mapping | Pass (mapping) / Pending data | Added core modules with custom list/create/update/delete paths | Same API |
| More | All modules | Menu list scroll | Pass | Catalogue now 26 modules | Same API |
| Calendar/Tasks/Profile | Bottom nav | Open each | Pass | - | Same session |

## Mobile Teacher/Student/Parent
| Menu | Screen | Function tested | Result | Fix done | Same data |
|---|---|---|---|---|---|
| Teacher login | Login | API TeacherLogin invalid | Pass API 200 | - | Pending created teacher login test |
| Student login | Login | API StudentLogin invalid | Pass API 200 | - | Pending created student login test |
| Parent login | Login | API ParentLogin | Fail HTTP 404 live | Code exists locally, backend deploy pending VPS | Not same until deploy |

## Web Admin/Teacher/Student/Parent
| Menu | Screen | Function tested | Result | Fix done | Same data |
|---|---|---|---|---|---|
| Admin login live | /Adminlogin | Login testadmin | Fail hang >60s | Root cause .env pointed to codespace:8000; fixed .env/.env.production to live API, rebuilt | New build same backend |
| Home | Landing | Open, features list | Pass rebuilt | modern.css expanded 738B to full theme | - |
| Teacher/Student login | Login | API invalid | Pass API | - | Pending UI after deploy |
| Parent login | Login | API ParentLogin | Fail 404 live | Backend deploy pending | - |

## Backend API (invalid/dummy, valid login/class separately)
| Menu | Screen | Function tested | Result | Fix done | Same data web/mobile |
|---|---|---|---|---|---|
| /AdminReg | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /AdminLogin | API | POST invalid/dummy | Pass HTTP 200 | - | Same backend |
| /AdminList | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Admin/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Admin/:id | API | DELETE invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /Admin/:id | API | PUT invalid/dummy | Fail HTTP 0 | See pending deploy/validation | Same backend |
| /StudentReg | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /StudentLogin | API | POST invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Students/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Student/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Students/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /StudentsClass/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Student/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Student/:id | API | PUT invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /UpdateExamResult/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /StudentAttendance/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /getAllStudentsAttendanceBySubject/:date?/:id? | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /RemoveAllStudentsSubAtten/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /RemoveAllStudentsAtten/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /RemoveStudentSubAtten/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /RemoveStudentAtten/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /TeacherReg | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /TeacherLogin | API | POST invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Teachers/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Teacher/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Teachers/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /TeachersClass/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Teacher/:id | API | DELETE invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /TeacherSubject | API | PUT invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /TeacherClass | API | PUT invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /TeacherAttendance/:id | API | POST invalid/dummy | Pass HTTP 200 | - | Same backend |
| /NoticeCreate | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /NoticeList/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Notices/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Notice/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Notice/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /ComplainCreate | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /ComplainList/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /SclassCreate | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /SclassList/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Sclass/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Sclass/Students/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Sclasses/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Sclass/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /SubjectCreate | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /AllSubjects/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /ClassSubjects/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /FreeSubjectList/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Subject/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Subject/:id | API | DELETE invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /Subjects/:id | API | DELETE invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /SubjectsClass/:id | API | DELETE invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /galleryCreate | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /galleryList/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /galleries/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /gallery/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /gallery/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /feesCreate | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /feesList/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /fees/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /fees/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /fees/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /feesBySchool/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /feesByClass/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /ExamCreate | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /ExamsBySchool/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /ExamsByClass/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Exam/:id | API | GET invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Exam/:id | API | PUT invalid/dummy | Pass HTTP 200 | - | Same backend |
| /Exam/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /ExamsBySchool/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /ExamsByClass/:id | API | DELETE invalid/dummy | Pass HTTP 200 | - | Same backend |
| /savePushToken | API | POST invalid/dummy | Pass HTTP 400 | - | Same backend |
| /sendPushNotification | API | POST invalid/dummy | Fail HTTP 500 | See pending deploy/validation | Same backend |
| /ParentLogin | API | POST invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /ParentLoginSet | API | POST invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /TimesheetClockIn | API | POST invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /TimesheetClockOut | API | POST invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /DiscussionReply/:id | API | PUT invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /AssignmentSubmit/:id | API | POST invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /AssignmentGrade/:id | API | PUT invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /ChatContacts/:id | API | GET invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /DashboardSummary/:id | API | GET invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |
| /StudentOverview/:id | API | GET invalid/dummy | Fail HTTP 404 | See pending deploy/validation | Same backend |

Pending: deploy frontend build to school.nicknameinfotech.com via hPanel (no hPanel/VPS credentials in browser), deploy backend ParentLogin/Timesheet/DiscussionReply/AssignmentSubmit/Grade/ChatContacts/DashboardSummary/StudentOverview (404 live, code in repo), fix 500 validation responses to 400, create teacher/student/parent demo logins and retest, push GitHub after review.
\n## Night update 23:27 IST\n- Backend validationStatus middleware added locally (validation/cast/duplicate -> 400), syntax OK; backend commit 3d09d4e local, push denied 403 token scope for School_manageent repo.
- Main pushed: d3fd2f6 feat modern mobile/web UI, core modules, E2E report.
- Packages: school-frontend-build-dec27.zip (3.1M), school-backend-dec27.zip (594K), deploy/DEPLOY_DEC27.md.
- Demo data: Test Teacher Dec27 testteacher.dec27@example.com id 6b31515476187600255c8639; Test Student Dec27 roll 27 id 6b3150ed76187600255c862f; parent Test Parent Dec27 testparent.dec27@example.com on student record. Demo password Test@12345.
- API login retest: TeacherLogin 200 Pass, StudentLogin 200 Pass, ParentLogin 404 Fail live (deploy pending), AdminLogin invalid 200 User not found Pass.
- Workflows were untracked, now committed; trigger after push.
