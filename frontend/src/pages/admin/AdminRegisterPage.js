import * as React from 'react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Box, Typography, TextField, IconButton, InputAdornment, CircularProgress } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import AuthShell from "../../components/AuthShell";
import { registerUser } from '../../redux/userRelated/userHandle';
import styled from 'styled-components';
import Popup from '../../components/Popup';


const AdminRegisterPage = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);;

    const [toggle, setToggle] = useState(false)
    const [loader, setLoader] = useState(false)
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [adminNameError, setAdminNameError] = useState(false);
    const [schoolNameError, setSchoolNameError] = useState(false);
    const role = "Admin"

    const handleSubmit = (event) => {
        event.preventDefault();

        const name = event.target.adminName.value;
        const schoolName = event.target.schoolName.value;
        const email = event.target.email.value;
        const password = event.target.password.value;

        if (!name || !schoolName || !email || !password) {
            if (!name) setAdminNameError(true);
            if (!schoolName) setSchoolNameError(true);
            if (!email) setEmailError(true);
            if (!password) setPasswordError(true);
            return;
        }

        const fields = { name, email, password, role, schoolName }
        setLoader(true)
        dispatch(registerUser(fields, role))
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'adminName') setAdminNameError(false);
        if (name === 'schoolName') setSchoolNameError(false);
    };

    useEffect(() => {
        if (status === 'success' || (currentUser !== null && currentRole === 'Admin')) {
            navigate('/Admin/dashboard');
        }
        else if (status === 'failed') {
            setMessage(response)
            setShowPopup(true)
            setLoader(false)
        }
        else if (status === 'error') {
            console.log(error)
        }
    }, [status, currentUser, currentRole, navigate, error, response]);

    return (
        <AuthShell>
            <Box className="label">New school</Box>
            <Typography component="h1" sx={{ mt: 2, fontSize: 'clamp(32px, 4vw, 44px)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.02, color: 'text.primary' }}>
                Create your school
            </Typography>
            <Typography sx={{ mt: 1.5, color: 'text.secondary', fontSize: 16 }}>
                Register as the admin. You will be able to add classes, teachers and students and manage everything from one dashboard.
            </Typography>
            <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
                <TextField margin="normal" required fullWidth id="adminName" label="Your name" name="adminName" autoComplete="name" autoFocus
                    error={adminNameError} helperText={adminNameError && 'Name is required'} onChange={handleInputChange} />
                <TextField margin="normal" required fullWidth id="schoolName" label="School name" name="schoolName" autoComplete="off"
                    error={schoolNameError} helperText={schoolNameError && 'School name is required'} onChange={handleInputChange} />
                <TextField margin="normal" required fullWidth id="email" label="Email" name="email" autoComplete="email"
                    error={emailError} helperText={emailError && 'Email is required'} onChange={handleInputChange} />
                <TextField margin="normal" required fullWidth name="password" label="Password" type={toggle ? 'text' : 'password'} id="password" autoComplete="new-password"
                    error={passwordError} helperText={passwordError && 'Password is required'} onChange={handleInputChange}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={() => setToggle(!toggle)} aria-label={toggle ? 'Hide password' : 'Show password'} edge="end">
                                    {toggle ? <Visibility /> : <VisibilityOff />}
                                </IconButton>
                            </InputAdornment>
                        ),
                    }} />
                <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 2.5 }} disabled={loader}>
                    {loader ? <CircularProgress size={22} color="inherit" /> : 'Create account'}
                </Button>
                <Box sx={{ mt: 3, fontSize: 15, color: 'text.secondary' }}>
                    Already have an account? <StyledLink to="/Adminlogin" style={{ fontWeight: 500 }}>Sign in</StyledLink>
                </Box>
            </Box>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </AuthShell>
    )
}

export default AdminRegisterPage

const StyledLink = styled(Link)`
    color: #111112;
    text-decoration: underline;
    text-underline-offset: 3px;
`;
