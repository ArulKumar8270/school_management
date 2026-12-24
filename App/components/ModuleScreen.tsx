import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { MODULES, getSchoolId, getStudentId, getClassId } from "@/config/schoolModules";
import { INSTIKIT, chipColor } from "@/constants/instikit";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const formatValue = (value: any) => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return value.name || value.sclassName || value.subName || "—";
  return String(value);
};

export default function ModuleScreen() {
  const { key } = useLocalSearchParams<{ key: string }>();
  const config = MODULES[String(key || "")];
  const { userDetails } = useAuth();
  const role = userDetails?.role;
  const schoolId = getSchoolId(userDetails);
  const classId = getClassId(userDetails);
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [classes, setClasses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([{ _id: "all", name: "School broadcast", role: "all" }]);
  const [peer, setPeer] = useState({ id: "all", name: "School broadcast", role: "all" });
  const [reply, setReply] = useState<Record<string, string>>({});
  const [note, setNote] = useState<Record<string, string>>({});

  const canCreate = config?.canCreate?.includes(role);
  const canApprove = config?.canApprove?.includes(role);
  const canDelete = config?.canDelete?.includes(role);
  const canSubmit = config?.canSubmit?.includes(role);

  const listUrl = useMemo(() => {
    if (!config || !schoolId) return "";
    let url = `${BASE_URL}/${config.api}List/${schoolId}`;
    const params: string[] = [];
    if (config.listQuery === "owner") params.push(`ownerId=${userDetails._id}`);
    if (role === "Student" && config.key === "leaves") params.push(`student=${userDetails._id}`);
    if (role === "Parent" && config.key === "leaves") params.push(`student=${getStudentId(userDetails)}`);
    if (role === "Teacher" && config.key === "timesheet") params.push(`teacher=${userDetails._id}`);
    if (config.key === "chat") params.push(`userId=${userDetails._id}`);
    if (config.filterClass && (role === "Student" || role === "Parent") && classId) params.push(`sclass=${classId}`);
    if ((role === "Student" || role === "Parent") && (config.key === "serviceRequests" || config.key === "editRequests")) {
      params.push(`student=${getStudentId(userDetails)}`);
    }
    return params.length ? `${url}?${params.join("&")}` : url;
  }, [config, schoolId, userDetails, role, classId]);

  const load = async () => {
    if (!listUrl) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(listUrl);
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (err: any) {
      setRows([]);
      setError(err?.response?.data?.message || "Could not load records. Start the updated backend if this module is new.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const next: Record<string, string> = {};
    (config?.fields || []).forEach((field) => {
      next[field.name] = field.defaultValue || "";
    });
    if (classId) next.sclass = String(classId);
    setForm(next);
    load();
    if (schoolId) {
      axios.get(`${BASE_URL}/SclassList/${schoolId}`).then((res) => setClasses(Array.isArray(res.data) ? res.data : [])).catch(() => setClasses([]));
      axios.get(`${BASE_URL}/AllSubjects/${schoolId}`).then((res) => setSubjects(Array.isArray(res.data) ? res.data : [])).catch(() => setSubjects([]));
      if (config?.key === "chat") {
        axios.get(`${BASE_URL}/ChatContacts/${schoolId}`).then((res) => {
          setContacts([{ _id: "all", name: "School broadcast", role: "all" }, ...(res.data?.teachers || []), ...(res.data?.students || [])]);
        }).catch(() => {});
      }
    }
  }, [key, listUrl]);

  const submit = async () => {
    try {
      const payload: any = { ...form, school: schoolId };
      if (config.key === "leaves") {
        payload.applicantRole = role === "Parent" ? "Parent" : role;
        payload.status = "Pending";
        if (role === "Student") payload.student = userDetails._id;
        if (role === "Parent") payload.student = getStudentId(userDetails);
        if (role === "Teacher") payload.teacher = userDetails._id;
      }
      if (config.key === "serviceRequests") {
        payload.student = getStudentId(userDetails);
        payload.status = "Open";
      }
      if (config.key === "tasks") {
        payload.ownerId = userDetails._id;
        payload.ownerRole = role;
      }
      if (config.key === "chat") {
        payload.fromId = userDetails._id;
        payload.fromName = userDetails.name;
        payload.fromRole = role;
        payload.toId = peer.id === "all" ? "" : peer.id;
        payload.toName = peer.name;
        payload.toRole = peer.role;
      }
      if (config.key === "discussions") {
        payload.authorName = userDetails.name;
        payload.authorRole = role;
      }
      if (config.key === "diary" || config.key === "assignments") payload.createdBy = userDetails.name;
      if (config.key === "editRequests") {
        payload.student = getStudentId(userDetails);
        payload.requestedBy = userDetails.name;
        payload.requestedRole = role;
        payload.status = "Pending";
      }
      if (config.key === "transportAttendance") payload.markedBy = userDetails.name;
      await axios.post(`${BASE_URL}/${config.api}Create`, payload);
      await load();
    } catch (err: any) {
      Alert.alert("Save failed", err?.response?.data?.message || "Could not save record.");
    }
  };

  const updateRow = async (id: string, patch: any) => {
    try {
      await axios.put(`${BASE_URL}/${config.api}/${id}`, patch);
      await load();
    } catch (err: any) {
      Alert.alert("Update failed", err?.response?.data?.message || "Could not update.");
    }
  };

  const clock = async (kind: "In" | "Out") => {
    try {
      await axios.post(`${BASE_URL}/TimesheetClock${kind}`, {
        school: schoolId,
        teacher: role === "Teacher" ? userDetails._id : undefined,
        staffId: userDetails._id,
        staffRole: role,
      });
      await load();
    } catch (err: any) {
      Alert.alert("Timesheet", err?.response?.data?.message || "Could not update timesheet.");
    }
  };

  if (!config) {
    return (
      <View style={styles.center}><Text>Unknown module</Text></View>
    );
  }

  const visibleRows = config.view === "chat"
    ? rows.filter((row) => {
        if (peer.id === "all") return !row.toId || row.toRole === "all" || row.conversationId === "broadcast";
        const ids = [row.fromId, row.toId];
        return ids.includes(String(userDetails._id)) && ids.includes(String(peer.id));
      })
    : rows;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>{config.title}</Text>
      <Text style={styles.subtitle}>{config.subtitle}</Text>

      {config.clock && (role === "Teacher" || role === "Admin") && (
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, { backgroundColor: "#16a34a" }]} onPress={() => clock("In")}>
            <Text style={styles.buttonText}>Clock In</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: "#dc2626" }]} onPress={() => clock("Out")}>
            <Text style={styles.buttonText}>Clock Out</Text>
          </TouchableOpacity>
        </View>
      )}

      {config.view === "chat" && (
        <View style={styles.wrap}>
          {contacts.map((c) => (
            <TouchableOpacity key={c._id} style={[styles.chip, peer.id === c._id && styles.chipOn]} onPress={() => setPeer({ id: c._id, name: c.name, role: c.role })}>
              <Text style={{ color: peer.id === c._id ? "#fff" : "#374151" }}>{c.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {canCreate && config.fields.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{config.view === "chat" ? `Message ${peer.name}` : `Add ${config.title}`}</Text>
          {config.fields.map((field) => (
            field.type === "class" ? (
              <View key={field.name} style={styles.wrap}>
                {classes.map((c) => (
                  <TouchableOpacity key={c._id} style={[styles.chip, form.sclass === c._id && styles.chipOn]} onPress={() => setForm((p) => ({ ...p, sclass: c._id }))}>
                    <Text style={{ color: form.sclass === c._id ? "#fff" : "#374151" }}>{c.sclassName}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : field.type === "subject" && field.name === "subject" && config.key !== "timetable" ? (
              <View key={field.name} style={styles.wrap}>
                {subjects.filter((s) => !form.sclass || (s.sclassName?._id || s.sclassName) === form.sclass).map((s) => (
                  <TouchableOpacity key={s._id} style={[styles.chip, form.subject === s._id && styles.chipOn]} onPress={() => setForm((p) => ({ ...p, subject: s._id }))}>
                    <Text style={{ color: form.subject === s._id ? "#fff" : "#374151" }}>{s.subName}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : field.type === "select" ? (
              <View key={field.name} style={styles.wrap}>
                {(field.options || []).map((opt) => (
                  <TouchableOpacity key={opt} style={[styles.chip, form[field.name] === opt && styles.chipOn]} onPress={() => setForm((p) => ({ ...p, [field.name]: opt }))}>
                    <Text style={{ color: form[field.name] === opt ? "#fff" : "#374151" }}>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <TextInput
                key={field.name}
                style={styles.input}
                placeholder={field.label}
                value={form[field.name] || ""}
                onChangeText={(text) => setForm((prev) => ({ ...prev, [field.name]: text }))}
              />
            )
          ))}
          <TouchableOpacity style={styles.button} onPress={submit}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>
      )}

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? <ActivityIndicator size="large" color={INSTIKIT.maroon} /> : null}

      {config.view === "timetable" && !loading ? (
        <View style={styles.card}>
          {DAYS.map((day) => (
            <View key={day} style={{ marginBottom: 8 }}>
              <Text style={styles.bold}>{day}</Text>
              {rows.filter((r) => r.day === day).map((r) => (
                <Text key={r._id}>{r.period}: {r.subject} {r.teacherName ? `· ${r.teacherName}` : ""}</Text>
              ))}
            </View>
          ))}
        </View>
      ) : null}

      {config.view === "calendar" && !loading ? (
        <View>
          {rows.map((row) => (
            <View style={styles.card} key={row._id}>
              <Text style={styles.cardTitle}>{row.title}</Text>
              <Text>{formatValue(row.startDate)} · {row.venue || "School"}</Text>
              <Text>{row.details}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {config.view !== "timetable" && config.view !== "calendar" && !loading && visibleRows.length === 0 ? (
        <View style={styles.card}><Text>No record found.</Text></View>
      ) : null}

      {config.view !== "timetable" && config.view !== "calendar" && visibleRows.map((row) => {
        const titleCol = config.columns[0];
        const chipText = row.status || row.type || row.category || "";
        return (
        <View style={styles.card} key={row._id}>
          <View style={styles.cardHead}>
            <Text style={styles.cardTitle}>{formatValue(row[titleCol])}</Text>
            {chipText ? (
              <View style={[styles.statusChip, { backgroundColor: chipColor(chipText) }]}>
                <Text style={styles.statusChipText}>{chipText}</Text>
              </View>
            ) : null}
          </View>
          {config.columns.slice(1).map((col) => (
            <Text key={col} style={styles.line}><Text style={styles.bold}>{col}: </Text>{formatValue(row[col])}</Text>
          ))}
          {canApprove && config.key === "leaves" && row.status === "Pending" && (
            <View style={styles.row}>
              <TouchableOpacity style={styles.smallBtn} onPress={() => updateRow(row._id, { status: "Approved" })}>
                <Text style={styles.buttonText}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.smallBtn, { backgroundColor: "#dc2626" }]} onPress={() => updateRow(row._id, { status: "Rejected" })}>
                <Text style={styles.buttonText}>Reject</Text>
              </TouchableOpacity>
            </View>
          )}
          {canApprove && config.key === "editRequests" && row.status === "Pending" && (
            <View style={styles.row}>
              <TouchableOpacity style={styles.smallBtn} onPress={() => updateRow(row._id, { status: "Approved" })}>
                <Text style={styles.buttonText}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.smallBtn, { backgroundColor: "#dc2626" }]} onPress={() => updateRow(row._id, { status: "Rejected" })}>
                <Text style={styles.buttonText}>Reject</Text>
              </TouchableOpacity>
            </View>
          )}
          {canApprove && config.key === "serviceRequests" && (
            <View style={styles.wrap}>
              {(config.statusOptions || []).map((opt) => (
                <TouchableOpacity key={opt} style={[styles.chip, row.status === opt && styles.chipOn]} onPress={() => updateRow(row._id, { status: opt })}>
                  <Text style={{ color: row.status === opt ? "#fff" : "#374151" }}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          {config.key === "tasks" && (
            <TouchableOpacity style={styles.smallBtn} onPress={() => updateRow(row._id, { done: !row.done })}>
              <Text style={styles.buttonText}>{row.done ? "Mark open" : "Mark done"}</Text>
            </TouchableOpacity>
          )}
          {canSubmit && (
            <View>
              <TextInput style={styles.input} placeholder="Submission note" value={note[row._id] || ""} onChangeText={(text) => setNote((p) => ({ ...p, [row._id]: text }))} />
              <TouchableOpacity style={styles.smallBtn} onPress={async () => {
                try {
                  await axios.post(`${BASE_URL}/AssignmentSubmit/${row._id}`, { student: userDetails._id, studentName: userDetails.name, note: note[row._id] || "" });
                  await load();
                } catch (err: any) {
                  Alert.alert("Submit failed", err?.response?.data?.message || "Could not submit.");
                }
              }}>
                <Text style={styles.buttonText}>Submit homework</Text>
              </TouchableOpacity>
            </View>
          )}
          {config.view === "discussion" && (
            <View>
              {(row.replies || []).map((r: any, i: number) => (
                <Text key={i} style={styles.line}><Text style={styles.bold}>{r.authorName}: </Text>{r.body}</Text>
              ))}
              <TextInput style={styles.input} placeholder="Reply" value={reply[row._id] || ""} onChangeText={(text) => setReply((p) => ({ ...p, [row._id]: text }))} />
              <TouchableOpacity style={styles.smallBtn} onPress={async () => {
                try {
                  await axios.put(`${BASE_URL}/DiscussionReply/${row._id}`, { body: reply[row._id], authorName: userDetails.name, authorRole: role });
                  setReply((p) => ({ ...p, [row._id]: "" }));
                  await load();
                } catch (err: any) {
                  Alert.alert("Reply failed", err?.response?.data?.message || "Could not reply.");
                }
              }}>
                <Text style={styles.buttonText}>Reply</Text>
              </TouchableOpacity>
            </View>
          )}
          {canDelete && (
            <TouchableOpacity style={[styles.smallBtn, { backgroundColor: "#dc2626" }]} onPress={async () => {
              try {
                await axios.delete(`${BASE_URL}/${config.api}/${row._id}`);
                await load();
              } catch (err: any) {
                Alert.alert("Delete failed", err?.response?.data?.message || "Could not delete.");
              }
            }}>
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          )}
        </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", color: "#111827" },
  subtitle: { color: "#8A8A8A", marginBottom: 16, marginTop: 4 },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 10, elevation: 3 },
  cardHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
  cardTitle: { fontSize: 17, fontWeight: "700", marginBottom: 8, color: "#9B1B4B", flex: 1, marginRight: 8 },
  input: { borderWidth: 0, borderRadius: 12, padding: 12, marginBottom: 8, backgroundColor: "#F4F4F5" },
  button: { backgroundColor: "#9B1B4B", padding: 12, borderRadius: 999, alignItems: "center", marginRight: 8 },
  smallBtn: { backgroundColor: "#9B1B4B", paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, alignSelf: "flex-start", marginTop: 8, marginRight: 8 },
  buttonText: { color: "#fff", fontWeight: "600" },
  row: { flexDirection: "row", marginBottom: 12 },
  wrap: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  chip: { backgroundColor: "#E5E7EB", borderRadius: 16, paddingVertical: 6, paddingHorizontal: 10, marginRight: 6, marginBottom: 6 },
  chipOn: { backgroundColor: "#9B1B4B" },
  statusChip: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  statusChipText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  line: { marginBottom: 4, color: "#374151" },
  bold: { fontWeight: "700" },
  error: { color: "#dc2626", marginBottom: 8 },
});
