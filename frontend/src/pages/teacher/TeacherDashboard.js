import { Navigate, Route, Routes } from 'react-router-dom';
import DashShell from '../../components/DashShell';
import { classLabel } from '../../components/Ui';
import { useSelector } from 'react-redux';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import ReportGmailerrorredOutlinedIcon from '@mui/icons-material/ReportGmailerrorredOutlined';

import Logout from '../Logout'
import StudentAttendance from '../admin/studentRelated/StudentAttendance';

import TeacherClassDetails from './TeacherClassDetails';
import TeacherComplain from './TeacherComplain';
import TeacherHomePage from './TeacherHomePage';
import TeacherProfile from './TeacherProfile';
import TeacherViewStudent from './TeacherViewStudent';
import StudentExamMarks from '../admin/studentRelated/StudentExamMarks';

const TeacherDashboard = () => {
    const { currentUser } = useSelector((state) => state.user);
    const nav = [
        { to: '/', label: 'Home', Icon: HomeOutlinedIcon, exact: true },
        { to: '/Teacher/class', label: classLabel(currentUser.teachSclass?.sclassName) || 'My class', Icon: ClassOutlinedIcon },
        { to: '/Teacher/complain', label: 'Complaints', Icon: ReportGmailerrorredOutlinedIcon },
    ];

    return (
        <DashShell role="Teacher" nav={nav}>
        <Routes>
            <Route path="/" element={<TeacherHomePage />} />
            <Route path='*' element={<Navigate to="/" />} />
            <Route path="/Teacher/dashboard" element={<TeacherHomePage />} />
            <Route path="/Teacher/profile" element={<TeacherProfile />} />
             <Route path="/Teacher/complain" element={<TeacherComplain />} />
             <Route path="/Teacher/class" element={<TeacherClassDetails />} />
            <Route path="/Teacher/class/student/:id" element={<TeacherViewStudent />} />
             <Route path="/Teacher/class/student/attendance/:studentID/:subjectID" element={<StudentAttendance situation="Subject" />} />
            <Route path="/Teacher/class/student/marks/:studentID/:subjectID" element={<StudentExamMarks situation="Subject" />} />
             <Route path="/logout" element={<Logout />} />
        </Routes>
        </DashShell>
    );
}

export default TeacherDashboard

