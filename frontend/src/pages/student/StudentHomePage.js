import React, { useEffect, useState } from 'react';
import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { calculateOverallAttendancePercentage } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import styled from 'styled-components';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import SubjectIcon from "../../assets/subjects.svg";
import AssignmentIcon from "../../assets/assignment.svg";
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import DashboardSummary from '../shared/DashboardSummary';
import FeatureCatalog from '../../components/FeatureCatalog';
import { STUDENT_FEATURE_GROUPS } from '../../config/featureCatalog';

const StudentHomePage = () => {
    const dispatch = useDispatch();

    const { userDetails, currentUser, loading, response } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);

    const [subjectAttendance, setSubjectAttendance] = useState([]);
    const classID = currentUser.sclassName._id;

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, "Student"));
        dispatch(getSubjectList(classID, "ClassSubjects"));
    }, [dispatch, currentUser._id, classID]);

    const numberOfSubjects = subjectsList?.length || 0;

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    return (
        <StyledContainer maxWidth="lg">
            <DashboardSummary />
            <Box sx={{ mb: 3 }}>
                <FeatureCatalog
                    groups={STUDENT_FEATURE_GROUPS}
                    title="All Features"
                    subtitle="Open any student function from this list."
                />
            </Box>
            <Grid container spacing={3}>
                {/* Total Subjects */}
                <Grid item xs={12} md={4} lg={3}>
                    <InfoCard>
                        <IconContainer>
                            <img src={SubjectIcon} alt="Subjects" />
                        </IconContainer>
                        <Title>Total Subjects</Title>
                        <CountUpValue start={0} end={numberOfSubjects} duration={2.5} />
                    </InfoCard>
                </Grid>

                {/* Total Assignments */}
                <Grid item xs={12} md={4} lg={3}>
                    <InfoCard>
                        <IconContainer>
                            <img src={AssignmentIcon} alt="Assignments" />
                        </IconContainer>
                        <Title>Total Assignments</Title>
                        <CountUpValue start={0} end={15} duration={4} />
                    </InfoCard>
                </Grid>

                {/* Attendance Chart */}
                <Grid item xs={12} md={4} lg={3}>
                    <ChartContainer>
                        {response ? (
                            <Typography variant="h6">No Attendance Found</Typography>
                        ) : (
                            <>
                                {loading ? (
                                    <Typography variant="h6">Loading...</Typography>
                                ) : (
                                    <>
                                        {subjectAttendance.length > 0 ? (
                                            <CustomPieChart data={chartData} />
                                        ) : (
                                            <Typography variant="h6">No Attendance Found</Typography>
                                        )}
                                    </>
                                )}
                            </>
                        )}
                    </ChartContainer>
                </Grid>

                {/* Notices Section */}
                <Grid item xs={12}>
                    <StyledPaper>
                        <SeeNotice />
                    </StyledPaper>
                </Grid>
            </Grid>
        </StyledContainer>
    );
};

export default StudentHomePage;

// 🎨 Styled Components for Modern UI
const StyledContainer = styled(Container)`
    min-height: 90vh;
    padding: 16px;
    background: #F7F7F8;
`;

const InfoCard = styled(Paper)`
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    border-radius: 16px;
    box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.06);
    background: #9B1B4B !important;
    color: #fff;
`;

const IconContainer = styled.div`
    width: 50px;
    height: 50px;
    margin-bottom: 8px;
`;

const Title = styled(Typography).attrs({
    variant: "h6",
})`
    font-weight: bold;
    margin-bottom: 8px;
    color: #fff;
`;

const CountUpValue = styled(CountUp)`
    font-size: calc(1.3rem + .6vw);
    color: #fff;
    font-weight: bold;
`;

const ChartContainer = styled(Paper)`
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 240px;
    text-align: center;
    border-radius: 15px;
    box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.1);
    background: #fff;
`;

const StyledPaper = styled(Paper)`
    padding: 20px;
    border-radius: 16px;
    box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.06);
    background: #fff;
`;
