import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../../redux/userRelated/userHandle';
import { useNavigate, useParams } from 'react-router-dom';
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import {
  Box, Table, TableBody, TableContainer, TableHead, Typography, Tab, Paper, Container, CircularProgress,
  ToggleButtonGroup, ToggleButton, TablePagination,
} from '@mui/material';
import ViewListIcon from '@mui/icons-material/ViewList';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../../components/attendanceCalculator';
import CustomBarChart from '../../../components/CustomBarChart';
import CustomPieChart from '../../../components/CustomPieChart';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import styled from 'styled-components';

const ViewStudent = () => {
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { userDetails, loading } = useSelector((state) => state.user);

    const studentID = params.id;
    const address = "Student";

    useEffect(() => {
        dispatch(getUserDetails(studentID, address));
    }, [dispatch, studentID]);

    useEffect(() => {
        if (userDetails?.sclassName?._id) {
            dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(userDetails?.attendance || []);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    const subjectData = Object.entries(groupAttendanceBySubject(userDetails?.attendance || [])).map(([subName, { present, sessions }]) => {
        return {
            subject: subName,
            attendancePercentage: calculateSubjectAttendancePercentage(present, sessions),
            totalClasses: sessions,
            attendedClasses: present
        };
    });

    const attendanceList = (userDetails?.attendance || [])
        .map((a, i) => ({
            id: a._id || i,
            dateRaw: a.date,
            date: a.date ? new Date(a.date).toLocaleDateString() : 'N/A',
            subject: a.subName?.subName ?? a.subName ?? 'N/A',
            status: a.status || 'N/A',
        }))
        .sort((x, y) => (new Date(y.dateRaw || 0) - new Date(x.dateRaw || 0)));

    const totalPresent = (userDetails?.attendance || []).filter((a) => a.status === 'Present').length;
    const totalAbsent = (userDetails?.attendance || []).filter((a) => a.status === 'Absent').length;
    const totalSessions = (userDetails?.attendance || []).length;

    const detailsListRows = [
        { label: 'Name', value: userDetails?.name ?? '—' },
        { label: 'Roll Number', value: userDetails?.rollNum ?? '—' },
        { label: 'Class', value: userDetails?.sclassName?.sclassName ?? '—' },
        { label: 'School', value: userDetails?.school?.schoolName ?? '—' },
        { label: 'Overall Attendance', value: `${overallAttendancePercentage}%` },
        { label: 'Total Present', value: String(totalPresent) },
        { label: 'Total Absent', value: String(totalAbsent) },
        { label: 'Sessions Recorded', value: String(totalSessions) },
        { label: 'Exams / Results', value: userDetails?.examResult?.length ? `${userDetails.examResult.length} record(s)` : 'None' },
    ];

    const [value, setValue] = useState('1');
    const [detailsViewMode, setDetailsViewMode] = useState('summary');
    const [attendanceViewMode, setAttendanceViewMode] = useState('chart');
    const [attendancePage, setAttendancePage] = useState(0);
    const [attendanceRowsPerPage, setAttendanceRowsPerPage] = useState(10);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const paginatedAttendance = attendanceList.slice(
        attendancePage * attendanceRowsPerPage,
        attendancePage * attendanceRowsPerPage + attendanceRowsPerPage
    );

    return (
        <StyledContainer>
            {loading ? (
                <LoadingContainer>
                    <CircularProgress size={50} />
                    <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
                        Loading Student Details...
                    </Typography>
                </LoadingContainer>
            ) : (
                <Box sx={{ width: '100%', typography: 'body1' }}>
                    <TabContext value={value}>
                        <StyledTabContainer>
                            <TabList onChange={handleChange} variant="scrollable" scrollButtons="auto">
                                <Tab label="Details" value="1" />
                                <Tab label="Attendance" value="2" />
                                <Tab label="Marks" value="3" />
                            </TabList>
                        </StyledTabContainer>
                        <StyledCard>
                            <Container>
                                <TabPanel value="1">
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                                        <Typography variant="h5" className="gradient-text">
                                            Student Details
                                        </Typography>
                                        <ToggleButtonGroup
                                            value={detailsViewMode}
                                            exclusive
                                            onChange={(e, v) => v != null && setDetailsViewMode(v)}
                                            size="small"
                                            aria-label="details view"
                                        >
                                            <ToggleButton value="summary" aria-label="summary">
                                                <DashboardIcon sx={{ mr: 0.5 }} /> Summary
                                            </ToggleButton>
                                            <ToggleButton value="list" aria-label="list view">
                                                <ViewListIcon sx={{ mr: 0.5 }} /> List view
                                            </ToggleButton>
                                        </ToggleButtonGroup>
                                    </Box>
                                    {detailsViewMode === 'list' ? (
                                        <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1 }}>
                                            <Table size="small">
                                                <TableHead>
                                                    <StyledTableRow>
                                                        <StyledTableCell sx={{ fontWeight: 700, width: '40%' }}>Detail</StyledTableCell>
                                                        <StyledTableCell sx={{ fontWeight: 700 }}>Value</StyledTableCell>
                                                    </StyledTableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {detailsListRows.map((row, idx) => (
                                                        <StyledTableRow key={idx} hover>
                                                            <StyledTableCell>{row.label}</StyledTableCell>
                                                            <StyledTableCell>{row.value}</StyledTableCell>
                                                        </StyledTableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    ) : (
                                        <>
                                            <InfoRow>
                                                <Typography variant="h6">👤 Name:</Typography>
                                                <Typography variant="h6">{userDetails?.name}</Typography>
                                            </InfoRow>
                                            <InfoRow>
                                                <Typography variant="h6">📛 Roll Number:</Typography>
                                                <Typography variant="h6">{userDetails?.rollNum}</Typography>
                                            </InfoRow>
                                            <InfoRow>
                                                <Typography variant="h6">🏫 Class:</Typography>
                                                <Typography variant="h6">{userDetails?.sclassName?.sclassName}</Typography>
                                            </InfoRow>
                                            <InfoRow>
                                                <Typography variant="h6">🏫 School:</Typography>
                                                <Typography variant="h6">{userDetails?.school?.schoolName}</Typography>
                                            </InfoRow>
                                            <InfoRow>
                                                <Typography variant="h6">📊 Overall Attendance:</Typography>
                                                <Typography variant="h6">{overallAttendancePercentage}%</Typography>
                                            </InfoRow>
                                            <InfoRow>
                                                <Typography variant="h6">✅ Present / ❌ Absent:</Typography>
                                                <Typography variant="h6">{totalPresent} / {totalAbsent}</Typography>
                                            </InfoRow>
                                            {userDetails?.attendance?.length > 0 && (
                                                <CustomPieChart data={chartData} />
                                            )}
                                        </>
                                    )}
                                </TabPanel>
                                <TabPanel value="2">
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                                        <Typography variant="h6">Attendance</Typography>
                                        <ToggleButtonGroup
                                            value={attendanceViewMode}
                                            exclusive
                                            onChange={(e, v) => v != null && setAttendanceViewMode(v)}
                                            size="small"
                                            aria-label="attendance view"
                                        >
                                            <ToggleButton value="chart" aria-label="chart">Chart</ToggleButton>
                                            <ToggleButton value="list" aria-label="list">List view</ToggleButton>
                                        </ToggleButtonGroup>
                                    </Box>
                                    {attendanceViewMode === 'list' ? (
                                        <>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                                All attendance records ({attendanceList.length} total), newest first.
                                            </Typography>
                                            <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1 }}>
                                                <Table size="small" stickyHeader>
                                                    <TableHead>
                                                        <StyledTableRow>
                                                            <StyledTableCell sx={{ fontWeight: 700 }}>Date</StyledTableCell>
                                                            <StyledTableCell sx={{ fontWeight: 700 }}>Subject</StyledTableCell>
                                                            <StyledTableCell sx={{ fontWeight: 700 }}>Status</StyledTableCell>
                                                        </StyledTableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {paginatedAttendance.length === 0 ? (
                                                            <StyledTableRow>
                                                                <StyledTableCell colSpan={3} align="center">No attendance records.</StyledTableCell>
                                                            </StyledTableRow>
                                                        ) : (
                                                            paginatedAttendance.map((row) => (
                                                                <StyledTableRow key={row.id} hover>
                                                                    <StyledTableCell>{row.date}</StyledTableCell>
                                                                    <StyledTableCell>{row.subject}</StyledTableCell>
                                                                    <StyledTableCell sx={{ color: row.status === 'Present' ? 'success.main' : 'error.main' }}>
                                                                        {row.status}
                                                                    </StyledTableCell>
                                                                </StyledTableRow>
                                                            ))
                                                        )}
                                                    </TableBody>
                                                </Table>
                                                <TablePagination
                                                    rowsPerPageOptions={[5, 10, 25, 50]}
                                                    component="div"
                                                    count={attendanceList.length}
                                                    rowsPerPage={attendanceRowsPerPage}
                                                    page={attendancePage}
                                                    onPageChange={(e, p) => setAttendancePage(p)}
                                                    onRowsPerPageChange={(e) => {
                                                        setAttendanceRowsPerPage(parseInt(e.target.value, 10));
                                                        setAttendancePage(0);
                                                    }}
                                                />
                                            </TableContainer>
                                        </>
                                    ) : (
                                        <CustomBarChart chartData={subjectData} dataKey="attendancePercentage" />
                                    )}
                                </TabPanel>
                                <TabPanel value="3">
                                    <Typography variant="h6" sx={{ mb: 2 }}>Subject Marks (list view)</Typography>
                                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1 }}>
                                        <Table size="small">
                                            <TableHead>
                                                <StyledTableRow>
                                                    <StyledTableCell sx={{ fontWeight: 700 }}>Exam</StyledTableCell>
                                                    <StyledTableCell sx={{ fontWeight: 700 }}>Subject</StyledTableCell>
                                                    <StyledTableCell sx={{ fontWeight: 700 }}>Marks</StyledTableCell>
                                                </StyledTableRow>
                                            </TableHead>
                                            <TableBody>
                                                {userDetails?.examResult?.length ? (
                                                    userDetails.examResult.map((result, index) => (
                                                        <StyledTableRow key={index} hover>
                                                            <StyledTableCell>{result.exam?.examName ?? '—'}</StyledTableCell>
                                                            <StyledTableCell>{result.subName?.subName ?? result.subName ?? '—'}</StyledTableCell>
                                                            <StyledTableCell>{result.marksObtained ?? '—'}</StyledTableCell>
                                                        </StyledTableRow>
                                                    ))
                                                ) : (
                                                    <StyledTableRow>
                                                        <StyledTableCell colSpan={3} align="center">No exam results.</StyledTableCell>
                                                    </StyledTableRow>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </TabPanel>
                            </Container>
                        </StyledCard>
                    </TabContext>
                </Box>
            )}
        </StyledContainer>
    );
};

export default ViewStudent;

// 🎨 Styled Components for Modern UI
const StyledContainer = styled(Container)`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    padding: 20px;
    background: linear-gradient(135deg, #e3f2fd, #f1f8e9);
`;

const StyledCard = styled(Paper)`
    width: 100%;
    max-width: 900px;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.2);
    background: white;
    transition: all 0.3s ease-in-out;

    &:hover {
        transform: scale(1.02);
        box-shadow: 0px 8px 22px rgba(0, 0, 0, 0.25);
    }
`;

const StyledTabContainer = styled(Box)`
    background: white;
    position: sticky;
    top: 0;
    z-index: 10;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const InfoRow = styled(Box)`
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #ddd;
`;

const LoadingContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 50vh;
`;

