import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    Button, Box, Typography, TextField, CssBaseline,
    IconButton, InputAdornment, CircularProgress, Checkbox, FormControlLabel
} from '@mui/material';
import { Visibility, VisibilityOff, EmailOutlined, LockOutlined, PersonOutline, BadgeOutlined } from '@mui/icons-material';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import { INSTIKIT } from '../theme/instikit';

const LoginPage = ({ role }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [guestLoader, setGuestLoader] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [remember, setRemember] = useState(true);

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [rollNumberError, setRollNumberError] = useState(false);
    const [studentNameError, setStudentNameError] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setLoader(true);

        if (role === "Student") {
            const rollNum = event.target.rollNumber.value;
            const studentName = event.target.studentName.value;
            const password = event.target.password.value;

            if (!rollNum || !studentName || !password) {
                if (!rollNum) setRollNumberError(true);
                if (!studentName) setStudentNameError(true);
                if (!password) setPasswordError(true);
                setLoader(false);
                return;
            }

            const fields = { rollNum, studentName, password };
            dispatch(loginUser(fields, role));
        } else {
            const email = event.target.email.value;
            const password = event.target.password.value;

            if (!email || !password) {
                if (!email) setEmailError(true);
                if (!password) setPasswordError(true);
                setLoader(false);
                return;
            }

            const fields = { email, password };
            dispatch(loginUser(fields, role));
        }
    };

    const guestModeHandler = () => {
        setGuestLoader(true);
        const password = "zxc";

        const loginCredentials = {
            Admin: { email: "yogendra@12", password },
            Student: { rollNum: "1", studentName: "Dipesh Awasthi", password },
            Teacher: { email: "tony@12", password },
            Parent: { email: "parent@school.com", password },
        };

        if (!loginCredentials[role]) {
            setGuestLoader(false);
            setMessage("Guest login is not available for this role.");
            setShowPopup(true);
            return;
        }

        dispatch(loginUser(loginCredentials[role], role));
    };

    useEffect(() => {
        if (status === 'success' || currentUser !== null) {
            navigate(`/${currentRole}/dashboard`);
        } else if (status === 'failed') {
            setMessage(response);
            setShowPopup(true);
            setLoader(false);
            setGuestLoader(false);
        } else if (status === 'error') {
            setMessage("Network Error");
            setShowPopup(true);
            setLoader(false);
            setGuestLoader(false);
        }
    }, [status, currentRole, navigate, error, response, currentUser]);

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#fff', display: 'flex', justifyContent: 'center' }}>
            <CssBaseline />
            <Box sx={{ width: '100%', maxWidth: 430, px: 3, pt: 6, pb: 4, display: 'flex', flexDirection: 'column' }}>
                <Box
                    sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        bgcolor: INSTIKIT.maroon,
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: 26,
                        mb: 5,
                        mx: 'auto',
                    }}
                >
                    S
                </Box>
                <Typography sx={{ fontWeight: 800, fontSize: 32, color: '#111', mb: 0.5 }}>
                    Welcome Back 👋
                </Typography>
                <Typography sx={{ color: INSTIKIT.muted, mb: 4 }}>
                    Sign in to your account to continue
                </Typography>
                {error && <div role="alert" style={{color:"#b00020",marginBottom:12,fontWeight:600}}>{error}</div>}<form onSubmit={handleSubmit}>
                    {role === "Student" ? (
                        <>
                            <FieldLabel>Roll Number</FieldLabel>
                            <TextField
                                required
                                fullWidth
                                id="rollNumber"
                                name="rollNumber"
                                type="number"
                                placeholder="Roll Number"
                                autoFocus
                                error={rollNumberError}
                                helperText={rollNumberError && 'Roll Number is required'}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <BadgeOutlined sx={{ color: '#B0B0B0' }} />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ mb: 2.5 }}
                            />
                            <FieldLabel>Name</FieldLabel>
                            <TextField
                                required
                                fullWidth
                                id="studentName"
                                name="studentName"
                                placeholder="Name"
                                error={studentNameError}
                                helperText={studentNameError && 'Name is required'}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonOutline sx={{ color: '#B0B0B0' }} />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ mb: 2.5 }}
                            />
                        </>
                    ) : (
                        <>
                            <FieldLabel>Email or Username</FieldLabel>
                            <TextField
                                required
                                fullWidth
                                id="email"
                                name="email"
                                autoComplete="email"
                                placeholder="Email or Username"
                                error={emailError}
                                helperText={emailError && 'Email is required'}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailOutlined sx={{ color: '#B0B0B0' }} />
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ mb: 2.5 }}
                            />
                        </>
                    )}
                    <FieldLabel>Password</FieldLabel>
                    <TextField
                        required
                        fullWidth
                        name="password"
                        placeholder="Password"
                        type={toggle ? 'text' : 'password'}
                        id="password"
                        error={passwordError}
                        helperText={passwordError && 'Password is required'}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockOutlined sx={{ color: '#B0B0B0' }} />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setToggle(!toggle)} edge="end">
                                        {toggle ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{ mb: 1 }}
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                sx={{ color: INSTIKIT.maroon, '&.Mui-checked': { color: INSTIKIT.maroon } }}
                            />
                        }
                        label="Remember Me"
                    />
                    <Typography
                        onClick={() => navigate('/choose')}
                        sx={{ textAlign: 'center', color: INSTIKIT.maroon, fontWeight: 600, cursor: 'pointer', mt: 3, mb: 8 }}
                    >
                        Change Role
                    </Typography>
                    <Button
                        type="submit"
                        fullWidth
                        disabled={loader}
                        sx={{
                            mt: 'auto',
                            bgcolor: INSTIKIT.signIn,
                            color: '#fff',
                            py: 1.6,
                            fontSize: 16,
                            '&:hover': { bgcolor: INSTIKIT.signInHover },
                        }}
                    >
                        {loader ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
                    </Button>
                    <Button
                        fullWidth
                        onClick={guestModeHandler}
                        disabled={guestLoader}
                        sx={{ mt: 1.5, color: INSTIKIT.maroon }}
                    >
                        {guestLoader ? "Please wait..." : "Sign in as Guest"}
                    </Button>
                </form>
            </Box>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

const FieldLabel = ({ children }) => (
    <Typography sx={{ fontWeight: 600, mb: 0.8, color: '#222' }}>{children}</Typography>
);

export default LoginPage;
