# School Management Software — Complete Feature List

This document lists all features of the School Management System by role and module. It supports **Super Admin**, **School Admin**, **Teacher**, **Student**, and **Parent** roles across **Web** and **Mobile (Expo)** platforms.

---

## 1. Super Admin (State/District Level)

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| **Create School** | Register new schools (create Admin account per school) | ✓ | — |
| **School List / Reports** | View all registered schools; filter, search, export to Excel | ✓ | — |
| **Home / Dashboard** | Super admin home and navigation | ✓ | — |
| **Profile & Logout** | Account menu, profile, logout | ✓ | — |

---

## 2. School Admin (Principal / School In-Charge)

### 2.1 Classes

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| List classes | View all classes with card/list view and filters | ✓ | ✓ |
| Add class | Create new class/section | ✓ | ✓ |
| Class details | View class info and students in class | ✓ | ✓ |
| Export to Excel | Download class/student list | ✓ | — |
| Search & filters | Search and filter by class/subject where applicable | ✓ | ✓ |

### 2.2 Subjects

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| List subjects | View all subjects; filters and list/card view | ✓ | ✓ |
| Add / edit subject | Create subject, assign to class | ✓ | ✓ |
| View subject | Subject details | ✓ | ✓ |
| Export to Excel | Download subject list | ✓ | — |

### 2.3 Teachers

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| List teachers | View all teachers with classes and subjects | ✓ | ✓ |
| Add teacher | Register teacher, assign class & subject | ✓ | ✓ |
| Teacher details | View teacher profile, all assigned classes, subjects, sessions | ✓ | ✓ |
| **Multiple classes per teacher** | Assign same teacher to multiple classes; “Add class” to existing teacher | ✓ | ✓ |
| Add class to teacher | Dedicated flow to add another class to a teacher | ✓ | ✓ |
| Search & filters | Filter by class, subject; search by name | ✓ | ✓ |
| Export to Excel | Download teacher list | ✓ | — |

### 2.4 Students

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| List students | View all students with filters (class, search) | ✓ | ✓ |
| Add student | Register student, assign class | ✓ | ✓ |
| View student | Full profile: attendance %, present/absent, marks, attendance chart/table | ✓ | ✓ |
| Student attendance | Mark/view attendance by subject/date; clear by subject or all | ✓ | ✓ |
| Exam marks | Enter/update exam results per student | ✓ | ✓ |
| **Attention Summary** | List of students needing attention (e.g. low attendance, performance) | ✓ | — |
| Search & filters | Search and filter by class | ✓ | ✓ |
| Export to Excel | Download student list | ✓ | — |

### 2.5 Notices

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| List notices | View all notices with filters | ✓ | ✓ |
| Add notice | Create and publish notice | ✓ | ✓ |
| Edit / delete notice | Update or remove notice | ✓ | — |
| Export to Excel | Download notice list | ✓ | — |

### 2.6 Exams

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| List exams | View exams by school/class; filters | ✓ | ✓ |
| Add exam | Create exam (name, class, etc.) | ✓ | ✓ |
| Edit / delete exam | Update or remove exam | ✓ | ✓ |
| Export to Excel | Download exam list | ✓ | — |

### 2.7 Fees

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| Collect fees | Record fee collection per student/class | ✓ | ✓ |
| Fee statements | View fee statements; filter and export | ✓ | ✓ |
| Fees history | School-wide fees history; filter and export | ✓ | ✓ |

### 2.8 Complaints

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| See complains | List complaints from students; filter, search, export | ✓ | — |

### 2.9 Gallery

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| View gallery | View school gallery images | ✓ | ✓ |
| Upload gallery | Add images to school gallery | ✓ | ✓ |

### 2.10 Admin Profile & UX

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| Admin profile | View/update admin (school) profile | ✓ | — |
| List view / Card view | Toggle list/card view on listing pages where applicable | ✓ | — |
| Data filters | Reusable search + dropdown filters on listing pages | ✓ | ✓ |
| Export to Excel | Export filtered data to Excel on listing pages | ✓ | — |

---

## 3. Teacher

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| **Dashboard / Home** | Home with class selector (all assigned classes) | ✓ | ✓ |
| **All classes in menu** | Sidebar/menu shows all assigned classes (single + multiple) | ✓ | ✓ |
| **Class details** | View students in selected class; navigate by class ID | ✓ | ✓ |
| **View student** | View individual student profile from class | ✓ | ✓ |
| **Student attendance** | Mark attendance by subject for a student | ✓ | ✓ |
| **Student exam marks** | Enter/update exam marks for a student | ✓ | ✓ |
| **Notices** | View school notices | ✓ | ✓ |
| **Gallery** | View and upload gallery images | ✓ | ✓ |
| **Profile** | Teacher profile; all classes, subjects, sessions | ✓ | ✓ |
| Push notifications | Optional push for notices/updates (App) | — | ✓ |

---

## 4. Student

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| Home / Dashboard | Student home | ✓ | ✓ |
| Subjects | View enrolled subjects | ✓ | ✓ |
| Attendance | View own attendance (chart/table where applicable) | ✓ | ✓ |
| Complain | Submit complaint to school | ✓ | ✓ |
| Notices | View school notices | ✓ | ✓ |
| Fees collection | View fee info / pay or acknowledge | ✓ | ✓ |
| Fees history | View fee payment history | ✓ | ✓ |
| Gallery | View school gallery | ✓ | ✓ |
| Profile | Student profile | ✓ | ✓ |
| Push notifications | Optional push for notices/fees (App) | — | ✓ |

---

## 5. Parent

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| Parent login | Email/password set by Admin against a linked student | ✓ | ✓ |
| Child switcher | Choose which linked child is active | ✓ | ✓ |
| Attendance / marks / fees | View the selected child's records | ✓ | ✓ |
| Leave, service, edit requests | Submit and track requests | ✓ | ✓ |
| Resources | Assignments, diary, materials, timetable, calendar, mess | ✓ | ✓ |
| Communication | Notices/notifications, chat, discussion, gallery | ✓ | ✓ |

---

## 6. Shared school modules (Admin, Teacher, Student, Parent as applicable)

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| Academic Period | Session/term dates | ✓ | ✓ |
| Leave Request | Apply, list, approve/reject | ✓ | ✓ |
| Service Request | Raise and update status | ✓ | ✓ |
| Assignment | Create by class/subject; student submit; staff grade | ✓ | ✓ |
| Student Diary | Daily class notes | ✓ | ✓ |
| Learning Material | Notes, links, file upload | ✓ | ✓ |
| Lesson Plan | Class/subject lesson plans | ✓ | ✓ |
| Timetable | Period grid by day | ✓ | ✓ |
| Calendar | Month view of events | ✓ | ✓ |
| Tasks | Personal to-do list | ✓ | ✓ |
| Timesheet | Admin/Teacher clock in and out | ✓ | ✓ |
| Transport | Routes plus transport attendance | ✓ | ✓ |
| Chat | Broadcast and one-to-one messages | ✓ | ✓ |
| Discussion | Topics with replies | ✓ | ✓ |
| Mess | Daily meal menu | ✓ | ✓ |
| Edit Request | Student/Parent correction requests | ✓ | ✓ |
| Exam Schedule | Upcoming exams by class | ✓ | ✓ |
| Dashboard summaries | Leaves, services, fees, attendance, mess | ✓ | — |

---

## 7. Common / Platform Features

| Feature | Description | Web | App |
|--------|-------------|-----|-----|
| **Landing page** | Public landing page | ✓ | — |
| **Role-based login** | Admin, Teacher, Student, Parent, Super Admin login | ✓ | ✓ |
| **Choose user type** | Select role before login (normal/guest) | ✓ | ✓ |
| **Responsive UI** | Works on desktop and tablet | ✓ | ✓ |
| **Account menu** | Profile, logout from header | ✓ | ✓ |
| **Backend API** | REST API (Node/Express) for all modules | ✓ | ✓ |
| **Multi-school** | Super Admin can create multiple schools; each school isolated | ✓ | — |

---

## 8. Technical Summary

- **Backend:** Node.js, Express, MongoDB (or configured DB).
- **Web frontend:** React, Redux, Material-UI.
- **Mobile:** Expo (React Native) for Admin, Teacher, Student, Parent.
- **APIs:** Admin, Student, Teacher, Parent, Classes, Subjects, Notices, Complaints, Gallery, Fees, Exams, Attendance, plus leave, resources, timetable, events, transport, chat, discussion, tasks, timesheet, mess, and push tokens/notifications.
- **Data operations:** CRUD for all entities; filters; Excel export (web); pagination where applicable.

---

*This list can be used for training, onboarding, and for official documentation (e.g. CM approval proposal).*
