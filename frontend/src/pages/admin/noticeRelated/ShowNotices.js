import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import {
    Paper, Box, IconButton, CircularProgress, Typography, styled
} from '@mui/material';
import DataListFilter from '../../../components/DataListFilter';
import ListViewToolbar from '../../../components/ListViewToolbar';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import DeleteIcon from "@mui/icons-material/Delete";
import { getAllNotices } from '../../../redux/noticeRelated/noticeHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import TableTemplate from '../../../components/TableTemplate';
import { GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';

const StyledPaper = styled(Paper)(({ theme }) => ({
    width: '100%',
    overflow: 'hidden',
    // padding: theme.spacing(2),
    backgroundColor: "none !important",
    boxShadow: "none !important",
}));

const StyledBox = styled(Box)(({ theme }) => ({
    padding: theme.spacing(2),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
}));

const ShowNotices = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { noticesList, loading, error, response } = useSelector((state) => state.notice);
    const { currentUser, currentRole } = useSelector(state => state.user);

    useEffect(() => {
        dispatch(getAllNotices(currentUser._id, "Notice"));
    }, [currentUser._id, dispatch]);

    if (error) {
        console.log(error);
    }

    const deleteHandler = (deleteID, address) => {
        dispatch(deleteUser(deleteID, address))
            .then(() => {
                dispatch(getAllNotices(currentUser._id, "Notice"));
            });
    };

    const noticeColumns = [
        { id: 'title', label: 'Title', minWidth: 170 },
        { id: 'details', label: 'Details', minWidth: 100 },
        { id: 'date', label: 'Date', minWidth: 170 },
    ];

    const roleFilteredNotices = Array.isArray(noticesList) ? noticesList.filter((notice) => {
        const role = (currentRole || '').toLowerCase();
        const noticeType = (notice.type || '').toLowerCase();
        return role === "admin" || noticeType === "all" || noticeType === role;
    }) : [];
    const noticeRows = roleFilteredNotices.map((notice) => {
        const date = new Date(notice.date);
        const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
        return {
            title: notice.title,
            details: notice.details,
            date: dateString,
            id: notice._id,
        };
    });

    const [search, setSearch] = useState("");
    const filteredNoticeRows = noticeRows.filter((row) =>
        !search || [row.title, row.details, row.date].some(
            (v) => String(v ?? '').toLowerCase().includes(search.toLowerCase())
        )
    );

    const NoticeButtonHaver = ({ row }) => {
        return (
            <IconButton onClick={() => deleteHandler(row.id, "Notice")}>
                <DeleteIcon color="error" />
            </IconButton>
        );
    };

    const actions = [
        {
            icon: <NoteAddIcon color="primary" />, name: 'Add New Notice',
            action: () => navigate("/Admin/addnotice")
        },
        {
            icon: <DeleteIcon color="error" />, name: 'Delete All Notices',
            action: () => deleteHandler(currentUser._id, "Notices")
        }
    ];

    return (
        <StyledBox>
            {loading ? (
                <CircularProgress />
            ) : (
                <>
                    {response ? (
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
                            <GreenButton variant="contained" onClick={() => navigate("/Admin/addnotice")}>
                                Add Notice
                            </GreenButton>
                        </Box>
                    ) : (           
                        <div style={{width:'100%'}}>
                            <Typography variant="h5" gutterBottom>
                                Notices
                            </Typography>
                            <DataListFilter
                                searchValue={search}
                                onSearchChange={(e) => setSearch(e.target.value)}
                                searchPlaceholder="Search by title, details, date..."
                            />
                            <ListViewToolbar
                                exportColumns={noticeColumns}
                                exportRows={filteredNoticeRows}
                                exportFilename="notices-list"
                            />
                            {filteredNoticeRows.length > 0 ? (
                                <TableTemplate buttonHaver={NoticeButtonHaver} columns={noticeColumns} rows={filteredNoticeRows} />
                            ) : roleFilteredNotices.length > 0 ? (
                                <Typography color="text.secondary">No notices match your search.</Typography>
                            ) : null}
                            <SpeedDialTemplate actions={actions} />
                        </div>
                    )}
                </>
            )}
        </StyledBox>
    );
};

export default ShowNotices;