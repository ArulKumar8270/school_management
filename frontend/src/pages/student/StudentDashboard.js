import { useState } from 'react';
import {
    CssBaseline,
    Box,
    Toolbar,
    Divider,
} from '@mui/material';
import StudentSideBar from './StudentSideBar';
import { Navigate, Route, Routes } from 'react-router-dom';
import StudentHomePage from './StudentHomePage';
import StudentProfile from './StudentProfile';
import StudentSubjects from './StudentSubjects';
import ViewStdAttendance from './ViewStdAttendance';
import StudentComplain from './StudentComplain';
import NoticesComponets from './NoticesComponets'
import FeesCollection from './FeesCollection'
import FeesHistory from './FeesHistory'
import Logout from '../Logout';
import ViewGalleryImage from '../../components/ViewGalleryImage';
import SchoolModulePage from '../shared/SchoolModulePage';
import ExamSchedulePage from '../shared/ExamSchedulePage';
import NotificationsPage from '../shared/NotificationsPage';
import { Drawer } from '../../components/styles';
import styled from 'styled-components';
import { InstikitAppBar, InstikitDrawerHeader, instikitDrawerSx } from '../../components/InstikitDashboardChrome';

const StudentDashboard = () => {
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
                <StudentSideBar />
            </StyledDrawer>
            <MainContent>
                <Toolbar />
                <Routes>
                    <Route path="/" element={<StudentHomePage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                    <Route path="/Student/dashboard" element={<StudentHomePage />} />
                    <Route path="/Student/profile" element={<StudentProfile />} />
                    <Route path="/Student/subjects" element={<StudentSubjects />} />
                    <Route path="/Student/attendance" element={<ViewStdAttendance />} />
                    <Route path="/Student/complain" element={<StudentComplain />} />
                    <Route path="/Student/notices" element={<NoticesComponets />} />
                    <Route path="/Student/feesCollection" element={<FeesCollection />} />
                    <Route path="/Student/viewFeesDetails" element={<FeesHistory />} />
                    <Route path="/Student/ViewGallery" element={<ViewGalleryImage address = "galleries"/>} />
                    <Route path="/Student/leaves" element={<SchoolModulePage moduleKey="leaves" />} />
                    <Route path="/Student/serviceRequests" element={<SchoolModulePage moduleKey="serviceRequests" />} />
                    <Route path="/Student/assignments" element={<SchoolModulePage moduleKey="assignments" />} />
                    <Route path="/Student/diary" element={<SchoolModulePage moduleKey="diary" />} />
                    <Route path="/Student/materials" element={<SchoolModulePage moduleKey="materials" />} />
                    <Route path="/Student/timetable" element={<SchoolModulePage moduleKey="timetable" />} />
                    <Route path="/Student/events" element={<SchoolModulePage moduleKey="events" />} />
                    <Route path="/Student/tasks" element={<SchoolModulePage moduleKey="tasks" />} />
                    <Route path="/Student/transport" element={<SchoolModulePage moduleKey="transport" />} />
                    <Route path="/Student/chat" element={<SchoolModulePage moduleKey="chat" />} />
                    <Route path="/Student/discussions" element={<SchoolModulePage moduleKey="discussions" />} />
                    <Route path="/Student/mess" element={<SchoolModulePage moduleKey="mess" />} />
                    <Route path="/Student/editRequests" element={<SchoolModulePage moduleKey="editRequests" />} />
                    <Route path="/Student/exams" element={<ExamSchedulePage />} />
                    <Route path="/Student/notifications" element={<NotificationsPage />} />
                    <Route path="/logout" element={<Logout />} />
                </Routes>
            </MainContent>
        </DashboardContainer>
    );
};

export default StudentDashboard;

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
