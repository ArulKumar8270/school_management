import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import {
    Paper, Box, IconButton, CircularProgress, Typography, Tooltip,
} from '@mui/material';
import DataListFilter from '../../../components/DataListFilter';
import ListViewToolbar from '../../../components/ListViewToolbar';
import DeleteIcon from "@mui/icons-material/Delete";
import PostAddIcon from '@mui/icons-material/PostAdd';
import TableTemplate from '../../../components/TableTemplate';
import { BlueButton, GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import Popup from '../../../components/Popup';
import styled from 'styled-components';

const ShowSubjects = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const urlParams = new URLSearchParams(window.location.search);
    const schoolId = urlParams.get('schoolId');
    const { subjectsList, loading, error, response } = useSelector((state) => state.sclass);
    const { currentUser } = useSelector(state => state.user);

    // Ensure subjectsList is always an array
    const safeSubjectsList = Array.isArray(subjectsList) ? subjectsList : [];

    useEffect(() => {
        dispatch(getSubjectList(schoolId || currentUser._id, "AllSubjects"));
    }, [currentUser._id, dispatch, schoolId]);

    if (error) {
        console.error(error);
    }

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");
    const [filterClass, setFilterClass] = useState("");

    const deleteHandler = (deleteID, address) => {
        setMessage("🚫 Sorry, the delete function has been disabled for now.");
        // dispatch(deleteUser(deleteID, address)).then(() => {
        //     dispatch(getSubjectList(currentUser._id, "AllSubjects"));
        // });
        setShowPopup(true);
    };

    const subjectColumns = [
        { id: 'subName', label: '📘 Subject Name', minWidth: 170 },
        { id: 'sessions', label: '🕒 Sessions', minWidth: 170 },
        { id: 'sclassName', label: '🏫 Class', minWidth: 170 },
    ];

    const subjectRows = safeSubjectsList.map((subject) => ({
        subName: subject?.subName ?? 'N/A',
        sessions: subject?.sessions ?? 0,
        sclassName: subject?.sclassName?.sclassName ?? subject?.sclassName ?? 'N/A',
        sclassID: subject?.sclassName?._id ?? subject?._id,
        id: subject?._id,
    }));

    const uniqueClasses = [...new Set(subjectRows.map((r) => r.sclassName).filter(Boolean))];
    const filteredSubjectRows = subjectRows.filter((row) => {
        const matchSearch = !search || [row.subName, String(row.sessions), row.sclassName].some(
            (v) => String(v ?? '').toLowerCase().includes(search.toLowerCase())
        );
        const matchClass = !filterClass || row.sclassName === filterClass;
        return matchSearch && matchClass;
    });

    const SubjectsButtonHaver = ({ row }) => (
        <ButtonContainer>
            <Tooltip title="Delete Subject">
                <IconButton onClick={() => deleteHandler(row.id, "Subject")} color="error">
                    <DeleteIcon />
                </IconButton>
            </Tooltip>
            <BlueButton variant="contained" onClick={() => navigate(`/Admin/subjects/subject/${row.sclassID}/${row.id}`)}>
                View
            </BlueButton>
        </ButtonContainer>
    );

    const actions = [
        {
            icon: <PostAddIcon color="primary" />, name: 'Add New Subject',
            action: () => navigate("/Admin/subjects/chooseclass"),
        },
        {
            icon: <DeleteIcon color="error" />, name: 'Delete All Subjects',
            action: () => deleteHandler(currentUser._id, "Subjects"),
        },
    ];

    return (
        <Container>
            {loading ? (
                <LoadingContainer>
                    <CircularProgress size={50} />
                    <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
                        Loading Subjects...
                    </Typography>
                </LoadingContainer>
            ) : (
                <>
                    {/* {response ? ( */}
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                            <GreenButton variant="contained" onClick={() => navigate("/Admin/subjects/chooseclass")}>
                                ➕ Add Subjects
                            </GreenButton>
                        </Box>
                    {/* ) : ( */}
                        <StyledPaper>
                            <DataListFilter
                                searchValue={search}
                                onSearchChange={(e) => setSearch(e.target.value)}
                                searchPlaceholder="Search by subject name, sessions, class..."
                                selectFilters={[{ label: 'Class', value: filterClass, onChange: (e) => setFilterClass(e.target.value), options: uniqueClasses.map((c) => ({ value: c, label: c })) }]}
                            />
                            <ListViewToolbar
                                exportColumns={subjectColumns}
                                exportRows={filteredSubjectRows}
                                exportFilename="subjects-list"
                            />
                            {safeSubjectsList.length > 0 && (
                                <TableTemplate buttonHaver={SubjectsButtonHaver} columns={subjectColumns} rows={filteredSubjectRows} />
                            )}
                            <SpeedDialTemplate actions={actions} />
                        </StyledPaper>
                    {/* )} */}
                </>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Container>
    );
};

export default ShowSubjects;

// 🎨 Styled Components for Better UI
const Container = styled(Box)`
    padding: 20px;
    // background: #f9f9f9;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const StyledPaper = styled(Paper)`
    width: 100%;
    // max-width: 1200px;
    // padding: 20px;
    border-radius: 12px;
    // box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.15);
    // background: transparent;
    // transition: all 0.3s ease-in-out;

    // &:hover {
    //     box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.2);
    // }
`;

const ButtonContainer = styled(Box)`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const LoadingContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 50vh;
`;

