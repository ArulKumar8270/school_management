import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Box, Typography, Paper, CircularProgress, Table, TableBody, TableContainer, TableHead, Button,
} from '@mui/material';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { getTeacherDetails, addClassToTeacher } from '../../../redux/teacherRelated/teacherHandle';
import { getAllTeachers } from '../../../redux/teacherRelated/teacherHandle';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { GreenButton } from '../../../components/buttonStyles';
import Popup from '../../../components/Popup';
import styled from 'styled-components';

const AddClassToTeacher = () => {
    const { teacherId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);
    const { teacherDetails, loading } = useSelector((state) => state.teacher);
    const { sclassesList, loading: sclassLoading } = useSelector((state) => state.sclass);

    const [message, setMessage] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [addingId, setAddingId] = useState(null);

    useEffect(() => {
        if (teacherId) {
            dispatch(getTeacherDetails(teacherId));
        }
        if (currentUser?._id) {
            dispatch(getAllSclasses(currentUser._id, 'Sclass'));
        }
    }, [teacherId, currentUser?._id, dispatch]);

    const primaryId = teacherDetails?.teachSclass?._id || teacherDetails?.teachSclass;
    const extraIds = (teacherDetails?.teachSclasses || []).map((c) => (c && c._id) || c).filter(Boolean);
    const assignedIds = new Set([primaryId, ...extraIds].filter(Boolean));

    const availableClasses = (sclassesList || []).filter(
        (s) => s && s._id && !assignedIds.has(s._id)
    );

    const handleAddClass = async (sclassId) => {
        setAddingId(sclassId);
        const result = await dispatch(addClassToTeacher(teacherId, sclassId));
        setAddingId(null);
        if (result?.alreadyAssigned) {
            setMessage('Teacher is already assigned to this class.');
            setShowPopup(true);
            return;
        }
        if (result?.error) {
            setMessage('Failed to add class. Please try again.');
            setShowPopup(true);
            return;
        }
        dispatch(getAllTeachers(currentUser._id));
        setMessage('Class added successfully.');
        setShowPopup(true);
        setTimeout(() => {
            navigate('/Admin/teachers');
        }, 1000);
    };

    const loadingState = loading || sclassLoading;

    return (
        <Container>
            {loadingState && !teacherDetails ? (
                <LoadingContainer>
                    <CircularProgress size={50} />
                    <Typography variant="h6" sx={{ mt: 2, color: '#555' }}>
                        Loading...
                    </Typography>
                </LoadingContainer>
            ) : (
                <StyledPaper elevation={3}>
                    <Typography variant="h5" align="center" sx={{ mb: 1, fontWeight: 'bold' }}>
                        Add class to teacher
                    </Typography>
                    {teacherDetails?.name && (
                        <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 2 }}>
                            {teacherDetails.name} • Current classes: {[teacherDetails?.teachSclass?.sclassName, ...(teacherDetails?.teachSclasses || []).map((c) => c?.sclassName)].filter(Boolean).join(', ') || 'None'}
                        </Typography>
                    )}
                    <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1 }}>
                        <Table size="small">
                            <TableHead>
                                <StyledTableRow>
                                    <StyledTableCell sx={{ fontWeight: 700 }}>Class</StyledTableCell>
                                    <StyledTableCell align="right" sx={{ fontWeight: 700 }}>Action</StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            <TableBody>
                                {availableClasses.length === 0 ? (
                                    <StyledTableRow>
                                        <StyledTableCell colSpan={2} align="center">
                                            No more classes to add. This teacher is already assigned to all classes.
                                        </StyledTableCell>
                                    </StyledTableRow>
                                ) : (
                                    availableClasses.map((sclass) => (
                                        <StyledTableRow key={sclass._id} hover>
                                            <StyledTableCell>{sclass.sclassName}</StyledTableCell>
                                            <StyledTableCell align="right">
                                                <GreenButton
                                                    variant="contained"
                                                    size="small"
                                                    disabled={addingId !== null}
                                                    onClick={() => handleAddClass(sclass._id)}
                                                >
                                                    {addingId === sclass._id ? <CircularProgress size={20} color="inherit" /> : 'Add class'}
                                                </GreenButton>
                                            </StyledTableCell>
                                        </StyledTableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                        <Button variant="outlined" onClick={() => navigate('/Admin/teachers')}>
                            Back to teachers
                        </Button>
                    </Box>
                </StyledPaper>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Container>
    );
};

export default AddClassToTeacher;

const Container = styled(Box)`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    padding: 20px;
    background: linear-gradient(135deg, #e3f2fd, #f1f8e9);
`;

const StyledPaper = styled(Paper)`
    width: 100%;
    max-width: 560px;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
`;

const LoadingContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 50vh;
`;
