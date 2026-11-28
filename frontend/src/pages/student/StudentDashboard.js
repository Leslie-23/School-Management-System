import { Navigate, Route, Routes } from 'react-router-dom';
import DashShell from '../../components/DashShell';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import ReportGmailerrorredOutlinedIcon from '@mui/icons-material/ReportGmailerrorredOutlined';


import StudentHomePage from './StudentHomePage';
import StudentProfile from './StudentProfile';
import StudentSubjects from './StudentSubjects';
import ViewStdAttendance from './ViewStdAttendance';
import StudentComplain from './StudentComplain';
import Logout from '../Logout'

const STUDENT_NAV = [
    { to: '/', label: 'Home', Icon: HomeOutlinedIcon, exact: true },
    { to: '/Student/subjects', label: 'Subjects', Icon: MenuBookOutlinedIcon },
    { to: '/Student/attendance', label: 'Attendance', Icon: EventAvailableOutlinedIcon },
    { to: '/Student/complain', label: 'Complaints', Icon: ReportGmailerrorredOutlinedIcon },
];

const StudentDashboard = () => {

    return (
        <DashShell role="Student" nav={STUDENT_NAV}>
        <Routes>
            <Route path="/" element={<StudentHomePage />} />
            <Route path='*' element={<Navigate to="/" />} />
            <Route path="/Student/dashboard" element={<StudentHomePage />} />
            <Route path="/Student/profile" element={<StudentProfile />} />
             <Route path="/Student/subjects" element={<StudentSubjects />} />
            <Route path="/Student/attendance" element={<ViewStdAttendance />} />
            <Route path="/Student/complain" element={<StudentComplain />} />
             <Route path="/logout" element={<Logout />} />
        </Routes>
        </DashShell>
    );
}

export default StudentDashboard

