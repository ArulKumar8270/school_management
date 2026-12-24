import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Box, Button, Card, CardContent, MenuItem, TextField, Typography } from "@mui/material";

const ParentLoginSetup = () => {
    const { currentUser } = useSelector((state) => state.user);
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({ studentId: "", parentName: "", parentEmail: "", parentPhone: "", parentPassword: "" });
    const [message, setMessage] = useState("");

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BASE_URL}/Students/${currentUser._id}`)
            .then((res) => setStudents(Array.isArray(res.data) ? res.data : []))
            .catch(() => setStudents([]));
    }, [currentUser._id]);

    const submit = async (event) => {
        event.preventDefault();
        try {
            const res = await axios.post(`${process.env.REACT_APP_BASE_URL}/ParentLoginSet`, form);
            setMessage(res.data?.message || "Parent login saved.");
        } catch (err) {
            setMessage(err.response?.data?.message || "Could not save parent login. Deploy the updated backend if needed.");
        }
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>Parent Login</Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Create a parent account linked to a student, matching the InstiKit parent role.
            </Typography>
            <Card sx={{ maxWidth: 560, borderRadius: "16px" }}>
                <CardContent>
                    <Box component="form" onSubmit={submit}>
                        <TextField select fullWidth label="Student" margin="normal" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required>
                            {students.map((student) => (
                                <MenuItem key={student._id} value={student._id}>{student.name} ({student.rollNum})</MenuItem>
                            ))}
                        </TextField>
                        <TextField fullWidth label="Parent name" margin="normal" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} />
                        <TextField fullWidth label="Parent email" margin="normal" value={form.parentEmail} onChange={(e) => setForm({ ...form, parentEmail: e.target.value })} required />
                        <TextField fullWidth label="Parent phone" margin="normal" value={form.parentPhone} onChange={(e) => setForm({ ...form, parentPhone: e.target.value })} />
                        <TextField fullWidth type="password" label="Parent password" margin="normal" value={form.parentPassword} onChange={(e) => setForm({ ...form, parentPassword: e.target.value })} required />
                        <Button type="submit" variant="contained" sx={{ mt: 2 }}>Save parent login</Button>
                        {message && <Typography sx={{ mt: 2 }}>{message}</Typography>}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default ParentLoginSetup;
