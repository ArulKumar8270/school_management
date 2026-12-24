import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import {
    Box, Button, Card, CardContent, Chip, CircularProgress, Grid, MenuItem,
    Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography,
} from "@mui/material";
import { MODULES, getSchoolId, getStudentId, getClassId } from "../../config/schoolModules";
import { INSTIKIT, chipColor } from "../../theme/instikit";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const BASE = process.env.REACT_APP_BASE_URL;

const formatValue = (value) => {
    if (value === null || value === undefined || value === "") return "—";
    if (typeof value === "boolean") return value ? "Yes" : "No";
    if (typeof value === "object") return value.name || value.sclassName || value.subName || value.vehicle || "—";
    if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
        return new Date(value).toLocaleString();
    }
    if (typeof value === "string" && value.startsWith("uploads/")) {
        return value;
    }
    return String(value);
};

const fileUrl = (path) => (path ? `${BASE}/${String(path).replace(/\\/g, "/")}` : "");

const SchoolModulePage = ({ moduleKey }) => {
    const config = MODULES[moduleKey];
    const { currentUser, currentRole } = useSelector((state) => state.user);
    const schoolId = getSchoolId(currentUser);
    const classId = getClassId(currentUser);
    const [rows, setRows] = useState([]);
    const [form, setForm] = useState({});
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [classes, setClasses] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [students, setStudents] = useState([]);
    const [routes, setRoutes] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [peer, setPeer] = useState({ id: "all", name: "School broadcast", role: "all" });
    const [reply, setReply] = useState({});
    const [submitNote, setSubmitNote] = useState({});
    const [month, setMonth] = useState(() => {
        const d = new Date();
        return new Date(d.getFullYear(), d.getMonth(), 1);
    });

    const canCreate = config?.canCreate?.includes(currentRole);
    const canApprove = config?.canApprove?.includes(currentRole);
    const canDelete = config?.canDelete?.includes(currentRole);
    const canSubmit = config?.canSubmit?.includes(currentRole);

    const listUrl = useMemo(() => {
        if (!config || !schoolId) return "";
        let url = `${BASE}/${config.api}List/${schoolId}`;
        const params = new URLSearchParams();
        if (config.listQuery === "owner") params.set("ownerId", currentUser._id);
        if (currentRole === "Student" && moduleKey === "leaves") params.set("student", currentUser._id);
        if (currentRole === "Parent" && moduleKey === "leaves") params.set("student", getStudentId(currentUser));
        if ((currentRole === "Teacher" || currentRole === "Admin") && moduleKey === "timesheet" && currentRole === "Teacher") {
            params.set("teacher", currentUser._id);
        }
        if (moduleKey === "chat") params.set("userId", currentUser._id);
        if (config.filterClass && (currentRole === "Student" || currentRole === "Parent") && classId) {
            params.set("sclass", classId);
        }
        if (currentRole === "Parent" && moduleKey === "serviceRequests") params.set("student", getStudentId(currentUser));
        if (currentRole === "Student" && moduleKey === "serviceRequests") params.set("student", currentUser._id);
        if (currentRole === "Parent" && moduleKey === "editRequests") params.set("student", getStudentId(currentUser));
        if (currentRole === "Student" && moduleKey === "editRequests") params.set("student", currentUser._id);
        const qs = params.toString();
        return qs ? `${url}?${qs}` : url;
    }, [config, schoolId, currentUser, currentRole, moduleKey, classId]);

    const loadLookups = async () => {
        if (!schoolId) return;
        try {
            const [classRes, subjectRes] = await Promise.all([
                axios.get(`${BASE}/SclassList/${schoolId}`),
                axios.get(`${BASE}/AllSubjects/${schoolId}`),
            ]);
            setClasses(Array.isArray(classRes.data) ? classRes.data : []);
            setSubjects(Array.isArray(subjectRes.data) ? subjectRes.data : []);
        } catch (e) {
            setClasses([]);
            setSubjects([]);
        }
        if (moduleKey === "transportAttendance" || moduleKey === "chat") {
            try {
                const stu = await axios.get(`${BASE}/Students/${schoolId}`);
                setStudents(Array.isArray(stu.data) ? stu.data : []);
            } catch (e) { setStudents([]); }
        }
        if (moduleKey === "transportAttendance") {
            try {
                const rt = await axios.get(`${BASE}/TransportList/${schoolId}`);
                setRoutes(Array.isArray(rt.data) ? rt.data : []);
            } catch (e) { setRoutes([]); }
        }
        if (moduleKey === "chat") {
            try {
                const res = await axios.get(`${BASE}/ChatContacts/${schoolId}`);
                const teachers = res.data?.teachers || [];
                const stu = res.data?.students || [];
                setContacts([{ _id: "all", name: "School broadcast", role: "all" }, ...teachers, ...stu]);
            } catch (e) {
                setContacts([{ _id: "all", name: "School broadcast", role: "all" }]);
            }
        }
    };

    const load = async () => {
        if (!listUrl) return;
        setLoading(true);
        setError("");
        try {
            const res = await axios.get(listUrl);
            setRows(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            setRows([]);
            setError(err.response?.data?.message || "Could not load records. Start the updated backend if this module is new.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const next = {};
        (config?.fields || []).forEach((field) => {
            next[field.name] = field.defaultValue || "";
        });
        if (classId && (config?.fields || []).some((f) => f.name === "sclass")) next.sclass = classId;
        setForm(next);
        setFile(null);
        loadLookups();
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [moduleKey, listUrl]);

    const submit = async (event) => {
        event.preventDefault();
        setSaving(true);
        try {
            const payload = { ...form, school: schoolId };
            if (moduleKey === "leaves") {
                payload.applicantRole = currentRole === "Parent" ? "Parent" : currentRole;
                payload.status = "Pending";
                if (currentRole === "Student") payload.student = currentUser._id;
                if (currentRole === "Parent") payload.student = getStudentId(currentUser);
                if (currentRole === "Teacher") payload.teacher = currentUser._id;
            }
            if (moduleKey === "serviceRequests") {
                payload.student = getStudentId(currentUser);
                payload.status = "Open";
            }
            if (moduleKey === "tasks") {
                payload.ownerId = currentUser._id;
                payload.ownerRole = currentRole;
            }
            if (moduleKey === "chat") {
                payload.fromId = currentUser._id;
                payload.fromName = currentUser.name;
                payload.fromRole = currentRole;
                payload.toId = peer.id === "all" ? "" : peer.id;
                payload.toName = peer.name;
                payload.toRole = peer.role;
            }
            if (moduleKey === "discussions") {
                payload.authorName = currentUser.name;
                payload.authorRole = currentRole;
            }
            if (moduleKey === "diary") payload.createdBy = currentUser.name;
            if (moduleKey === "assignments") payload.createdBy = currentUser.name;
            if (moduleKey === "editRequests") {
                payload.student = getStudentId(currentUser);
                payload.requestedBy = currentUser.name;
                payload.requestedRole = currentRole;
                payload.status = "Pending";
            }
            if (moduleKey === "transportAttendance") payload.markedBy = currentUser.name;

            if (config.upload && file) {
                const data = new FormData();
                Object.entries(payload).forEach(([k, v]) => data.append(k, v ?? ""));
                data.append("file", file);
                await axios.post(`${BASE}/${config.api}Create`, data);
            } else {
                await axios.post(`${BASE}/${config.api}Create`, payload);
            }
            await load();
        } catch (err) {
            setError(err.response?.data?.message || "Could not save record.");
        } finally {
            setSaving(false);
        }
    };

    const updateRow = async (id, patch) => {
        try {
            await axios.put(`${BASE}/${config.api}/${id}`, patch);
            await load();
        } catch (err) {
            setError(err.response?.data?.message || "Could not update record.");
        }
    };

    const removeRow = async (id) => {
        try {
            await axios.delete(`${BASE}/${config.api}/${id}`);
            await load();
        } catch (err) {
            setError(err.response?.data?.message || "Could not delete record.");
        }
    };

    const clock = async (kind) => {
        try {
            await axios.post(`${BASE}/TimesheetClock${kind}`, {
                school: schoolId,
                teacher: currentRole === "Teacher" ? currentUser._id : undefined,
                staffId: currentUser._id,
                staffRole: currentRole,
            });
            await load();
        } catch (err) {
            setError(err.response?.data?.message || "Timesheet update failed.");
        }
    };

    const sendReply = async (id) => {
        try {
            await axios.put(`${BASE}/DiscussionReply/${id}`, {
                body: reply[id],
                authorName: currentUser.name,
                authorRole: currentRole,
            });
            setReply((prev) => ({ ...prev, [id]: "" }));
            await load();
        } catch (err) {
            setError(err.response?.data?.message || "Could not send reply.");
        }
    };

    const submitHomework = async (id) => {
        try {
            const data = new FormData();
            data.append("student", currentUser._id);
            data.append("studentName", currentUser.name);
            data.append("note", submitNote[id] || "");
            if (submitNote[`${id}-file`]) data.append("file", submitNote[`${id}-file`]);
            await axios.post(`${BASE}/AssignmentSubmit/${id}`, data);
            await load();
        } catch (err) {
            setError(err.response?.data?.message || "Could not submit assignment.");
        }
    };

    const gradeHomework = async (assignmentId, studentId, marks) => {
        try {
            await axios.put(`${BASE}/AssignmentGrade/${assignmentId}`, { student: studentId, marks: Number(marks) });
            await load();
        } catch (err) {
            setError(err.response?.data?.message || "Could not save marks.");
        }
    };

    const renderField = (field) => {
        if (field.type === "class") {
            return (
                <TextField select fullWidth label={field.label} value={form.sclass || ""} onChange={(e) => setForm((p) => ({ ...p, sclass: e.target.value }))}>
                    <MenuItem value="">All classes</MenuItem>
                    {classes.map((c) => <MenuItem key={c._id} value={c._id}>{c.sclassName}</MenuItem>)}
                </TextField>
            );
        }
        if (field.type === "subject") {
            const filtered = form.sclass ? subjects.filter((s) => (s.sclassName?._id || s.sclassName) === form.sclass) : subjects;
            return (
                <TextField select fullWidth label={field.label} value={form.subject || ""} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}>
                    <MenuItem value="">Select subject</MenuItem>
                    {filtered.map((s) => <MenuItem key={s._id} value={s._id}>{s.subName}</MenuItem>)}
                </TextField>
            );
        }
        if (field.type === "route") {
            return (
                <TextField select fullWidth required={field.required} label={field.label} value={form.route || ""} onChange={(e) => setForm((p) => ({ ...p, route: e.target.value }))}>
                    {routes.map((r) => <MenuItem key={r._id} value={r._id}>{r.name}</MenuItem>)}
                </TextField>
            );
        }
        if (field.type === "student") {
            return (
                <TextField select fullWidth required={field.required} label={field.label} value={form.student || ""} onChange={(e) => setForm((p) => ({ ...p, student: e.target.value }))}>
                    {students.map((s) => <MenuItem key={s._id} value={s._id}>{s.name} ({s.rollNum})</MenuItem>)}
                </TextField>
            );
        }
        if (field.type === "select") {
            return (
                <TextField select fullWidth required={field.required} label={field.label} value={form[field.name] || ""} onChange={(e) => setForm((p) => ({ ...p, [field.name]: e.target.value }))}>
                    {(field.options || []).map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                </TextField>
            );
        }
        if (field.type === "file") {
            return <Button variant="outlined" component="label" fullWidth>{file ? file.name : "Choose file"}<input hidden type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} /></Button>;
        }
        return (
            <TextField
                fullWidth
                required={Boolean(field.required)}
                type={field.type || "text"}
                label={field.label}
                InputLabelProps={field.type === "date" ? { shrink: true } : undefined}
                value={form[field.name] || ""}
                onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}
            />
        );
    };

    const chatRows = rows.filter((row) => {
        if (peer.id === "all") return !row.toId || row.toRole === "all" || row.conversationId === "broadcast";
        const ids = [row.fromId, row.toId];
        return ids.includes(String(currentUser._id)) && ids.includes(String(peer.id));
    });

    const calendarCells = useMemo(() => {
        const year = month.getFullYear();
        const m = month.getMonth();
        const first = new Date(year, m, 1).getDay();
        const days = new Date(year, m + 1, 0).getDate();
        const cells = [];
        for (let i = 0; i < first; i += 1) cells.push(null);
        for (let d = 1; d <= days; d += 1) cells.push(d);
        return cells;
    }, [month]);

    if (!config) return <Typography>Unknown module</Typography>;

    return (
        <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5, color: INSTIKIT.text }}>{config.title}</Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>{config.subtitle}</Typography>

            {config.clock && (currentRole === "Teacher" || currentRole === "Admin") && (
                <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                    <Button variant="contained" color="success" onClick={() => clock("In")}>Clock In</Button>
                    <Button variant="contained" color="error" onClick={() => clock("Out")}>Clock Out</Button>
                </Stack>
            )}

            {config.view === "chat" && (
                <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap" }}>
                    {contacts.map((c) => (
                        <Chip key={c._id} label={`${c.name}${c.role && c.role !== "all" ? ` · ${c.role}` : ""}`} color={peer.id === c._id ? "primary" : "default"} onClick={() => setPeer({ id: c._id, name: c.name, role: c.role })} />
                    ))}
                </Stack>
            )}

            {canCreate && config.fields.length > 0 && (
                <Card sx={{ mb: 3, borderRadius: "16px" }}>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 2 }}>{config.view === "chat" ? `Message ${peer.name}` : `Add ${config.title}`}</Typography>
                        <Box component="form" onSubmit={submit}>
                            <Grid container spacing={2}>
                                {config.fields.map((field) => (
                                    <Grid item xs={12} md={6} key={field.name}>{renderField(field)}</Grid>
                                ))}
                            </Grid>
                            <Button type="submit" variant="contained" sx={{ mt: 2 }} disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
                        </Box>
                    </CardContent>
                </Card>
            )}

            {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}

            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}><CircularProgress /></Box>
            ) : config.view === "timetable" ? (
                <Card sx={{ borderRadius: "16px", overflow: "auto" }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>Period</TableCell>
                                {DAYS.map((day) => <TableCell key={day}>{day}</TableCell>)}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {[...new Set(rows.map((r) => r.period))].sort().map((period) => (
                                <TableRow key={period}>
                                    <TableCell>{period}</TableCell>
                                    {DAYS.map((day) => {
                                        const cell = rows.find((r) => r.day === day && r.period === period);
                                        return <TableCell key={day}>{cell ? `${cell.subject}${cell.teacherName ? ` · ${cell.teacherName}` : ""}` : "—"}</TableCell>;
                                    })}
                                </TableRow>
                            ))}
                            {rows.length === 0 && <TableRow><TableCell colSpan={7}>No record found.</TableCell></TableRow>}
                        </TableBody>
                    </Table>
                </Card>
            ) : config.view === "calendar" ? (
                <Card sx={{ borderRadius: "16px", p: 2 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                        <Button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>Prev</Button>
                        <Typography variant="h6">{month.toLocaleString(undefined, { month: "long", year: "numeric" })}</Typography>
                        <Button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>Next</Button>
                    </Stack>
                    <Grid container>
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                            <Grid item xs={12 / 7} key={d}><Typography align="center" sx={{ fontWeight: 700 }}>{d}</Typography></Grid>
                        ))}
                        {calendarCells.map((day, idx) => {
                            const events = day ? rows.filter((r) => {
                                const dt = new Date(r.startDate);
                                return dt.getFullYear() === month.getFullYear() && dt.getMonth() === month.getMonth() && dt.getDate() === day;
                            }) : [];
                            return (
                                <Grid item xs={12 / 7} key={idx} sx={{ minHeight: 72, border: "1px solid #eee", p: 0.5 }}>
                                    <Typography variant="caption">{day || ""}</Typography>
                                    {events.map((ev) => <Chip key={ev._id} size="small" label={ev.title} sx={{ mt: 0.5, maxWidth: "100%" }} />)}
                                </Grid>
                            );
                        })}
                    </Grid>
                </Card>
            ) : (config.view === "chat" ? chatRows : rows).length === 0 ? (
                <Card sx={{ borderRadius: "16px" }}><CardContent><Typography>No record found.</Typography></CardContent></Card>
            ) : (
                <Grid container spacing={2}>
                    {(config.view === "chat" ? chatRows : rows).map((row) => {
                        const titleCol = config.columns[0];
                        const chipText = row.status || row.type || row.category || row[config.columns.find((c) => ["type", "category", "status"].includes(c))] || "";
                        const subtitle = row.student?.name || row.teacher?.name || row.route?.name || formatValue(row[config.columns[1]]);
                        const meta = config.columns.slice(1).filter((col) => col !== "status" && col !== "type" && col !== "category").map((col) => formatValue(row[col])).filter((v) => v && v !== "—").join(" · ");
                        return (
                        <Grid item xs={12} key={row._id}>
                            <Card sx={{ borderRadius: "16px", height: "100%", boxShadow: "0 4px 14px rgba(0,0,0,0.08)" }}>
                                <CardContent>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                                        <Typography sx={{ color: INSTIKIT.maroon, fontWeight: 700, fontSize: 18 }}>
                                            {formatValue(row[titleCol])}
                                        </Typography>
                                        {chipText ? (
                                            <Chip size="small" label={chipText} sx={{ bgcolor: chipColor(chipText), color: "#fff", fontWeight: 600 }} />
                                        ) : null}
                                    </Box>
                                    {subtitle && subtitle !== "—" && (
                                        <Typography sx={{ mb: 0.5 }}>{subtitle}</Typography>
                                    )}
                                    {meta && <Typography color="text.secondary" sx={{ mb: 1 }}>{meta}</Typography>}
                                    {config.columns.map((col) => (
                                        <Typography key={col} sx={{ mb: 0.5, display: col === titleCol ? "none" : "block" }}>
                                            <strong>{col}:</strong>{" "}
                                            {col === "file" && row.file ? <a href={fileUrl(row.file)} target="_blank" rel="noreferrer">Open file</a> : formatValue(row[col])}
                                        </Typography>
                                    ))}
                                    {row.student?.name && <Typography sx={{ mb: 0.5 }}><strong>student:</strong> {row.student.name}</Typography>}
                                    {row.teacher?.name && <Typography sx={{ mb: 0.5 }}><strong>teacher:</strong> {row.teacher.name}</Typography>}
                                    {row.route?.name && <Typography sx={{ mb: 0.5 }}><strong>route:</strong> {row.route.name}</Typography>}
                                    {row.status && !chipText && <Chip size="small" label={row.status} sx={{ mt: 1 }} />}
                                    {canApprove && moduleKey === "leaves" && row.status === "Pending" && (
                                        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                                            <Button size="small" variant="contained" onClick={() => updateRow(row._id, { status: "Approved" })}>Approve</Button>
                                            <Button size="small" color="error" onClick={() => updateRow(row._id, { status: "Rejected" })}>Reject</Button>
                                        </Stack>
                                    )}
                                    {canApprove && moduleKey === "editRequests" && row.status === "Pending" && (
                                        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                                            <Button size="small" variant="contained" onClick={() => updateRow(row._id, { status: "Approved" })}>Approve</Button>
                                            <Button size="small" color="error" onClick={() => updateRow(row._id, { status: "Rejected" })}>Reject</Button>
                                        </Stack>
                                    )}
                                    {canApprove && moduleKey === "serviceRequests" && (
                                        <TextField select size="small" label="Status" value={row.status || "Open"} sx={{ mt: 2, minWidth: 160 }} onChange={(e) => updateRow(row._id, { status: e.target.value })}>
                                            {(config.statusOptions || []).map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                                        </TextField>
                                    )}
                                    {moduleKey === "tasks" && (
                                        <Button size="small" sx={{ mt: 1 }} onClick={() => updateRow(row._id, { done: !row.done })}>{row.done ? "Mark open" : "Mark done"}</Button>
                                    )}
                                    {canSubmit && (
                                        <Stack spacing={1} sx={{ mt: 2 }}>
                                            <TextField size="small" label="Submission note" value={submitNote[row._id] || ""} onChange={(e) => setSubmitNote((p) => ({ ...p, [row._id]: e.target.value }))} />
                                            <Button variant="outlined" component="label" size="small">{submitNote[`${row._id}-file`] ? submitNote[`${row._id}-file`].name : "Attach file"}<input hidden type="file" onChange={(e) => setSubmitNote((p) => ({ ...p, [`${row._id}-file`]: e.target.files?.[0] }))} /></Button>
                                            <Button size="small" variant="contained" onClick={() => submitHomework(row._id)}>Submit homework</Button>
                                            {(row.submissions || []).filter((s) => String(s.student?._id || s.student) === String(currentUser._id)).map((s) => (
                                                <Typography key={s._id} variant="body2">Submitted {formatValue(s.submittedAt)} {s.marks != null ? `· Marks ${s.marks}` : ""}</Typography>
                                            ))}
                                        </Stack>
                                    )}
                                    {(currentRole === "Admin" || currentRole === "Teacher") && moduleKey === "assignments" && (row.submissions || []).length > 0 && (
                                        <Box sx={{ mt: 2 }}>
                                            <Typography variant="subtitle2">Submissions</Typography>
                                            {row.submissions.map((s) => (
                                                <Stack key={s._id} direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                                                    <Typography variant="body2">{s.studentName || s.student?.name}: {s.note || "—"}</Typography>
                                                    {s.file && <a href={fileUrl(s.file)} target="_blank" rel="noreferrer">File</a>}
                                                    <TextField size="small" label="Marks" sx={{ width: 90 }} defaultValue={s.marks ?? ""} onBlur={(e) => gradeHomework(row._id, s.student?._id || s.student, e.target.value)} />
                                                </Stack>
                                            ))}
                                        </Box>
                                    )}
                                    {config.view === "discussion" && (
                                        <Box sx={{ mt: 2 }}>
                                            {(row.replies || []).map((r, i) => (
                                                <Typography key={i} variant="body2" sx={{ mb: 0.5 }}><strong>{r.authorName}:</strong> {r.body}</Typography>
                                            ))}
                                            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                                                <TextField size="small" fullWidth label="Reply" value={reply[row._id] || ""} onChange={(e) => setReply((p) => ({ ...p, [row._id]: e.target.value }))} />
                                                <Button variant="contained" onClick={() => sendReply(row._id)}>Reply</Button>
                                            </Stack>
                                        </Box>
                                    )}
                                    {canDelete && (
                                        <Button size="small" color="error" sx={{ mt: 1 }} onClick={() => removeRow(row._id)}>Delete</Button>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                        );
                    })}
                </Grid>
            )}
        </Box>
    );
};

export default SchoolModulePage;
