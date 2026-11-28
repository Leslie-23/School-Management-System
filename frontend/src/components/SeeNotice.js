import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getAllNotices } from '../redux/noticeRelated/noticeHandle';
import { Box, useMediaQuery } from '@mui/material';
import { Panel, Empty } from './Ui';
import TableViewTemplate from './TableViewTemplate';

const SeeNotice = () => {
    const dispatch = useDispatch();
    const small = useMediaQuery('(max-width:760px)');

    const { currentUser, currentRole } = useSelector(state => state.user);
    const { noticesList, loading, error, response } = useSelector((state) => state.notice);

    useEffect(() => {
        if (currentRole === "Admin") {
            dispatch(getAllNotices(currentUser._id, "Notice"));
        }
        else {
            dispatch(getAllNotices(currentUser.school._id, "Notice"));
        }
    }, [dispatch]);

    if (error) {
        console.log(error);
    }

    const noticeColumns = [
        { id: 'title', label: 'Title', minWidth: 170 },
        { id: 'details', label: 'Details', minWidth: 100 },
        { id: 'date', label: 'Date', minWidth: 170 },
    ];

    const noticeRows = noticesList.map((notice) => {
        const date = new Date(notice.date);
        const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
        return {
            title: notice.title,
            details: notice.details,
            date: dateString,
            id: notice._id,
        };
    });
    return (
        <Panel title="Notices">
            {loading ? (
                <Empty title="Loading…" />
            ) : response || !Array.isArray(noticesList) || noticesList.length === 0 ? (
                <Empty title="No notices right now" text="Announcements from your school will appear here." />
            ) : (
                small ? (
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, borderTop: '1px solid #e4e4e1' }}>
                        {noticeRows.map((n, i) => (
                            <Box component="li" key={n.id} sx={{ px: 2.25, py: 2, borderTop: i ? '1px solid #e4e4e1' : 0 }}>
                                <Box className="label">{n.date}</Box>
                                <Box sx={{ mt: 0.75, fontSize: 16, fontWeight: 600, letterSpacing: '-0.015em' }}>{n.title}</Box>
                                <Box sx={{ mt: 0.5, fontSize: 15, lineHeight: 1.55, color: '#3d3e43' }}>{n.details}</Box>
                            </Box>
                        ))}
                    </Box>
                ) : (
                    <TableViewTemplate columns={noticeColumns} rows={noticeRows} />
                )
            )}
        </Panel>
    )
}

export default SeeNotice
