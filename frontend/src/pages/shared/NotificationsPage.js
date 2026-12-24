import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Card, CardContent, CircularProgress, Typography } from "@mui/material";
import { getSchoolId } from "../../config/schoolModules";

const NotificationsPage = () => {
    const { currentUser } = useSelector((state) => state.user);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const schoolId = getSchoolId(currentUser);

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BASE_URL}/NoticeList/${schoolId}`)
            .then((res) => setRows(Array.isArray(res.data) ? res.data : []))
            .catch(() => setRows([]))
            .finally(() => setLoading(false));
    }, [schoolId]);

    if (loading) return <CircularProgress />;
    return (
        <div>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>Notifications</Typography>
            {rows.length === 0 && <Typography>No notifications.</Typography>}
            {rows.map((notice) => (
                <Card key={notice._id} sx={{ mb: 2, borderRadius: "16px" }}>
                    <CardContent>
                        <Typography variant="h6">{notice.title}</Typography>
                        <Typography color="text.secondary">{notice.date ? new Date(notice.date).toLocaleDateString() : ""}</Typography>
                        <Typography sx={{ mt: 1 }}>{notice.details}</Typography>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default NotificationsPage;
