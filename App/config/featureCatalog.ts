export type FeatureItem = { name: string; detail: string; path: string };
export type FeatureGroup = { title: string; items: FeatureItem[] };

export const ADMIN_FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: "Academic",
    items: [
      { name: "Classes", detail: "Create classes and manage students.", path: "/admin/pages/AdminClasses" },
      { name: "Subjects", detail: "Add and view class subjects.", path: "/admin/pages/AdminSubjects" },
      { name: "Students", detail: "Register students and open profiles.", path: "/admin/pages/AdminStudents" },
      { name: "Academic Period", detail: "Set session and term dates.", path: "/admin/pages/module?key=periods" },
      { name: "Timetable", detail: "Build the class period grid.", path: "/admin/pages/module?key=timetable" },
    ],
  },
  {
    title: "Employee",
    items: [
      { name: "Teachers", detail: "Add teachers and assign classes.", path: "/admin/pages/AdminTeachers" },
      { name: "Timesheet", detail: "Clock in and clock out.", path: "/admin/pages/module?key=timesheet" },
    ],
  },
  {
    title: "Exam",
    items: [
      { name: "Exams", detail: "Create and manage exams.", path: "/admin/pages/AdminExams" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "Create and grade homework.", path: "/admin/pages/module?key=assignments" },
      { name: "Student Diary", detail: "Publish daily diary notes.", path: "/admin/pages/module?key=diary" },
      { name: "Learning Material", detail: "Share notes and files.", path: "/admin/pages/module?key=materials" },
      { name: "Lesson Plan", detail: "Plan lessons by class.", path: "/admin/pages/module?key=lessonPlans" },
    ],
  },
  {
    title: "Student Services",
    items: [
      { name: "Leave Request", detail: "Approve or reject leave.", path: "/admin/pages/module?key=leaves" },
      { name: "Service Request", detail: "Track service requests.", path: "/admin/pages/module?key=serviceRequests" },
      { name: "Edit Request", detail: "Approve profile corrections.", path: "/admin/pages/module?key=editRequests" },
    ],
  },
  {
    title: "Transport",
    items: [
      { name: "Transport", detail: "Manage routes and vehicles.", path: "/admin/pages/module?key=transport" },
      { name: "Transport Attendance", detail: "Mark boarding status.", path: "/admin/pages/module?key=transportAttendance" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notices", detail: "Publish school notices.", path: "/admin/pages/AdminHome" },
      { name: "Chat", detail: "Message staff and students.", path: "/admin/pages/module?key=chat" },
      { name: "Discussion", detail: "Open the discussion board.", path: "/admin/pages/module?key=discussions" },
    ],
  },
  {
    title: "Calendar & Gallery",
    items: [
      { name: "Calendar", detail: "View school events.", path: "/admin/pages/module?key=events" },
      { name: "Tasks", detail: "Track personal tasks.", path: "/admin/pages/module?key=tasks" },
      { name: "Mess", detail: "Publish the meal menu.", path: "/admin/pages/module?key=mess" },
      { name: "Gallery", detail: "View school photos.", path: "/admin/pages/AdminGallery" },
      { name: "Parent Login", detail: "Create parent accounts.", path: "/admin/pages/parent-login" },
    ],
  },
];

export const PARENT_FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: "Child",
    items: [
      { name: "Attendance", detail: "View the selected child's attendance.", path: "/parent/pages/child?view=attendance" },
      { name: "Marks", detail: "View the selected child's marks.", path: "/parent/pages/child?view=marks" },
      { name: "Fees", detail: "View fee details and history.", path: "/parent/pages/child?view=fees" },
      { name: "Exam Schedule", detail: "See upcoming exams.", path: "/parent/pages/exams" },
      { name: "Timetable", detail: "See class periods.", path: "/parent/pages/module?key=timetable" },
    ],
  },
  {
    title: "Requests",
    items: [
      { name: "Leave Request", detail: "Apply for child leave.", path: "/parent/pages/module?key=leaves" },
      { name: "Service Request", detail: "Raise a service request.", path: "/parent/pages/module?key=serviceRequests" },
      { name: "Edit Request", detail: "Ask for a profile correction.", path: "/parent/pages/module?key=editRequests" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "View homework.", path: "/parent/pages/module?key=assignments" },
      { name: "Student Diary", detail: "Read daily notes.", path: "/parent/pages/module?key=diary" },
      { name: "Learning Material", detail: "Open study files.", path: "/parent/pages/module?key=materials" },
    ],
  },
  {
    title: "Campus",
    items: [
      { name: "Transport", detail: "View route details.", path: "/parent/pages/module?key=transport" },
      { name: "Calendar", detail: "See school events.", path: "/parent/pages/module?key=events" },
      { name: "Tasks", detail: "Keep a personal to-do list.", path: "/parent/pages/module?key=tasks" },
      { name: "Mess", detail: "Check the meal menu.", path: "/parent/pages/module?key=mess" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notifications", detail: "See school alerts.", path: "/parent/pages/notifications" },
      { name: "Chat", detail: "Message the school.", path: "/parent/pages/module?key=chat" },
      { name: "Discussion", detail: "Join discussions.", path: "/parent/pages/module?key=discussions" },
    ],
  },
];

export const TEACHER_FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: "Class",
    items: [
      { name: "My Classes", detail: "Open assigned classes.", path: "/teacher/pages/TeacherClassDetails" },
      { name: "Timetable", detail: "View class periods.", path: "/teacher/pages/module?key=timetable" },
      { name: "Exam Schedule", detail: "See upcoming exams.", path: "/teacher/pages/exams" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "Create homework and review submissions.", path: "/teacher/pages/module?key=assignments" },
      { name: "Student Diary", detail: "Write daily class notes.", path: "/teacher/pages/module?key=diary" },
      { name: "Learning Material", detail: "Share notes and files.", path: "/teacher/pages/module?key=materials" },
      { name: "Lesson Plan", detail: "Plan lessons by subject.", path: "/teacher/pages/module?key=lessonPlans" },
    ],
  },
  {
    title: "Staff",
    items: [
      { name: "Leave Request", detail: "Apply for leave.", path: "/teacher/pages/module?key=leaves" },
      { name: "Timesheet", detail: "Clock in and clock out.", path: "/teacher/pages/module?key=timesheet" },
      { name: "Tasks", detail: "Track personal tasks.", path: "/teacher/pages/module?key=tasks" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notices", detail: "Read school notices.", path: "/teacher/pages/TeacherNotices" },
      { name: "Chat", detail: "Message students and staff.", path: "/teacher/pages/module?key=chat" },
      { name: "Discussion", detail: "Join the discussion board.", path: "/teacher/pages/module?key=discussions" },
    ],
  },
];

export const STUDENT_FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: "Student",
    items: [
      { name: "Subjects", detail: "View enrolled subjects and marks.", path: "/student/pages/SubjectMarks" },
      { name: "Attendance", detail: "Check your attendance record.", path: "/student/pages/AttendanceOverview" },
      { name: "Timetable", detail: "See class periods by day.", path: "/student/pages/module?key=timetable" },
      { name: "Complaint", detail: "Submit a complaint to the school.", path: "/student/pages/SubmitComplaint" },
    ],
  },
  {
    title: "Exam & Fees",
    items: [
      { name: "Exam Schedule", detail: "View upcoming exams.", path: "/student/pages/exams" },
      { name: "Fees Collection", detail: "See current fee details.", path: "/student/pages/CollectFees" },
      { name: "Fees History", detail: "Review past payments.", path: "/student/pages/FeesHistory" },
    ],
  },
  {
    title: "Resource",
    items: [
      { name: "Assignment", detail: "View homework and submit work.", path: "/student/pages/module?key=assignments" },
      { name: "Student Diary", detail: "Read daily class notes.", path: "/student/pages/module?key=diary" },
      { name: "Learning Material", detail: "Open notes and study files.", path: "/student/pages/module?key=materials" },
    ],
  },
  {
    title: "Requests",
    items: [
      { name: "Leave Request", detail: "Apply for leave.", path: "/student/pages/module?key=leaves" },
      { name: "Service Request", detail: "Raise a service request.", path: "/student/pages/module?key=serviceRequests" },
      { name: "Edit Request", detail: "Ask for a profile correction.", path: "/student/pages/module?key=editRequests" },
    ],
  },
  {
    title: "Campus",
    items: [
      { name: "Transport", detail: "View route details.", path: "/student/pages/module?key=transport" },
      { name: "Calendar", detail: "See school events.", path: "/student/pages/module?key=events" },
      { name: "Tasks", detail: "Keep a personal to-do list.", path: "/student/pages/module?key=tasks" },
      { name: "Mess", detail: "Check the daily meal menu.", path: "/student/pages/module?key=mess" },
      { name: "Gallery", detail: "View school photos.", path: "/student/pages/Gallery" },
    ],
  },
  {
    title: "Communication",
    items: [
      { name: "Notices", detail: "Read school notices.", path: "/student/pages/Notices" },
      { name: "Notifications", detail: "See school alerts.", path: "/student/pages/notifications" },
      { name: "Chat", detail: "Message the school.", path: "/student/pages/module?key=chat" },
      { name: "Discussion", detail: "Join class discussions.", path: "/student/pages/module?key=discussions" },
    ],
  },
];
