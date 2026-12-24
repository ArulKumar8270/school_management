import { Container, Grid, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Checkbox, Button, CircularProgress, Box, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import styled from 'styled-components';
import StudentsIcon from "../../assets/img1.png";
import LessonsIcon from "../../assets/subjects.svg";
import TestsIcon from "../../assets/assignment.svg";
import TimeIcon from "../../assets/time.svg";
import { getClassStudents, getSubjectDetails } from '../../redux/sclassRelated/sclassHandle';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import Popup from '../../components/Popup';
import { updateStudentFields, getAllStudentsattendanceByDate } from '../../redux/studentRelated/studentHandle'; // Import getAllStudentsattendanceByDate
import DashboardSummary from '../shared/DashboardSummary';
import FeatureCatalog from '../../components/FeatureCatalog';
import { TEACHER_FEATURE_GROUPS } from '../../config/featureCatalog';

const TeacherHomePage = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);
    const { subjectDetails, sclassStudents } = useSelector((state) => state.sclass);
    // Access studentAttendanceList and studentLoading from the student slice
    const { studentAttendanceList, loading: studentLoading } = useSelector((state) => state.student);

    const subjectID = currentUser.teachSubject?._id;
    // Merge teachSclass (primary) + teachSclasses so all assigned classes show (same as sidebar)
    const primaryClass = currentUser?.teachSclass;
    const extraClasses = Array.isArray(currentUser?.teachSclasses) ? currentUser.teachSclasses : [];
    const teacherClasses = primaryClass
        ? [primaryClass, ...extraClasses.filter((c) => c && (c._id || c) !== (primaryClass._id || primaryClass))]
        : extraClasses;
    const getClassId = (c) => (c && (c._id || c));
    const [selectedClassId, setSelectedClassId] = useState(getClassId(teacherClasses[0]) ?? '');
    const classID = selectedClassId || currentUser.teachSclass?._id;

    // Ensure studentAttendanceList and sclassStudents are always arrays
    const safeStudentAttendanceList = Array.isArray(studentAttendanceList) ? studentAttendanceList : [];
    const safeSclassStudents = Array.isArray(sclassStudents) ? sclassStudents : [];

    const [attendance, setAttendance] = useState([]);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false); // Local loader state for submission

    // Get today's date for display and API calls
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    const todayDateString = today.toISOString().split('T')[0]; // YYYY-MM-DD for API

    useEffect(() => {
        dispatch(getSubjectDetails(subjectID, "Subject"));
        if (classID) dispatch(getClassStudents(classID));
    }, [dispatch, subjectID, classID]);

    // Sync selected class when teacher classes load
    useEffect(() => {
        if (teacherClasses.length > 0 && !selectedClassId) {
            const firstId = getClassId(teacherClasses[0]);
            if (firstId) setSelectedClassId(firstId);
        }
    }, [teacherClasses.length]);

    // Effect to fetch today's attendance details
    useEffect(() => {
        if (subjectID) {
            dispatch(getAllStudentsattendanceByDate(todayDateString, subjectID));
        }
    }, [dispatch, subjectID, todayDateString]); // Re-fetch if subject or date string changes


    // Initialize attendance state when sclassStudents data or fetched attendance data is loaded
    useEffect(() => {
        if (safeSclassStudents && safeSclassStudents.length > 0) {
            const initialAttendance = safeSclassStudents.map(student => {
                // Find the student in the fetched attendance list
                const studentDataInFetchedList = safeStudentAttendanceList.find(
                    (fetchedStudent) => fetchedStudent?._id === student?._id
                );

                let existingRecord = null;
                if (studentDataInFetchedList && Array.isArray(studentDataInFetchedList.attendance)) {
                    // Look for the specific attendance record for today's date and this subject
                    existingRecord = studentDataInFetchedList.attendance.find(
                        (att) => att?.subName === subjectID && att?.date?.split('T')[0] === todayDateString
                    );
                }

                return {
                    studentId: student?._id || '',
                    name: student?.name || 'N/A',
                    rollNum: student?.rollNum || 'N/A',
                    isPresent: existingRecord ? (existingRecord?.status === 'Present') : true, // Default to present if no record
                };
            });
            setAttendance(initialAttendance);
        } else {
            setAttendance([]); // Clear attendance if no students
        }
    }, [safeSclassStudents, safeStudentAttendanceList, todayDateString, subjectID]); // Added subjectID to dependencies

    const handleAttendanceChange = (studentId, isPresent) => {
        setAttendance(prevAttendance =>
            prevAttendance.map(student =>
                student.studentId === studentId ? { ...student, isPresent } : student
            )
        );
    };

    const handleSubmitAttendance = async () => { // Made async
        setLoader(true); // Start loading
        const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format

        const attendancePromises = attendance.map(student => {
            const fields = {
                subName: subjectID, // Assuming subName expects subject ID
                status: student.isPresent ? "Present" : "Absent",
                date: today,
            };
            // Dispatch updateStudentFields for each student
            return dispatch(updateStudentFields(student.studentId, fields, "StudentAttendance"));
        });

        try {
            await Promise.all(attendancePromises); // Wait for all dispatches to complete
            setMessage("✅ Attendance submitted successfully!");
            setShowPopup(true);
        } catch (error) {
            setMessage(`⚠️ Error submitting attendance: ${error.message || 'Unknown error'}`);
            setShowPopup(true);
        } finally {
            setLoader(false); // End loading
        }
    };

    // Removed: Handle response from attendance submission (now handled directly in handleSubmitAttendance)
    // useEffect(() => {
    //     if (teacherResponse === 'attendanceSubmitted') {
    //         setMessage("✅ Attendance submitted successfully!");
    //         setShowPopup(true);
    //     } else if (teacherError) {
    //         setMessage(`⚠️ Error: ${teacherError}`);
    //         setShowPopup(true);
    //     } else if (teacherResponse) { // For other potential responses from getFailed
    //         setMessage(`ℹ️ ${teacherResponse}`);
    //         setShowPopup(true);
    //     }
    // }, [teacherResponse, teacherError, dispatch]);

    const numberOfStudents = safeSclassStudents.length;
    const numberOfSessions = subjectDetails?.sessions || 0;

    return (
        <StyledContainer maxWidth="lg">
            <DashboardSummary />
            <Box sx={{ mb: 3 }}>
                <FeatureCatalog
                    groups={TEACHER_FEATURE_GROUPS}
                    title="All Features"
                    subtitle="Open any teacher function from this list."
                />
            </Box>
            <Grid container spacing={2}>
                {/* Class Students & Total Lessons Stats */}
                {/* <Grid item xs={12} md={6} lg={3}>
                    <StatCard>
                        <StatIcon src={StudentsIcon} alt="Students" />
                        <StatTitle>Class Students</StatTitle>
                        <StatData start={0} end={numberOfStudents} duration={2.5} />
                    </StatCard>
                    <StatCard>
                        <StatIcon src={LessonsIcon} alt="Lessons" />
                        <StatTitle>Total Lessons</StatTitle>
                        <StatData start={0} end={numberOfSessions} duration={5} />
                    </StatCard>
                </Grid> */}

                {/* Attendance Section */}
                <Grid item xs={12} md={6} lg={12}>
                    <AttendanceCard>
                        {teacherClasses.length > 1 && (
                            <FormControl size="small" sx={{ minWidth: 180, mb: 2 }}>
                                <InputLabel>Class</InputLabel>
                                <Select
                                    value={selectedClassId}
                                    onChange={(e) => setSelectedClassId(e.target.value)}
                                    label="Class"
                                >
                                    {teacherClasses.map((c) => (
                                        <MenuItem key={getClassId(c)} value={getClassId(c)}>
                                            {c?.sclassName ?? c}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        )}
                        <Typography variant="h5" gutterBottom align="center">
                            Total Students : <span style={{ color: "blue" }}>{(numberOfStudents)}</span> Daily Attendance <span style={{ color: "blue" }}>({formattedDate})</span>
                        </Typography>
                        <TableContainer component={Paper} elevation={1} sx={{ maxHeight: 400, overflow: 'auto' }}>
                            <Table stickyHeader aria-label="attendance table">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Name</TableCell>
                                        <TableCell align="right">Roll No</TableCell>
                                        <TableCell align="center">Action</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {studentLoading ? ( // Show loading indicator while fetching attendance
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">
                                                <CircularProgress size={24} />
                                                <Typography>Loading attendance...</Typography>
                                            </TableCell>
                                        </TableRow>
                                    ) : attendance.length > 0 ? (
                                        attendance.map((student) => (
                                            <TableRow key={student.studentId}>
                                                <TableCell>{student.name}</TableCell>
                                                <TableCell align="right">{student.rollNum}</TableCell>
                                                <TableCell align="center">
                                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                                                        <Checkbox
                                                            checked={student.isPresent}
                                                            onChange={(e) => handleAttendanceChange(student.studentId, e.target.checked)}
                                                            sx={{
                                                                color: "red",
                                                                "&.Mui-checked": {
                                                                    color: "green",
                                                                },
                                                            }}
                                                            inputProps={{ "aria-label": `Mark ${student.name} as ${student.isPresent ? 'absent' : 'present'}` }}
                                                        />
                                                        <Typography 
                                                            variant="body2" 
                                                            sx={{ 
                                                                color: student.isPresent ? "green" : "red",
                                                                fontWeight: 'medium',
                                                                minWidth: '60px'
                                                            }}
                                                        >
                                                            {student.isPresent ? "Present" : "Absent"}
                                                        </Typography>
                                                    </Box>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">No students found in this class.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleSubmitAttendance}
                            sx={{ mt: 2, width: '100%' }}
                            disabled={attendance.length === 0 || loader} // Use local loader state for submission
                        >
                            {loader ? <CircularProgress size={24} color="inherit" /> : 'Submit Attendance'}
                        </Button>
                    </AttendanceCard>
                </Grid>
                {/* Notices Section */}
                {/* <Grid item xs={12} md={12} lg={6}> 
                    <NoticeCard>
                        <SeeNotice />
                    </NoticeCard>
                </Grid> */}

            </Grid>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </StyledContainer>
    );
};

export default TeacherHomePage;

// 🎨 Styled Components for Modern UI
const StyledContainer = styled(Container)`
    min-height: 90vh;
    padding: 16px;
    background: #F7F7F8;
`;

const StatCard = styled(Paper)`
    padding: 16px;
    text-align: center;
    border-radius: 16px;
    background: #9B1B4B !important;
    color: #fff;
    box-shadow: 0px 8px 18px rgba(155, 27, 75, 0.18);
    margin-top:10px;
`;

const StatIcon = styled.img`
    width: 50px;
    height: 50px;
    margin-bottom: 10px;
`;

const StatTitle = styled(Typography).attrs({ variant: "h6" })`
    font-weight: bold;
    margin-bottom: 8px;
    color: #fff;
`;

const StatData = styled(CountUp)`
    font-size: 1.5rem;
    color: #fff;
    font-weight: bold;
`;

const NoticeCard = styled(Paper)`
    padding: 20px;
    border-radius: 15px;
    box-shadow: none !important;
    background: none !important;
    backdrop-filter: blur(12px);
    transition: all 0.3s ease-in-out;
`;

const AttendanceCard = styled(Paper)`
    padding: 20px;
    border-radius: 16px;
    background: #fff;
    box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.06);
    margin-top: 10px;
`;
