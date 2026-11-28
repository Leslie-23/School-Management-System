import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Button, Container } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Brand from '../components/Brand';
import Preview from '../components/Preview';

const POINTS = [
    ['Admins', 'Set up classes, subjects and teachers, post notices and see every complaint in one place.'],
    ['Teachers', 'Take attendance and enter marks for the classes you teach, and see how each student is doing.'],
    ['Students', 'Check your marks, your attendance and your subjects, and send a complaint when something is wrong.'],
];

const Homepage = () => {
    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <Box component="header" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: { xs: 2, md: 3 } }}>
                    <Brand />
                    <Button component={Link} to="/choose" variant="outlined" color="primary" size="small">Sign in</Button>
                </Box>

                <Box component="main" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' }, gap: { xs: 6, md: 8 }, alignItems: 'center', py: { xs: 5, md: 10 } }}>
                    <Box>
                        <Box className="label">School management</Box>
                        <Box component="h1" sx={{ mt: 2.5, mb: 0, fontSize: 'clamp(40px, 6vw, 76px)', lineHeight: 0.98, fontWeight: 600, letterSpacing: '-0.05em', color: 'text.primary', maxWidth: '13ch' }}>
                            Run a school from one calm place<Box component="span" sx={{ color: '#34bb78' }}>.</Box>
                        </Box>
                        <Box component="p" sx={{ mt: 3, maxWidth: '46ch', fontSize: { xs: 17, md: 19 }, lineHeight: 1.55, color: 'text.secondary' }}>
                            Classes, attendance, marks, notices and complaints, with a clear dashboard for the admin, the teachers and the students.
                        </Box>
                        <Box sx={{ mt: 4.5, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                            <Button component={Link} to="/choose" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>Sign in</Button>
                            <Button component={Link} to="/chooseasguest" variant="outlined" size="large">Try the demo</Button>
                        </Box>
                        <Box sx={{ mt: 3, fontSize: 15, color: 'text.secondary' }}>
                            Setting up a school? <Box component={Link} to="/Adminregister" sx={{ color: 'text.primary', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 3 }}>Create an account</Box>
                        </Box>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', md: 'center' } }}>
                        <Preview />
                    </Box>
                </Box>

                <Box component="section" aria-label="Who it is for" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 4, md: 6 }, borderTop: '1px solid #e4e4e1', py: { xs: 5, md: 7 } }}>
                    {POINTS.map(([who, what], i) => (
                        <Box key={who}>
                            <Box className="label">{String(i + 1).padStart(2, '0')}</Box>
                            <Box component="h2" sx={{ mt: 1.5, mb: 0, fontSize: 24, fontWeight: 600, letterSpacing: '-0.03em' }}>{who}</Box>
                            <Box component="p" sx={{ mt: 1.25, mb: 0, fontSize: 16, lineHeight: 1.6, color: 'text.secondary', maxWidth: '36ch' }}>{what}</Box>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Homepage;
