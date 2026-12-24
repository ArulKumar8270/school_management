# Recent Changes to Implement (from Web Frontend → App)

This list summarizes all recent features/changes implemented in `frontend/` so you can port them to the Expo/React Native app in `App/`.

---

## 1. Filters on All Data Listing Pages

**What:** Search + optional dropdown filters on every list screen.

**Web implementation:**
- **Component:** `frontend/src/components/DataListFilter.js`
  - Props: `searchValue`, `onSearchChange`, `searchPlaceholder`, `selectFilters` (array of `{ label, value, onChange, options: [{ value, label }] }`)
- **Pages using it:** ShowStudents, ShowTeachers, ShowSubjects, ShowClasses, ShowExams, ShowNotices, SchoolList, AttentionStudents, FeeStatements, FeesHistory (component), SeeComplains

**App equivalent:**
- [ ] Add a reusable filter bar component (search input + optional pickers).
- [ ] Apply to: AdminStudents, AdminTeachers, AdminSubjects, AdminClasses, AdminExams, admin notices list, school list (if any), fee statements, fees history, complaints list.
- [ ] Each list: maintain `search` and optional `filterClass` / `filterSubject` (etc.) state; filter the displayed list by search text and selected dropdown values before rendering.

---

## 2. List View Option + Excel Download on Listing Pages

**What:** Toggle between card/list view where applicable, and “Export to Excel” for current (filtered) data.

**Web implementation:**
- **Utility:** `frontend/src/utils/exportToExcel.js` — `exportToExcel(columns, rows, filename)` (uses `xlsx`).
- **Component:** `frontend/src/components/ListViewToolbar.js` — view toggle (optional) + “Export to Excel” button; calls `exportToExcel(exportColumns, exportRows, exportFilename)`.

**App equivalent:**
- [ ] **List vs card view:** Where a screen shows cards (e.g. classes), add a toggle to show the same data in a list/table layout (e.g. AdminClasses).
- [ ] **Export:** In React Native you can use a library (e.g. `xlsx` + share/file write) or “Share as CSV/Excel” to export the same columns/rows. Add an “Export” or “Share list” action on: Students, Teachers, Subjects, Classes, Exams, Notices, Schools, Fee statements, Fees history, Complaints.
- [ ] Export must use the **currently filtered** list (same as web).

---

## 3. View Student – List View + More Details

**What:** Details tab has Summary/List toggle; Attendance tab has Chart/List toggle and full attendance table with pagination; more fields (attendance %, present/absent counts).

**Web files:** `frontend/src/pages/admin/studentRelated/ViewStudent.js`

**App equivalent:**
- [ ] **Student details screen** (e.g. `app/admin/pages/student-details.tsx`): Add Summary vs List view toggle; list view = table of label/value rows (Name, Roll, Class, School, Overall Attendance %, Total Present/Absent, Sessions, Exam count).
- [ ] **Attendance:** Add Chart view vs List view; list view = table of all attendance records (Date, Subject, Status) with pagination or “Load more”.
- [ ] Show extra stats: overall attendance %, total present, total absent.

---

## 4. Teacher Details – More Details + List View

**What:** Summary/List view toggle; show Classes (multiple), Subject, Subject code, School, Teacher ID.

**Web files:** `frontend/src/pages/admin/teacherRelated/TeacherDetails.js`

**App equivalent:**
- [ ] **Teacher details screen:** Add Summary/List view toggle.
- [ ] Show **Classes** as comma-separated (from `teachSclass` + `teachSclasses`).
- [ ] Show: Name, Classes, Subject, Subject sessions, Subject code, School, Teacher ID (or equivalent in your API).
- [ ] Handle missing teachSclass/teachSubject safely.

---

## 5. Teachers – Multiple Classes per Teacher

**What:** One teacher can be assigned multiple classes; list shows “Classes” column; “Add class” action; backend supports adding a class to a teacher.

**Web implementation:**
- **Backend:** `addClassToTeacher(teacherId, sclassId)` in teacher-controller; `PUT /TeacherClass`; updates `teachSclasses` (and `teachSclass` if empty).
- **Frontend:** ShowTeachers builds rows from `teachSclass` + `teachSclasses` (merged, deduped); column “Classes”; filter by class matches if teacher has that class; “Add class” button → AddClassToTeacher page.
- **AddClassToTeacher page:** Lists classes not already assigned; on choose, call API then refresh teachers list.

**App equivalent:**
- [ ] **Backend:** Ensure `PUT /TeacherClass` (or equivalent) exists and is used when adding a class to a teacher.
- [ ] **AdminTeachers list:** Show “Classes” (comma-separated from `teachSclass` + `teachSclasses`); class filter matches if teacher has that class.
- [ ] **Add class to teacher:** New screen or flow to pick a class and call add-class API for selected teacher; then refresh teacher list.
- [ ] **Teacher details:** Show all classes (already in item 4).

---

## 6. Teacher Sidebar / Menu – All Classes Listed

**What:** Sidebar shows one nav item per class (e.g. “Class 12”, “Class 11”), each linking to class details with that class id.

**Web files:** `frontend/src/pages/teacher/TeacherSideBar.js`, `TeacherDashboard.js` (routes)

**App equivalent:**
- [ ] **Teacher menu/drawer:** Build list from `teachSclass` + `teachSclasses` (merged, deduped). Render one item per class: “Class {name}” → navigate to class details with that `classId`.
- [ ] If no classes, show single “Class” entry that goes to default class screen.

---

## 7. Teacher Class Details – Support Selected Class by ID

**What:** Class details screen can receive `classId` from route; title shows class name; students and actions are for that class.

**Web files:** `frontend/src/pages/teacher/TeacherClassDetails.js`, `TeacherDashboard.js` (route `Teacher/class/:classId`)

**App equivalent:**
- [ ] **Teacher class details screen:** Accept `classId` from route/params. If present, use it; else use primary class (or first class). Fetch students for that `classId`.
- [ ] Page title: include class name (e.g. “Class Details — Class 12”).
- [ ] Ensure routes/stack order: student sub-routes (e.g. attendance, marks) take precedence over `:classId`.

---

## 8. Teacher Profile – Multiple Classes + List View

**What:** Profile shows “Classes” (all); Summary/List view toggle; extra fields (sessions, etc.).

**Web files:** `frontend/src/pages/teacher/TeacherProfile.js`

**App equivalent:**
- [ ] **Teacher profile:** Show **Classes** as comma-separated (teachSclass + teachSclasses).
- [ ] Add Summary vs List view; list view = table of Name, Email, Classes, Subject, Sessions, School.
- [ ] Guard against null teachSclass/teachSubject.

---

## 9. Teacher Home / Daily Attendance – All Classes in Dropdown

**What:** Class dropdown on attendance page must show every assigned class (merge teachSclass + teachSclasses, deduplicated).

**Web files:** `frontend/src/pages/teacher/TeacherHomePage.js`

**App equivalent:**
- [ ] **Teacher home / daily attendance:** Build class list as: `[teachSclass, ...teachSclasses]` with duplicate class ids removed. Use this for the class picker. Do **not** use only `teachSclasses` or only `teachSclass`; always merge both so all classes (e.g. 3) appear.

---

## 10. Backend Summary (for API parity)

- [ ] **Teacher – add class:** `PUT /TeacherClass` body `{ teacherId, sclassId }`; backend adds `sclassId` to teacher’s `teachSclasses` and sets `teachSclass` if currently empty; returns updated teacher.
- [ ] **Teacher login/detail:** Ensure response includes both `teachSclass` and `teachSclasses` (populated with at least `sclassName` / id) so web and app can merge and show all classes.

---

## Quick Reference – Web Files Touched

| Area | Files |
|------|--------|
| Filters | `DataListFilter.js`; all Show* and list pages |
| Export + list view | `exportToExcel.js`, `ListViewToolbar.js`; same list pages |
| View student | `ViewStudent.js` |
| Teacher details | `TeacherDetails.js` |
| Teachers list + add class | `ShowTeachers.js`, `AddClassToTeacher.js`, teacherHandle (addClassToTeacher), teacher-controller (addClassToTeacher), route PUT /TeacherClass |
| Teacher sidebar | `TeacherSideBar.js` |
| Teacher class details | `TeacherClassDetails.js`, `TeacherDashboard.js` (routes) |
| Teacher profile | `TeacherProfile.js` |
| Teacher home | `TeacherHomePage.js` |

Use this checklist to implement the same behavior in `App/` (Expo/React Native), adapting UI to native components and navigation.
