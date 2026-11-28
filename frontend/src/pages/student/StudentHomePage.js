import React, { useEffect, useState } from 'react'
import { Box } from '@mui/material'
import { PageHeader, Panel, Stat, StatGrid, Empty, classLabel } from '../../components/Ui';
import { useDispatch, useSelector } from 'react-redux';
import { calculateOverallAttendancePercentage } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import SeeNotice from '../../components/SeeNotice';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';

const StudentHomePage = () => {
    const dispatch = useDispatch();

    const { userDetails, currentUser, loading, response } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);

    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const classID = currentUser.sclassName._id

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, "Student"));
        dispatch(getSubjectList(classID, "ClassSubjects"));
    }, [dispatch, currentUser._id, classID]);

    const numberOfSubjects = subjectsList && subjectsList.length;

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails])

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];
    const hasAttendance = !response && !loading && Array.isArray(subjectAttendance) && subjectAttendance.length > 0;
    return (
        <>
            <PageHeader label="Overview" title={`Hello, ${String(currentUser.name || 'there').split(' ')[0]}`} text={classLabel(currentUser.sclassName?.sclassName)} />
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1.4fr' } }}>
                <StatGrid cols={1}>
                    <Stat label="Subjects" value={numberOfSubjects} />
                    <Stat label="Overall attendance" value={hasAttendance ? Math.round(overallAttendancePercentage) : NaN} suffix="%" note={hasAttendance ? 'Across all your subjects' : 'No attendance recorded yet'} />
                </StatGrid>
                <Panel title="Attendance">
                    {hasAttendance
                        ? <CustomPieChart data={chartData} />
                        : <Empty title={loading ? 'Loading…' : 'No attendance found'} text="Once your teachers take attendance, it shows up here." />}
                </Panel>
            </Box>
            <Box sx={{ mt: 4 }}>
                <SeeNotice />
            </Box>
        </>
    )
}

export default StudentHomePage
