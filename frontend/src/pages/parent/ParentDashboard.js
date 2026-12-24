import { useState } from 'react';
import { CssBaseline, Box, Toolbar } from '@mui/material';
import { Navigate, Route, Routes } from 'react-router-dom';
import ParentSideBar from './ParentSideBar';
import ParentHomePage from './ParentHomePage';
import SchoolModulePage from '../shared/SchoolModulePage';
import ExamSchedulePage from '../shared/ExamSchedulePage';
import NotificationsPage from '../shared/NotificationsPage';
import { ParentAttendancePage, ParentMarksPage, ParentFeesPage } from './ParentChildPages';
import Logout from '../Logout';
import ViewGalleryImage from '../../components/ViewGalleryImage';
import { Drawer } from '../../components/styles';
import styled from 'styled-components';
import { InstikitAppBar, InstikitDrawerHeader, instikitDrawerSx } from '../../components/InstikitDashboardChrome';

const ParentDashboard = () => {
    const [open, setOpen] = useState(true);
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <CssBaseline />
            <InstikitAppBar open={open} onToggle={() => setOpen(!open)} />
            <StyledDrawer variant="permanent" open={open} sx={instikitDrawerSx}>
                <InstikitDrawerHeader open={open} onToggle={() => setOpen(!open)} />
                <ParentSideBar />
            </StyledDrawer>
            <MainContent>
                <Toolbar />
                <Routes>
                    <Route path="/" element={<ParentHomePage />} />
                    <Route path="/Parent/dashboard" element={<ParentHomePage />} />
                    <Route path="/Parent/attendance" element={<ParentAttendancePage />} />
                    <Route path="/Parent/marks" element={<ParentMarksPage />} />
                    <Route path="/Parent/exams" element={<ExamSchedulePage />} />
                    <Route path="/Parent/notifications" element={<NotificationsPage />} />
                    <Route path="/Parent/leaves" element={<SchoolModulePage moduleKey="leaves" />} />
                    <Route path="/Parent/serviceRequests" element={<SchoolModulePage moduleKey="serviceRequests" />} />
                    <Route path="/Parent/editRequests" element={<SchoolModulePage moduleKey="editRequests" />} />
                    <Route path="/Parent/assignments" element={<SchoolModulePage moduleKey="assignments" />} />
                    <Route path="/Parent/diary" element={<SchoolModulePage moduleKey="diary" />} />
                    <Route path="/Parent/materials" element={<SchoolModulePage moduleKey="materials" />} />
                    <Route path="/Parent/timetable" element={<SchoolModulePage moduleKey="timetable" />} />
                    <Route path="/Parent/events" element={<SchoolModulePage moduleKey="events" />} />
                    <Route path="/Parent/mess" element={<SchoolModulePage moduleKey="mess" />} />
                    <Route path="/Parent/tasks" element={<SchoolModulePage moduleKey="tasks" />} />
                    <Route path="/Parent/transport" element={<SchoolModulePage moduleKey="transport" />} />
                    <Route path="/Parent/chat" element={<SchoolModulePage moduleKey="chat" />} />
                    <Route path="/Parent/discussions" element={<SchoolModulePage moduleKey="discussions" />} />
                    <Route path="/Parent/fees" element={<ParentFeesPage />} />
                    <Route path="/Parent/gallery" element={<ViewGalleryImage address="galleries" />} />
                    <Route path="/logout" element={<Logout />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </MainContent>
        </Box>
    );
};

export default ParentDashboard;

const StyledDrawer = styled(Drawer)`
    ${({ open }) => (!open ? `width: 70px;` : `width: 280px;`)}
`;
const MainContent = styled(Box)`
    flex-grow: 1;
    padding: 20px;
    background: #F7F7F8;
`;
