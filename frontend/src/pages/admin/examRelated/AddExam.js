import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, MenuItem, FormControl, InputLabel, Select, Button, CircularProgress, Alert } from '@mui/material';
import { PurpleButton } from '../../../components/buttonStyles';
import styled from 'styled-components';
import Popup from '../../../components/Popup';

// Import actual Redux actions for sclass and subjects
import { getAllSclasses, getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
// Import the actual Redux action for adding exams
import { createExam } from '../../../redux/examRelated/examHandle'; // Assuming this path and action name

const AddExam = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { currentUser } = useSelector(state => state.user);
    // Get sclassesList and subjectsList from sclass state
    const { sclassesList, loading: classesLoading, error: classesError, getresponse: classesGetResponse, subjectsList } = useSelector(state => state.sclass || { sclassesList: [], subjectsList: [], loading: false, error: null, getresponse: null });
    // Exam specific state
    const { status, response, error, loading } = useSelector(state => state.exam || { status: 'idle', response: null, error: null, loading: false });
    
    const [examName, setExamName] = useState('');
    const [examDate, setExamDate] = useState('');
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Fetch all classes when component mounts
        if (currentUser._id) {
            dispatch(getAllSclasses(currentUser._id, "Sclass"));
        }
    }, [dispatch, currentUser._id]);

    useEffect(() => {
        // Fetch subjects for the selected class
        if (selectedClass) {
            dispatch(getSubjectList(selectedClass, "ClassSubjects"));
        } else {
            // Optionally clear subjectsList in Redux if no class is selected
            // This depends on how your sclassSlice handles getSubjectList when classID is null/empty
            // For now, the dropdown will just show "No Subjects Available" if subjectsList is empty.
        }
    }, [dispatch, selectedClass]);

    useEffect(() => {
        if (status === 'added') {
            setMessage('Exam added successfully!');
            setShowPopup(true);
            setExamName('');
            setExamDate('');
            setSelectedClass('');
            setSelectedSubject('');
            // Optionally navigate back to exam list after success
            // navigate('/Admin/exams');
        } else if (status === 'failed') {
            setMessage(error || 'Failed to add exam.');
            setShowPopup(true);
        }
    }, [status, response, error, navigate]);

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!examName || !examDate || !selectedClass || !selectedSubject) {
            setMessage('Please fill all required fields.');
            setShowPopup(true);
            return;
        }

        const fields = {
            examName,
            date: examDate,
            sclassName: selectedClass,
            subject: selectedSubject,
            school: currentUser?._id,
        };

        // Dispatch action to create exam
        dispatch(createExam(fields)); // Use the actual createExam action
        navigate("/Admin/exams");
    };

    return (
        <Container>
            <FormContainer>
                <Typography variant="h4" align="center" gutterBottom>
                    ➕ Add New Exam
                </Typography>
                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Exam Name"
                        variant="outlined"
                        fullWidth
                        value={examName}
                        onChange={(e) => setExamName(e.target.value)}
                        required
                        margin="normal"
                    />
                    <TextField
                        label="Exam Date"
                        type="date"
                        variant="outlined"
                        fullWidth
                        value={examDate}
                        onChange={(e) => setExamDate(e.target.value)}
                        required
                        margin="normal"
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />
                    <FormControl fullWidth margin="normal" required>
                        <InputLabel id="class-select-label">Select Class</InputLabel>
                        <Select
                            labelId="class-select-label"
                            id="class-select"
                            value={selectedClass}
                            label="Select Class"
                            onChange={(e) => {
                                setSelectedClass(e.target.value);
                                setSelectedSubject(''); // Clear selected subject when class changes
                            }}
                            disabled={classesLoading}
                        >
                            {classesLoading ? (
                                <MenuItem disabled>Loading Classes...</MenuItem>
                            ) : classesError ? (
                                <MenuItem disabled>Error loading classes</MenuItem>
                            ) : sclassesList && sclassesList.length > 0 ? (
                                sclassesList.map((sclass) => (
                                    <MenuItem key={sclass._id} value={sclass._id}>
                                        {sclass.sclassName}
                                    </MenuItem>
                                ))
                            ) : (
                                <MenuItem disabled>No Classes Available</MenuItem>
                            )}
                        </Select>
                    </FormControl>
                    <FormControl fullWidth margin="normal" required>
                        <InputLabel id="subject-select-label">Select Subject</InputLabel>
                        <Select
                            labelId="subject-select-label"
                            id="subject-select"
                            value={selectedSubject}
                            label="Select Subject"
                            onChange={(e) => setSelectedSubject(e.target.value)}
                            disabled={!selectedClass || classesLoading} // Disable if no class selected or classes are loading
                        >
                            {!selectedClass ? (
                                <MenuItem disabled>Please select a class first</MenuItem>
                            ) : classesLoading ? ( // Using classesLoading for subjects as well, assuming sclass state manages it
                                <MenuItem disabled>Loading Subjects...</MenuItem>
                            ) : classesError ? (
                                <MenuItem disabled>Error loading subjects</MenuItem>
                            ) : subjectsList && subjectsList.length > 0 ? (
                                subjectsList?.map((subject) => (
                                    <MenuItem key={subject._id} value={subject._id}>
                                        {subject.subName}
                                    </MenuItem>
                                ))
                            ) : (
                                <MenuItem disabled>No Subjects Available for this Class</MenuItem>
                            )}
                        </Select>
                    </FormControl>
                    <PurpleButton
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3, mb: 2 }}
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Add Exam'}
                    </PurpleButton>
                </form>
            </FormContainer>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Container>
    );
};

export default AddExam;

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
  background-color: #f0f2f5;
`;

const FormContainer = styled(Box)`
  background-color: #ffffff;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 500px;
`;