import HomeIcon from '@mui/icons-material/Home';
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import EventNoteIcon from '@mui/icons-material/EventNote';
import AssignmentIcon from '@mui/icons-material/Assignment';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PaymentsIcon from '@mui/icons-material/Payments';
import CollectionsIcon from '@mui/icons-material/Collections';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import ChatIcon from '@mui/icons-material/Chat';
import SchoolIcon from '@mui/icons-material/School';
import InstikitSidebar from '../../components/InstikitSidebar';

const ParentSideBar = () => (
    <InstikitSidebar
        quickItems={[
            { to: "/", icon: <HomeIcon />, text: "Home", match: ["/", "/Parent/dashboard"] },
            { to: "/Parent/leaves", text: "Leave Request", match: ["/Parent/leaves"] },
            { to: "/Parent/serviceRequests", text: "Service Request", match: ["/Parent/serviceRequests"] },
            { to: "/Parent/editRequests", text: "Edit Request", match: ["/Parent/editRequests"] },
        ]}
        groups={[
            {
                title: "Student",
                icon: <SchoolIcon />,
                items: [
                    { to: "/Parent/attendance", text: "Attendance", match: ["/Parent/attendance"] },
                    { to: "/Parent/marks", text: "Marks", match: ["/Parent/marks"] },
                    { to: "/Parent/timetable", text: "Timetable", match: ["/Parent/timetable"] },
                ],
            },
            {
                title: "Exam",
                icon: <AssignmentIcon />,
                items: [{ to: "/Parent/exams", text: "Exam Schedule", match: ["/Parent/exams"] }],
            },
            {
                title: "Fees",
                icon: <PaymentsIcon />,
                items: [{ to: "/Parent/fees", text: "Fees", match: ["/Parent/fees"] }],
            },
            {
                title: "Resource",
                icon: <MenuBookIcon />,
                items: [
                    { to: "/Parent/assignments", text: "Assignment", match: ["/Parent/assignments"] },
                    { to: "/Parent/diary", text: "Student Diary", match: ["/Parent/diary"] },
                    { to: "/Parent/materials", text: "Learning Material", match: ["/Parent/materials"] },
                ],
            },
            {
                title: "Transport",
                icon: <DirectionsBusIcon />,
                items: [{ to: "/Parent/transport", text: "Transport", match: ["/Parent/transport"] }],
            },
            {
                title: "Communication",
                icon: <ChatIcon />,
                items: [
                    { to: "/Parent/notifications", text: "Notifications", match: ["/Parent/notifications"] },
                    { to: "/Parent/chat", text: "Chat", match: ["/Parent/chat"] },
                    { to: "/Parent/discussions", text: "Discussion", match: ["/Parent/discussions"] },
                ],
            },
            {
                title: "Calendar",
                icon: <EventNoteIcon />,
                items: [
                    { to: "/Parent/events", text: "Calendar", match: ["/Parent/events"] },
                    { to: "/Parent/mess", text: "Mess", match: ["/Parent/mess"] },
                    { to: "/Parent/tasks", text: "Tasks", match: ["/Parent/tasks"] },
                ],
            },
            {
                title: "Gallery",
                icon: <CollectionsIcon />,
                items: [{ to: "/Parent/gallery", text: "Gallery", match: ["/Parent/gallery"] }],
            },
        ]}
        userItems={[{ to: "/logout", icon: <ExitToAppIcon />, text: "Logout", match: ["/logout"] }]}
    />
);

export default ParentSideBar;
