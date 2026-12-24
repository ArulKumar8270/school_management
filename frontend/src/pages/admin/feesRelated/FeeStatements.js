import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Typography, CircularProgress,
  Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import DataListFilter from '../../../components/DataListFilter';
import ListViewToolbar from '../../../components/ListViewToolbar';
import { getFeesBySchool } from '../../../redux/userRelated/userHandle';
import { getAllStudents } from '../../../redux/studentRelated/studentHandle';
import styled from 'styled-components';

const FeeStatements = () => {
  const dispatch = useDispatch();
  const { currentUser, userDetails, loading } = useSelector((state) => state.user);
  const { studentsList } = useSelector((state) => state.student);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getFeesBySchool(currentUser._id));
      dispatch(getAllStudents(currentUser._id));
    }
  }, [currentUser?._id, dispatch]);

  const safeUserDetails = Array.isArray(userDetails) ? userDetails : [];
  const safeStudentsList = Array.isArray(studentsList) ? studentsList : [];

  const uniqueClasses = [...new Set(safeUserDetails.map((f) => f.class?.sclassName).filter(Boolean))];

  const byStudent = safeUserDetails.reduce((acc, fee) => {
    const sid = fee.student?._id || fee.student;
    const name = fee.student?.name || 'Unknown';
    if (!acc[sid]) acc[sid] = { name, total: 0, count: 0, lastDate: null, class: fee.class?.sclassName };
    acc[sid].total += Number(fee.amount) || 0;
    acc[sid].count += 1;
    if (fee.date && (!acc[sid].lastDate || new Date(fee.date) > new Date(acc[sid].lastDate))) {
      acc[sid].lastDate = fee.date;
    }
    return acc;
  }, {});

  let statementList = Object.entries(byStudent).map(([id, data]) => ({ id, ...data }));
  if (selectedClass) statementList = statementList.filter((s) => s.class === selectedClass);
  if (selectedStudent) statementList = statementList.filter((s) => s.id === selectedStudent);
  if (search) statementList = statementList.filter((s) =>
    String(s.name ?? '').toLowerCase().includes(search.toLowerCase())
  );
  const feeStatementsExportColumns = [
    { id: 'name', label: 'Student' },
    { id: 'class', label: 'Class' },
    { id: 'total', label: 'Total Paid' },
    { id: 'count', label: 'Payments' },
    { id: 'lastDateFormatted', label: 'Last Payment' },
  ];
  const feeStatementsExportRows = statementList.map((row) => ({
    name: row.name,
    class: row.class || 'N/A',
    total: row.total,
    count: row.count,
    lastDateFormatted: row.lastDate ? new Date(row.lastDate).toLocaleDateString() : 'N/A',
  }));

  return (
    <StyledContainer>
      <Typography variant="h5" sx={{ mb: 3 }}>📄 Fee Statements (Send / View for Students)</Typography>
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <DataListFilter
            searchValue={search}
            onSearchChange={(e) => setSearch(e.target.value)}
            searchPlaceholder="Search by student name..."
            selectFilters={[
              { label: 'Class', value: selectedClass, onChange: (e) => setSelectedClass(e.target.value), options: uniqueClasses.map((c) => ({ value: c, label: c })) },
              { label: 'Student', value: selectedStudent, onChange: (e) => setSelectedStudent(e.target.value), options: safeStudentsList.map((s) => ({ value: s._id, label: `${s.name} (Roll: ${s.rollNum})` })) },
            ]}
          />
          <ListViewToolbar
            exportColumns={feeStatementsExportColumns}
            exportRows={feeStatementsExportRows}
            exportFilename="fee-statements"
          />
          <TableContainer component={Paper} elevation={1}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell><strong>Student</strong></TableCell>
                  <TableCell><strong>Class</strong></TableCell>
                  <TableCell align="right"><strong>Total Paid</strong></TableCell>
                  <TableCell align="right"><strong>Payments</strong></TableCell>
                  <TableCell><strong>Last Payment</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {statementList.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center">No fee records to show.</TableCell>
                  </TableRow>
                ) : (
                  statementList.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.class || 'N/A'}</TableCell>
                      <TableCell align="right">${row.total}</TableCell>
                      <TableCell align="right">{row.count}</TableCell>
                      <TableCell>{row.lastDate ? new Date(row.lastDate).toLocaleDateString() : 'N/A'}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Use this view to share fee details with students. You can filter by class or student and share the statement.
          </Typography>
        </>
      )}
    </StyledContainer>
  );
};

export default FeeStatements;

const StyledContainer = styled(Box)`
  padding: 24px;
  max-width: 1000px;
  margin: 0 auto;
`;
