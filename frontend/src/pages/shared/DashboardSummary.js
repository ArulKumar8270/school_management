import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Box, Card, CardContent, Grid, LinearProgress, Typography } from "@mui/material";
import { getSchoolId } from "../../config/schoolModules";
import { INSTIKIT } from "../../theme/instikit";

const MaroonStat = ({ label, value }) => (
    <Card sx={{ borderRadius: "16px", bgcolor: INSTIKIT.maroon, color: "#fff", minHeight: 88 }}>
        <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 2.2 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 16, color: "#fff" }}>{label}</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: 26, color: "#fff" }}>{value}</Typography>
        </CardContent>
    </Card>
);

const DashboardSummary = () => {
    const { currentUser, currentRole } = useSelector((state) => state.user);
    const [data, setData] = useState(null);
    const schoolId = getSchoolId(currentUser);

    useEffect(() => {
        if (!schoolId) return;
        axios.get(`${process.env.REACT_APP_BASE_URL}/DashboardSummary/${schoolId}`)
            .then((res) => setData(res.data))
            .catch(() => setData(null));
    }, [schoolId]);

    if (!data) return null;
    const cards = [
        { label: "Pending Leaves", value: data.pendingLeaves },
        { label: "Service Requests", value: data.openServices },
        { label: "Today Fees", value: data.todayFeeTotal },
        { label: "Today Attendance", value: `${data.todayPresent}/${data.todayMarked}` },
    ];
    return (
        <Grid container spacing={2} sx={{ mb: 3 }}>
            {cards.map((card) => (
                <Grid item xs={12} sm={6} md={3} key={card.label}>
                    <MaroonStat label={card.label} value={card.value} />
                </Grid>
            ))}
            {(data.mess || []).map((item) => (
                <Grid item xs={12} md={6} key={item._id}>
                    <Card sx={{ borderRadius: "16px" }}>
                        <CardContent>
                            <Typography sx={{ color: INSTIKIT.maroon, fontWeight: 700, mb: 1 }}>Mess · {item.meal}</Typography>
                            <Typography color="text.secondary">{item.items}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
            {currentRole !== "Admin" && (data.events || []).slice(0, 3).map((event) => (
                <Grid item xs={12} md={4} key={event._id}>
                    <Card sx={{ borderRadius: "16px" }}>
                        <CardContent>
                            <Typography sx={{ color: INSTIKIT.maroon, fontWeight: 700 }}>{event.title}</Typography>
                            <Typography color="text.secondary">{event.startDate ? new Date(event.startDate).toLocaleDateString() : ""}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
            {currentRole === "Admin" && (
                <Grid item xs={12}>
                    <Card sx={{ borderRadius: "16px" }}>
                        <CardContent>
                            <Typography sx={{ color: INSTIKIT.maroon, fontWeight: 700, mb: 1.5 }}>Fee Summary</Typography>
                            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                                <Typography>Today's collection</Typography>
                                <Typography sx={{ fontWeight: 700 }}>{data.todayFeeTotal}</Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={Math.min(100, Number(data.todayMarked) ? (Number(data.todayPresent) / Number(data.todayMarked)) * 100 : 0)}
                                sx={{ height: 8, borderRadius: 99, bgcolor: "#EEE", "& .MuiLinearProgress-bar": { bgcolor: "#22C55E" } }}
                            />
                        </CardContent>
                    </Card>
                </Grid>
            )}
        </Grid>
    );
};

export default DashboardSummary;
