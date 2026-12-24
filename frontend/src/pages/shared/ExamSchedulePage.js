import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Card, CardContent, CircularProgress, Typography } from "@mui/material";
import { getClassId, getSchoolId } from "../../config/schoolModules";

const ExamSchedulePage = () => {
    const { currentUser, currentRole } = useSelector((state) => state.user);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const classId = getClassId(currentUser);
    const schoolId = getSchoolId(currentUser);

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const url = classId && currentRole !== "Admin"
                    ? `${process.env.REACT_APP_BASE_URL}/ExamsByClass/${classId}`
                    : `${process.env.REACT_APP_BASE_URL}/ExamsBySchool/${schoolId}`;
                const res = await axios.get(url);
                setRows(Array.isArray(res.data) ? res.data : []);
            } catch (e) {
                setRows([]);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [classId, schoolId, currentRole]);

    if (loading) return <CircularProgress />;
    return (
        <div>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>Exam Schedule</Typography>
            {rows.length === 0 && <Typography>No exams scheduled.</Typography>}
            {rows.map((exam) => (
                <Card key={exam._id} sx={{ mb: 2, borderRadius: "16px" }}>
                    <CardContent>
                        <Typography variant="h6">{exam.examName}</Typography>
                        <Typography>Date: {exam.date ? new Date(exam.date).toLocaleDateString() : "—"}</Typography>
                        <Typography>Subject: {exam.subject?.subName || "—"}</Typography>
                        <Typography>Class: {exam.sclassName?.sclassName || "—"}</Typography>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default ExamSchedulePage;
