import { useSelector } from 'react-redux';
import HomeIcon from '@mui/icons-material/Home';
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import CollectionsIcon from '@mui/icons-material/Collections';
import EventNoteIcon from '@mui/icons-material/EventNote';
import AssignmentIcon from '@mui/icons-material/Assignment';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ChatIcon from '@mui/icons-material/Chat';
import GroupsIcon from '@mui/icons-material/Groups';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import InstikitSidebar from '../../components/InstikitSidebar';

const TeacherSideBar = () => {
    const { currentUser } = useSelector((state) => state.user);

    const primaryClass = currentUser?.teachSclass;
    const extraClasses = Array.isArray(currentUser?.teachSclasses) ? currentUser.teachSclasses : [];
    const allClasses = primaryClass
        ? [primaryClass, ...extraClasses.filter((c) => c && (c._id || c) !== (primaryClass._id || primaryClass))]
        : extraClasses;
    const getClassId = (c) => (c && (c._id || c));
    const getClassName = (c) => (c && (typeof c === 'object' && c.sclassName ? c.sclassName : String(c))) || 'Class';

    const classItems = allClasses.length > 0
        ? allClasses.map((cls) => {
            const classId = getClassId(cls);
            const name = getClassName(cls);
            const to = classId ? `/Teacher/class/${classId}` : '/Teacher/class';
            return { to, text: `Class ${name}`, match: [to] };
        })
        : [{ to: "/Teacher/class", text: "Class", match: ["/Teacher/class"] }];

    return (
        <InstikitSidebar
            quickItems={[
                { to: "/", icon: <HomeIcon />, text: "Home", match: ["/", "/Teacher/dashboard"] },
                { to: "/Teacher/leaves", text: "Leave Request", match: ["/Teacher/leaves"] },
            ]}
            groups={[
                {
                    title: "Student",
                    icon: <ClassOutlinedIcon />,
                    items: classItems,
                },
                {
                    title: "Employee",
                    icon: <GroupsIcon />,
                    items: [
                        { to: "/Teacher/timesheet", text: "Timesheet", match: ["/Teacher/timesheet"] },
                    ],
                },
                {
                    title: "Exam",
                    icon: <AssignmentIcon />,
                    items: [{ to: "/Teacher/exams", text: "Exam Schedule", match: ["/Teacher/exams"] }],
                },
                {
                    title: "Resource",
                    icon: <MenuBookIcon />,
                    items: [
                        { to: "/Teacher/assignments", text: "Assignment", match: ["/Teacher/assignments"] },
                        { to: "/Teacher/diary", text: "Student Diary", match: ["/Teacher/diary"] },
                        { to: "/Teacher/materials", text: "Learning Material", match: ["/Teacher/materials"] },
                        { to: "/Teacher/lessonPlans", text: "Lesson Plan", match: ["/Teacher/lessonPlans"] },
                        { to: "/Teacher/timetable", text: "Timetable", match: ["/Teacher/timetable"] },
                    ],
                },
                {
                    title: "Transport",
                    icon: <DirectionsBusIcon />,
                    items: [{ to: "/Teacher/transportAttendance", text: "Transport Attendance", match: ["/Teacher/transportAttendance"] }],
                },
                {
                    title: "Communication",
                    icon: <ChatIcon />,
                    items: [
                        { to: "/Teacher/notices", text: "Notices", match: ["/Teacher/notices"] },
                        { to: "/Teacher/notifications", text: "Notifications", match: ["/Teacher/notifications"] },
                        { to: "/Teacher/chat", text: "Chat", match: ["/Teacher/chat"] },
                        { to: "/Teacher/discussions", text: "Discussion", match: ["/Teacher/discussions"] },
                    ],
                },
                {
                    title: "Calendar",
                    icon: <EventNoteIcon />,
                    items: [
                        { to: "/Teacher/events", text: "Calendar", match: ["/Teacher/events"] },
                        { to: "/Teacher/tasks", text: "Tasks", match: ["/Teacher/tasks"] },
                        { to: "/Teacher/mess", text: "Mess", match: ["/Teacher/mess"] },
                    ],
                },
                {
                    title: "Gallery",
                    icon: <CollectionsIcon />,
                    items: [{ to: "/Teacher/ViewGallery", text: "Gallery", match: ["/Teacher/ViewGallery"] }],
                },
            ]}
            userItems={[
                { to: "/Teacher/profile", icon: <AccountCircleOutlinedIcon />, text: "Profile", match: ["/Teacher/profile"] },
                { to: "/logout", icon: <ExitToAppIcon />, text: "Logout", match: ["/logout"] },
            ]}
        />
    );
};

export default TeacherSideBar;
