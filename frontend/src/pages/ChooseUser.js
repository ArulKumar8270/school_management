import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid, Paper, Box, Container, CircularProgress, Backdrop, Typography
} from '@mui/material';
import { AccountCircle, School, Group, FamilyRestroom } from '@mui/icons-material';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import { INSTIKIT } from '../theme/instikit';

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const password = "zxc";

  const { status, currentUser, currentRole } = useSelector(state => state.user);

  const [loader, setLoader] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (visitor === "guest") {
      const credentials = {
        Admin: { email: "yogendra@12", password },
        Student: { rollNum: "1", studentName: "Dipesh Awasthi", password },
        Teacher: { email: "tony@12", password },
        Parent: { email: "parent@school.com", password }
      };
      setLoader(true);
      dispatch(loginUser(credentials[user], user));
    } else {
      navigate(`/${user}login`);
    }
  };

  useEffect(() => {
    if (status === 'success' || currentUser !== null) {
      navigate(`/${currentRole}/dashboard`);
    } else if (status === 'error') {
      setLoader(false);
      setMessage("Network Error");
      setShowPopup(true);
    }
  }, [status, currentRole, navigate, currentUser]);

  return (
    <StyledContainer>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{
            width: 56, height: 56, borderRadius: 2, bgcolor: INSTIKIT.maroon, color: '#fff',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 26, mb: 2
          }}>S</Box>
          <Typography sx={{ fontWeight: 800, fontSize: 28 }}>Choose your role</Typography>
          <Typography sx={{ color: INSTIKIT.muted }}>Sign in to continue</Typography>
        </Box>
        <Grid container spacing={3} justifyContent="center">
          {userTypes.map(({ label, icon, role }) => (
            <Grid item xs={12} sm={6} md={4} key={role}>
              <UserCard onClick={() => navigateHandler(role)}>
                <IconContainer>{icon}</IconContainer>
                <Title>{label}</Title>
                <Description>{descriptions[role]}</Description>
              </UserCard>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loader}>
        <CircularProgress color="inherit" />
        <Typography variant="h6" sx={{ mt: 2 }}>Please Wait...</Typography>
      </Backdrop>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </StyledContainer>
  );
};

export default ChooseUser;

const StyledContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  background: #ffffff;
`;

const UserCard = styled(Paper)`
  padding: 2.5rem;
  text-align: center;
  border-radius: 20px;
  background: white !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08) !important;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 1px solid #F1F1F1;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 30px rgba(155, 27, 75, 0.12) !important;
    border-color: #9B1B4B;
  }
`;

const IconContainer = styled(Box)`
  margin-bottom: 1.5rem;
  color: #9B1B4B;
  
  .MuiSvgIcon-root {
    font-size: 3.5rem;
  }
`;

const Title = styled(Typography).attrs({ variant: "h5" })`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const Description = styled(Typography).attrs({ variant: "body2" })`
  color: #8A8A8A;
  font-size: 1rem;
  line-height: 1.6;
  margin-top: 0.5rem;
`;

const userTypes = [
  { label: "Admin", icon: <AccountCircle fontSize="large" />, role: "Admin" },
  { label: "Student", icon: <School fontSize="large" />, role: "Student" },
  { label: "Teacher", icon: <Group fontSize="large" />, role: "Teacher" },
  { label: "Parent", icon: <FamilyRestroom fontSize="large" />, role: "Parent" }
];

const descriptions = {
  Admin: "Manage app data & control settings.",
  Student: "Explore courses & assignments.",
  Teacher: "Create courses & track progress.",
  Parent: "Follow attendance, fees, homework, and school updates."
};
