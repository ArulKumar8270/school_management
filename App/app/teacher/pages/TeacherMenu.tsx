import React from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import InstikitMenu from '@/components/InstikitMenu';

const TeacherMenu = () => {
  const router = useRouter();
  const { logout, userDetails } = useAuth();

  const primaryClass = userDetails?.teachSclass;
  const extraClasses = Array.isArray(userDetails?.teachSclasses) ? userDetails.teachSclasses : [];
  const allClasses = primaryClass
    ? [primaryClass, ...extraClasses.filter((c: any) => c && (c._id || c) !== (primaryClass._id || primaryClass))]
    : extraClasses;
  const getClassId = (c: any) => (c && (c._id || c));
  const getClassName = (c: any) => (c && (typeof c === 'object' && c.sclassName ? c.sclassName : String(c))) || 'Class';

  const classItems = allClasses.length > 0
    ? allClasses.map((cls: any) => {
        const classId = getClassId(cls);
        const name = getClassName(cls);
        return { label: `Class ${name}`, path: `/teacher/pages/TeacherClassDetails?classId=${classId}` };
      })
    : [{ label: "Class", path: "/teacher/pages/TeacherClassDetails" }];

  return (
    <InstikitMenu
      onNavigate={(path) => router.push(path as any)}
      quickItems={[
        { label: "Home", path: "/teacher/pages/TeacherHome" },
        { label: "Leave Request", path: "/teacher/pages/module?key=leaves" },
      ]}
      groups={[
        { title: "Student", icon: "school", items: classItems },
        { title: "Employee", icon: "people-outline", items: [{ label: "Timesheet", path: "/teacher/pages/module?key=timesheet" }] },
        { title: "Exam", icon: "assignment", items: [{ label: "Exam Schedule", path: "/teacher/pages/exams" }] },
        {
          title: "Resource",
          icon: "menu-book",
          items: [
            { label: "Assignment", path: "/teacher/pages/module?key=assignments" },
            { label: "Student Diary", path: "/teacher/pages/module?key=diary" },
            { label: "Learning Material", path: "/teacher/pages/module?key=materials" },
            { label: "Lesson Plan", path: "/teacher/pages/module?key=lessonPlans" },
            { label: "Timetable", path: "/teacher/pages/module?key=timetable" },
          ],
        },
        { title: "Transport", icon: "directions-bus", items: [{ label: "Transport Attendance", path: "/teacher/pages/module?key=transportAttendance" }] },
        {
          title: "Communication",
          icon: "chat-bubble-outline",
          items: [
            { label: "Notices", path: "/teacher/pages/TeacherNotices" },
            { label: "Chat", path: "/teacher/pages/module?key=chat" },
            { label: "Discussion", path: "/teacher/pages/module?key=discussions" },
          ],
        },
        {
          title: "Calendar",
          icon: "event",
          items: [
            { label: "Calendar", path: "/teacher/pages/module?key=events" },
            { label: "Tasks", path: "/teacher/pages/module?key=tasks" },
            { label: "Mess", path: "/teacher/pages/module?key=mess" },
          ],
        },
        { title: "Gallery", icon: "photo-library", items: [{ label: "Gallery", path: "/teacher/pages/Gallery" }] },
      ]}
      userItems={[
        { label: "Profile", path: "/teacher/pages/TeacherProfile" },
        { label: "Logout", onPress: () => logout() },
      ]}
    />
  );
};

export default TeacherMenu;
