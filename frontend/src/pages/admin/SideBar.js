import HomeIcon from "@mui/icons-material/Home";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import CollectionsIcon from '@mui/icons-material/Collections';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { useSelector } from 'react-redux';
import PaymentsIcon from '@mui/icons-material/Payments';
import EventNoteIcon from '@mui/icons-material/EventNote';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import ChatIcon from '@mui/icons-material/Chat';
import GroupsIcon from '@mui/icons-material/Groups';
import SchoolIcon from '@mui/icons-material/School';
import InstikitSidebar from '../../components/InstikitSidebar';

const SideBar = () => {
    const { currentRole } = useSelector(state => state.user);

    if (currentRole !== "Admin") {
        return (
            <InstikitSidebar
                quickItems={[
                    { to: "/", icon: <HomeIcon />, text: "Home", match: ["/", "/Admin/dashboard"] },
                    { to: "/Admin/Adminregister", icon: <AccountCircleOutlinedIcon />, text: "Create School", match: ["/Admin/Adminregister"] },
                ]}
                userItems={[{ to: "/logout", icon: <ExitToAppIcon />, text: "Logout", match: ["/logout"] }]}
            />
        );
    }

    return (
        <InstikitSidebar
            quickItems={[
                { to: "/", icon: <HomeIcon />, text: "Home", match: ["/", "/Admin/dashboard"] },
                { to: "/Admin/leaves", text: "Leave Request", match: ["/Admin/leaves"] },
                { to: "/Admin/serviceRequests", text: "Service Request", match: ["/Admin/serviceRequests"] },
                { to: "/Admin/attentionStudents", text: "Report", match: ["/Admin/attentionStudents"] },
            ]}
            groups={[
                {
                    title: "Academic",
                    icon: <SchoolIcon />,
                    items: [
                        { to: "/Admin/classes", text: "Classes", match: ["/Admin/classes"] },
                        { to: "/Admin/subjects", text: "Subjects", match: ["/Admin/subjects"] },
                        { to: "/Admin/students", text: "Students", match: ["/Admin/students"] },
                        { to: "/Admin/periods", text: "Academic Period", match: ["/Admin/periods"] },
                        { to: "/Admin/timetable", text: "Timetable", match: ["/Admin/timetable"] },
                    ],
                },
                {
                    title: "Employee",
                    icon: <GroupsIcon />,
                    items: [
                        { to: "/Admin/teachers", text: "Teachers", match: ["/Admin/teachers"] },
                        { to: "/Admin/timesheet", text: "Timesheet", match: ["/Admin/timesheet"] },
                    ],
                },
                {
                    title: "Exam",
                    icon: <AssignmentIcon />,
                    items: [
                        { to: "/Admin/exams", text: "Exams", match: ["/Admin/exams"] },
                        { to: "/Admin/examSchedule", text: "Exam Schedule", match: ["/Admin/examSchedule"] },
                    ],
                },
                {
                    title: "Fees",
                    icon: <PaymentsIcon />,
                    items: [
                        { to: "/Admin/feesHistory", text: "Fees History", match: ["/Admin/feesHistory"] },
                        { to: "/Admin/collectFees", text: "Collect Fees", match: ["/Admin/collectFees"] },
                        { to: "/Admin/feeStatements", text: "Fee Statements", match: ["/Admin/feeStatements"] },
                    ],
                },
                {
                    title: "Resource",
                    icon: <MenuBookIcon />,
                    items: [
                        { to: "/Admin/assignments", text: "Assignment", match: ["/Admin/assignments"] },
                        { to: "/Admin/diary", text: "Student Diary", match: ["/Admin/diary"] },
                        { to: "/Admin/materials", text: "Learning Material", match: ["/Admin/materials"] },
                        { to: "/Admin/lessonPlans", text: "Lesson Plan", match: ["/Admin/lessonPlans"] },
                    ],
                },
                {
                    title: "Transport",
                    icon: <DirectionsBusIcon />,
                    items: [
                        { to: "/Admin/transport", text: "Transport", match: ["/Admin/transport"] },
                        { to: "/Admin/transportAttendance", text: "Transport Attendance", match: ["/Admin/transportAttendance"] },
                    ],
                },
                {
                    title: "Communication",
                    icon: <ChatIcon />,
                    items: [
                        { to: "/Admin/notices", text: "Notices", match: ["/Admin/notices"] },
                        { to: "/Admin/chat", text: "Chat", match: ["/Admin/chat"] },
                        { to: "/Admin/discussions", text: "Discussion", match: ["/Admin/discussions"] },
                        { to: "/Admin/complains", text: "Complains", match: ["/Admin/complains"] },
                        { to: "/Admin/notifications", text: "Notifications", match: ["/Admin/notifications"] },
                    ],
                },
                {
                    title: "Calendar",
                    icon: <EventNoteIcon />,
                    items: [
                        { to: "/Admin/events", text: "Calendar", match: ["/Admin/events"] },
                        { to: "/Admin/tasks", text: "Tasks", match: ["/Admin/tasks"] },
                        { to: "/Admin/mess", text: "Mess", match: ["/Admin/mess"] },
                        { to: "/Admin/editRequests", text: "Edit Request", match: ["/Admin/editRequests"] },
                    ],
                },
                {
                    title: "Gallery",
                    icon: <CollectionsIcon />,
                    items: [
                        { to: "/Admin/ViewGallery", text: "Gallery", match: ["/Admin/ViewGallery"] },
                        { to: "/Admin/parentLogin", text: "Parent Login", match: ["/Admin/parentLogin"] },
                    ],
                },
            ]}
            userItems={[{ to: "/logout", icon: <ExitToAppIcon />, text: "Logout", match: ["/logout"] }]}
        />
    );
}

export default SideBar;
