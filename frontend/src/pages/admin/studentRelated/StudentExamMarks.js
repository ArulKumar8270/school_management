import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getUserDetails } from '../../../redux/userRelated/userHandle';
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import { updateStudentFields } from '../../../redux/studentRelated/studentHandle';
import Popup from '../../../components/Popup';
import {
    Box, InputLabel, MenuItem, Select,
    Typography, Stack, TextField,
    CircularProgress, FormControl, Card, CardContent, Button
} from '@mui/material';
import styled from 'styled-components';
import { getAllExams } from '../../../redux/examRelated/examHandle'; // New import for exam actions

const StudentExamMarks = ({ situation }) => {
    const dispatch = useDispatch();
    const { userDetails, loading, currentUser } = useSelector((state) => state.user); // Added currentUser
    const { subjectsList } = useSelector((state) => state.sclass);
    const { examsList, loading: examsLoading, error: examsError } = useSelector((state) => state.exam || { examsList: [], loading: false, error: null }); // New line for exams state
    const { response, error, statestatus } = useSelector((state) => state.student);
    const params = useParams();

    const [studentID, setStudentID] = useState("");
    const [subjectName, setSubjectName] = useState("");
    const [chosenSubName, setChosenSubName] = useState("");
    const [marksObtained, setMarksObtained] = useState("");
    const [selectedExam, setSelectedExam] = useState(''); // New state for selected exam

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        if (situation === "Student") {
            setStudentID(params.id);
            dispatch(getUserDetails(params.id, "Student"));
        } else if (situation === "Subject") {
            const { studentID, subjectID } = params;
            setStudentID(studentID);
            dispatch(getUserDetails(studentID, "Student"));
            setChosenSubName(subjectID);
        }
    }, [situation]);

    useEffect(() => {
        if (userDetails?.sclassName && situation === "Student") {
            dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, userDetails]);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getAllExams(currentUser?._id));
        }
    }, [currentUser?._id]);

    const changeHandler = (event) => {
        const selectedSubject = subjectsList.find((subject) => subject.subName === event.target.value);
        setSubjectName(selectedSubject?.subName || '');
        setChosenSubName(selectedSubject?._id || '');
    };

    const fields = { subName: chosenSubName, marksObtained, exam: selectedExam }; // Updated fields object to include selectedExam

    const submitHandler = (event) => {
        event.preventDefault();
        if (!selectedExam) { // Ensure an exam is selected
            setMessage("Please select an exam.");
            setShowPopup(true);
            return;
        }
        setLoader(true);
        dispatch(updateStudentFields(studentID, fields, "UpdateExamResult"));
    };

    useEffect(() => {
        if (response) {
            setLoader(false);
            setShowPopup(true);
            setMessage(response);
        } else if (error) {
            setLoader(false);
            setShowPopup(true);
            setMessage("⚠️ Error occurred");
        } else if (statestatus === "added") {
            setLoader(false);
            setShowPopup(true);
            setMessage("✅ Marks Added Successfully");
        }
    }, [response, statestatus, error]);

    return (
        <FormContainer>
            {loading ? ( // This loading is for userDetails
                <LoadingContainer>
                    <CircularProgress size={50} />
                    <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
                        Loading Student Data...
                    </Typography>
                </LoadingContainer>
            ) : (
                <StyledCard elevation={3}>
                    <CardContent>
                        <Typography variant="h5" align="center" gutterBottom className="gradient-text">
                            📝 Enter Student Marks
                        </Typography>
                        <Typography variant="body1" align="center" sx={{ mb: 3, color: "#666" }}>
                            Assign marks for {userDetails?.name}
                        </Typography>
                        <form onSubmit={submitHandler}>
                            <FieldContainer>
                                <CustomTextField fullWidth label="👤 Student Name" variant="outlined" value={userDetails?.name} disabled />
                            </FieldContainer>

                            {/* New Exam Selection Field */}
                            <FieldContainer>
                                <FormControl fullWidth margin="normal" required>
                                    <InputLabel id="exam-select-label">Select Exam</InputLabel>
                                    <CustomSelect
                                        labelId="exam-select-label"
                                        id="exam-select"
                                        value={selectedExam}
                                        label="Select Exam"
                                        onChange={(e) => setSelectedExam(e.target.value)}
                                        disabled={examsLoading}
                                    >
                                        {examsLoading ? (
                                            <MenuItem disabled>Loading Exams...</MenuItem>
                                        ) : examsError ? (
                                            <MenuItem disabled>Error loading exams</MenuItem>
                                        ) : examsList && examsList.length > 0 ? (
                                            examsList.map((exam) => (
                                                <MenuItem key={exam._id} value={exam._id}>
                                                    {exam.examName} - {new Date(exam.date).toLocaleDateString()}
                                                </MenuItem>
                                            ))
                                        ) : (
                                            <MenuItem disabled>No Exams Available</MenuItem>
                                        )}
                                    </CustomSelect>
                                </FormControl>
                            </FieldContainer>

                            {situation === "Student" && (
                                <FieldContainer>
                                    <FormControl fullWidth margin="normal" required>
                                        <InputLabel id="subject-select-label">Select Subject</InputLabel>
                                        <CustomSelect
                                            labelId="subject-select-label"
                                            id="subject-select"
                                            value={subjectName}
                                            label="Select Subject"
                                            onChange={changeHandler}
                                            disabled={!selectedExam || subjectsList.length === 0} // Disable if no exam selected or no subjects
                                        >
                                            <MenuItem value="">Select Subject</MenuItem>
                                            {subjectsList.length > 0 ? (
                                                subjectsList?.map((subject) => (
                                                    <MenuItem key={subject._id} value={subject.subName}>
                                                        {subject.subName}
                                                    </MenuItem>
                                                ))
                                            ) : (
                                                <MenuItem disabled>No Subjects Available</MenuItem>
                                            )}
                                        </CustomSelect>
                                    </FormControl>
                                </FieldContainer>
                            )}
                            {situation === "Subject" && (
                                <FieldContainer>
                                    <CustomTextField fullWidth label="📚 Subject" variant="outlined" value={subjectsList.find(s => s._id === chosenSubName)?.subName || 'Loading Subject...'} disabled />
                                </FieldContainer>
                            )}

                            <FieldContainer>
                                <CustomTextField
                                    fullWidth
                                    type="number"
                                    label="📊 Enter Marks"
                                    variant="outlined"
                                    value={marksObtained}
                                    onChange={(e) => setMarksObtained(e.target.value)}
                                    required
                                />
                            </FieldContainer>

                            <SubmitButton type="submit" disabled={loader}>
                                {loader ? <CircularProgress size={24} color="inherit" /> : "Submit"}
                            </SubmitButton>
                        </form>
                    </CardContent>
                </StyledCard>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </FormContainer>
    );
};

export default StudentExamMarks;

// 🎨 Styled Components for Modern UI
const FormContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 85vh;
    background: linear-gradient(135deg, #e3f2fd, #f1f8e9);
    padding: 30px;
`;

const StyledCard = styled(Card)`
    max-width: 480px;
    width: 100%;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.15);
    background: white;
    transition: all 0.3s ease-in-out;

    &:hover {
        transform: scale(1.02);
        box-shadow: 0px 8px 22px rgba(0, 0, 0, 0.2);
    }
`;

const FieldContainer = styled.div`
    margin-bottom: 18px;
`;

const SubmitButton = styled(Button)`
    width: 100%;
    margin-top: 15px;
    background: #9B1B4B;
    color: white;
    font-weight: bold;
    transition: all 0.3s ease-in-out;
    padding: 12px;

    &:hover {
        background: linear-gradient(135deg, #1565c0, #388e3c);
        transform: translateY(-2px);
        box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
    }
`;

const CustomTextField = styled(TextField)`
    & .MuiOutlinedInput-root {
        border-radius: 10px;
        transition: all 0.3s ease-in-out;

        &:hover {
            box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
        }

        &.Mui-focused {
            border-color: #9B1B4B;
            box-shadow: 0px 0px 10px rgba(25, 118, 210, 0.3);
        }
    }
`;

const CustomSelect = styled(Select)`
    width: 100%;
    border-radius: 10px;
    padding: 10px;
`;
const LoadingContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 50vh;
`;