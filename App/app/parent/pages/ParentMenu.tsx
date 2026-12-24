import React from "react";
import { useRouter } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import InstikitMenu from "@/components/InstikitMenu";

export default function ParentMenu() {
  const router = useRouter();
  const { logout } = useAuth();
  return (
    <InstikitMenu
      onNavigate={(path) => router.push(path as any)}
      quickItems={[
        { label: "Home", path: "/parent/pages/ParentHome" },
        { label: "Leave Request", path: "/parent/pages/module?key=leaves" },
        { label: "Service Request", path: "/parent/pages/module?key=serviceRequests" },
        { label: "Edit Request", path: "/parent/pages/module?key=editRequests" },
      ]}
      groups={[
        {
          title: "Student",
          icon: "school",
          items: [
            { label: "Attendance", path: "/parent/pages/child?view=attendance" },
            { label: "Marks", path: "/parent/pages/child?view=marks" },
            { label: "Timetable", path: "/parent/pages/module?key=timetable" },
          ],
        },
        { title: "Exam", icon: "assignment", items: [{ label: "Exam Schedule", path: "/parent/pages/exams" }] },
        { title: "Fees", icon: "payments", items: [{ label: "Fees", path: "/parent/pages/child?view=fees" }] },
        {
          title: "Resource",
          icon: "menu-book",
          items: [
            { label: "Assignment", path: "/parent/pages/module?key=assignments" },
            { label: "Student Diary", path: "/parent/pages/module?key=diary" },
            { label: "Learning Material", path: "/parent/pages/module?key=materials" },
          ],
        },
        { title: "Transport", icon: "directions-bus", items: [{ label: "Transport", path: "/parent/pages/module?key=transport" }] },
        {
          title: "Communication",
          icon: "chat-bubble-outline",
          items: [
            { label: "Notifications", path: "/parent/pages/notifications" },
            { label: "Chat", path: "/parent/pages/module?key=chat" },
            { label: "Discussion", path: "/parent/pages/module?key=discussions" },
          ],
        },
        {
          title: "Calendar",
          icon: "event",
          items: [
            { label: "Calendar", path: "/parent/pages/module?key=events" },
            { label: "Mess", path: "/parent/pages/module?key=mess" },
            { label: "Tasks", path: "/parent/pages/module?key=tasks" },
          ],
        },
      ]}
      userItems={[{ label: "Logout", onPress: () => logout() }]}
    />
  );
}
