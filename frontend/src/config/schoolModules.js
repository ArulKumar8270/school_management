export const PARENT_CHILD_KEY = "parentChildId";

export const getSchoolId = (user) => {
    if (!user) return null;
    if (user.role === "Admin" || user.role === "SuperAdmin") return user._id;
    return user.school?._id || user.school;
};

export const getSelectedChild = (user) => {
    if (!user || user.role !== "Parent") return null;
    const children = user.students || [];
    if (!children.length) return null;
    let saved = null;
    try { saved = sessionStorage.getItem(PARENT_CHILD_KEY); } catch (e) { saved = null; }
    return children.find((child) => child._id === saved) || children[0];
};

export const setSelectedChildId = (id) => {
    try { sessionStorage.setItem(PARENT_CHILD_KEY, id); } catch (e) { /* ignore */ }
};

export const getStudentId = (user) => {
    if (!user) return null;
    if (user.role === "Student") return user._id;
    if (user.role === "Parent") return getSelectedChild(user)?._id || user._id;
    return null;
};

export const getClassId = (user) => {
    if (!user) return null;
    if (user.role === "Student") return user.sclassName?._id || user.sclassName;
    if (user.role === "Parent") return getSelectedChild(user)?.sclassName?._id || getSelectedChild(user)?.sclassName;
    if (user.role === "Teacher") return user.teachSclass?._id || user.teachSclass;
    return null;
};

const classField = { name: "sclass", label: "Class", type: "class" };
const subjectField = { name: "subject", label: "Subject", type: "subject" };

export const MODULES = {
    periods: {
        key: "periods", api: "Period", title: "Academic Period",
        subtitle: "Session and term dates for the school.",
        fields: [
            { name: "name", label: "Period name", required: true },
            { name: "startDate", label: "Start date", type: "date" },
            { name: "endDate", label: "End date", type: "date" },
        ],
        columns: ["name", "startDate", "endDate"],
        canCreate: ["Admin"],
        canDelete: ["Admin"],
    },
    leaves: {
        key: "leaves", api: "Leave", title: "Leave Request",
        subtitle: "Apply for leave and track approval status.",
        fields: [
            { name: "fromDate", label: "From date", type: "date", required: true },
            { name: "toDate", label: "To date", type: "date", required: true },
            { name: "reason", label: "Reason", required: true },
        ],
        columns: ["applicantRole", "fromDate", "toDate", "reason", "status"],
        canCreate: ["Admin", "Teacher", "Student", "Parent"],
        canApprove: ["Admin", "Teacher"],
    },
    serviceRequests: {
        key: "serviceRequests", api: "ServiceRequest", title: "Service Request",
        subtitle: "Raise and track student service requests.",
        fields: [
            { name: "title", label: "Title", required: true },
            { name: "details", label: "Details" },
        ],
        columns: ["title", "details", "status"],
        canCreate: ["Admin", "Student", "Parent"],
        canApprove: ["Admin"],
        statusOptions: ["Open", "In Progress", "Closed"],
    },
    assignments: {
        key: "assignments", api: "Assignment", title: "Assignment",
        subtitle: "Homework and class assignments.",
        fields: [
            classField, subjectField,
            { name: "title", label: "Title", required: true },
            { name: "details", label: "Details" },
            { name: "type", label: "Type", defaultValue: "Homework" },
            { name: "dueDate", label: "Due date", type: "date" },
        ],
        columns: ["title", "type", "dueDate", "details", "sclass", "subject"],
        canCreate: ["Admin", "Teacher"],
        canDelete: ["Admin", "Teacher"],
        canSubmit: ["Student"],
        filterClass: true,
    },
    diary: {
        key: "diary", api: "Diary", title: "Student Diary",
        subtitle: "Daily class diary notes.",
        fields: [
            classField,
            { name: "date", label: "Date", type: "date", required: true },
            { name: "content", label: "Diary note", required: true },
        ],
        columns: ["date", "content", "createdBy", "sclass"],
        canCreate: ["Admin", "Teacher"],
        canDelete: ["Admin", "Teacher"],
        filterClass: true,
    },
    materials: {
        key: "materials", api: "Material", title: "Learning Material",
        subtitle: "Notes, worksheets, and study files.",
        fields: [
            classField, subjectField,
            { name: "title", label: "Title", required: true },
            { name: "details", label: "Details" },
            { name: "link", label: "Link" },
            { name: "file", label: "File", type: "file" },
        ],
        columns: ["title", "details", "link", "file", "sclass", "subject"],
        canCreate: ["Admin", "Teacher"],
        canDelete: ["Admin", "Teacher"],
        upload: true,
        filterClass: true,
    },
    lessonPlans: {
        key: "lessonPlans", api: "LessonPlan", title: "Lesson Plan",
        subtitle: "Plan lessons by class and subject.",
        fields: [
            classField, subjectField,
            { name: "title", label: "Title", required: true },
            { name: "date", label: "Date", type: "date" },
            { name: "objectives", label: "Objectives" },
            { name: "content", label: "Content" },
        ],
        columns: ["title", "date", "objectives", "sclass", "subject"],
        canCreate: ["Admin", "Teacher"],
        canDelete: ["Admin", "Teacher"],
        filterClass: true,
    },
    timetable: {
        key: "timetable", api: "Timetable", title: "Timetable",
        subtitle: "Class periods by day.",
        view: "timetable",
        fields: [
            classField,
            { name: "day", label: "Day", type: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], required: true },
            { name: "period", label: "Period", required: true },
            { name: "subject", label: "Subject", required: true },
            { name: "teacherName", label: "Teacher" },
            { name: "startTime", label: "Start time" },
            { name: "endTime", label: "End time" },
        ],
        columns: ["day", "period", "subject", "teacherName", "startTime", "endTime", "sclass"],
        canCreate: ["Admin", "Teacher"],
        canDelete: ["Admin", "Teacher"],
        filterClass: true,
    },
    events: {
        key: "events", api: "Event", title: "Calendar Events",
        subtitle: "School events and activities.",
        view: "calendar",
        fields: [
            { name: "title", label: "Title", required: true },
            { name: "type", label: "Type", defaultValue: "Event" },
            { name: "venue", label: "Venue" },
            { name: "startDate", label: "Start date", type: "date", required: true },
            { name: "endDate", label: "End date", type: "date" },
            { name: "details", label: "Details" },
        ],
        columns: ["title", "type", "venue", "startDate", "endDate"],
        canCreate: ["Admin"],
        canDelete: ["Admin"],
    },
    tasks: {
        key: "tasks", api: "Task", title: "Tasks",
        subtitle: "Personal to-do list.",
        fields: [
            { name: "title", label: "Task", required: true },
            { name: "dueDate", label: "Due date", type: "date" },
        ],
        columns: ["title", "dueDate", "done"],
        canCreate: ["Admin", "Teacher", "Student", "Parent"],
        canDelete: ["Admin", "Teacher", "Student", "Parent"],
        listQuery: "owner",
    },
    timesheet: {
        key: "timesheet", api: "Timesheet", title: "Timesheet",
        subtitle: "Staff clock-in and clock-out.",
        fields: [],
        columns: ["staffRole", "date", "clockIn", "clockOut"],
        canCreate: [],
        clock: true,
    },
    transport: {
        key: "transport", api: "Transport", title: "Transport",
        subtitle: "Routes, vehicles, and stops.",
        fields: [
            { name: "name", label: "Route name", required: true },
            { name: "vehicle", label: "Vehicle" },
            { name: "driver", label: "Driver" },
            { name: "stops", label: "Stops" },
        ],
        columns: ["name", "vehicle", "driver", "stops"],
        canCreate: ["Admin"],
        canDelete: ["Admin"],
    },
    transportAttendance: {
        key: "transportAttendance", api: "TransportAttendance", title: "Transport Attendance",
        subtitle: "Boarded, dropped, or absent on a route.",
        fields: [
            { name: "route", label: "Route", type: "route", required: true },
            { name: "student", label: "Student", type: "student", required: true },
            { name: "date", label: "Date", type: "date", required: true },
            { name: "status", label: "Status", type: "select", options: ["Boarded", "Dropped", "Absent"], defaultValue: "Boarded" },
        ],
        columns: ["date", "status", "route", "student"],
        canCreate: ["Admin", "Teacher"],
        canDelete: ["Admin"],
    },
    chat: {
        key: "chat", api: "Message", title: "Chat",
        subtitle: "School and one-to-one messages.",
        view: "chat",
        fields: [{ name: "text", label: "Message", required: true }],
        columns: ["fromName", "fromRole", "toName", "text"],
        canCreate: ["Admin", "Teacher", "Student", "Parent"],
    },
    discussions: {
        key: "discussions", api: "Discussion", title: "Discussion",
        subtitle: "Class and school discussion board.",
        view: "discussion",
        fields: [
            classField,
            { name: "title", label: "Topic", required: true },
            { name: "body", label: "Message", required: true },
        ],
        columns: ["title", "body", "authorName"],
        canCreate: ["Admin", "Teacher", "Student", "Parent"],
        canDelete: ["Admin", "Teacher"],
        filterClass: true,
    },
    mess: {
        key: "mess", api: "Mess", title: "Mess Menu",
        subtitle: "Daily mess meals.",
        fields: [
            { name: "date", label: "Date", type: "date", required: true },
            { name: "meal", label: "Meal", type: "select", options: ["Breakfast", "Lunch", "Snacks", "Dinner"], defaultValue: "Lunch" },
            { name: "items", label: "Items", required: true },
        ],
        columns: ["date", "meal", "items"],
        canCreate: ["Admin"],
        canDelete: ["Admin"],
    },
    editRequests: {
        key: "editRequests", api: "EditRequest", title: "Edit Request",
        subtitle: "Request a profile correction.",
        fields: [
            { name: "field", label: "Field", required: true },
            { name: "value", label: "Correct value", required: true },
        ],
        columns: ["field", "value", "requestedBy", "status"],
        canCreate: ["Student", "Parent"],
        canApprove: ["Admin"],
    },
};

export const ROLE_MODULES = {
    Admin: ["periods", "leaves", "serviceRequests", "assignments", "diary", "materials", "lessonPlans", "timetable", "events", "tasks", "timesheet", "transport", "transportAttendance", "chat", "discussions", "mess", "editRequests"],
    Teacher: ["leaves", "assignments", "diary", "materials", "lessonPlans", "timetable", "events", "tasks", "timesheet", "transportAttendance", "chat", "discussions", "mess"],
    Student: ["leaves", "serviceRequests", "assignments", "diary", "materials", "timetable", "events", "tasks", "transport", "chat", "discussions", "mess", "editRequests"],
    Parent: ["leaves", "serviceRequests", "assignments", "diary", "materials", "timetable", "events", "tasks", "transport", "chat", "discussions", "mess", "editRequests"],
};
