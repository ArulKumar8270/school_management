import { useState } from 'react';
import {
    CssBaseline,
    Box,
    Toolbar,
    Divider,
} from '@mui/material';
import TeacherSideBar from './TeacherSideBar';
import { Navigate, Route, Routes } from 'react-router-dom';
import Logout from '../Logout';
import { Drawer } from '../../components/styles';
import { InstikitAppBar, InstikitDrawerHeader, instikitDrawerSx } from '../../components/InstikitDashboardChrome';
import StudentAttendance from '../admin/studentRelated/StudentAttendance';
import TeacherClassDetails from './TeacherClassDetails';
import TeacherComplain from './TeacherComplain';
import TeacherHomePage from './TeacherHomePage';
import TeacherProfile from './TeacherProfile';
import TeacherViewStudent from './TeacherViewStudent';
import NoticesComponents from './NoticesComponents'
import StudentExamMarks from '../admin/studentRelated/StudentExamMarks';
import UploadGallery from '../../components/AddGallery'
import ViewGalleryImage from '../../components/ViewGalleryImage'
import SchoolModulePage from '../shared/SchoolModulePage';
import ExamSchedulePage from '../shared/ExamSchedulePage';
import NotificationsPage from '../shared/NotificationsPage';

import styled from 'styled-components';

const TeacherDashboard = () => {
    const [open, setOpen] = useState(true);
    const toggleDrawer = () => {
        setOpen(!open);
    };

    return (
        <DashboardContainer>
            <CssBaseline />
            <InstikitAppBar open={open} onToggle={toggleDrawer} />
            <StyledDrawer variant="permanent" open={open} sx={instikitDrawerSx}>
                <InstikitDrawerHeader open={open} onToggle={toggleDrawer} />
                <Divider />
                <TeacherSideBar />
            </StyledDrawer>
            <MainContent>
                <Toolbar />
                <Routes>
                    <Route path="/" element={<TeacherHomePage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                    <Route path="/Teacher/AddGallery" element={<UploadGallery />} />
                    <Route path="/Teacher/ViewGallery" element={<ViewGalleryImage address = "galleries"/>} />
                    <Route path="/Teacher/dashboard" element={<TeacherHomePage />} />
                    <Route path="/Teacher/profile" element={<TeacherProfile />} />
                    {/* <Route path="/Teacher/complain" element={<TeacherComplain />} /> */}
                    <Route path="/Teacher/notices" element={<NoticesComponents />} />
                    <Route path="/Teacher/class/student/attendance/:studentID/:subjectID" element={<StudentAttendance situation="Subject" />} />
                    <Route path="/Teacher/class/student/marks/:studentID/:subjectID" element={<StudentExamMarks situation="Subject" />} />
                    <Route path="/Teacher/class/student/:id" element={<TeacherViewStudent />} />
                    <Route path="/Teacher/class/:classId" element={<TeacherClassDetails />} />
                    <Route path="/Teacher/class" element={<TeacherClassDetails />} />
                    <Route path="/Teacher/leaves" element={<SchoolModulePage moduleKey="leaves" />} />
                    <Route path="/Teacher/assignments" element={<SchoolModulePage moduleKey="assignments" />} />
                    <Route path="/Teacher/diary" element={<SchoolModulePage moduleKey="diary" />} />
                    <Route path="/Teacher/materials" element={<SchoolModulePage moduleKey="materials" />} />
                    <Route path="/Teacher/lessonPlans" element={<SchoolModulePage moduleKey="lessonPlans" />} />
                    <Route path="/Teacher/timetable" element={<SchoolModulePage moduleKey="timetable" />} />
                    <Route path="/Teacher/events" element={<SchoolModulePage moduleKey="events" />} />
                    <Route path="/Teacher/timesheet" element={<SchoolModulePage moduleKey="timesheet" />} />
                    <Route path="/Teacher/tasks" element={<SchoolModulePage moduleKey="tasks" />} />
                    <Route path="/Teacher/chat" element={<SchoolModulePage moduleKey="chat" />} />
                    <Route path="/Teacher/discussions" element={<SchoolModulePage moduleKey="discussions" />} />
                    <Route path="/Teacher/transportAttendance" element={<SchoolModulePage moduleKey="transportAttendance" />} />
                    <Route path="/Teacher/mess" element={<SchoolModulePage moduleKey="mess" />} />
                    <Route path="/Teacher/exams" element={<ExamSchedulePage />} />
                    <Route path="/Teacher/notifications" element={<NotificationsPage />} />
                    <Route path="/logout" element={<Logout />} />
                </Routes>
            </MainContent>
        </DashboardContainer>
    );
};

export default TeacherDashboard;

// 🎨 Styled Components for Enhanced UI
const DashboardContainer = styled(Box)`
    display: flex;
    height: 100vh;
`;

const StyledDrawer = styled(Drawer)`
    transition: width 0.3s ease-in-out;
    ${({ open }) => (!open ? `width: 70px;` : `width: 280px;`)}
    overflow-x: hidden;
`;

const MainContent = styled(Box)`
    background: #F7F7F8;
    flex-grow: 1;
    padding: 20px;
`;
