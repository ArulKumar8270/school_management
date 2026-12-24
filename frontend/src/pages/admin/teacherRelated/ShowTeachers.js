import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Table, TableBody, TableContainer, TableHead, Typography, Paper, CircularProgress, TablePagination, Button, IconButton, Tooltip } from '@mui/material';
import DataListFilter from '../../../components/DataListFilter';
import ListViewToolbar from '../../../components/ListViewToolbar';
import { useNavigate } from 'react-router-dom';
import { getAllTeachers } from '../../../redux/teacherRelated/teacherHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import AddIcon from '@mui/icons-material/Add';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { BlueButton, GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import styled from 'styled-components';

const ShowTeachers = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const urlParams = new URLSearchParams(window.location.search);
    const schoolId = urlParams.get('schoolId');
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { teachersList, loading, error, response } = useSelector((state) => state.teacher);
    const { currentUser } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getAllTeachers(schoolId || currentUser._id));
    }, [currentUser._id, dispatch]);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [search, setSearch] = useState("");
    const [filterClass, setFilterClass] = useState("");
    const [filterSubject, setFilterSubject] = useState("");

    const deleteHandler = (deleteID, address) => {
        setMessage("🚫 Sorry, the delete function has been disabled for now.");
        setShowPopup(true);
        // dispatch(deleteUser(deleteID, address)).then(() => {
        //     dispatch(getAllTeachers(currentUser._id));
        // });
    };

    const columns = [
        { id: 'name', label: '👩‍🏫 Name', minWidth: 170 },
        { id: 'teachSubject', label: '📘 Subject', minWidth: 100 },
        { id: 'teachSclass', label: '🏫 Classes', minWidth: 220 },
    ];

    // Same teacher can have multiple classes: teachSclass (single) + teachSclasses (array)
    const rows = teachersList.map((teacher) => {
        const primaryClass = teacher.teachSclass;
        const extraClasses = Array.isArray(teacher.teachSclasses) ? teacher.teachSclasses : [];
        const allClassRefs = primaryClass
            ? [primaryClass, ...extraClasses.filter((c) => c && c._id !== primaryClass?._id)]
            : extraClasses;
        const classNames = allClassRefs
            .map((c) => (typeof c === 'object' && c?.sclassName ? c.sclassName : c))
            .filter(Boolean);
        const uniqueClassNames = [...new Set(classNames)];
        const classesDisplay = uniqueClassNames.length ? uniqueClassNames.join(', ') : '—';
        const firstClassId = primaryClass?._id ?? extraClasses[0]?._id;
        return {
            name: teacher.name,
            teachSubject: teacher.teachSubject?.subName || null,
            teachSclass: classesDisplay,
            teachSclassIDs: allClassRefs.map((c) => c?._id).filter(Boolean),
            teachSclassID: firstClassId,
            id: teacher._id,
        };
    });

    const uniqueClasses = [...new Set(rows.flatMap((r) => r.teachSclass.split(',').map((s) => s.trim()).filter((s) => s && s !== '—')))];
    const uniqueSubjects = [...new Set(rows.map((r) => r.teachSubject).filter(Boolean))];
    const filteredRows = rows.filter((row) => {
        const rowClasses = row.teachSclass.split(',').map((s) => s.trim()).filter(Boolean);
        const matchSearch = !search || [row.name, row.teachSubject, row.teachSclass].some(
            (v) => String(v ?? '').toLowerCase().includes(search.toLowerCase())
        );
        const matchClass = !filterClass || rowClasses.includes(filterClass);
        const matchSubject = !filterSubject || row.teachSubject === filterSubject;
        return matchSearch && matchClass && matchSubject;
    });

    const actions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />,
            name: 'Add New Teacher',
            action: () => navigate("/Admin/teachers/chooseclass"),
        },
        {
            icon: <PersonRemoveIcon color="error" />,
            name: 'Delete All Teachers',
            action: () => deleteHandler(currentUser._id, "Teachers"),
        },
    ];

    return (
        <Container>
            {loading ? (
                <LoadingContainer>
                    <CircularProgress size={50} />
                    <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
                        Loading Teachers...
                    </Typography>
                </LoadingContainer>
            ) : response ? (
                <EmptyStateContainer>
                    <Typography variant="h5" color="error">
                        No teachers found.
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                        <GreenButton variant="contained" onClick={() => navigate("/Admin/teachers/chooseclass")}>
                            ➕ Add Teacher
                        </GreenButton>
                    </Box>
                </EmptyStateContainer>
            ) : (
                <StyledPaper>
                    <Typography variant="h5" align="center" sx={{ mb: 2, fontWeight: "bold" }}>
                        List of Teachers
                    </Typography>
                    <DataListFilter
                        searchValue={search}
                        onSearchChange={(e) => setSearch(e.target.value)}
                        searchPlaceholder="Search by name, subject, class..."
                        selectFilters={[
                            { label: 'Class', value: filterClass, onChange: (e) => setFilterClass(e.target.value), options: uniqueClasses.map((c) => ({ value: c, label: c })) },
                            { label: 'Subject', value: filterSubject, onChange: (e) => setFilterSubject(e.target.value), options: uniqueSubjects.map((s) => ({ value: s, label: s })) },
                        ]}
                    />
                    <ListViewToolbar
                        exportColumns={columns}
                        exportRows={filteredRows}
                        exportFilename="teachers-list"
                    />
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <StyledTableRow>
                                    {columns.map((column) => (
                                        <StyledTableCell key={column.id} align="center" style={{ minWidth: column.minWidth }}>
                                            {column.label}
                                        </StyledTableCell>
                                    ))}
                                    <StyledTableCell align="center">Actions</StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            <TableBody>
                                {filteredRows.length > 0 ? (
                                    filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                                        <StyledTableRow key={row.id}>
                                            {columns.map((column) => {
                                                const value = row[column.id];
                                                return (
                                                    <StyledTableCell key={column.id} align="center">
                                                        {column.id === 'teachSubject' && !value ? (
                                                            <Button variant="contained" onClick={() => navigate(`/Admin/teachers/choosesubject/${row.teachSclassID}/${row.id}`)}>
                                                                Add Subject
                                                            </Button>
                                                        ) : (
                                                            value
                                                        )}
                                                    </StyledTableCell>
                                                );
                                            })}
                                            <StyledTableCell align="center">
                                                <Tooltip title="Add another class">
                                                    <IconButton onClick={() => navigate(`/Admin/teachers/addclass/${row.id}`)} color="primary" size="small">
                                                        <AddIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Remove Teacher">
                                                    <IconButton onClick={() => deleteHandler(row.id, "Teacher")} color="error" size="small">
                                                        <PersonRemoveIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <BlueButton variant="contained" size="small" onClick={() => navigate(`/Admin/teachers/teacher/${row.id}`)}>
                                                    View
                                                </BlueButton>
                                            </StyledTableCell>
                                        </StyledTableRow>
                                    ))
                                ) : (
                                    <StyledTableRow>
                                        <StyledTableCell colSpan={4} align="center">
                                            <Typography variant="body1" color="textSecondary">
                                                No teachers available.
                                            </Typography>
                                        </StyledTableCell>
                                    </StyledTableRow>
                                )}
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
                            setRowsPerPage(parseInt(event.target.value, 5));
                            setPage(0);
                        }}
                    />
                    <SpeedDialTemplate actions={actions} />
                </StyledPaper>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Container>
    );
};

export default ShowTeachers;

// 🎨 Styled Components for Modern UI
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
    max-width: 1100px;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
    background: white;
    transition: all 0.3s ease-in-out;

    &:hover {
        transform: scale(1.02);
        box-shadow: 0px 6px 15px rgba(0, 0, 0, 0.2);
    }
`;

const LoadingContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 50vh;
`;

const EmptyStateContainer = styled(Box)`
    text-align: center;
    padding: 20px;
`;
