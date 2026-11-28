import { Box } from '@mui/material'
import { PageHeader, Stat, StatGrid, classLabel } from '../../components/Ui';
import SeeNotice from '../../components/SeeNotice';
import { getClassStudents, getSubjectDetails } from '../../redux/sclassRelated/sclassHandle';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';

const TeacherHomePage = () => {
    const dispatch = useDispatch();

    const { currentUser } = useSelector((state) => state.user);
    const { subjectDetails, sclassStudents } = useSelector((state) => state.sclass);

    const classID = currentUser.teachSclass?._id
    const subjectID = currentUser.teachSubject?._id

    useEffect(() => {
        dispatch(getSubjectDetails(subjectID, "Subject"));
        dispatch(getClassStudents(classID));
    }, [dispatch, subjectID, classID]);

    const numberOfStudents = sclassStudents && sclassStudents.length;
    const numberOfSessions = subjectDetails && subjectDetails.sessions

    return (
        <>
            <PageHeader label="Overview" title={`Hello, ${String(currentUser.name || 'there').split(' ')[0]}`}
                text={`${currentUser.teachSubject?.subName ?? 'Your subject'} · ${classLabel(currentUser.teachSclass?.sclassName)}`} />
            <StatGrid cols={2}>
                <Stat label="Students in your class" value={numberOfStudents} />
                <Stat label="Lessons (sessions)" value={numberOfSessions} />
            </StatGrid>
            <Box sx={{ mt: 4 }}>
                <SeeNotice />
            </Box>
        </>
    )
}

export default TeacherHomePage
