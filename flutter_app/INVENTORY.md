# Function inventory (generated)

Modules: 17

- **Academic Period** (`periods`, api `Period`, roles ):  Fields: name, startDate, endDate
- **Leave Request** (`leaves`, api `Leave`, roles ):  Fields: fromDate, toDate, reason
- **Service Request** (`serviceRequests`, api `ServiceRequest`, roles ):  Fields: title, details
- **Assignment** (`assignments`, api `Assignment`, roles ):  Fields: sclass, subject, title, details, type, dueDate
- **Student Diary** (`diary`, api `Diary`, roles ):  Fields: sclass, date, content
- **Learning Material** (`materials`, api `Material`, roles ):  Fields: sclass, subject, title, details, link, file
- **Lesson Plan** (`lessonPlans`, api `LessonPlan`, roles ):  Fields: sclass, subject, title, date, objectives, content
- **Timetable** (`timetable`, api `Timetable`, roles ):  Fields: sclass, day, period, subject, teacherName, startTime, endTime
- **Calendar Events** (`events`, api `Event`, roles ):  Fields: title, type, venue, startDate, endDate, details
- **Tasks** (`tasks`, api `Task`, roles ):  Fields: title, dueDate
- **Timesheet** (`timesheet`, api `Timesheet`, roles ):  Fields: 
- **Transport** (`transport`, api `Transport`, roles ):  Fields: name, vehicle, driver, stops
- **Transport Attendance** (`transportAttendance`, api `TransportAttendance`, roles ):  Fields: route, student, date, status
- **Chat** (`chat`, api `Message`, roles ):  Fields: text
- **Discussion** (`discussions`, api `Discussion`, roles ):  Fields: sclass, title, body
- **Mess Menu** (`mess`, api `Mess`, roles ):  Fields: date, meal, items
- **Edit Request** (`editRequests`, api `EditRequest`, roles ):  Fields: field, value

## Admin features

### Academic
- Classes — Create classes and manage students. (`/admin/pages/AdminClasses`)
- Subjects — Add and view class subjects. (`/admin/pages/AdminSubjects`)
- Students — Register students and open profiles. (`/admin/pages/AdminStudents`)
- Academic Period — Set session and term dates. (`/admin/pages/module?key=periods`)
- Timetable — Build the class period grid. (`/admin/pages/module?key=timetable`)

### Employee
- Teachers — Add teachers and assign classes. (`/admin/pages/AdminTeachers`)
- Timesheet — Clock in and clock out. (`/admin/pages/module?key=timesheet`)

### Exam
- Exams — Create and manage exams. (`/admin/pages/AdminExams`)

### Resource
- Assignment — Create and grade homework. (`/admin/pages/module?key=assignments`)
- Student Diary — Publish daily diary notes. (`/admin/pages/module?key=diary`)
- Learning Material — Share notes and files. (`/admin/pages/module?key=materials`)
- Lesson Plan — Plan lessons by class. (`/admin/pages/module?key=lessonPlans`)

### Student Services
- Leave Request — Approve or reject leave. (`/admin/pages/module?key=leaves`)
- Service Request — Track service requests. (`/admin/pages/module?key=serviceRequests`)
- Edit Request — Approve profile corrections. (`/admin/pages/module?key=editRequests`)

### Transport
- Transport — Manage routes and vehicles. (`/admin/pages/module?key=transport`)
- Transport Attendance — Mark boarding status. (`/admin/pages/module?key=transportAttendance`)

### Communication
- Notices — Publish school notices. (`/admin/pages/AdminHome`)
- Chat — Message staff and students. (`/admin/pages/module?key=chat`)
- Discussion — Open the discussion board. (`/admin/pages/module?key=discussions`)

### Calendar & Gallery
- Calendar — View school events. (`/admin/pages/module?key=events`)
- Tasks — Track personal tasks. (`/admin/pages/module?key=tasks`)
- Mess — Publish the meal menu. (`/admin/pages/module?key=mess`)
- Gallery — View school photos. (`/admin/pages/AdminGallery`)
- Parent Login — Create parent accounts. (`/admin/pages/parent-login`)

## Parent features

### Child
- Attendance — View the selected child's attendance. (`/parent/pages/child?view=attendance`)
- Marks — View the selected child's marks. (`/parent/pages/child?view=marks`)
- Fees — View fee details and history. (`/parent/pages/child?view=fees`)
- Exam Schedule — See upcoming exams. (`/parent/pages/exams`)
- Timetable — See class periods. (`/parent/pages/module?key=timetable`)

### Requests
- Leave Request — Apply for child leave. (`/parent/pages/module?key=leaves`)
- Service Request — Raise a service request. (`/parent/pages/module?key=serviceRequests`)
- Edit Request — Ask for a profile correction. (`/parent/pages/module?key=editRequests`)

### Resource
- Assignment — View homework. (`/parent/pages/module?key=assignments`)
- Student Diary — Read daily notes. (`/parent/pages/module?key=diary`)
- Learning Material — Open study files. (`/parent/pages/module?key=materials`)

### Campus
- Transport — View route details. (`/parent/pages/module?key=transport`)
- Calendar — See school events. (`/parent/pages/module?key=events`)
- Tasks — Keep a personal to-do list. (`/parent/pages/module?key=tasks`)
- Mess — Check the meal menu. (`/parent/pages/module?key=mess`)

### Communication
- Notifications — See school alerts. (`/parent/pages/notifications`)
- Chat — Message the school. (`/parent/pages/module?key=chat`)
- Discussion — Join discussions. (`/parent/pages/module?key=discussions`)

## Teacher features

### Class
- My Classes — Open assigned classes. (`/teacher/pages/TeacherClassDetails`)
- Timetable — View class periods. (`/teacher/pages/module?key=timetable`)
- Exam Schedule — See upcoming exams. (`/teacher/pages/exams`)

### Resource
- Assignment — Create homework and review submissions. (`/teacher/pages/module?key=assignments`)
- Student Diary — Write daily class notes. (`/teacher/pages/module?key=diary`)
- Learning Material — Share notes and files. (`/teacher/pages/module?key=materials`)
- Lesson Plan — Plan lessons by subject. (`/teacher/pages/module?key=lessonPlans`)

### Staff
- Leave Request — Apply for leave. (`/teacher/pages/module?key=leaves`)
- Timesheet — Clock in and clock out. (`/teacher/pages/module?key=timesheet`)
- Tasks — Track personal tasks. (`/teacher/pages/module?key=tasks`)

### Communication
- Notices — Read school notices. (`/teacher/pages/TeacherNotices`)
- Chat — Message students and staff. (`/teacher/pages/module?key=chat`)
- Discussion — Join the discussion board. (`/teacher/pages/module?key=discussions`)

## Student features

### Student
- Subjects — View enrolled subjects and marks. (`/student/pages/SubjectMarks`)
- Attendance — Check your attendance record. (`/student/pages/AttendanceOverview`)
- Timetable — See class periods by day. (`/student/pages/module?key=timetable`)
- Complaint — Submit a complaint to the school. (`/student/pages/SubmitComplaint`)

### Exam & Fees
- Exam Schedule — View upcoming exams. (`/student/pages/exams`)
- Fees Collection — See current fee details. (`/student/pages/CollectFees`)
- Fees History — Review past payments. (`/student/pages/FeesHistory`)

### Resource
- Assignment — View homework and submit work. (`/student/pages/module?key=assignments`)
- Student Diary — Read daily class notes. (`/student/pages/module?key=diary`)
- Learning Material — Open notes and study files. (`/student/pages/module?key=materials`)

### Requests
- Leave Request — Apply for leave. (`/student/pages/module?key=leaves`)
- Service Request — Raise a service request. (`/student/pages/module?key=serviceRequests`)
- Edit Request — Ask for a profile correction. (`/student/pages/module?key=editRequests`)

### Campus
- Transport — View route details. (`/student/pages/module?key=transport`)
- Calendar — See school events. (`/student/pages/module?key=events`)
- Tasks — Keep a personal to-do list. (`/student/pages/module?key=tasks`)
- Mess — Check the daily meal menu. (`/student/pages/module?key=mess`)
- Gallery — View school photos. (`/student/pages/Gallery`)

### Communication
- Notices — Read school notices. (`/student/pages/Notices`)
- Notifications — See school alerts. (`/student/pages/notifications`)
- Chat — Message the school. (`/student/pages/module?key=chat`)
- Discussion — Join class discussions. (`/student/pages/module?key=discussions`)

## Backend routes (88)

- POST /AdminReg (route.js)
- POST /AdminLogin (route.js)
- GET /AdminList (route.js)
- GET /Admin/:id (route.js)
- DELETE /Admin/:id (route.js)
- PUT /Admin/:id (route.js)
- POST /StudentReg (route.js)
- POST /StudentLogin (route.js)
- GET /Students/:id (route.js)
- GET /Student/:id (route.js)
- DELETE /Students/:id (route.js)
- DELETE /StudentsClass/:id (route.js)
- DELETE /Student/:id (route.js)
- PUT /Student/:id (route.js)
- PUT /UpdateExamResult/:id (route.js)
- PUT /StudentAttendance/:id (route.js)
- GET /getAllStudentsAttendanceBySubject/:date?/:id? (route.js)
- PUT /RemoveAllStudentsSubAtten/:id (route.js)
- PUT /RemoveAllStudentsAtten/:id (route.js)
- PUT /RemoveStudentSubAtten/:id (route.js)
- PUT /RemoveStudentAtten/:id (route.js)
- POST /TeacherReg (route.js)
- POST /TeacherLogin (route.js)
- GET /Teachers/:id (route.js)
- GET /Teacher/:id (route.js)
- DELETE /Teachers/:id (route.js)
- DELETE /TeachersClass/:id (route.js)
- DELETE /Teacher/:id (route.js)
- PUT /TeacherSubject (route.js)
- PUT /TeacherClass (route.js)
- POST /TeacherAttendance/:id (route.js)
- POST /NoticeCreate (route.js)
- GET /NoticeList/:id (route.js)
- DELETE /Notices/:id (route.js)
- DELETE /Notice/:id (route.js)
- PUT /Notice/:id (route.js)
- POST /ComplainCreate (route.js)
- GET /ComplainList/:id (route.js)
- POST /SclassCreate (route.js)
- GET /SclassList/:id (route.js)
- GET /Sclass/:id (route.js)
- GET /Sclass/Students/:id (route.js)
- DELETE /Sclasses/:id (route.js)
- DELETE /Sclass/:id (route.js)
- POST /SubjectCreate (route.js)
- GET /AllSubjects/:id (route.js)
- GET /ClassSubjects/:id (route.js)
- GET /FreeSubjectList/:id (route.js)
- GET /Subject/:id (route.js)
- DELETE /Subject/:id (route.js)
- DELETE /Subjects/:id (route.js)
- DELETE /SubjectsClass/:id (route.js)
- POST /galleryCreate (route.js)
- GET /galleryList/:id (route.js)
- GET /galleries/:id (route.js)
- PUT /gallery/:id (route.js)
- DELETE /gallery/:id (route.js)
- POST /feesCreate (route.js)
- GET /feesList/:id (route.js)
- GET /fees/:id (route.js)
- PUT /fees/:id (route.js)
- DELETE /fees/:id (route.js)
- DELETE /feesBySchool/:id (route.js)
- DELETE /feesByClass/:id (route.js)
- POST /ExamCreate (route.js)
- GET /ExamsBySchool/:id (route.js)
- GET /ExamsByClass/:id (route.js)
- GET /Exam/:id (route.js)
- PUT /Exam/:id (route.js)
- DELETE /Exam/:id (route.js)
- DELETE /ExamsBySchool/:id (route.js)
- DELETE /ExamsByClass/:id (route.js)
- POST /savePushToken (route.js)
- POST /sendPushNotification (route.js)
- POST /ParentLogin (route.js)
- POST /ParentLoginSet (route.js)
- POST /${name}Create (route.js)
- GET /${name}List/:id (route.js)
- PUT /${name}/:id (route.js)
- DELETE /${name}/:id (route.js)
- POST /TimesheetClockIn (route.js)
- POST /TimesheetClockOut (route.js)
- PUT /DiscussionReply/:id (route.js)
- POST /AssignmentSubmit/:id (route.js)
- PUT /AssignmentGrade/:id (route.js)
- GET /ChatContacts/:id (route.js)
- GET /DashboardSummary/:id (route.js)
- GET /StudentOverview/:id (route.js)

## File inventory

```
frontend_files=109 expo_files=88 routes=88 controllers=13 models=28
FRONTEND_DIRS Counter({'frontend/src/pages/admin': 33, 'frontend/src/pages/student': 10, 'frontend/src/pages/teacher': 8, 'frontend/src/pages/parent': 4, 'frontend/src/pages/shared': 4, 'frontend/src/redux/complainRelated': 2, 'frontend/src/redux/examRelated': 2, 'frontend/src/redux/getApiRelated': 2, 'frontend/src/redux/noticeRelated': 2, 'frontend/src/redux/sclassRelated': 2, 'frontend/src/redux/studentRelated': 2, 'frontend/src/redux/teacherRelated': 2, 'frontend/src/redux/userRelated': 2, 'frontend/src/App.js': 1, 'frontend/src/components/AccountMenu.js': 1, 'frontend/src/components/AddGallery.js': 1, 'frontend/src/components/CustomBarChart.js': 1, 'frontend/src/components/CustomPieChart.js': 1, 'frontend/src/components/DataListFilter.js': 1, 'frontend/src/components/ErrorPage.js': 1, 'frontend/src/components/FeatureCatalog.js': 1, 'frontend/src/components/FeesHistory.js': 1, 'frontend/src/components/InstikitDashboardChrome.js': 1, 'frontend/src/components/InstikitSidebar.js': 1, 'frontend/src/components/ListViewToolbar.js': 1, 'frontend/src/components/Popup.js': 1, 'frontend/src/components/SeeNotice.js': 1, 'frontend/src/components/SpeedDialTemplate.js': 1, 'frontend/src/components/TableTemplate.js': 1, 'frontend/src/components/TableViewTemplate.js': 1, 'frontend/src/components/ViewGalleryImage.js': 1, 'frontend/src/components/attendanceCalculator.js': 1, 'frontend/src/components/buttonStyles.js': 1, 'frontend/src/components/mobileChecker.js': 1, 'frontend/src/components/styles.js': 1, 'frontend/src/config/featureCatalog.js': 1, 'frontend/src/config/schoolModules.js': 1, 'frontend/src/index.js': 1, 'frontend/src/pages/ChooseUser.js': 1, 'frontend/src/pages/Homepage.js': 1, 'frontend/src/pages/LandingPage.js': 1, 'frontend/src/pages/LoginPage.js': 1, 'frontend/src/pages/Logout.js': 1, 'frontend/src/redux/store.js': 1, 'frontend/src/theme.js': 1, 'frontend/src/theme/instikit.js': 1, 'frontend/src/utils/exportToExcel.js': 1})

EXPO_FILES
App/app/(tabs)/_layout.tsx
App/app/(tabs)/explore.tsx
App/app/(tabs)/index.tsx
App/app/+not-found.tsx
App/app/_layout.tsx
App/app/admin/_layout.tsx
App/app/admin/pages/AdminClasses.tsx
App/app/admin/pages/AdminExams.tsx
App/app/admin/pages/AdminFees.tsx
App/app/admin/pages/AdminGallery.tsx
App/app/admin/pages/AdminHome.tsx
App/app/admin/pages/AdminMenu.tsx
App/app/admin/pages/AdminStudents.tsx
App/app/admin/pages/AdminSubjects.tsx
App/app/admin/pages/AdminTeachers.tsx
App/app/admin/pages/AdminUploadGallery.tsx
App/app/admin/pages/ChooseClassForSubject.tsx
App/app/admin/pages/ImageViewer.tsx
App/app/admin/pages/add-class-to-teacher.tsx
App/app/admin/pages/add-notice.tsx
App/app/admin/pages/add-students/[classid].tsx
App/app/admin/pages/add-subject-teacher/[subjectId]/[classId].tsx
App/app/admin/pages/add-subjects/[classid].tsx
App/app/admin/pages/add-teacher/[subjectid]/[classid].tsx
App/app/admin/pages/admin-dashboard.tsx
App/app/admin/pages/class-details.tsx
App/app/admin/pages/create-class.tsx
App/app/admin/pages/create-exam.tsx
App/app/admin/pages/create-school.tsx
App/app/admin/pages/module.tsx
App/app/admin/pages/parent-login.tsx
App/app/admin/pages/profile.tsx
App/app/admin/pages/student-details.tsx
App/app/admin/pages/subject-details/[subjectId].tsx
App/app/admin/pages/teacher-details/[teacherId].tsx
App/app/admin/pages/update-student-attendance.tsx
App/app/admin/pages/update-student-marks.tsx
App/app/home.tsx
App/app/login/admin.tsx
App/app/login/parent.tsx
App/app/login/student.tsx
App/app/login/teacher.tsx
App/app/parent/_layout.tsx
App/app/parent/pages/ParentHome.tsx
App/app/parent/pages/ParentMenu.tsx
App/app/parent/pages/child.tsx
App/app/parent/pages/exams.tsx
App/app/parent/pages/module.tsx
App/app/parent/pages/notifications.tsx
App/app/student/_layout.tsx
App/app/student/pages/AttendanceOverview.tsx
App/app/student/pages/CollectFees.tsx
App/app/student/pages/FeesHistory.tsx
App/app/student/pages/Gallery.tsx
App/app/student/pages/Notices.tsx
App/app/student/pages/StudentMenu.tsx
App/app/student/pages/StudentProfile.tsx
App/app/student/pages/SubjectMarks.tsx
App/app/student/pages/SubmitComplaint.tsx
App/app/student/pages/exams.tsx
App/app/student/pages/module.tsx
App/app/student/pages/notifications.tsx
App/app/teacher/_layout.tsx
App/app/teacher/pages/Gallery.tsx
App/app/teacher/pages/TeacherClassDetails.tsx
App/app/teacher/pages/TeacherHome.tsx
App/app/teacher/pages/TeacherMenu.tsx
App/app/teacher/pages/TeacherNotices.tsx
App/app/teacher/pages/TeacherProfile.tsx
App/app/teacher/pages/exams.tsx
App/app/teacher/pages/module.tsx
App/components/Collapsible.tsx
App/components/DataListFilter.tsx
App/components/ExternalLink.tsx
App/components/FeatureCatalog.tsx
App/components/HapticTab.tsx
App/components/HelloWave.tsx
App/components/InstikitLogin.tsx
App/components/InstikitMenu.tsx
App/components/ModuleScreen.tsx
App/components/ParallaxScrollView.tsx
App/components/ThemedText.tsx
App/components/ThemedView.tsx
App/components/__tests__/ThemedText-test.tsx
App/components/ui/IconSymbol.ios.tsx
App/components/ui/IconSymbol.tsx
App/components/ui/TabBarBackground.ios.tsx
App/components/ui/TabBarBackground.tsx

FRONTEND_FILES
frontend/src/App.js
frontend/src/components/AccountMenu.js
frontend/src/components/AddGallery.js
frontend/src/components/CustomBarChart.js
frontend/src/components/CustomPieChart.js
frontend/src/components/DataListFilter.js
frontend/src/components/ErrorPage.js
frontend/src/components/FeatureCatalog.js
frontend/src/components/FeesHistory.js
frontend/src/components/InstikitDashboardChrome.js
frontend/src/components/InstikitSidebar.js
frontend/src/components/ListViewToolbar.js
frontend/src/components/Popup.js
frontend/src/components/SeeNotice.js
frontend/src/components/SpeedDialTemplate.js
frontend/src/components/TableTemplate.js
frontend/src/components/TableViewTemplate.js
frontend/src/components/ViewGalleryImage.js
frontend/src/components/attendanceCalculator.js
frontend/src/components/buttonStyles.js
frontend/src/components/mobileChecker.js
frontend/src/components/styles.js
frontend/src/config/featureCatalog.js
frontend/src/config/schoolModules.js
frontend/src/index.js
frontend/src/pages/ChooseUser.js
frontend/src/pages/Homepage.js
frontend/src/pages/LandingPage.js
frontend/src/pages/LoginPage.js
frontend/src/pages/Logout.js
frontend/src/pages/admin/AdminDashboard.js
frontend/src/pages/admin/AdminHomePage.js
frontend/src/pages/admin/AdminProfile.js
frontend/src/pages/admin/AdminRegisterPage.js
frontend/src/pages/admin/ParentLoginSetup.js
frontend/src/pages/admin/SideBar.js
frontend/src/pages/admin/SuperAdminDashboard.js
frontend/src/pages/admin/classRelated/AddClass.js
frontend/src/pages/admin/classRelated/ClassDetails.js
frontend/src/pages/admin/classRelated/ShowClasses.js
frontend/src/pages/admin/examRelated/AddExam.js
frontend/src/pages/admin/examRelated/ShowExams.js
frontend/src/pages/admin/feesRelated/CollectFees.js
frontend/src/pages/admin/feesRelated/FeeStatements.js
frontend/src/pages/admin/noticeRelated/AddNotice.js
frontend/src/pages/admin/noticeRelated/ShowNotices.js
frontend/src/pages/admin/reportRelated/SchoolList.js
frontend/src/pages/admin/studentRelated/AddStudent.js
frontend/src/pages/admin/studentRelated/AttentionStudents.js
frontend/src/pages/admin/studentRelated/SeeComplains.js
frontend/src/pages/admin/studentRelated/ShowStudents.js
frontend/src/pages/admin/studentRelated/StudentAttendance.js
frontend/src/pages/admin/studentRelated/StudentExamMarks.js
frontend/src/pages/admin/studentRelated/ViewStudent.js
frontend/src/pages/admin/subjectRelated/ShowSubjects.js
frontend/src/pages/admin/subjectRelated/SubjectForm.js
frontend/src/pages/admin/subjectRelated/ViewSubject.js
frontend/src/pages/admin/teacherRelated/AddClassToTeacher.js
frontend/src/pages/admin/teacherRelated/AddTeacher.js
frontend/src/pages/admin/teacherRelated/ChooseClass.js
frontend/src/pages/admin/teacherRelated/ChooseSubject.js
frontend/src/pages/admin/teacherRelated/ShowTeachers.js
frontend/src/pages/admin/teacherRelated/TeacherDetails.js
frontend/src/pages/parent/ParentChildPages.js
frontend/src/pages/parent/ParentDashboard.js
frontend/src/pages/parent/ParentHomePage.js
frontend/src/pages/parent/ParentSideBar.js
frontend/src/pages/shared/DashboardSummary.js
frontend/src/pages/shared/ExamSchedulePage.js
frontend/src/pages/shared/NotificationsPage.js
frontend/src/pages/shared/SchoolModulePage.js
frontend/src/pages/student/FeesCollection.js
frontend/src/pages/student/FeesHistory.js
frontend/src/pages/student/NoticesComponets.js
frontend/src/pages/student/StudentComplain.js
frontend/src/pages/student/StudentDashboard.js
frontend/src/pages/student/StudentHomePage.js
frontend/src/pages/student/StudentProfile.js
frontend/src/pages/student/StudentSideBar.js
frontend/src/pages/student/StudentSubjects.js
frontend/src/pages/student/ViewStdAttendance.js
frontend/src/pages/teacher/NoticesComponents.js
frontend/src/pages/teacher/TeacherClassDetails.js
frontend/src/pages/teacher/TeacherComplain.js
frontend/src/pages/teacher/TeacherDashboard.js
frontend/src/pages/teacher/TeacherHomePage.js
frontend/src/pages/teacher/TeacherProfile.js
frontend/src/pages/teacher/TeacherSideBar.js
frontend/src/pages/teacher/TeacherViewStudent.js
frontend/src/redux/complainRelated/complainHandle.js
frontend/src/redux/complainRelated/complainSlice.js
frontend/src/redux/examRelated/examHandle.js
frontend/src/redux/examRelated/examSlice.js
frontend/src/redux/getApiRelated/getApiHandle.js
frontend/src/redux/getApiRelated/getApiSlice.js
frontend/src/redux/noticeRelated/noticeHandle.js
frontend/src/redux/noticeRelated/noticeSlice.js
frontend/src/redux/sclassRelated/sclassHandle.js
frontend/src/redux/sclassRelated/sclassSlice.js
frontend/src/redux/store.js
frontend/src/redux/studentRelated/studentHandle.js
frontend/src/redux/studentRelated/studentSlice.js
frontend/src/redux/teacherRelated/teacherHandle.js
frontend/src/redux/teacherRelated/teacherSlice.js
frontend/src/redux/userRelated/userHandle.js
frontend/src/redux/userRelated/userSlice.js
frontend/src/theme.js
frontend/src/theme/instikit.js
frontend/src/utils/exportToExcel.js

ROUTES
POST /AdminReg  (School_manageent/routes/route.js)
POST /AdminLogin  (School_manageent/routes/route.js)
GET /AdminList  (School_manageent/routes/route.js)
GET /Admin/:id  (School_manageent/routes/route.js)
DELETE /Admin/:id  (School_manageent/routes/route.js)
PUT /Admin/:id  (School_manageent/routes/route.js)
POST /StudentReg  (School_manageent/routes/route.js)
POST /StudentLogin  (School_manageent/routes/route.js)
GET /Students/:id  (School_manageent/routes/route.js)
GET /Student/:id  (School_manageent/routes/route.js)
DELETE /Students/:id  (School_manageent/routes/route.js)
DELETE /StudentsClass/:id  (School_manageent/routes/route.js)
DELETE /Student/:id  (School_manageent/routes/route.js)
PUT /Student/:id  (School_manageent/routes/route.js)
PUT /UpdateExamResult/:id  (School_manageent/routes/route.js)
PUT /StudentAttendance/:id  (School_manageent/routes/route.js)
GET /getAllStudentsAttendanceBySubject/:date?/:id?  (School_manageent/routes/route.js)
PUT /RemoveAllStudentsSubAtten/:id  (School_manageent/routes/route.js)
PUT /RemoveAllStudentsAtten/:id  (School_manageent/routes/route.js)
PUT /RemoveStudentSubAtten/:id  (School_manageent/routes/route.js)
PUT /RemoveStudentAtten/:id  (School_manageent/routes/route.js)
POST /TeacherReg  (School_manageent/routes/route.js)
POST /TeacherLogin  (School_manageent/routes/route.js)
GET /Teachers/:id  (School_manageent/routes/route.js)
GET /Teacher/:id  (School_manageent/routes/route.js)
DELETE /Teachers/:id  (School_manageent/routes/route.js)
DELETE /TeachersClass/:id  (School_manageent/routes/route.js)
DELETE /Teacher/:id  (School_manageent/routes/route.js)
PUT /TeacherSubject  (School_manageent/routes/route.js)
PUT /TeacherClass  (School_manageent/routes/route.js)
POST /TeacherAttendance/:id  (School_manageent/routes/route.js)
POST /NoticeCreate  (School_manageent/routes/route.js)
GET /NoticeList/:id  (School_manageent/routes/route.js)
DELETE /Notices/:id  (School_manageent/routes/route.js)
DELETE /Notice/:id  (School_manageent/routes/route.js)
PUT /Notice/:id  (School_manageent/routes/route.js)
POST /ComplainCreate  (School_manageent/routes/route.js)
GET /ComplainList/:id  (School_manageent/routes/route.js)
POST /SclassCreate  (School_manageent/routes/route.js)
GET /SclassList/:id  (School_manageent/routes/route.js)
GET /Sclass/:id  (School_manageent/routes/route.js)
GET /Sclass/Students/:id  (School_manageent/routes/route.js)
DELETE /Sclasses/:id  (School_manageent/routes/route.js)
DELETE /Sclass/:id  (School_manageent/routes/route.js)
POST /SubjectCreate  (School_manageent/routes/route.js)
GET /AllSubjects/:id  (School_manageent/routes/route.js)
GET /ClassSubjects/:id  (School_manageent/routes/route.js)
GET /FreeSubjectList/:id  (School_manageent/routes/route.js)
GET /Subject/:id  (School_manageent/routes/route.js)
DELETE /Subject/:id  (School_manageent/routes/route.js)
DELETE /Subjects/:id  (School_manageent/routes/route.js)
DELETE /SubjectsClass/:id  (School_manageent/routes/route.js)
POST /galleryCreate  (School_manageent/routes/route.js)
GET /galleryList/:id  (School_manageent/routes/route.js)
GET /galleries/:id  (School_manageent/routes/route.js)
PUT /gallery/:id  (School_manageent/routes/route.js)
DELETE /gallery/:id  (School_manageent/routes/route.js)
POST /feesCreate  (School_manageent/routes/route.js)
GET /feesList/:id  (School_manageent/routes/route.js)
GET /fees/:id  (School_manageent/routes/route.js)
PUT /fees/:id  (School_manageent/routes/route.js)
DELETE /fees/:id  (School_manageent/routes/route.js)
DELETE /feesBySchool/:id  (School_manageent/routes/route.js)
DELETE /feesByClass/:id  (School_manageent/routes/route.js)
POST /ExamCreate  (School_manageent/routes/route.js)
GET /ExamsBySchool/:id  (School_manageent/routes/route.js)
GET /ExamsByClass/:id  (School_manageent/routes/route.js)
GET /Exam/:id  (School_manageent/routes/route.js)
PUT /Exam/:id  (School_manageent/routes/route.js)
DELETE /Exam/:id  (School_manageent/routes/route.js)
DELETE /ExamsBySchool/:id  (School_manageent/routes/route.js)
DELETE /ExamsByClass/:id  (School_manageent/routes/route.js)
POST /savePushToken  (School_manageent/routes/route.js)
POST /sendPushNotification  (School_manageent/routes/route.js)
POST /ParentLogin  (School_manageent/routes/route.js)
POST /ParentLoginSet  (School_manageent/routes/route.js)
POST /${name}Create  (School_manageent/routes/route.js)
GET /${name}List/:id  (School_manageent/routes/route.js)
PUT /${name}/:id  (School_manageent/routes/route.js)
DELETE /${name}/:id  (School_manageent/routes/route.js)
POST /TimesheetClockIn  (School_manageent/routes/route.js)
POST /TimesheetClockOut  (School_manageent/routes/route.js)
PUT /DiscussionReply/:id  (School_manageent/routes/route.js)
POST /AssignmentSubmit/:id  (School_manageent/routes/route.js)
PUT /AssignmentGrade/:id  (School_manageent/routes/route.js)
GET /ChatContacts/:id  (School_manageent/routes/route.js)
GET /DashboardSummary/:id  (School_manageent/routes/route.js)
GET /StudentOverview/:id  (School_manageent/routes/route.js)

CONTROLLERS
School_manageent/controllers/admin-controller.js
School_manageent/controllers/class-controller.js
School_manageent/controllers/complain-controller.js
School_manageent/controllers/exam-controller.js
School_manageent/controllers/fees-controller.js
School_manageent/controllers/gallery-controller.js
School_manageent/controllers/module-controller.js
School_manageent/controllers/notice-controller.js
School_manageent/controllers/parent-controller.js
School_manageent/controllers/push-notification-controller.js
School_manageent/controllers/student_controller.js
School_manageent/controllers/subject-controller.js
School_manageent/controllers/teacher-controller.js
MODELS
School_manageent/models/adminSchema.js
School_manageent/models/assignmentSchema.js
School_manageent/models/complainSchema.js
School_manageent/models/diarySchema.js
School_manageent/models/discussionSchema.js
School_manageent/models/editRequestSchema.js
School_manageent/models/eventSchema.js
School_manageent/models/examSchema.js
School_manageent/models/feesSchema.js
School_manageent/models/gallerySchema.js
School_manageent/models/leaveSchema.js
School_manageent/models/lessonPlanSchema.js
School_manageent/models/materialSchema.js
School_manageent/models/messSchema.js
School_manageent/models/messageSchema.js
School_manageent/models/noticeSchema.js
School_manageent/models/periodSchema.js
School_manageent/models/pushTokenSchema.js
School_manageent/models/sclassSchema.js
School_manageent/models/serviceRequestSchema.js
School_manageent/models/studentSchema.js
School_manageent/models/subjectSchema.js
School_manageent/models/taskSchema.js
School_manageent/models/teacherSchema.js
School_manageent/models/timesheetSchema.js
School_manageent/models/timetableSchema.js
School_manageent/models/transportAttendanceSchema.js
School_manageent/models/transportSchema.js

USED_PATHS
/logout x16
/Admin/teachers x9
/choose x7
/Admin/subjects x6
/Admin/exams x6
/Admin/notices x6
/Admin/classes x5
/Admin/students x5
/Admin/complains x5
/Admin/ViewGallery x5
/Student/viewFeesDetails x5
/Teacher/class x5
/Admin/addclass x5
/Admin/addsubject/ x5
/Admin/students/student/ x5
/admin/pages/AdminClasses x5
/Admin/periods x4
/Admin/timetable x4
/Admin/timesheet x4
/Admin/examSchedule x4
/Admin/collectFees x4
/Admin/feesHistory x4
/Admin/feeStatements x4
/Admin/assignments x4
/Admin/diary x4
/Admin/materials x4
/Admin/lessonPlans x4
/Admin/leaves x4
/Admin/serviceRequests x4
/Admin/editRequests x4
/Admin/attentionStudents x4
/Admin/transport x4
/Admin/transportAttendance x4
/Admin/notifications x4
/Admin/chat x4
/Admin/discussions x4
/Admin/events x4
/Admin/tasks x4
/Admin/mess x4
/Admin/parentLogin x4
/Student/subjects x4
/Student/attendance x4
/Student/timetable x4
/Student/complain x4
/Student/exams x4
/Student/feesCollection x4
/Student/assignments x4
/Student/diary x4
/Student/materials x4
/Student/leaves x4
/Student/serviceRequests x4
/Student/editRequests x4
/Student/transport x4
/Student/events x4
/Student/tasks x4
/Student/mess x4
/Student/ViewGallery x4
/Student/notices x4
/Student/notifications x4
/Student/chat x4
/Student/discussions x4
/Teacher/timetable x4
/Teacher/exams x4
/Teacher/assignments x4
/Teacher/diary x4
/Teacher/materials x4
/Teacher/lessonPlans x4
/Teacher/leaves x4
/Teacher/timesheet x4
/Teacher/tasks x4
/Teacher/transportAttendance x4
/Teacher/events x4
/Teacher/mess x4
/Teacher/ViewGallery x4
/Teacher/notices x4
/Teacher/notifications x4
/Teacher/chat x4
/Teacher/discussions x4
/Parent/attendance x4
/Parent/marks x4
/Parent/fees x4
/Parent/exams x4
/Parent/timetable x4
/Parent/leaves x4
/Parent/serviceRequests x4
/Parent/editRequests x4
/Parent/assignments x4
/Parent/diary x4
/Parent/materials x4
/Parent/transport x4
/Parent/events x4
/Parent/tasks x4
/Parent/mess x4
/Parent/gallery x4
/Parent/notifications x4
/Parent/chat x4
/Parent/discussions x4
/Admin/dashboard x4
/Admin/addnotice x4
/Admin/subjects/chooseclass x4
/Admin/addstudents x4
/Admin/teachers/chooseclass x4
/Admin/AddGallery x3
/Admin/classes/class/ x3
/Admin/class/addstudents/ x3
/Student/profile x3
/Teacher/profile x3
/chooseasguest x2
/Adminlogin x2
/dashboard x2
/Adminregister x2
/Admin/schools x2
/Admin/profile x2
/Admin/addExam x2
/Admin/Adminregister x2
/Admin/students/student/attendance/ x2
/Admin/teachers/addteacher/ x2
/Admin/teachers/choosesubject/ x2
/Parent/dashboard x2
/Student/dashboard x2
/Teacher/class/student/attendance/ x2
/Teacher/class/student/marks/ x2
/Teacher/dashboard x2
/admin/pages/add-subjects/ x2
/admin/pages/AdminHome x2
/admin/pages/AdminTeachers x2
/admin/pages/AdminExams x2
/student/pages/FeesHistory x2
/Studentlogin x1
/Teacherlogin x1
/Parentlogin x1
/static/images/avatar/1.jpg x1
/Admin/SchoolList x1
/Admin/class/subject/ x1
/Admin/exams/view/ x1
/Admin/exams/add x1
/Admin/Adminregister/ x1
/Admin/students/student/marks/ x1
/Admin/subjects/subject/ x1
/Admin/subject/student/attendance/ x1
/Admin/subject/student/marks/ x1
/Admin/teachers/addclass/ x1
/Admin/teachers/teacher/ x1
/Teacher/class/student/ x1
/Teacher/AddGallery x1
/Teacher/complain x1
/Teacher/class/ x1
/admin/pages/add-students/ x1
/admin/pages/create-class x1
/admin/pages/create-exam x1
/admin/pages/AdminUploadGallery x1
/admin/pages/ImageViewer x1
/admin/pages/add-notice x1
/admin/pages/create-school x1
/admin/pages/AdminSubjects x1
/admin/pages/AdminStudents x1
/admin/pages/AdminGallery x1
/admin/pages/parent-login x1
/admin/pages/profile x1
/admin/pages/add-teacher/ x1
/admin/pages/subject-details/ x1
/admin/pages/teacher-details/ x1
/admin/pages/AdminMenu x1
/parent/pages/ParentHome x1
/parent/pages/exams x1
/parent/pages/notifications x1
/student/pages/SubjectMarks x1
/student/pages/AttendanceOverview x1
/student/pages/SubmitComplaint x1
/student/pages/exams x1
/student/pages/CollectFees x1
/student/pages/Notices x1
/student/pages/notifications x1
/student/pages/Gallery x1
/student/pages/StudentProfile x1
/student/pages/ComplaintHistory x1
/teacher/pages/TeacherClassDetails x1
/teacher/pages/TeacherHome x1
/teacher/pages/exams x1
/teacher/pages/TeacherNotices x1
/teacher/pages/Gallery x1
/teacher/pages/TeacherProfile x1
```
