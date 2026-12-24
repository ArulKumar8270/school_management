import React from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import InstikitMenu from '@/components/InstikitMenu';

const AdminMenu = () => {
  const router = useRouter();
  const { logout, userDetails } = useAuth();

  return (
    <InstikitMenu
      onNavigate={(path) => router.push(path as any)}
      quickItems={[
        { label: "Home", path: "/admin/pages/AdminHome" },
        { label: "Leave Request", path: "/admin/pages/module?key=leaves" },
        { label: "Service Request", path: "/admin/pages/module?key=serviceRequests" },
        ...(userDetails?.role === "SuperAdmin" ? [{ label: "Create School", path: "/admin/pages/create-school" }] : []),
      ]}
      groups={[
        {
          title: "Academic",
          icon: "school",
          items: [
            { label: "Classes", path: "/admin/pages/AdminClasses" },
            { label: "Subjects", path: "/admin/pages/AdminSubjects" },
            { label: "Students", path: "/admin/pages/AdminStudents" },
            { label: "Academic Period", path: "/admin/pages/module?key=periods" },
            { label: "Timetable", path: "/admin/pages/module?key=timetable" },
          ],
        },
        {
          title: "Employee",
          icon: "people-outline",
          items: [
            { label: "Teachers", path: "/admin/pages/AdminTeachers" },
            { label: "Timesheet", path: "/admin/pages/module?key=timesheet" },
          ],
        },
        {
          title: "Exam",
          icon: "assignment",
          items: [
            { label: "Exams", path: "/admin/pages/AdminExams" },
          ],
        },
        {
          title: "Resource",
          icon: "menu-book",
          items: [
            { label: "Assignment", path: "/admin/pages/module?key=assignments" },
            { label: "Student Diary", path: "/admin/pages/module?key=diary" },
            { label: "Learning Material", path: "/admin/pages/module?key=materials" },
            { label: "Lesson Plan", path: "/admin/pages/module?key=lessonPlans" },
          ],
        },
        {
          title: "Transport",
          icon: "directions-bus",
          items: [
            { label: "Transport", path: "/admin/pages/module?key=transport" },
            { label: "Transport Attendance", path: "/admin/pages/module?key=transportAttendance" },
          ],
        },
        {
          title: "Communication",
          icon: "chat-bubble-outline",
          items: [
            { label: "Notices", path: "/admin/pages/AdminHome" },
            { label: "Chat", path: "/admin/pages/module?key=chat" },
            { label: "Discussion", path: "/admin/pages/module?key=discussions" },
          ],
        },
        {
          title: "Calendar",
          icon: "event",
          items: [
            { label: "Calendar", path: "/admin/pages/module?key=events" },
            { label: "Tasks", path: "/admin/pages/module?key=tasks" },
            { label: "Mess", path: "/admin/pages/module?key=mess" },
            { label: "Edit Request", path: "/admin/pages/module?key=editRequests" },
          ],
        },
        {
          title: "Gallery",
          icon: "photo-library",
          items: [
            { label: "Gallery", path: "/admin/pages/AdminGallery" },
            { label: "Parent Login", path: "/admin/pages/parent-login" },
          ],
        },
      ]}
      userItems={[
        { label: "Profile", path: "/admin/pages/profile" },
        { label: "Logout", onPress: () => logout() },
      ]}
    />
  );
};

export default AdminMenu;
