import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    Container, Grid, Box, Typography, Button, Card, CardContent,
    TextField, IconButton, InputAdornment, CircularProgress, Paper,
    AppBar, Toolbar, useScrollTrigger, Fade
} from '@mui/material';
import {
    Visibility, VisibilityOff, School, People, Assignment,
    Assessment, CheckCircle, Speed, Security, CloudDone,
    ArrowForward, Menu as MenuIcon
} from '@mui/icons-material';
import styled from 'styled-components';
import { registerUser, getUserDetails, updateUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import Students from "../assets/students.svg";
import FeatureCatalog from '../components/FeatureCatalog';
import { ALL_FEATURE_GROUPS } from '../config/featureCatalog';

const LandingPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [isEditMode, setIsEditMode] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [adminData, setAdminData] = useState({
        name: '',
        schoolName: '',
        email: '',
        password: ''
    });

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [adminNameError, setAdminNameError] = useState(false);
    const [schoolNameError, setSchoolNameError] = useState(false);
    const role = "Admin";

    useEffect(() => {
        if (id) {
            setIsEditMode(true);
            setShowForm(true);
            dispatch(getUserDetails(id, 'Admin'));
        }
    }, [dispatch, id]);

    useEffect(() => {
        if (isEditMode && response && status === 'done') {
            setAdminData({
                name: response.name || '',
                schoolName: response.schoolName || '',
                email: response.email || '',
                password: ''
            });
        }
    }, [isEditMode, response, status]);

    const handleSubmit = (event) => {
        event.preventDefault();
        setLoader(true);

        const name = event.target.adminName.value;
        const schoolName = event.target.schoolName.value;
        const email = event.target.email.value;
        const password = event.target.password.value;

        let isValid = true;
        if (!name) {
            setAdminNameError(true);
            isValid = false;
        } else {
            setAdminNameError(false);
        }

        if (!schoolName) {
            setSchoolNameError(true);
            isValid = false;
        } else {
            setSchoolNameError(false);
        }

        if (!email) {
            setEmailError(true);
            isValid = false;
        } else {
            setEmailError(false);
        }

        if (!isEditMode && !password) {
            setPasswordError(true);
            isValid = false;
        } else {
            setPasswordError(false);
        }

        if (!isValid) {
            setLoader(false);
            return;
        }

        const fields = { name, email, password, role, schoolName };

        if (isEditMode) {
            if (!password) {
                delete fields.password;
            }

            const urlParts = window.location.pathname.split('/');
            const adminId = urlParts[urlParts.length - 1];

            dispatch(updateUser(fields, adminId, 'Admin'))
                .then(() => {
                    setLoader(false);
                    setMessage("School information updated successfully!");
                    setShowPopup(true);
                    setTimeout(() => {
                        navigate('/Admin/schools');
                    }, 2000);
                })
                .catch((error) => {
                    setLoader(false);
                    setMessage("Error updating school information: " + error.message);
                    setShowPopup(true);
                });
        } else {
            dispatch(registerUser(fields, role))
                .then(() => {
                    setLoader(false);
                    navigate('/');
                })
                .catch((error) => {
                    setLoader(false);
                    setMessage("Error registering: " + error.message);
                    setShowPopup(true);
                });
        }
    };

    const scrollToForm = () => {
        setShowForm(true);
        setTimeout(() => {
            document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 100,
    });

    return (
        <LandingContainer>
            {/* Navigation Bar */}
            <StyledAppBar elevation={trigger ? 4 : 0}>
                <Toolbar>
                    <LogoSection>
                        <School sx={{ fontSize: 35, mr: 1, color: '#9B1B4B' }} />
                        <Typography variant="h5" sx={{ fontWeight: 700, color: '#2c2143' }}>
                            Winkites
                        </Typography>
                    </LogoSection>
                    <NavLinks>
                        <NavLink onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                            Home
                        </NavLink>
                        <NavLink onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                            Features
                        </NavLink>
                        <NavLink onClick={() => document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' })}>
                            Contact Us
                        </NavLink>
                        <GetStartedButton onClick={() => navigate('/choose')}>
                            Login
                        </GetStartedButton>
                    </NavLinks>
                </Toolbar>
            </StyledAppBar>

            {/* Hero Section */}
            <HeroSection>
                <Container maxWidth="lg">
                    <Grid container spacing={6} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <HeroContent>
                                <HeroTitle>
                                    Welcome to Winkites
                                    <br />
                                    <GradientText>Your Partner in Education</GradientText>
                                </HeroTitle>
                                <HeroSubtitle>
                                    We are a team of educators and technologists dedicated to providing the best possible education to our students.
                                </HeroSubtitle>
                                <HeroButtons>
                                    <PrimaryButton onClick={scrollToForm}>
                                        Reach Us <ArrowForward sx={{ ml: 1 }} />
                                    </PrimaryButton>
                                    <SecondaryButton onClick={() => navigate('/choose')}>
                                        Sign In
                                    </SecondaryButton>
                                </HeroButtons>
                                <StatsRow>
                                    <StatItem>
                                        <StatNumber>500+</StatNumber>
                                        <StatLabel>Schools</StatLabel>
                                    </StatItem>
                                    <StatItem>
                                        <StatNumber>50K+</StatNumber>
                                        <StatLabel>Students</StatLabel>
                                    </StatItem>
                                    <StatItem>
                                        <StatNumber>99.9%</StatNumber>
                                        <StatLabel>Uptime</StatLabel>
                                    </StatItem>
                                </StatsRow>
                            </HeroContent>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <HeroImageWrapper>
                                <HeroImage src={Students} alt="School Management" />
                                <FloatingCard style={{ top: '10%', right: '10%' }}>
                                    <CheckCircle sx={{ color: '#4caf50', mr: 1 }} />
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        100% Secure
                                    </Typography>
                                </FloatingCard>
                                <FloatingCard style={{ bottom: '10%', left: '10%' }}>
                                    <Speed sx={{ color: '#C48B9A', mr: 1 }} />
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        Lightning Fast
                                    </Typography>
                                </FloatingCard>
                            </HeroImageWrapper>
                        </Grid>
                    </Grid>
                </Container>
            </HeroSection>

            {/* Features Section */}
            <FeaturesSection id="features">
                <Container maxWidth="lg">
                    <SectionTitle>
                        All School Features
                    </SectionTitle>
                    <SectionSubtitle>
                        Every module is listed below: academic, exams, fees, resources, transport, communication, and parent access.
                    </SectionSubtitle>
                    <Box sx={{ mt: 4 }}>
                        <FeatureCatalog
                            groups={ALL_FEATURE_GROUPS}
                            title=""
                            subtitle=""
                        />
                    </Box>
                </Container>
            </FeaturesSection>

            {/* Benefits Section */}
            <BenefitsSection id="benefits">
                <Container maxWidth="lg">
                    <Grid container spacing={6} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <BenefitsList>
                                {benefits.map((benefit, index) => (
                                    <BenefitItem key={index}>
                                        <BenefitIcon>
                                            <CheckCircle sx={{ color: '#4caf50', fontSize: 28 }} />
                                        </BenefitIcon>
                                        <BenefitContent>
                                            <BenefitTitle>{benefit.title}</BenefitTitle>
                                            <BenefitDescription>{benefit.description}</BenefitDescription>
                                        </BenefitContent>
                                    </BenefitItem>
                                ))}
                            </BenefitsList>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <BenefitsImageWrapper>
                                <BenefitsTitle>
                                    Why Choose Winkites?
                                </BenefitsTitle>
                                <BenefitsText>
                                    Join hundreds of schools that have transformed their management processes with our platform. Experience seamless operations, improved communication, and better outcomes.
                                </BenefitsText>
                            </BenefitsImageWrapper>
                        </Grid>
                    </Grid>
                </Container>
            </BenefitsSection>

            {/* Registration Form Section */}
            {/* <Fade in={} timeout={800}> */}
            <FormSection id="registration-form">
                <Container maxWidth="md">
                    <FormCard elevation={12}>
                        <FormHeader>
                            <School sx={{ fontSize: 50, color: '#9B1B4B', mb: 2 }} />
                            <Typography variant="h3" sx={{ fontWeight: 700, color: '#2c2143', mb: 2 }}>
                                {isEditMode ? 'Edit School' : 'Create Your School'}
                            </Typography>
                            <Typography variant="h6" sx={{ color: '#666', mb: 4, lineHeight: 1.6 }}>
                                {isEditMode
                                    ? 'Update your school information below.'
                                    : 'Start your journey today. Set up your school in minutes and unlock powerful management tools.'}
                            </Typography>
                        </FormHeader>
                        <form onSubmit={handleSubmit}>
                            <FormGrid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <StyledTextField
                                        required
                                        fullWidth
                                        id="adminName"
                                        label="Your Full Name"
                                        name="adminName"
                                        autoFocus
                                        defaultValue={isEditMode ? adminData.name : ''}
                                        error={adminNameError}
                                        helperText={adminNameError && 'Name is required'}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <StyledTextField
                                        required
                                        fullWidth
                                        id="schoolName"
                                        label="School Name"
                                        name="schoolName"
                                        autoComplete="off"
                                        defaultValue={isEditMode ? adminData.schoolName : ''}
                                        error={schoolNameError}
                                        helperText={schoolNameError && 'School name is required'}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <StyledTextField
                                        required
                                        fullWidth
                                        id="email"
                                        label="Email Address"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        defaultValue={isEditMode ? adminData.email : ''}
                                        error={emailError}
                                        helperText={emailError && 'Email is required'}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <StyledTextField
                                        required={!isEditMode}
                                        fullWidth
                                        name="password"
                                        label={isEditMode ? "New Password (leave blank to keep current)" : "Password"}
                                        type={toggle ? 'text' : 'password'}
                                        id="password"
                                        autoComplete="new-password"
                                        error={passwordError}
                                        helperText={passwordError && 'Password is required'}
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton onClick={() => setToggle(!toggle)} edge="end">
                                                        {toggle ? <Visibility /> : <VisibilityOff />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <SubmitButton type="submit" fullWidth variant="contained" size="large">
                                        {loader ? (
                                            <CircularProgress size={26} color="inherit" />
                                        ) : (
                                            isEditMode ? "Update School" : "Create School Account"
                                        )}
                                    </SubmitButton>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography align="center" sx={{ color: '#666', mt: 2 }}>
                                        Already have an account?{' '}
                                        <SignInLink onClick={() => navigate('/choose')}>
                                            Sign In
                                        </SignInLink>
                                    </Typography>
                                </Grid>
                            </FormGrid>
                        </form>
                    </FormCard>
                </Container>
            </FormSection>
            {/* </Fade> */}

            {/* Footer */}
            <Footer>
                <Container maxWidth="lg">
                    <Grid container spacing={4}>
                        <Grid item xs={12} md={4}>
                            <FooterLogo>
                                <School sx={{ fontSize: 35, mr: 1 }} />
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                    Winkites
                                </Typography>
                            </FooterLogo>
                            <FooterText>
                                Empowering schools with modern management solutions. Transform your educational institution today.
                            </FooterText>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <FooterTitle>Quick Links</FooterTitle>
                            <FooterLink onClick={() => navigate('/choose')}>Login</FooterLink>
                            <FooterLink onClick={scrollToForm}>Get Started</FooterLink>
                            <FooterLink>About Us</FooterLink>
                            <FooterLink>Contact</FooterLink>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <FooterTitle>Contact</FooterTitle>
                            <FooterText>Email: bussiness@nicknameinfotech.com</FooterText>
                            <FooterText>Phone: +91 88078 34582</FooterText>
                            <FooterText>Address: 69/3A, Sarvamangala Colony, Pudur, Ashok Nagar, Chennai, Tamil Nadu 600083</FooterText>
                        </Grid>
                    </Grid>
                    <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />
                    <Typography align="center" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                        © {new Date().getFullYear()} Winkites. All rights reserved.
                    </Typography>
                </Container>
            </Footer>

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </LandingContainer>
    );
};

export default LandingPage;

// 🎨 Styled Components
const LandingContainer = styled.div`
    width: 100%;
    overflow-x: hidden;
`;

const StyledAppBar = styled(AppBar)`
    background: rgba(255, 255, 255, 0.98) !important;
    backdrop-filter: blur(10px);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05) !important;
    padding: 8px 0;
`;

const LogoSection = styled(Box)`
    display: flex;
    align-items: center;
    flex-grow: 1;
`;

const NavLinks = styled(Box)`
    display: flex;
    gap: 32px;
    align-items: center;

    @media (max-width: 768px) {
        display: none;
    }
`;

const NavLink = styled(Typography)`
    color: #2c2143;
    font-weight: 500;
    cursor: pointer;
    transition: color 0.3s ease;

    &:hover {
        color: #9B1B4B;
    }
`;

const GetStartedButton = styled(Button)`
    background: linear-gradient(135deg, #9B1B4B, #7A153C) !important;
    color: white !important;
    padding: 10px 24px !important;
    border-radius: 25px !important;
    text-transform: none !important;
    font-weight: 600 !important;
    box-shadow: 0 4px 15px rgba(127, 86, 218, 0.3) !important;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(127, 86, 218, 0.4) !important;
    }
`;

const HeroSection = styled(Box)`
    padding: 140px 0 100px;
    background: linear-gradient(135deg, #f6f8fb 0%, #ffffff 100%);
    position: relative;
    overflow: hidden;

    &::before {
        content: '';
        position: absolute;
        top: -50%;
        right: -20%;
        width: 800px;
        height: 800px;
        background: radial-gradient(circle, rgba(127, 86, 218, 0.1) 0%, transparent 70%);
        border-radius: 50%;
    }
`;

const HeroContent = styled(Box)`
    position: relative;
    z-index: 2;
`;

const HeroTitle = styled(Typography)`
    font-size: 3.5rem !important;
    font-weight: 800 !important;
    line-height: 1.2 !important;
    color: #2c2143;
    margin-bottom: 24px !important;

    @media (max-width: 768px) {
        font-size: 2.5rem !important;
    }
`;

const GradientText = styled.span`
    background: linear-gradient(135deg, #9B1B4B 0%, #C48B9A 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
`;

const HeroSubtitle = styled(Typography)`
    font-size: 1.25rem !important;
    color: #64748b !important;
    line-height: 1.8 !important;
    margin-bottom: 40px !important;
    max-width: 600px;
`;

const HeroButtons = styled(Box)`
    display: flex;
    gap: 20px;
    margin-bottom: 60px;

    @media (max-width: 768px) {
        flex-direction: column;
    }
`;

const PrimaryButton = styled(Button)`
    background: linear-gradient(135deg, #9B1B4B, #7A153C) !important;
    color: white !important;
    padding: 16px 40px !important;
    font-size: 1.1rem !important;
    border-radius: 30px !important;
    text-transform: none !important;
    font-weight: 600 !important;
    box-shadow: 0 8px 25px rgba(127, 86, 218, 0.3) !important;
    transition: all 0.3s ease !important;

    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 12px 35px rgba(127, 86, 218, 0.4) !important;
    }
`;

const SecondaryButton = styled(Button)`
    color: #9B1B4B !important;
    border: 2px solid #9B1B4B !important;
    padding: 14px 40px !important;
    font-size: 1.1rem !important;
    border-radius: 30px !important;
    text-transform: none !important;
    font-weight: 600 !important;
    transition: all 0.3s ease !important;

    &:hover {
        background: #9B1B4B !important;
        color: white !important;
        transform: translateY(-3px);
    }
`;

const StatsRow = styled(Box)`
    display: flex;
    gap: 60px;
    margin-top: 20px;

    @media (max-width: 768px) {
        gap: 30px;
    }
`;

const StatItem = styled(Box)`
    text-align: left;
`;

const StatNumber = styled(Typography)`
    font-size: 2.5rem !important;
    font-weight: 700 !important;
    background: linear-gradient(135deg, #9B1B4B 0%, #C48B9A 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
`;

const StatLabel = styled(Typography)`
    color: #64748b !important;
    font-weight: 500 !important;
    font-size: 0.95rem !important;
`;

const HeroImageWrapper = styled(Box)`
    position: relative;
    animation: float 6s ease-in-out infinite;

    @keyframes float {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-20px);
        }
    }
`;

const HeroImage = styled.img`
    width: 100%;
    height: auto;
    filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.1));
`;

const FloatingCard = styled(Paper)`
    position: absolute;
    padding: 12px 20px !important;
    border-radius: 50px !important;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1) !important;
    display: flex;
    align-items: center;
    background: white !important;
    animation: bounce 3s ease-in-out infinite;

    @keyframes bounce {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
`;

const FeaturesSection = styled(Box)`
    padding: 100px 0;
    background: white;
`;

const SectionTitle = styled(Typography)`
    font-size: 2.5rem !important;
    font-weight: 700 !important;
    text-align: center;
    color: #2c2143;
    margin-bottom: 16px !important;
`;

const SectionSubtitle = styled(Typography)`
    font-size: 1.1rem !important;
    text-align: center;
    color: #64748b;
`;

const FeatureCard = styled(Card)`
    height: 100%;
    padding: 32px 24px !important;
    text-align: center;
    border-radius: 20px !important;
    border: 1px solid rgba(0, 0, 0, 0.05) !important;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06) !important;
    transition: all 0.4s ease !important;

    &:hover {
        transform: translateY(-10px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12) !important;
    }
`;

const FeatureIcon = styled(Box)`
    width: 70px;
    height: 70px;
    margin: 0 auto 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, rgba(127, 86, 218, 0.1), rgba(33, 150, 243, 0.1));
    color: #9B1B4B;

    .MuiSvgIcon-root {
        font-size: 35px;
    }
`;

const FeatureTitle = styled(Typography)`
    font-size: 1.25rem !important;
    font-weight: 600 !important;
    color: #2c2143;
    margin-bottom: 12px !important;
`;

const FeatureDescription = styled(Typography)`
    color: #64748b !important;
    line-height: 1.6 !important;
`;

const BenefitsSection = styled(Box)`
    padding: 100px 0;
    background: linear-gradient(135deg, #f6f8fb 0%, #ffffff 100%);
`;

const BenefitsList = styled(Box)`
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

const BenefitItem = styled(Box)`
    display: flex;
    gap: 20px;
    padding: 24px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;

    &:hover {
        transform: translateX(10px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }
`;

const BenefitIcon = styled(Box)`
    flex-shrink: 0;
`;

const BenefitContent = styled(Box)``;

const BenefitTitle = styled(Typography)`
    font-size: 1.1rem !important;
    font-weight: 600 !important;
    color: #2c2143;
    margin-bottom: 8px !important;
`;

const BenefitDescription = styled(Typography)`
    color: #64748b !important;
    line-height: 1.6 !important;
`;

const BenefitsImageWrapper = styled(Box)`
    padding: 40px;
`;

const BenefitsTitle = styled(Typography)`
    font-size: 2.5rem !important;
    font-weight: 700 !important;
    color: #2c2143;
    margin-bottom: 24px !important;
`;

const BenefitsText = styled(Typography)`
    font-size: 1.1rem !important;
    color: #64748b;
    line-height: 1.8 !important;
`;

const FormSection = styled(Box)`
    padding: 100px 0;
    background: linear-gradient(135deg, #9B1B4B 0%, #7A153C 100%);
`;

const FormCard = styled(Paper)`
    padding: 60px 50px !important;
    border-radius: 30px !important;
    background: white !important;

    @media (max-width: 768px) {
        padding: 40px 30px !important;
    }
`;

const FormHeader = styled(Box)`
    text-align: center;
    margin-bottom: 40px;
`;

const FormGrid = styled(Grid)``;

const StyledTextField = styled(TextField)`
    & .MuiOutlinedInput-root {
        border-radius: 12px;
        background: rgba(127, 86, 218, 0.02);
        
        &:hover fieldset {
            border-color: #9B1B4B;
        }
        
        &.Mui-focused fieldset {
            border-color: #9B1B4B;
            border-width: 2px;
        }
    }

    & .MuiInputLabel-root.Mui-focused {
        color: #9B1B4B;
    }
`;

const SubmitButton = styled(Button)`
    background: linear-gradient(135deg, #9B1B4B, #7A153C) !important;
    color: white !important;
    padding: 16px !important;
    font-size: 1.1rem !important;
    border-radius: 12px !important;
    text-transform: none !important;
    font-weight: 600 !important;
    box-shadow: 0 8px 25px rgba(127, 86, 218, 0.3) !important;
    transition: all 0.3s ease !important;

    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 12px 35px rgba(127, 86, 218, 0.4) !important;
    }
`;

const SignInLink = styled.span`
    color: #9B1B4B;
    font-weight: 600;
    cursor: pointer;
    transition: color 0.3s ease;

    &:hover {
        color: #7A153C;
        text-decoration: underline;
    }
`;

const Footer = styled(Box)`
    background: #2c2143;
    color: white;
    padding: 60px 0 30px;
`;

const FooterLogo = styled(Box)`
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    color: white;
`;

const FooterTitle = styled(Typography)`
    font-size: 1.2rem !important;
    font-weight: 700 !important;
    margin-bottom: 20px !important;
    color: white;
`;

const FooterText = styled(Typography)`
    color: rgba(255, 255, 255, 0.7) !important;
    margin-bottom: 12px !important;
    line-height: 1.6 !important;
`;

const FooterLink = styled(Typography)`
    color: rgba(255, 255, 255, 0.7) !important;
    margin-bottom: 12px !important;
    cursor: pointer;
    transition: color 0.3s ease;

    &:hover {
        color: white !important;
    }
`;

const Divider = styled.div`
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

// 📊 Data
const features = [
    {
        icon: <People />,
        title: "Student Management",
        description: "Efficiently manage student records, enrollment, and academic progress in one place."
    },
    {
        icon: <Assignment />,
        title: "Attendance Tracking",
        description: "Real-time attendance monitoring with automated reports and notifications."
    },
    {
        icon: <Assessment />,
        title: "Grade Management",
        description: "Streamline grading, generate report cards, and track academic performance."
    },
    {
        icon: <Security />,
        title: "Secure & Reliable",
        description: "Bank-level security with 99.9% uptime guarantee for your data protection."
    },
];

const benefits = [
    {
        title: "Save Time & Resources",
        description: "Automate administrative tasks and reduce manual work by up to 70%."
    },
    {
        title: "Improve Communication",
        description: "Seamless communication between teachers, students, and parents."
    },
    {
        title: "Data-Driven Insights",
        description: "Make informed decisions with comprehensive analytics and reports."
    },
    {
        title: "Easy Integration",
        description: "Integrate with existing systems and tools with our flexible API."
    },
    {
        title: "24/7 Support",
        description: "Round-the-clock customer support to help you whenever you need."
    },
];

