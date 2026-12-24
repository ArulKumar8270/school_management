export type ModuleField = {
  name: string;
  label: string;
  required?: boolean;
  type?: string;
  options?: string[];
  defaultValue?: string;
};

export type ModuleConfig = {
  key: string;
  api: string;
  title: string;
  subtitle: string;
  fields: ModuleField[];
  columns: string[];
  canCreate: string[];
  canApprove?: string[];
  canDelete?: string[];
  canSubmit?: string[];
  clock?: boolean;
  listQuery?: string;
  filterClass?: boolean;
  upload?: boolean;
  view?: "timetable" | "calendar" | "chat" | "discussion";
  statusOptions?: string[];
};

const classField: ModuleField = { name: "sclass", label: "Class", type: "class" };
const subjectField: ModuleField = { name: "subject", label: "Subject", type: "subject" };

export const MODULES: Record<string, ModuleConfig> = {
  periods: { key: "periods", api: "Period", title: "Academic Period", subtitle: "Session and term dates.", fields: [{ name: "name", label: "Period name", required: true }, { name: "startDate", label: "Start date (YYYY-MM-DD)" }, { name: "endDate", label: "End date (YYYY-MM-DD)" }], columns: ["name", "startDate", "endDate"], canCreate: ["Admin"], canDelete: ["Admin"] },
  leaves: { key: "leaves", api: "Leave", title: "Leave Request", subtitle: "Apply for leave and track status.", fields: [{ name: "fromDate", label: "From date (YYYY-MM-DD)", required: true }, { name: "toDate", label: "To date (YYYY-MM-DD)", required: true }, { name: "reason", label: "Reason", required: true }], columns: ["applicantRole", "fromDate", "toDate", "reason", "status"], canCreate: ["Admin", "Teacher", "Student", "Parent"], canApprove: ["Admin", "Teacher"] },
  serviceRequests: { key: "serviceRequests", api: "ServiceRequest", title: "Service Request", subtitle: "Raise and track requests.", fields: [{ name: "title", label: "Title", required: true }, { name: "details", label: "Details" }], columns: ["title", "details", "status"], canCreate: ["Admin", "Student", "Parent"], canApprove: ["Admin"], statusOptions: ["Open", "In Progress", "Closed"] },
  assignments: { key: "assignments", api: "Assignment", title: "Assignment", subtitle: "Homework and class work.", fields: [classField, subjectField, { name: "title", label: "Title", required: true }, { name: "details", label: "Details" }, { name: "type", label: "Type" }, { name: "dueDate", label: "Due date (YYYY-MM-DD)" }], columns: ["title", "type", "dueDate", "details"], canCreate: ["Admin", "Teacher"], canDelete: ["Admin", "Teacher"], canSubmit: ["Student"], filterClass: true },
  diary: { key: "diary", api: "Diary", title: "Student Diary", subtitle: "Daily class diary.", fields: [classField, { name: "date", label: "Date (YYYY-MM-DD)", required: true }, { name: "content", label: "Diary note", required: true }], columns: ["date", "content", "createdBy"], canCreate: ["Admin", "Teacher"], canDelete: ["Admin", "Teacher"], filterClass: true },
  materials: { key: "materials", api: "Material", title: "Learning Material", subtitle: "Notes and study files.", fields: [classField, subjectField, { name: "title", label: "Title", required: true }, { name: "details", label: "Details" }, { name: "link", label: "Link" }, { name: "file", label: "File URL" }], columns: ["title", "details", "link", "file"], canCreate: ["Admin", "Teacher"], canDelete: ["Admin", "Teacher"], filterClass: true },
  lessonPlans: { key: "lessonPlans", api: "LessonPlan", title: "Lesson Plan", subtitle: "Lesson planning.", fields: [classField, subjectField, { name: "title", label: "Title", required: true }, { name: "date", label: "Date (YYYY-MM-DD)" }, { name: "objectives", label: "Objectives" }, { name: "content", label: "Content" }], columns: ["title", "date", "objectives"], canCreate: ["Admin", "Teacher"], canDelete: ["Admin", "Teacher"], filterClass: true },
  timetable: { key: "timetable", api: "Timetable", title: "Timetable", subtitle: "Class periods by day.", view: "timetable", fields: [classField, { name: "day", label: "Day", type: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], required: true }, { name: "period", label: "Period", required: true }, { name: "subject", label: "Subject", required: true }, { name: "teacherName", label: "Teacher" }, { name: "startTime", label: "Start time" }, { name: "endTime", label: "End time" }], columns: ["day", "period", "subject", "teacherName", "startTime", "endTime"], canCreate: ["Admin", "Teacher"], canDelete: ["Admin", "Teacher"], filterClass: true },
  events: { key: "events", api: "Event", title: "Calendar Events", subtitle: "School events.", view: "calendar", fields: [{ name: "title", label: "Title", required: true }, { name: "type", label: "Type" }, { name: "venue", label: "Venue" }, { name: "startDate", label: "Start date (YYYY-MM-DD)", required: true }, { name: "endDate", label: "End date (YYYY-MM-DD)" }, { name: "details", label: "Details" }], columns: ["title", "type", "venue", "startDate"], canCreate: ["Admin"], canDelete: ["Admin"] },
  tasks: { key: "tasks", api: "Task", title: "Tasks", subtitle: "Personal to-do list.", fields: [{ name: "title", label: "Task", required: true }, { name: "dueDate", label: "Due date (YYYY-MM-DD)" }], columns: ["title", "dueDate", "done"], canCreate: ["Admin", "Teacher", "Student", "Parent"], canDelete: ["Admin", "Teacher", "Student", "Parent"], listQuery: "owner" },
  timesheet: { key: "timesheet", api: "Timesheet", title: "Timesheet", subtitle: "Clock in and clock out.", fields: [], columns: ["staffRole", "date", "clockIn", "clockOut"], canCreate: [], clock: true },
  transport: { key: "transport", api: "Transport", title: "Transport", subtitle: "Routes and vehicles.", fields: [{ name: "name", label: "Route name", required: true }, { name: "vehicle", label: "Vehicle" }, { name: "driver", label: "Driver" }, { name: "stops", label: "Stops" }], columns: ["name", "vehicle", "driver", "stops"], canCreate: ["Admin"], canDelete: ["Admin"] },
  transportAttendance: { key: "transportAttendance", api: "TransportAttendance", title: "Transport Attendance", subtitle: "Route boarding status.", fields: [{ name: "route", label: "Route id", required: true }, { name: "student", label: "Student id", required: true }, { name: "date", label: "Date (YYYY-MM-DD)", required: true }, { name: "status", label: "Status", type: "select", options: ["Boarded", "Dropped", "Absent"], defaultValue: "Boarded" }], columns: ["date", "status"], canCreate: ["Admin", "Teacher"], canDelete: ["Admin"] },
  chat: { key: "chat", api: "Message", title: "Chat", subtitle: "School messages.", view: "chat", fields: [{ name: "text", label: "Message", required: true }], columns: ["fromName", "fromRole", "toName", "text"], canCreate: ["Admin", "Teacher", "Student", "Parent"] },
  discussions: { key: "discussions", api: "Discussion", title: "Discussion", subtitle: "Discussion board.", view: "discussion", fields: [classField, { name: "title", label: "Topic", required: true }, { name: "body", label: "Message", required: true }], columns: ["title", "body", "authorName"], canCreate: ["Admin", "Teacher", "Student", "Parent"], canDelete: ["Admin", "Teacher"], filterClass: true },
  mess: { key: "mess", api: "Mess", title: "Mess Menu", subtitle: "Daily mess meals.", fields: [{ name: "date", label: "Date (YYYY-MM-DD)", required: true }, { name: "meal", label: "Meal", type: "select", options: ["Breakfast", "Lunch", "Snacks", "Dinner"], defaultValue: "Lunch" }, { name: "items", label: "Items", required: true }], columns: ["date", "meal", "items"], canCreate: ["Admin"], canDelete: ["Admin"] },
  editRequests: { key: "editRequests", api: "EditRequest", title: "Edit Request", subtitle: "Request a profile correction.", fields: [{ name: "field", label: "Field", required: true }, { name: "value", label: "Correct value", required: true }], columns: ["field", "value", "requestedBy", "status"], canCreate: ["Student", "Parent"], canApprove: ["Admin"] },
};

let selectedChildId = "";

export const setSelectedChildId = (id: string) => {
  selectedChildId = id;
};

export const getSelectedChild = (user: any) => {
  const children = user?.students || [];
  if (!children.length) return null;
  return children.find((c: any) => c._id === selectedChildId) || children[0];
};

export const getSchoolId = (user: any) => {
  if (!user) return null;
  if (user.role === "Admin" || user.role === "SuperAdmin") return user._id;
  return user.school?._id || user.school;
};

export const getStudentId = (user: any) => {
  if (!user) return null;
  if (user.role === "Student") return user._id;
  if (user.role === "Parent") return getSelectedChild(user)?._id || user._id;
  return null;
};

export const getClassId = (user: any) => {
  if (!user) return null;
  if (user.role === "Student") return user.sclassName?._id || user.sclassName;
  if (user.role === "Parent") return getSelectedChild(user)?.sclassName?._id || getSelectedChild(user)?.sclassName;
  if (user.role === "Teacher") return user.teachSclass?._id || user.teachSclass;
  return null;
};
