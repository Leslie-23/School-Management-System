import { Box } from '@mui/material'
import { PageHeader, Stat, StatGrid } from '../../components/Ui';
import SeeNotice from '../../components/SeeNotice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getAllSclasses } from '../../redux/sclassRelated/sclassHandle';
import { getAllStudents } from '../../redux/studentRelated/studentHandle';
import { getAllTeachers } from '../../redux/teacherRelated/teacherHandle';

const AdminHomePage = () => {
    const dispatch = useDispatch();
    const { studentsList } = useSelector((state) => state.student);
    const { sclassesList } = useSelector((state) => state.sclass);
    const { teachersList } = useSelector((state) => state.teacher);

    const { currentUser } = useSelector(state => state.user)

    const adminID = currentUser._id

    useEffect(() => {
        dispatch(getAllStudents(adminID));
        dispatch(getAllSclasses(adminID, "Sclass"));
        dispatch(getAllTeachers(adminID));
    }, [adminID, dispatch]);

    const numberOfStudents = studentsList && studentsList.length;
    const numberOfClasses = sclassesList && sclassesList.length;
    const numberOfTeachers = teachersList && teachersList.length;

    return (
        <>
            <PageHeader label="Overview" title={`Hello, ${String(currentUser.name || 'there').split(' ')[0]}`} text="Where your school stands right now." />
            <StatGrid>
                <Stat label="Students" value={numberOfStudents} />
                <Stat label="Teachers" value={numberOfTeachers} />
                <Stat label="Classes" value={numberOfClasses} />
            </StatGrid>
            <Box sx={{ mt: 4 }}>
                <SeeNotice />
            </Box>
        </>
    );
};

export default AdminHomePage
