import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Table, TableBody, TableContainer, TableHead, Typography, Paper, CircularProgress, TablePagination, Button, IconButton, Tooltip } from '@mui/material';
import DataListFilter from '../../../components/DataListFilter';
import ListViewToolbar from '../../../components/ListViewToolbar';
import { useNavigate } from 'react-router-dom';
// Import actual exam-related Redux actions
import { getAllExams, deleteExam, deleteExamsBySchool } from '../../../redux/examRelated/examHandle'; // Assuming these paths and action names
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { BlueButton, GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import styled from 'styled-components';

const ShowExams = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    // Placeholder for exam-related state. You'll need to define this in your Redux store.
    // For now, using a generic structure similar to other lists.
    const { examsList, loading, error, response } = useSelector((state) => state.exam || { examsList: [], loading: false, error: null, response: null });
    const { currentUser } = useSelector((state) => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getAllExams(currentUser?._id)); // Fetch exams by school ID
        }
    }, [])

    useEffect(() => {
        // Dispatch action to fetch exams. Replace with your actual exam fetching action.
        if (currentUser?._id) {
            dispatch(getAllExams(currentUser?._id)); // Fetch exams by school ID
        }
    }, [currentUser?._id, dispatch]); // Re-fetch when school ID changes

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");
    const [filterClass, setFilterClass] = useState("");

    const deleteHandler = (deleteID, address) => {
        if (address === "Exam") {
            dispatch(deleteExam(deleteID, "Exam")); // Use the actual deleteExam action
        } else if (address === "Exams") {
            dispatch(deleteExamsBySchool(currentUser?._id)); // Use the actual deleteExamsBySchool action
        }
        setMessage("Processing delete request..."); // Provide immediate feedback
        setShowPopup(true);
    };

    // Re-fetch exams after a successful delete operation
    useEffect(() => {
        if (response && response.status === 'deleted') { // Assuming your exam slice sets a 'deleted' status on success
            setMessage("Delete successful!");
            setShowPopup(true);
            if (currentUser?._id) {
                dispatch(getAllExams(currentUser._id)); // Re-fetch the list
            }
        } else if (error) {
            setMessage(`Error: ${error}`);
            setShowPopup(true);
        }
    }, [response, error, dispatch, currentUser?._id]);


    const columns = [
        { id: 'examName', label: '📝 Exam Name', minWidth: 170 },
        { id: 'date', label: '📅 Date', minWidth: 100 },
        { id: 'className', label: '🏫 Class', minWidth: 120 },
        { id: 'subjectName', label: '📚 Subject', minWidth: 120 },
    ];

    const rows = examsList?.length > 0
        ? examsList?.map((exam) => {
            const date = new Date(exam.date);
            const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
            return {
                examName: exam.examName,
                date: dateString,
                className: exam.sclassName?.sclassName || 'N/A',
                subjectName: exam.subject?.subName || 'N/A',
                id: exam._id,
            };
        })
        : [];

    const uniqueClasses = [...new Set(rows.map((r) => r.className).filter(Boolean))];
    const filteredRows = rows.filter((row) => {
        const matchSearch = !search || [row.examName, row.date, row.className, row.subjectName].some(
            (v) => String(v ?? '').toLowerCase().includes(search.toLowerCase())
        );
        const matchClass = !filterClass || row.className === filterClass;
        return matchSearch && matchClass;
    });

    const ExamButtonHaver = ({ row }) => (
        <>
            <Tooltip title="Delete">
                <IconButton onClick={() => deleteHandler(row.id, "Exam")}>
                    <DeleteIcon color="error" />
                </IconButton>
            </Tooltip>
            {/* Add a View button if you have a details page for exams */}
            {/* <BlueButton variant="contained" onClick={() => navigate(`/Admin/exams/view/${row.id}`)}>
                View
            </BlueButton> */}
        </>
    );

    const actions = [
        {
            icon: <AddIcon color="primary" />,
            name: 'Add New Exam',
            action: () => navigate("/Admin/addExam"), // Route to add new exam
        },
        {
            icon: <DeleteIcon color="error" />,
            name: 'Delete All Exams',
            action: () => deleteHandler("all", "Exams"), // Action for deleting all exams
        },
    ];

    return (
        <Container>
            {loading ? (
                <LoadingContainer>
                    <CircularProgress size={50} />
                    <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
                        Loading Exams...
                    </Typography>
                </LoadingContainer>
            ) : response && examsList.length === 0 ? ( // Check if response indicates no data and list is empty
                <EmptyStateContainer>
                    <Typography variant="h5" color="error">
                        No Exams Found
                    </Typography>
                    <BlueButton variant="contained" onClick={() => navigate("/Admin/exams/add")}>
                        Add Exam
                    </BlueButton>
                </EmptyStateContainer>
            ) : (
                <>
                    <Typography variant="h4" align="center" gutterBottom>
                        📚 Exam List
                    </Typography>
                    <DataListFilter
                        searchValue={search}
                        onSearchChange={(e) => setSearch(e.target.value)}
                        searchPlaceholder="Search by exam name, date, class, subject..."
                        selectFilters={[{ label: 'Class', value: filterClass, onChange: (e) => setFilterClass(e.target.value), options: uniqueClasses.map((c) => ({ value: c, label: c })) }]}
                    />
                    <ListViewToolbar
                        exportColumns={columns}
                        exportRows={filteredRows}
                        exportFilename="exams-list"
                    />
                    <TableContainer component={Paper} elevation={3} sx={{ width: '100%', overflow: 'auto' }}>
                        <Table stickyHeader aria-label="sticky table">
                            <TableHead>
                                <StyledTableRow>
                                    {columns.map((column) => (
                                        <StyledTableCell
                                            key={column.id}
                                            align={column.align}
                                            style={{ minWidth: column.minWidth }}
                                        >
                                            {column.label}
                                        </StyledTableCell>
                                    ))}
                                    <StyledTableCell align="center">Actions</StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            <TableBody>
                                {filteredRows
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((row) => {
                                        return (
                                            <StyledTableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                                                {columns.map((column) => {
                                                    const value = row[column.id];
                                                    return (
                                                        <StyledTableCell key={column.id} align={column.align}>
                                                            {column.format && typeof value === 'number'
                                                                ? column.format(value)
                                                                : value}
                                                        </StyledTableCell>
                                                    );
                                                })}
                                                <StyledTableCell align="center">
                                                    <ExamButtonHaver row={row} />
                                                </StyledTableCell>
                                            </StyledTableRow>
                                        );
                                    })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25, 100]}
                        component="div"
                        count={filteredRows.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={(event, newPage) => setPage(newPage)}
                        onRowsPerPageChange={(event) => {
                            setRowsPerPage(parseInt(event.target.value, 10));
                            setPage(0);
                        }}
                    />
                </>
            )}
            <SpeedDialTemplate actions={actions} />
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Container>
    );
};

export default ShowExams;

const Container = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 200px;
`;

const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px;
  border: 1px dashed #ccc;
  border-radius: 8px;
  margin-top: 20px;
`;