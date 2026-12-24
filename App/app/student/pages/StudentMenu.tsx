import React from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import InstikitMenu from '@/components/InstikitMenu';

const StudentMenu = () => {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <InstikitMenu
      onNavigate={(path) => router.push(path as any)}
      quickItems={[
        { label: "Leave Request", path: "/student/pages/module?key=leaves" },
        { label: "Service Request", path: "/student/pages/module?key=serviceRequests" },
        { label: "Edit Request", path: "/student/pages/module?key=editRequests" },
      ]}
      groups={[
        {
          title: "Student",
          icon: "school",
          items: [
            { label: "Subjects", path: "/student/pages/SubjectMarks" },
            { label: "Attendance", path: "/student/pages/AttendanceOverview" },
            { label: "Timetable", path: "/student/pages/module?key=timetable" },
            { label: "Complain", path: "/student/pages/SubmitComplaint" },
          ],
        },
        {
          title: "Exam",
          icon: "assignment",
          items: [{ label: "Exam Schedule", path: "/student/pages/exams" }],
        },
        {
          title: "Fees",
          icon: "payments",
          items: [
            { label: "Fees Collection", path: "/student/pages/CollectFees" },
            { label: "Fees History", path: "/student/pages/FeesHistory" },
          ],
        },
        {
          title: "Resource",
          icon: "menu-book",
          items: [
            { label: "Assignment", path: "/student/pages/module?key=assignments" },
            { label: "Student Diary", path: "/student/pages/module?key=diary" },
            { label: "Learning Material", path: "/student/pages/module?key=materials" },
          ],
        },
        {
          title: "Transport",
          icon: "directions-bus",
          items: [{ label: "Transport", path: "/student/pages/module?key=transport" }],
        },
        {
          title: "Communication",
          icon: "chat-bubble-outline",
          items: [
            { label: "Notices", path: "/student/pages/Notices" },
            { label: "Notifications", path: "/student/pages/notifications" },
            { label: "Chat", path: "/student/pages/module?key=chat" },
            { label: "Discussion", path: "/student/pages/module?key=discussions" },
          ],
        },
        {
          title: "Calendar",
          icon: "event",
          items: [
            { label: "Calendar", path: "/student/pages/module?key=events" },
            { label: "Tasks", path: "/student/pages/module?key=tasks" },
            { label: "Mess", path: "/student/pages/module?key=mess" },
          ],
        },
        {
          title: "Gallery",
          icon: "photo-library",
          items: [{ label: "Gallery", path: "/student/pages/Gallery" }],
        },
      ]}
      userItems={[
        { label: "Profile", path: "/student/pages/StudentProfile" },
        { label: "Logout", onPress: () => logout() },
      ]}
    />
  );
};

export default StudentMenu;
