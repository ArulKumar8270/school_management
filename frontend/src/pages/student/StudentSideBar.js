import HomeIcon from '@mui/icons-material/Home';
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AssignmentIcon from '@mui/icons-material/Assignment';
import PaymentsIcon from '@mui/icons-material/Payments';
import CollectionsIcon from '@mui/icons-material/Collections';
import EventNoteIcon from '@mui/icons-material/EventNote';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import ChatIcon from '@mui/icons-material/Chat';
import SchoolIcon from '@mui/icons-material/School';
import InstikitSidebar from '../../components/InstikitSidebar';

const StudentSideBar = () => (
    <InstikitSidebar
        quickItems={[
            { to: "/", icon: <HomeIcon />, text: "Home", match: ["/", "/Student/dashboard"] },
            { to: "/Student/leaves", text: "Leave Request", match: ["/Student/leaves"] },
            { to: "/Student/serviceRequests", text: "Service Request", match: ["/Student/serviceRequests"] },
            { to: "/Student/editRequests", text: "Edit Request", match: ["/Student/editRequests"] },
        ]}
        groups={[
            {
                title: "Student",
                icon: <SchoolIcon />,
                items: [
                    { to: "/Student/subjects", text: "Subjects", match: ["/Student/subjects"] },
                    { to: "/Student/attendance", text: "Attendance", match: ["/Student/attendance"] },
                    { to: "/Student/timetable", text: "Timetable", match: ["/Student/timetable"] },
                    { to: "/Student/complain", text: "Complain", match: ["/Student/complain"] },
                ],
            },
            {
                title: "Exam",
                icon: <AssignmentIcon />,
                items: [
                    { to: "/Student/exams", text: "Exam Schedule", match: ["/Student/exams"] },
                ],
            },
            {
                title: "Fees",
                icon: <PaymentsIcon />,
                items: [
                    { to: "/Student/feesCollection", text: "Fees Collection", match: ["/Student/feesCollection"] },
                    { to: "/Student/viewFeesDetails", text: "Fees History", match: ["/Student/viewFeesDetails"] },
                ],
            },
            {
                title: "Resource",
                icon: <MenuBookIcon />,
                items: [
                    { to: "/Student/assignments", text: "Assignment", match: ["/Student/assignments"] },
                    { to: "/Student/diary", text: "Student Diary", match: ["/Student/diary"] },
                    { to: "/Student/materials", text: "Learning Material", match: ["/Student/materials"] },
                ],
            },
            {
                title: "Transport",
                icon: <DirectionsBusIcon />,
                items: [
                    { to: "/Student/transport", text: "Transport", match: ["/Student/transport"] },
                ],
            },
            {
                title: "Communication",
                icon: <ChatIcon />,
                items: [
                    { to: "/Student/notices", text: "Notices", match: ["/Student/notices"] },
                    { to: "/Student/notifications", text: "Notifications", match: ["/Student/notifications"] },
                    { to: "/Student/chat", text: "Chat", match: ["/Student/chat"] },
                    { to: "/Student/discussions", text: "Discussion", match: ["/Student/discussions"] },
                ],
            },
            {
                title: "Calendar",
                icon: <EventNoteIcon />,
                items: [
                    { to: "/Student/events", text: "Calendar", match: ["/Student/events"] },
                    { to: "/Student/tasks", text: "Tasks", match: ["/Student/tasks"] },
                    { to: "/Student/mess", text: "Mess", match: ["/Student/mess"] },
                ],
            },
            {
                title: "Gallery",
                icon: <CollectionsIcon />,
                items: [
                    { to: "/Student/ViewGallery", text: "Gallery", match: ["/Student/ViewGallery"] },
                ],
            },
        ]}
        userItems={[
            { to: "/Student/profile", icon: <AccountCircleOutlinedIcon />, text: "Profile", match: ["/Student/profile"] },
            { to: "/logout", icon: <ExitToAppIcon />, text: "Logout", match: ["/logout"] },
        ]}
    />
);

export default StudentSideBar;
