import React, { useEffect, useState } from 'react';
import { getTeacherDetails } from '../../../redux/teacherRelated/teacherHandle';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    Button, Container, Typography, CircularProgress, Paper, Box, Table, TableBody, TableContainer,
    TableHead, ToggleButtonGroup, ToggleButton,
} from '@mui/material';
import ViewListIcon from '@mui/icons-material/ViewList';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import styled from 'styled-components';

const TeacherDetails = () => {
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { loading, teacherDetails, error } = useSelector((state) => state.teacher);

    const teacherID = params.id;

    useEffect(() => {
        dispatch(getTeacherDetails(teacherID));
    }, [dispatch, teacherID]);

    const isSubjectNamePresent = teacherDetails?.teachSubject?.subName;

    const handleAddSubject = () => {
        navigate(`/Admin/teachers/choosesubject/${teacherDetails?.teachSclass?._id}/${teacherDetails?._id}`);
    };

    const [viewMode, setViewMode] = useState('summary');

    const primaryClass = teacherDetails?.teachSclass;
    const extraClasses = Array.isArray(teacherDetails?.teachSclasses) ? teacherDetails.teachSclasses : [];
    const allClassRefs = primaryClass
        ? [primaryClass, ...extraClasses.filter((c) => c && c._id !== primaryClass?._id)]
        : extraClasses;
    const classesDisplay = allClassRefs.length
        ? [...new Set(allClassRefs.map((c) => (typeof c === 'object' && c?.sclassName ? c.sclassName : c)))].join(', ')
        : '—';

    const detailsListRows = [
        { label: 'Name', value: teacherDetails?.name ?? '—' },
        { label: 'Classes', value: classesDisplay },
        { label: 'Primary class ID', value: teacherDetails?.teachSclass?._id ?? '—' },
        { label: 'Subject', value: teacherDetails?.teachSubject?.subName ?? 'Not assigned' },
        { label: 'Subject sessions', value: teacherDetails?.teachSubject?.sessions != null ? String(teacherDetails.teachSubject.sessions) : '—' },
        { label: 'Subject code', value: teacherDetails?.teachSubject?.subCode ?? '—' },
        { label: 'School', value: teacherDetails?.school?.schoolName ?? teacherDetails?.teachSclass?.school?.schoolName ?? '—' },
        { label: 'Teacher ID', value: teacherDetails?._id ?? '—' },
    ].filter((row) => row.value !== '—' || row.label === 'Name' || row.label === 'Subject');

    return (
        <StyledContainer>
            {loading ? (
                <LoadingContainer>
                    <CircularProgress size={50} />
                    <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
                        Loading Teacher Details...
                    </Typography>
                </LoadingContainer>
            ) : (
                <StyledPaper elevation={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                        <Typography variant="h4" align="center" sx={{ flex: 1 }}>
                            👩‍🏫 Teacher Details
                        </Typography>
                        <ToggleButtonGroup
                            value={viewMode}
                            exclusive
                            onChange={(e, v) => v != null && setViewMode(v)}
                            size="small"
                            aria-label="view mode"
                        >
                            <ToggleButton value="summary" aria-label="summary">
                                <DashboardIcon sx={{ mr: 0.5 }} /> Summary
                            </ToggleButton>
                            <ToggleButton value="list" aria-label="list view">
                                <ViewListIcon sx={{ mr: 0.5 }} /> List view
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </Box>

                    {viewMode === 'list' ? (
                        <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1, mb: 2 }}>
                            <Table size="small">
                                <TableHead>
                                    <StyledTableRow>
                                        <StyledTableCell sx={{ fontWeight: 700, width: '38%' }}>Detail</StyledTableCell>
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
                                <Typography variant="h6">{teacherDetails?.name}</Typography>
                            </InfoRow>
                            <InfoRow>
                                <Typography variant="h6">🏫 Classes:</Typography>
                                <Typography variant="h6">{classesDisplay}</Typography>
                            </InfoRow>
                            {isSubjectNamePresent ? (
                                <>
                                    <InfoRow>
                                        <Typography variant="h6">📘 Subject:</Typography>
                                        <Typography variant="h6">{teacherDetails?.teachSubject?.subName}</Typography>
                                    </InfoRow>
                                    <InfoRow>
                                        <Typography variant="h6">🕒 Sessions:</Typography>
                                        <Typography variant="h6">{teacherDetails?.teachSubject?.sessions}</Typography>
                                    </InfoRow>
                                    {(teacherDetails?.teachSubject?.subCode || teacherDetails?.school?.schoolName || teacherDetails?.teachSclass?.school?.schoolName) && (
                                        <>
                                            {teacherDetails?.teachSubject?.subCode && (
                                                <InfoRow>
                                                    <Typography variant="h6">📋 Subject code:</Typography>
                                                    <Typography variant="h6">{teacherDetails.teachSubject.subCode}</Typography>
                                                </InfoRow>
                                            )}
                                            {(teacherDetails?.school?.schoolName ?? teacherDetails?.teachSclass?.school?.schoolName) && (
                                                <InfoRow>
                                                    <Typography variant="h6">🏫 School:</Typography>
                                                    <Typography variant="h6">{teacherDetails?.school?.schoolName ?? teacherDetails?.teachSclass?.school?.schoolName}</Typography>
                                                </InfoRow>
                                            )}
                                        </>
                                    )}
                                </>
                            ) : (
                                <ButtonContainer>
                                    <AddSubjectButton variant="contained" onClick={handleAddSubject}>
                                        ➕ Add Subject
                                    </AddSubjectButton>
                                </ButtonContainer>
                            )}
                        </>
                    )}

                    {viewMode === 'list' && !isSubjectNamePresent && (
                        <ButtonContainer>
                            <AddSubjectButton variant="contained" onClick={handleAddSubject}>
                                ➕ Add Subject
                            </AddSubjectButton>
                        </ButtonContainer>
                    )}
                </StyledPaper>
            )}
        </StyledContainer>
    );
};

export default TeacherDetails;

// 🎨 Styled Components for Modern UI
const StyledContainer = styled(Container)`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    padding: 20px;
    background: linear-gradient(135deg, #e3f2fd, #f1f8e9);
`;

const StyledPaper = styled(Paper)`
    width: 100%;
    max-width: 600px;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
    background: white;
    transition: all 0.3s ease-in-out;

    &:hover {
        transform: scale(1.02);
        box-shadow: 0px 6px 15px rgba(0, 0, 0, 0.2);
    }
`;

const InfoRow = styled(Box)`
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #eee;
`;

const ButtonContainer = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 20px;
`;

const AddSubjectButton = styled(Button)`
    background: #9B1B4B;
    color: white;
    font-weight: bold;
    transition: all 0.3s ease-in-out;

    &:hover {
        background: linear-gradient(135deg, #1565c0, #388e3c);
        transform: translateY(-2px);
        box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
    }
`;

const LoadingContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 50vh;
`;
