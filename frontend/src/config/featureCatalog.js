export const ALL_FEATURE_GROUPS = [
  {
    title: "Academic",
    subtitle: "Classes, subjects, students, periods, and timetable",
    items: [
      { name: "Classes", detail: "Create classes, open class details, and add students." },
      { name: "Subjects", detail: "Add subjects to a class and view subject records." },
      { name: "Students", detail: "Register students, view profiles, attendance, and marks." },
      { name: "Academic Period", detail: "Set session and term start and end dates." },
      { name: "Timetable", detail: "Plan class periods by day, subject, and teacher." },
      { name: "Attendance", detail: "Mark and review student attendance by subject and date." },
    ],
  },
  {
    title: "Employee",
    subtitle: "Teachers and staff time",
    items: [
      { name: "Teachers", detail: "Add teachers and assign one or more classes and subjects." },
      { name: "Timesheet", detail: "Clock in and clock out for admin and teacher staff." },
    ],
  },
  {
    title: "Exam",
    subtitle: "Exams, schedule, and marks",
    items: [
      { name: "Exams", detail: "Create, list, and manage school exams." },
      { name: "Exam Schedule", detail: "View upcoming exams by class." },
      { name: "Exam Marks", detail: "Enter and update marks for each student." },
    ],
  },
  {
    title: "Fees",
    subtitle: "Collection, history, and statements",
    items: [
      { name: "Collect Fees", detail: "Record fee payments for a student or class." },
      { name: "Fees History", detail: "Review school-wide fee collections." },
      { name: "Fee Statements", detail: "Open student fee statements and balances." },
    ],
  },
  {
    title: "Resource",
    subtitle: "Homework, diary, materials, and lesson plans",
    items: [
      { name: "Assignment", detail: "Create homework, accept student submissions, and grade work." },
      { name: "Student Diary", detail: "Publish daily class diary notes." },
      { name: "Learning Material", detail: "Share notes, links, and study files." },
      { name: "Lesson Plan", detail: "Plan lessons by class and subject." },
    ],
  },
  {
    title: "Student Services",
    subtitle: "Leave, requests, complaints, and reports",
    items: [
      { name: "Leave Request", detail: "Apply for leave and approve or reject requests." },
      { name: "Service Request", detail: "Raise and track student service requests." },
      { name: "Edit Request", detail: "Request and approve profile corrections." },
      { name: "Complaints", detail: "Collect and review student complaints." },
      { name: "Attention Summary", detail: "List students who need follow-up." },
    ],
  },
  {
    title: "Transport",
    subtitle: "Routes and boarding",
    items: [
      { name: "Transport", detail: "Manage routes, vehicles, drivers, and stops." },
      { name: "Transport Attendance", detail: "Mark boarded, dropped, or absent on a route." },
    ],
  },
  {
    title: "Communication",
    subtitle: "Notices, chat, discussion, and alerts",
    items: [
      { name: "Notices", detail: "Publish and view school notices." },
      { name: "Notifications", detail: "See school alerts in one list." },
      { name: "Chat", detail: "Send school broadcasts and one-to-one messages." },
      { name: "Discussion", detail: "Start topics and reply on the discussion board." },
    ],
  },
  {
    title: "Calendar",
    subtitle: "Events, tasks, and mess",
    items: [
      { name: "Calendar", detail: "View school events on a month calendar." },
      { name: "Tasks", detail: "Keep a personal to-do list with due dates." },
      { name: "Mess", detail: "Publish the daily meal menu." },
    ],
  },
  {
    title: "Gallery & Portals",
    subtitle: "Photos and family access",
    items: [
      { name: "Gallery", detail: "Upload and view school gallery images." },
      { name: "Parent Login", detail: "Create parent accounts linked to students." },
      { name: "Parent Portal", detail: "Parents switch children and follow attendance, fees, and homework." },
      { name: "Role Login", detail: "Admin, Teacher, Student, and Parent sign in from one school app." },
    ],
  },
];

export const ADMIN_FEATURE_GROUPS = [
  {
    title: "Academic",
    items: [
      { name: "Classes", detail: "Create classes and manage class students.", to: "/Admin/classes" },
      { name: "Subjects", detail: "Add and view class subjects.", to: "/Admin/subjects" },
      { name: "Students", detail: "Register students and open profiles.", to: "/Admin/students" },
      { name: "Academic Period", detail: "Set session and term dates.", to: "/Admin/periods" },
      { name: "Timetable", detail: "Build the class period grid.", to: "/Admin/timetable" },
    ],
  },
  {
    title: "Employee",
    items: [
      { name: "Teachers", detail: "Add teachers and assign classes.", to: "/Admin/teachers" },
      { name: "Timesheet", detail: "Clock in and clock out.", to: "/Admin/timesheet" },
    ],
  },
  {
    title: "Exam",
    items: [
      { name: "Exams", detail: "Create and manage exams.", to: "/Admin/exams" },
      { name: "Exam Schedule", detail: "View upcoming exams.", to: "/Admin/examSchedule" },
    ],
  },
  {
    title: "Fees",
    items: [
      { name: "Collect Fees", detail: "Record a fee payment.", to: "/Admin/collectFees" },
      { name: "Fees History", detail: "Review all collections.", to: "/Admin/feesHistory" },
      { name: "Fee Statements", detail: "Open student statements.", to: "/Admin/feeStatements" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "Create and grade homework.", to: "/Admin/assignments" },
      { name: "Student Diary", detail: "Publish daily diary notes.", to: "/Admin/diary" },
      { name: "Learning Material", detail: "Share notes and files.", to: "/Admin/materials" },
      { name: "Lesson Plan", detail: "Plan lessons by class.", to: "/Admin/lessonPlans" },
    ],
  },
  {
    title: "Student Services",
    items: [
      { name: "Leave Request", detail: "Approve or reject leave.", to: "/Admin/leaves" },
      { name: "Service Request", detail: "Track service requests.", to: "/Admin/serviceRequests" },
      { name: "Edit Request", detail: "Approve profile corrections.", to: "/Admin/editRequests" },
      { name: "Complaints", detail: "Review student complaints.", to: "/Admin/complains" },
      { name: "Attention Summary", detail: "See students who need follow-up.", to: "/Admin/attentionStudents" },
    ],
  },
  {
    title: "Transport",
    items: [
      { name: "Transport", detail: "Manage routes and vehicles.", to: "/Admin/transport" },
      { name: "Transport Attendance", detail: "Mark boarding status.", to: "/Admin/transportAttendance" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notices", detail: "Publish school notices.", to: "/Admin/notices" },
      { name: "Notifications", detail: "View school alerts.", to: "/Admin/notifications" },
      { name: "Chat", detail: "Message staff and students.", to: "/Admin/chat" },
      { name: "Discussion", detail: "Open the discussion board.", to: "/Admin/discussions" },
    ],
  },
  {
    title: "Calendar & Gallery",
    items: [
      { name: "Calendar", detail: "View school events.", to: "/Admin/events" },
      { name: "Tasks", detail: "Track personal tasks.", to: "/Admin/tasks" },
      { name: "Mess", detail: "Publish the meal menu.", to: "/Admin/mess" },
      { name: "Gallery", detail: "View school photos.", to: "/Admin/ViewGallery" },
      { name: "Parent Login", detail: "Create parent accounts.", to: "/Admin/parentLogin" },
    ],
  },
];

export const STUDENT_FEATURE_GROUPS = [
  {
    title: "Student",
    items: [
      { name: "Subjects", detail: "View enrolled subjects and marks.", to: "/Student/subjects" },
      { name: "Attendance", detail: "Check your attendance record.", to: "/Student/attendance" },
      { name: "Timetable", detail: "See class periods by day.", to: "/Student/timetable" },
      { name: "Complaint", detail: "Submit a complaint to the school.", to: "/Student/complain" },
    ],
  },
  {
    title: "Exam & Fees",
    items: [
      { name: "Exam Schedule", detail: "View upcoming exams.", to: "/Student/exams" },
      { name: "Fees Collection", detail: "See current fee details.", to: "/Student/feesCollection" },
      { name: "Fees History", detail: "Review past payments.", to: "/Student/viewFeesDetails" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "View homework and submit work.", to: "/Student/assignments" },
      { name: "Student Diary", detail: "Read daily class notes.", to: "/Student/diary" },
      { name: "Learning Material", detail: "Open notes and study files.", to: "/Student/materials" },
    ],
  },
  {
    title: "Requests",
    items: [
      { name: "Leave Request", detail: "Apply for leave.", to: "/Student/leaves" },
      { name: "Service Request", detail: "Raise a service request.", to: "/Student/serviceRequests" },
      { name: "Edit Request", detail: "Ask for a profile correction.", to: "/Student/editRequests" },
    ],
  },
  {
    title: "Campus",
    items: [
      { name: "Transport", detail: "View route details.", to: "/Student/transport" },
      { name: "Calendar", detail: "See school events.", to: "/Student/events" },
      { name: "Tasks", detail: "Keep a personal to-do list.", to: "/Student/tasks" },
      { name: "Mess", detail: "Check the daily meal menu.", to: "/Student/mess" },
      { name: "Gallery", detail: "View school photos.", to: "/Student/ViewGallery" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notices", detail: "Read school notices.", to: "/Student/notices" },
      { name: "Notifications", detail: "See school alerts.", to: "/Student/notifications" },
      { name: "Chat", detail: "Message the school.", to: "/Student/chat" },
      { name: "Discussion", detail: "Join class discussions.", to: "/Student/discussions" },
    ],
  },
];

export const TEACHER_FEATURE_GROUPS = [
  {
    title: "Class",
    items: [
      { name: "My Classes", detail: "Open assigned classes, attendance, and marks.", to: "/Teacher/class" },
      { name: "Timetable", detail: "View class periods.", to: "/Teacher/timetable" },
      { name: "Exam Schedule", detail: "See upcoming exams.", to: "/Teacher/exams" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "Create homework and review submissions.", to: "/Teacher/assignments" },
      { name: "Student Diary", detail: "Write daily class notes.", to: "/Teacher/diary" },
      { name: "Learning Material", detail: "Share notes and files.", to: "/Teacher/materials" },
      { name: "Lesson Plan", detail: "Plan lessons by subject.", to: "/Teacher/lessonPlans" },
    ],
  },
  {
    title: "Staff",
    items: [
      { name: "Leave Request", detail: "Apply for leave.", to: "/Teacher/leaves" },
      { name: "Timesheet", detail: "Clock in and clock out.", to: "/Teacher/timesheet" },
      { name: "Tasks", detail: "Track personal tasks.", to: "/Teacher/tasks" },
    ],
  },
  {
    title: "Campus",
    items: [
      { name: "Transport Attendance", detail: "Mark boarding on a route.", to: "/Teacher/transportAttendance" },
      { name: "Calendar", detail: "View school events.", to: "/Teacher/events" },
      { name: "Mess", detail: "See the meal menu.", to: "/Teacher/mess" },
      { name: "Gallery", detail: "View and upload photos.", to: "/Teacher/ViewGallery" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notices", detail: "Read school notices.", to: "/Teacher/notices" },
      { name: "Notifications", detail: "See school alerts.", to: "/Teacher/notifications" },
      { name: "Chat", detail: "Message students and staff.", to: "/Teacher/chat" },
      { name: "Discussion", detail: "Join the discussion board.", to: "/Teacher/discussions" },
    ],
  },
];

export const PARENT_FEATURE_GROUPS = [
  {
    title: "Child",
    items: [
      { name: "Attendance", detail: "View the selected child's attendance.", to: "/Parent/attendance" },
      { name: "Marks", detail: "View the selected child's marks.", to: "/Parent/marks" },
      { name: "Fees", detail: "View fee details and history.", to: "/Parent/fees" },
      { name: "Exam Schedule", detail: "See upcoming exams.", to: "/Parent/exams" },
      { name: "Timetable", detail: "See class periods.", to: "/Parent/timetable" },
    ],
  },
  {
    title: "Requests",
    items: [
      { name: "Leave Request", detail: "Apply for child leave.", to: "/Parent/leaves" },
      { name: "Service Request", detail: "Raise a service request.", to: "/Parent/serviceRequests" },
      { name: "Edit Request", detail: "Ask for a profile correction.", to: "/Parent/editRequests" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "View homework.", to: "/Parent/assignments" },
      { name: "Student Diary", detail: "Read daily notes.", to: "/Parent/diary" },
      { name: "Learning Material", detail: "Open study files.", to: "/Parent/materials" },
    ],
  },
  {
    title: "Campus",
    items: [
      { name: "Transport", detail: "View route details.", to: "/Parent/transport" },
      { name: "Calendar", detail: "See school events.", to: "/Parent/events" },
      { name: "Tasks", detail: "Keep a personal to-do list.", to: "/Parent/tasks" },
      { name: "Mess", detail: "Check the meal menu.", to: "/Parent/mess" },
      { name: "Gallery", detail: "View school photos.", to: "/Parent/gallery" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notifications", detail: "See school alerts.", to: "/Parent/notifications" },
      { name: "Chat", detail: "Message the school.", to: "/Parent/chat" },
      { name: "Discussion", detail: "Join discussions.", to: "/Parent/discussions" },
    ],
  },
];
