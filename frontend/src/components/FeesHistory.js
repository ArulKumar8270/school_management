import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Paper, Box, Checkbox, Typography, CircularProgress,
} from '@mui/material';
import { getFeesBySchool } from '../redux/userRelated/userHandle';
import TableTemplate from './TableTemplate';
import DataListFilter from './DataListFilter';
import ListViewToolbar from './ListViewToolbar';
import styled from 'styled-components';

const FeesHistory = () => {
  const dispatch = useDispatch();
  const { currentUser, userDetails, loading } = useSelector((state) => state.user);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getFeesBySchool(currentUser._id));
    }
  }, [currentUser?._id, dispatch]);

  // Ensure userDetails is always an array
  const safeUserDetails = Array.isArray(userDetails) ? userDetails : [];

  const uniqueStudents = [...new Set(safeUserDetails.map(fee => fee.student?.name).filter(Boolean))];
  const uniqueClasses = [...new Set(safeUserDetails.map(fee => fee.class?.sclassName).filter(Boolean))];

  const handleStudentChange = (event) => setSelectedStudent(event.target.value);
  const handleClassChange = (event) => setSelectedClass(event.target.value);

  const groupedByClass = safeUserDetails.reduce((acc, fee) => {
    if (fee?.class?.sclassName) {
      if (!acc[fee.class.sclassName]) acc[fee.class.sclassName] = [];
      acc[fee.class.sclassName].push(fee);
    }
    return acc;
  }, {});

  const FeesCheckbox = () => (
    <CheckboxContainer>
      <Checkbox color="primary" />
    </CheckboxContainer>
  );

  // Build flat list of all fees matching current filters for export
  const feesExportRows = [];
  Object.keys(groupedByClass || {}).forEach((className) => {
    if (selectedClass && className !== selectedClass) return;
    let classFees = (groupedByClass[className] || []).filter(
      (fee) => (!selectedStudent || fee?.student?.name === selectedStudent)
    );
    if (search) {
      const s = search.toLowerCase();
      classFees = classFees.filter((fee) =>
        [fee?.student?.name, fee?.amount, fee?.paymentMethod, fee?.remarks, fee?.date].some(
          (v) => String(v ?? '').toLowerCase().includes(s)
        )
      );
    }
    classFees.forEach((fee) => {
      const date = new Date(fee?.date);
      const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
      feesExportRows.push({
        student: fee?.student?.name || 'N/A',
        school: fee?.school?.schoolName || 'N/A',
        class: fee?.class?.sclassName || 'N/A',
        amount: `$${fee?.amount || 0}`,
        paymentMethod: fee?.paymentMethod || 'N/A',
        date: dateString,
        remarks: fee?.remarks || '',
      });
    });
  });

  return (
    <StyledContainer>
      {loading ? (
        <LoadingContainer>
          <CircularProgress size={50} />
          <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
            Loading Fees History...
          </Typography>
        </LoadingContainer>
      ) : safeUserDetails.length === 0 ? (
        <NoDataContainer>
          <Typography variant="h5" color="error">
            🚫 No Fees Records Found
          </Typography>
        </NoDataContainer>
      ) : (
        <StyledPaper>
          <Typography variant="h6" sx={{ mb: 2 }}>💰 Fees History</Typography>
          <DataListFilter
            searchValue={search}
            onSearchChange={(e) => setSearch(e.target.value)}
            searchPlaceholder="Search by student, amount, date..."
            selectFilters={[
              { label: 'Class', value: selectedClass, onChange: handleClassChange, options: uniqueClasses.map((c) => ({ value: c, label: c })) },
              { label: 'Student', value: selectedStudent, onChange: handleStudentChange, options: uniqueStudents.map((s) => ({ value: s, label: s })) },
            ]}
          />
          <ListViewToolbar
            exportColumns={feesColumns}
            exportRows={feesExportRows}
            exportFilename="fees-history"
          />
          {Object.keys(groupedByClass || {}).map((className) => {
            if (selectedClass && className !== selectedClass) return null;
            let classFees = (groupedByClass[className] || []).filter(
              (fee) => (!selectedStudent || fee?.student?.name === selectedStudent)
            );
            if (search) {
              const s = search.toLowerCase();
              classFees = classFees.filter((fee) =>
                [fee?.student?.name, fee?.amount, fee?.paymentMethod, fee?.remarks, fee?.date].some(
                  (v) => String(v ?? '').toLowerCase().includes(s)
                )
              );
            }

            if (classFees.length === 0) return null;

            const feesRows = classFees.map((fee) => {
              const date = new Date(fee?.date);
              const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
              return {
                student: fee?.student?.name || 'N/A',
                school: fee?.school?.schoolName || 'N/A',
                class: fee?.class?.sclassName || 'N/A',
                amount: `$${fee?.amount || 0}`,
                paymentMethod: fee?.paymentMethod || 'N/A',
                date: dateString,
                remarks: fee?.remarks || '',
                id: fee?._id || '',
              };
            });

            return (
              <Box key={className} sx={{ mt: 3 }}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  {className}
                </Typography>
                <TableTemplate buttonHaver={FeesCheckbox} columns={feesColumns} rows={feesRows} />
              </Box>
            );
          })}
        </StyledPaper>
      )}
    </StyledContainer>
  );
};

export default FeesHistory;

const StyledContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 80vh;
    padding: 20px;
    background: none !important;
`;

const StyledPaper = styled(Paper)`
    width: 100%;
    max-width: 1100px;
    padding: 20px;
    border-radius: 12px;
    box-shadow: none !important;
    background: none !important;
    transition: all 0.3s ease-in-out;
`;

const CheckboxContainer = styled(Box)`
    display: flex;
    justify-content: center;
`;

const LoadingContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 50vh;
`;

const NoDataContainer = styled(Box)`
    text-align: center;
    padding: 20px;
`;

const feesColumns = [
    { id: 'student', label: '👤 Student', minWidth: 170 },
    { id: 'school', label: '🏫 School', minWidth: 200 },
    { id: 'class', label: '📚 Class', minWidth: 150 },
    { id: 'amount', label: '💰 Amount', minWidth: 150 },
    { id: 'paymentMethod', label: '💳 Payment Method', minWidth: 180 },
    { id: 'date', label: '📅 Date', minWidth: 170 },
    { id: 'remarks', label: '📝 Remarks', minWidth: 250 }
];