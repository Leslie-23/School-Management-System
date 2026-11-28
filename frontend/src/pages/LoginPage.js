import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Button,
  Box,
  Typography,
  TextField,
  IconButton,
  InputAdornment,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import AuthShell from "../components/AuthShell";
import { DEMO } from "../demo";
import styled from "styled-components";
import { loginUser } from "../redux/userRelated/userHandle";
import Popup from "../components/Popup";


const SHOW = { InputLabelProps: { shrink: true } };

const LoginPage = ({ role }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status, currentUser, response, error, currentRole } = useSelector(
    (state) => state.user
  );

  const [toggle, setToggle] = useState(false);
  const [guestLoader, setGuestLoader] = useState(false);
  const [loader, setLoader] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [rollNumberError, setRollNumberError] = useState(false);
  const [studentNameError, setStudentNameError] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (role === "Student") {
      const rollNum = event.target.rollNumber.value;
      const studentName = event.target.studentName.value;
      const password = event.target.password.value;

      if (!rollNum || !studentName || !password) {
        if (!rollNum) setRollNumberError(true);
        if (!studentName) setStudentNameError(true);
        if (!password) setPasswordError(true);
        return;
      }
      const fields = { rollNum, studentName, password };
      setLoader(true);
      dispatch(loginUser(fields, role));
    } else {
      const email = event.target.email.value;
      const password = event.target.password.value;

      if (!email || !password) {
        if (!email) setEmailError(true);
        if (!password) setPasswordError(true);
        return;
      }

      const fields = { email, password };
      setLoader(true);
      dispatch(loginUser(fields, role));
    }
  };

  const handleInputChange = (event) => {
    const { name } = event.target;
    if (name === "email") setEmailError(false);
    if (name === "password") setPasswordError(false);
    if (name === "rollNumber") setRollNumberError(false);
    if (name === "studentName") setStudentNameError(false);
  };

  const guestModeHandler = () => {
    const password = DEMO.password;

    if (role === "Admin") {
      const email = DEMO.admin;
      const fields = { email, password };
      setGuestLoader(true);
      dispatch(loginUser(fields, role));
    } else if (role === "Student") {
      const rollNum = DEMO.rollNum;
      const studentName = DEMO.studentName;
      const fields = { rollNum, studentName, password };
      setGuestLoader(true);
      dispatch(loginUser(fields, role));
    } else if (role === "Teacher") {
      const email = DEMO.teacher;
      const fields = { email, password };
      setGuestLoader(true);
      dispatch(loginUser(fields, role));
    }
  };

  useEffect(() => {
    if (status === "success" || currentUser !== null) {
      if (currentRole === "Admin") {
        navigate("/Admin/dashboard");
      } else if (currentRole === "Student") {
        navigate("/Student/dashboard");
      } else if (currentRole === "Teacher") {
        navigate("/Teacher/dashboard");
      }
    } else if (status === "failed") {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    } else if (status === "error") {
      setMessage("Network Error");
      setShowPopup(true);
      setLoader(false);
      setGuestLoader(false);
    }
  }, [status, currentRole, navigate, error, response, currentUser]);

  const isStudent = role === "Student";
  return (
    <AuthShell>
      <Box className="label">{role} sign in</Box>
      <Typography component="h1" sx={{ mt: 2, fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1.02, color: "text.primary" }}>
        Welcome back
      </Typography>
      <Typography sx={{ mt: 1.5, color: "text.secondary", fontSize: 16 }}>
        Sign in to your {role.toLowerCase()} account.
      </Typography>
      <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
        {isStudent ? (
          <>
            <TextField
              margin="normal"
              required
              fullWidth
              id="rollNumber"
              label="Roll number"
              name="rollNumber"
              placeholder={DEMO.rollNum}
              {...SHOW}
              autoComplete="off"
              type="number"
              autoFocus
              error={rollNumberError}
              helperText={rollNumberError && "Roll number is required"}
              onChange={handleInputChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              id="studentName"
              label="Your name"
              name="studentName"
              placeholder={DEMO.studentName}
              {...SHOW}
              autoComplete="name"
              error={studentNameError}
              helperText={studentNameError && "Name is required"}
              onChange={handleInputChange}
            />
          </>
        ) : (
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email"
            name="email"
            placeholder={role === "Teacher" ? DEMO.teacher : DEMO.admin}
            {...SHOW}
            autoComplete="email"
            autoFocus
            error={emailError}
            helperText={emailError && "Email is required"}
            onChange={handleInputChange}
          />
        )}
        <TextField
          margin="normal"
          required
          fullWidth
          name="password"
          label="Password"
          type={toggle ? "text" : "password"}
          id="password"
          placeholder={DEMO.password}
          {...SHOW}
          autoComplete="current-password"
          error={passwordError}
          helperText={passwordError && "Password is required"}
          onChange={handleInputChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setToggle(!toggle)} aria-label={toggle ? "Hide password" : "Show password"} edge="end">
                  {toggle ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 2.5 }} disabled={loader}>
          {loader ? <CircularProgress size={22} color="inherit" /> : "Sign in"}
        </Button>
        <Button fullWidth onClick={guestModeHandler} variant="outlined" color="primary" size="large" sx={{ mt: 1.5 }}>
          Try the demo {role.toLowerCase()}
        </Button>
        <Box sx={{ mt: 3, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 1, fontSize: 15, color: "text.secondary" }}>
          <StyledLink to="/choose">Not {role === "Admin" ? "an admin" : `a ${role.toLowerCase()}`}?</StyledLink>
          {role === "Admin" && (
            <span>
              New school? <StyledLink to="/Adminregister" style={{ fontWeight: 500 }}>Create an account</StyledLink>
            </span>
          )}
        </Box>
      </Box>
      <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: "rgba(17,17,18,.55)", flexDirection: "column", gap: 2 }} open={guestLoader}>
        <CircularProgress color="inherit" />
        Opening the demo
      </Backdrop>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </AuthShell>
  );
};

export default LoginPage;

const StyledLink = styled(Link)`
  color: #111112;
  text-decoration: underline;
  text-underline-offset: 3px;
`;
