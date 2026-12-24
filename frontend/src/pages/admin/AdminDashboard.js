import { useState } from 'react';
import {
    CssBaseline,
    Box,
    Divider,
    Toolbar,
} from '@mui/material';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Drawer } from '../../components/styles';
import Logout from '../Logout';
import SideBar from './SideBar';
import AdminProfile from './AdminProfile';
import AdminHomePage from './AdminHomePage';
import { InstikitAppBar, InstikitDrawerHeader, instikitDrawerSx } from '../../components/InstikitDashboardChrome';

// Import all your components
import AddStudent from './studentRelated/AddStudent';
import SeeComplains from './studentRelated/SeeComplains';
import ShowStudents from './studentRelated/ShowStudents';
import StudentAttendance from './studentRelated/StudentAttendance';
import StudentExamMarks from './studentRelated/StudentExamMarks';
import ViewStudent from './studentRelated/ViewStudent';

import AddNotice from './noticeRelated/AddNotice';
import ShowNotices from './noticeRelated/ShowNotices';
import FeesHistory from '../../components/FeesHistory';
import CollectFees from './feesRelated/CollectFees';
import FeeStatements from './feesRelated/FeeStatements';
import AttentionStudents from './studentRelated/AttentionStudents';

import ShowSubjects from './subjectRelated/ShowSubjects';
import SubjectForm from './subjectRelated/SubjectForm';
import ViewSubject from './subjectRelated/ViewSubject';

import AddTeacher from './teacherRelated/AddTeacher';
import AddClassToTeacher from './teacherRelated/AddClassToTeacher';
import ChooseClass from './teacherRelated/ChooseClass';
import ChooseSubject from './teacherRelated/ChooseSubject';
import ShowTeachers from './teacherRelated/ShowTeachers';
import TeacherDetails from './teacherRelated/TeacherDetails';

import AddClass from './classRelated/AddClass';
import ClassDetails from './classRelated/ClassDetails';
import ShowClasses from './classRelated/ShowClasses';

import UploadGallery from '../../components/AddGallery';
import ViewGalleryImage from '../../components/ViewGalleryImage';

import ShowExams from './examRelated/ShowExams';
import AddExam from './examRelated/AddExam';
import SchoolModulePage from '../shared/SchoolModulePage';
import ExamSchedulePage from '../shared/ExamSchedulePage';
import NotificationsPage from '../shared/NotificationsPage';
import ParentLoginSetup from './ParentLoginSetup';

const AdminDashboard = () => {
    const [open, setOpen] = useState(true);

    const toggleDrawer = () => {
        setOpen(!open);
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F7F7F8' }}>
            <CssBaseline />
            <InstikitAppBar open={open} onToggle={toggleDrawer} />

            <Drawer variant="permanent" open={open} sx={instikitDrawerSx}>
                <InstikitDrawerHeader open={open} onToggle={toggleDrawer} />
                <Divider />
                <Box sx={{ overflow: 'auto', flex: 1, backgroundColor: '#fff' }}>
                    <SideBar />
                </Box>
            </Drawer>

            <Box component="main" sx={{
                flexGrow: 1,
                p: { xs: 2, sm: 3, md: 3 },
                backgroundColor: '#F7F7F8',
                minHeight: '100vh',
                overflow: 'auto',
            }}>
                <Toolbar />
                <Routes>
                    <Route path="/" element={<AdminHomePage />} />
                    <Route path='*' element={<Navigate to="/" />} />
                    <Route path="/Admin/dashboard" element={<AdminHomePage />} />
                    <Route path="/Admin/profile" element={<AdminProfile />} />
                    <Route path="/Admin/complains" element={<SeeComplains />} />
                    <Route path="/Admin/feesHistory" element={<FeesHistory />} />
                    <Route path="/Admin/collectFees" element={<CollectFees />} />
                    <Route path="/Admin/feeStatements" element={<FeeStatements />} />
                    <Route path="/Admin/attentionStudents" element={<AttentionStudents />} />

                    {/* Notice */}
                    <Route path="/Admin/addnotice" element={<AddNotice />} />
                    <Route path="/Admin/notices" element={<ShowNotices />} />
                    <Route path="/Admin/exams" element={<ShowExams />} />
                    <Route path="/Admin/addExam" element={<AddExam />} />

                    {/* Gallery */}
                    <Route path="/Admin/AddGallery" element={<UploadGallery />} />
                    <Route path="/Admin/ViewGallery" element={<ViewGalleryImage address="galleries"/>} />

                    {/* Subject */}
                    <Route path="/Admin/subjects" element={<ShowSubjects />} />
                    <Route path="/Admin/subjects/subject/:classID/:subjectID" element={<ViewSubject />} />
                    <Route path="/Admin/subjects/chooseclass" element={<ChooseClass situation="Subject" />} />
                    <Route path="/Admin/addsubject/:id" element={<SubjectForm />} />
                    <Route path="/Admin/class/subject/:classID/:subjectID" element={<ViewSubject />} />
                    <Route path="/Admin/subject/student/attendance/:studentID/:subjectID" element={<StudentAttendance situation="Subject" />} />
                    <Route path="/Admin/subject/student/marks/:studentID/:subjectID" element={<StudentExamMarks situation="Subject" />} />

                    {/* Class */}
                    <Route path="/Admin/addclass" element={<AddClass />} />
                    <Route path="/Admin/classes" element={<ShowClasses />} />
                    <Route path="/Admin/classes/class/:id" element={<ClassDetails />} />
                    <Route path="/Admin/class/addstudents/:id" element={<AddStudent situation="Class" />} />

                    {/* Student */}
                    <Route path="/Admin/addstudents" element={<AddStudent situation="Student" />} />
                    <Route path="/Admin/students" element={<ShowStudents />} />
                    <Route path="/Admin/students/student/:id" element={<ViewStudent />} />
                    <Route path="/Admin/students/student/attendance/:id" element={<StudentAttendance situation="Student" />} />
                    <Route path="/Admin/students/student/marks/:id" element={<StudentExamMarks situation="Student" />} />

                    {/* Teacher */}
                    <Route path="/Admin/teachers" element={<ShowTeachers />} />
                    <Route path="/Admin/teachers/teacher/:id" element={<TeacherDetails />} />
                    <Route path="/Admin/teachers/chooseclass" element={<ChooseClass situation="Teacher" />} />
                    <Route path="/Admin/teachers/choosesubject/:id" element={<ChooseSubject situation="Norm" />} />
                    <Route path="/Admin/teachers/choosesubject/:classID/:teacherID" element={<ChooseSubject situation="Teacher" />} />
                    <Route path="/Admin/teachers/addteacher/:id" element={<AddTeacher />} />
                    <Route path="/Admin/teachers/addclass/:teacherId" element={<AddClassToTeacher />} />

                    <Route path="/Admin/periods" element={<SchoolModulePage moduleKey="periods" />} />
                    <Route path="/Admin/leaves" element={<SchoolModulePage moduleKey="leaves" />} />
                    <Route path="/Admin/serviceRequests" element={<SchoolModulePage moduleKey="serviceRequests" />} />
                    <Route path="/Admin/assignments" element={<SchoolModulePage moduleKey="assignments" />} />
                    <Route path="/Admin/diary" element={<SchoolModulePage moduleKey="diary" />} />
                    <Route path="/Admin/materials" element={<SchoolModulePage moduleKey="materials" />} />
                    <Route path="/Admin/lessonPlans" element={<SchoolModulePage moduleKey="lessonPlans" />} />
                    <Route path="/Admin/timetable" element={<SchoolModulePage moduleKey="timetable" />} />
                    <Route path="/Admin/events" element={<SchoolModulePage moduleKey="events" />} />
                    <Route path="/Admin/tasks" element={<SchoolModulePage moduleKey="tasks" />} />
                    <Route path="/Admin/timesheet" element={<SchoolModulePage moduleKey="timesheet" />} />
                    <Route path="/Admin/transport" element={<SchoolModulePage moduleKey="transport" />} />
                    <Route path="/Admin/transportAttendance" element={<SchoolModulePage moduleKey="transportAttendance" />} />
                    <Route path="/Admin/chat" element={<SchoolModulePage moduleKey="chat" />} />
                    <Route path="/Admin/discussions" element={<SchoolModulePage moduleKey="discussions" />} />
                    <Route path="/Admin/mess" element={<SchoolModulePage moduleKey="mess" />} />
                    <Route path="/Admin/editRequests" element={<SchoolModulePage moduleKey="editRequests" />} />
                    <Route path="/Admin/examSchedule" element={<ExamSchedulePage />} />
                    <Route path="/Admin/notifications" element={<NotificationsPage />} />
                    <Route path="/Admin/parentLogin" element={<ParentLoginSetup />} />

                    <Route path="/logout" element={<Logout />} />
                </Routes>
            </Box>
        </Box>
    );
};

export default AdminDashboard;
