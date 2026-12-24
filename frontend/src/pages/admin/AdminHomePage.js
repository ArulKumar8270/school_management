import { Container, Grid, Paper, Box, Typography, Card, CardContent } from '@mui/material';
import SeeNotice from '../../components/SeeNotice';
import { styled } from '@mui/system';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getAllSclasses } from '../../redux/sclassRelated/sclassHandle';
import { getAPI } from '../../redux/getApiRelated/getApiHandle';
import { getAllStudents } from '../../redux/studentRelated/studentHandle';
import { getAllTeachers } from '../../redux/teacherRelated/teacherHandle';
import SchoolList from '../admin/reportRelated/SchoolList'
import DashboardSummary from '../shared/DashboardSummary'
import FeatureCatalog from '../../components/FeatureCatalog'
import { ADMIN_FEATURE_GROUPS } from '../../config/featureCatalog'

const AdminHomePage = (props) => {
    const dispatch = useDispatch();
    const { studentsList } = useSelector((state) => state.student);
    const { sclassesList } = useSelector((state) => state.sclass);
    const { teachersList } = useSelector((state) => state.teacher);
    const { listData } = useSelector((state) => state.getAPI);

    const { currentUser } = useSelector(state => state.user)

    const adminID = currentUser._id

    useEffect(() => {
        dispatch(getAPI("?role=Admin","Admin"));
        dispatch(getAllStudents(adminID));
        dispatch(getAllSclasses(adminID, "Sclass"));
        dispatch(getAllTeachers(adminID));
    }, [adminID, dispatch]);

    const numberOfStudents = studentsList && studentsList.length;
    const numberOfClasses = sclassesList && sclassesList.length;
    const numberOfTeachers = teachersList && teachersList.length;

    const maroonCards = [
        { label: "Students", value: numberOfStudents },
        { label: "Classes", value: numberOfClasses },
        { label: "Teachers", value: numberOfTeachers },
    ];

    return (
        <DashboardContainer>
            <Container maxWidth="lg">
                {props?.role !== "superadmin" && <DashboardSummary />}
                <Grid container spacing={2}>
                    {props?.role === "superadmin" ?
                        <SchoolList />
                    : <>
                     {maroonCards.map((card) => (
                        <Grid item xs={12} md={4} key={card.label}>
                            <MaroonCard>
                                <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <Typography sx={{ color: "#fff", fontWeight: 600, fontSize: 18 }}>{card.label}</Typography>
                                    <StatValue>
                                        {card.value || 0}
                                    </StatValue>
                                </CardContent>
                            </MaroonCard>
                        </Grid>
                     ))}
                    </> }
                    {props?.role !== "superadmin" ? <Grid item xs={12}>
                        <FeatureCatalog
                            groups={ADMIN_FEATURE_GROUPS}
                            title="All Features"
                            subtitle="Open any school function from this list."
                        />
                    </Grid> : null}
                    {props?.role !== "superadmin" ? <Grid item xs={12}>
                        <NoticeContainer>
                            <SeeNotice />
                        </NoticeContainer>
                    </Grid> : null}
                </Grid>
            </Container>
        </DashboardContainer>
    );
};

const DashboardContainer = styled(Box)`
    padding: 0.5rem 0 2rem;
    background: #F7F7F8;
    min-height: 70vh;
`;

const MaroonCard = styled(Card)`
    background: #9B1B4B !important;
    border-radius: 16px;
    color: #fff;
    box-shadow: 0 8px 18px rgba(155, 27, 75, 0.22);
`;

const StatValue = styled(Typography)`
    color: #fff;
    font-size: 1.8rem;
    font-weight: 700;
    line-height: 1;
`;

const NoticeContainer = styled(Paper)`
    padding: 1.5rem;
    border-radius: 16px;
    background: #fff !important;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
`;

export default AdminHomePage
