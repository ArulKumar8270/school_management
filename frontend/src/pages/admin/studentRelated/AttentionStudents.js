import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Typography, CircularProgress, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow,
} from '@mui/material';
import DataListFilter from '../../../components/DataListFilter';
import ListViewToolbar from '../../../components/ListViewToolbar';
import { getAllStudents } from '../../../redux/studentRelated/studentHandle';
import { useNavigate } from 'react-router-dom';
import { BlueButton } from '../../../components/buttonStyles';
import styled from 'styled-components';

const AttentionStudents = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);
  const { studentsList, loading } = useSelector((state) => state.student);
  const [selectedClass, setSelectedClass] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getAllStudents(currentUser._id));
    }
  }, [currentUser?._id, dispatch]);

  const safeStudentsList = Array.isArray(studentsList) ? studentsList : [];

  const summary = safeStudentsList.map((s) => {
    const attendance = Array.isArray(s.attendance) ? s.attendance : [];
    const present = attendance.filter((a) => a?.status === 'Present').length;
    const absent = attendance.filter((a) => a?.status === 'Absent').length;
    const total = present + absent;
    const needsAttention = absent > 3 || (total > 0 && absent / total > 0.3);
    return {
      _id: s._id,
      name: s?.name ?? 'N/A',
      rollNum: s?.rollNum ?? 'N/A',
      class: s?.sclassName?.sclassName ?? 'N/A',
      classId: s?.sclassName?._id,
      present,
      absent,
      total,
      needsAttention,
    };
  });

  const uniqueClasses = [...new Set(summary.map((s) => s.class).filter(Boolean))];
  let filtered = summary;
  if (selectedClass) filtered = summary.filter((s) => s.class === selectedClass);
  if (search) filtered = filtered.filter((s) =>
    [s.name, s.rollNum, s.class].some((v) => String(v ?? '').toLowerCase().includes(search.toLowerCase()))
  );
  const attentionOnly = filtered.filter((s) => s.needsAttention);
  const displayRows = attentionOnly.length ? attentionOnly : filtered;
  const attentionExportColumns = [
    { id: 'name', label: 'Name' },
    { id: 'rollNum', label: 'Roll No' },
    { id: 'class', label: 'Class' },
    { id: 'present', label: 'Present' },
    { id: 'absent', label: 'Absent' },
    { id: 'status', label: 'Status' },
  ];
  const attentionExportRows = displayRows.map((r) => ({
    name: r.name,
    rollNum: r.rollNum,
    class: r.class,
    present: r.present,
    absent: r.absent,
    status: r.needsAttention ? 'Needs attention' : 'OK',
  }));

  return (
    <StyledContainer>
      <Typography variant="h5" sx={{ mb: 2 }}>📊 Student Attention Summary</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Students with high absence or low attendance are flagged for attention.
      </Typography>
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <DataListFilter
            searchValue={search}
            onSearchChange={(e) => setSearch(e.target.value)}
            searchPlaceholder="Search by name, roll no, class..."
            selectFilters={[{ label: 'Class', value: selectedClass, onChange: (e) => setSelectedClass(e.target.value), options: uniqueClasses.map((c) => ({ value: c, label: c })) }]}
          />
          <ListViewToolbar
            exportColumns={attentionExportColumns}
            exportRows={attentionExportRows}
            exportFilename="attention-students"
          />
          <TableContainer component={Paper} elevation={1}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Roll No</strong></TableCell>
                  <TableCell><strong>Class</strong></TableCell>
                  <TableCell align="right"><strong>Present</strong></TableCell>
                  <TableCell align="right"><strong>Absent</strong></TableCell>
                  <TableCell align="right"><strong>Status</strong></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {displayRows.map((row) => (
                  <TableRow key={row._id} sx={{ bgcolor: row.needsAttention ? 'action.hover' : undefined }}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.rollNum}</TableCell>
                    <TableCell>{row.class}</TableCell>
                    <TableCell align="right">{row.present}</TableCell>
                    <TableCell align="right">{row.absent}</TableCell>
                    <TableCell align="right">
                      {row.needsAttention ? (
                        <Typography component="span" color="error" variant="body2">Needs attention</Typography>
                      ) : (
                        <Typography component="span" color="text.secondary" variant="body2">OK</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <BlueButton size="small" onClick={() => navigate(`/Admin/students/student/${row._id}`)}>
                        View
                      </BlueButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {filtered.length === 0 && (
            <Typography color="text.secondary" sx={{ py: 3 }}>No students found.</Typography>
          )}
        </>
      )}
    </StyledContainer>
  );
};

export default AttentionStudents;

const StyledContainer = styled(Box)`
  padding: 24px;
  max-width: 1000px;
  margin: 0 auto;
`;
