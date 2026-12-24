import React, { useState } from 'react';
import styled from 'styled-components';
import { Typography, Avatar, Box, Paper, Table, TableBody, TableContainer, TableHead, ToggleButtonGroup, ToggleButton } from '@mui/material';
import ViewListIcon from '@mui/icons-material/ViewList';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useSelector } from 'react-redux';
import { StyledTableCell, StyledTableRow } from '../../components/styles';

const TeacherProfile = () => {
  const { currentUser, response, error } = useSelector((state) => state.user);
  const [viewMode, setViewMode] = useState('summary');

  if (response) console.log(response);
  if (error) console.log(error);

  const primaryClass = currentUser?.teachSclass;
  const extraClasses = Array.isArray(currentUser?.teachSclasses) ? currentUser.teachSclasses : [];
  const allClasses = primaryClass ? [primaryClass, ...extraClasses.filter((c) => c && (c._id || c) !== (primaryClass._id || primaryClass))] : extraClasses;
  const classesDisplay = allClasses.length
    ? allClasses.map((c) => (c && (typeof c === 'object' && c.sclassName ? c.sclassName : c))).filter(Boolean).join(', ')
    : '—';

  const teachSubject = currentUser?.teachSubject;
  const teachSchool = currentUser?.school;

  const detailsRows = [
    { label: 'Name', value: currentUser?.name ?? '—' },
    { label: 'Email', value: currentUser?.email ?? '—' },
    { label: 'Classes', value: classesDisplay },
    { label: 'Subject', value: teachSubject?.subName ?? '—' },
    { label: 'Subject sessions', value: teachSubject?.sessions != null ? String(teachSubject.sessions) : '—' },
    { label: 'School', value: teachSchool?.schoolName ?? '—' },
  ];

  return (
    <ProfileContainer>
      <ProfileCard elevation={3}>
        <AvatarWrapper>
          <StyledAvatar alt="Teacher Avatar">
            {String(currentUser?.name || 'T').charAt(0)}
          </StyledAvatar>
        </AvatarWrapper>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          <Typography variant="h5" align="center" sx={{ fontWeight: 'bold', mt: 2, flex: 1 }}>
            {currentUser?.name}
          </Typography>
          <ToggleButtonGroup value={viewMode} exclusive onChange={(e, v) => v != null && setViewMode(v)} size="small">
            <ToggleButton value="summary"><DashboardIcon sx={{ mr: 0.5 }} /> Summary</ToggleButton>
            <ToggleButton value="list"><ViewListIcon sx={{ mr: 0.5 }} /> List view</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        {viewMode === 'list' ? (
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1 }}>
            <Table size="small">
              <TableHead>
                <StyledTableRow>
                  <StyledTableCell sx={{ fontWeight: 700, width: '38%' }}>Detail</StyledTableCell>
                  <StyledTableCell sx={{ fontWeight: 700 }}>Value</StyledTableCell>
                </StyledTableRow>
              </TableHead>
              <TableBody>
                {detailsRows.map((row, idx) => (
                  <StyledTableRow key={idx} hover>
                    <StyledTableCell>{row.label}</StyledTableCell>
                    <StyledTableCell>{row.value}</StyledTableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <ProfileDetails>
            <ProfileText><strong>Email:</strong> {currentUser?.email ?? '—'}</ProfileText>
            <ProfileText><strong>Classes:</strong> {classesDisplay}</ProfileText>
            <ProfileText><strong>Subject:</strong> {teachSubject?.subName ?? '—'}</ProfileText>
            {teachSubject?.sessions != null && (
              <ProfileText><strong>Sessions:</strong> {teachSubject.sessions}</ProfileText>
            )}
            <ProfileText><strong>School:</strong> {teachSchool?.schoolName ?? '—'}</ProfileText>
          </ProfileDetails>
        )}
      </ProfileCard>
    </ProfileContainer>
  );
};

export default TeacherProfile;

// 🎨 Styled Components for Modern UI
const ProfileContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 85vh;
  background: linear-gradient(135deg, rgba(227, 242, 253, 0.8), rgba(241, 248, 233, 0.8));
  backdrop-filter: blur(10px);
`;

const ProfileCard = styled(Paper)`
  width: 100%;
  max-width: 450px;
  padding: 30px;
  border-radius: 15px;
  text-align: center;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.2);
  }
`;

const AvatarWrapper = styled(Box)`
  display: flex;
  justify-content: center;
`;

const StyledAvatar = styled(Avatar)`
  width: 120px;
  height: 120px;
  font-size: 40px;
  font-weight: bold;
  background: #9B1B4B;
  color: white;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.3);
  }
`;

const ProfileDetails = styled(Box)`
  margin-top: 20px;
`;

const ProfileText = styled(Typography)`
  font-size: 16px;
  color: #555;
  margin-top: 10px;
`;
