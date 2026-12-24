import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Card, CardContent, CircularProgress, MenuItem, TextField, Typography } from "@mui/material";
import { getSelectedChild, setSelectedChildId } from "../../config/schoolModules";

const useChildOverview = () => {
    const { currentUser } = useSelector((state) => state.user);
    const [childId, setChildId] = useState(getSelectedChild(currentUser)?._id || "");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!childId) {
            setLoading(false);
            return;
        }
        setLoading(true);
        axios.get(`${process.env.REACT_APP_BASE_URL}/StudentOverview/${childId}`)
            .then((res) => setData(res.data))
            .catch(() => setData(null))
            .finally(() => setLoading(false));
    }, [childId]);

    const switcher = (
        <TextField
            select
            size="small"
            label="Child"
            value={childId}
            sx={{ mb: 2, minWidth: 220 }}
            onChange={(e) => {
                setSelectedChildId(e.target.value);
                setChildId(e.target.value);
            }}
        >
            {(currentUser?.students || []).map((child) => (
                <MenuItem key={child._id} value={child._id}>{child.name}</MenuItem>
            ))}
        </TextField>
    );

    return { data, loading, switcher, childId };
};

export const ParentAttendancePage = () => {
    const { data, loading, switcher } = useChildOverview();
    if (loading) return <CircularProgress />;
    return (
        <div>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>Attendance</Typography>
            {switcher}
            {(data?.attendance || []).length === 0 && <Typography>No attendance records.</Typography>}
            {(data?.attendance || []).map((row, i) => (
                <Card key={i} sx={{ mb: 1, borderRadius: 2 }}>
                    <CardContent>
                        <Typography>{row.subName?.subName || "Subject"} · {row.status} · {row.date ? new Date(row.date).toLocaleDateString() : ""}</Typography>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export const ParentMarksPage = () => {
    const { data, loading, switcher } = useChildOverview();
    if (loading) return <CircularProgress />;
    return (
        <div>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>Marks</Typography>
            {switcher}
            {(data?.examResult || []).length === 0 && <Typography>No marks recorded.</Typography>}
            {(data?.examResult || []).map((row, i) => (
                <Card key={i} sx={{ mb: 1, borderRadius: 2 }}>
                    <CardContent>
                        <Typography>{row.exam?.examName || "Exam"} · {row.subName?.subName || "Subject"} · {row.marksObtained}</Typography>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export const ParentFeesPage = () => {
    const { data, loading, switcher } = useChildOverview();
    if (loading) return <CircularProgress />;
    return (
        <div>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>Fees</Typography>
            {switcher}
            {(data?.fees || []).length === 0 && <Typography>No fee records.</Typography>}
            {(data?.fees || []).map((row) => (
                <Card key={row._id} sx={{ mb: 1, borderRadius: 2 }}>
                    <CardContent>
                        <Typography>₹{row.amount} · {row.paymentMethod} · {row.date ? new Date(row.date).toLocaleDateString() : ""}</Typography>
                        {row.remarks && <Typography color="text.secondary">{row.remarks}</Typography>}
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
