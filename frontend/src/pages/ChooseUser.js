import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Backdrop, Box, CircularProgress, Container } from '@mui/material';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';
import Brand from '../components/Brand';
import { DEMO } from '../demo';

const ROLES = [
  { role: 'Admin', Icon: AdminPanelSettingsOutlinedIcon, text: 'Manage classes, subjects, teachers, students and notices.' },
  { role: 'Teacher', Icon: GroupsOutlinedIcon, text: 'Take attendance, enter marks and follow your students.' },
  { role: 'Student', Icon: SchoolOutlinedIcon, text: 'See your marks, attendance and subjects.' },
];

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const guest = visitor === "guest"

  const { status, currentUser, currentRole } = useSelector(state => state.user);

  const [loader, setLoader] = useState(false)
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (!guest) return navigate(`/${user}login`);
    const password = DEMO.password
    const fields = user === "Student"
      ? { rollNum: DEMO.rollNum, studentName: DEMO.studentName, password }
      : { email: user === "Admin" ? DEMO.admin : DEMO.teacher, password }
    setLoader(true)
    dispatch(loginUser(fields, user))
  }

  useEffect(() => {
    if (status === 'success' || currentUser !== null) {
      if (currentRole === 'Admin') {
        navigate('/Admin/dashboard');
      }
      else if (currentRole === 'Student') {
        navigate('/Student/dashboard');
      } else if (currentRole === 'Teacher') {
        navigate('/Teacher/dashboard');
      }
    }
    else if (status === 'error') {
      setLoader(false)
      setMessage("Network Error")
      setShowPopup(true)
    }
  }, [status, currentRole, navigate, currentUser]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        <Box sx={{ py: { xs: 2, md: 3 } }}><Brand /></Box>
        <Box sx={{ py: { xs: 5, md: 9 } }}>
          <Box className="label">{guest ? 'Try the demo' : 'Sign in'}</Box>
          <Box component="h1" sx={{ mt: 2, mb: 0, fontSize: 'clamp(34px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1 }}>
            {guest ? 'Explore as…' : 'Who is signing in?'}
          </Box>
          {guest && <Box component="p" sx={{ mt: 2, mb: 0, color: 'text.secondary', fontSize: 17, maxWidth: '48ch' }}>You will be signed in to a sample school with made-up data. Look around, nothing here is real.</Box>}
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 4, md: 6 }, display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
            {ROLES.map(({ role, Icon, text }) => (
              <li key={role}>
                <Box component="button" type="button" onClick={() => navigateHandler(role)}
                  sx={{ all: 'unset', boxSizing: 'border-box', width: '100%', height: '100%', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 1.5, p: 3, bgcolor: 'background.paper', border: '1px solid #e4e4e1', borderRadius: '20px', transition: 'border-color .2s, transform .2s, background-color .2s', '&:hover': { borderColor: '#111112' }, '&:active': { transform: 'scale(0.99)' }, '&:focus-visible': { outline: '2px solid #1b7a4b', outlineOffset: 2 } }}>
                  <Box sx={{ width: 44, height: 44, borderRadius: '14px', bgcolor: '#f1f1ee', display: 'grid', placeItems: 'center', color: 'text.primary' }}><Icon /></Box>
                  <Box sx={{ mt: 1.5, fontSize: 22, fontWeight: 600, letterSpacing: '-0.03em', color: 'text.primary' }}>{role}</Box>
                  <Box sx={{ flex: 1, fontSize: 15, lineHeight: 1.55, color: 'text.secondary' }}>{text}</Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 14, fontWeight: 500, color: 'text.primary' }}>{guest ? 'Open demo' : 'Continue'} <ArrowForwardIcon sx={{ fontSize: 16 }} /></Box>
                </Box>
              </li>
            ))}
          </Box>
          <Box sx={{ mt: 4, fontSize: 15, color: 'text.secondary' }}>
            {guest
              ? <>Have an account? <Box component={Link} to="/choose" sx={{ color: 'text.primary', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 3 }}>Sign in</Box></>
              : <>Just looking? <Box component={Link} to="/chooseasguest" sx={{ color: 'text.primary', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 3 }}>Try the demo</Box></>}
          </Box>
        </Box>
      </Container>
      <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: 'rgba(17,17,18,.55)', flexDirection: 'column', gap: 2 }} open={loader}>
        <CircularProgress color="inherit" />
        Opening the demo
      </Backdrop>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ChooseUser;
