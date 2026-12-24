import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { getClassId, getSchoolId } from "@/config/schoolModules";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export default function ExamSchedule() {
  const { userDetails } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const classId = getClassId(userDetails);
  const schoolId = getSchoolId(userDetails);

  useEffect(() => {
    const url = classId ? `${BASE_URL}/ExamsByClass/${classId}` : `${BASE_URL}/ExamsBySchool/${schoolId}`;
    axios.get(url).then((res) => setRows(Array.isArray(res.data) ? res.data : [])).catch(() => setRows([])).finally(() => setLoading(false));
  }, [classId, schoolId]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Exam Schedule</Text>
      {rows.map((exam) => (
        <View style={styles.card} key={exam._id}>
          <Text style={styles.cardTitle}>{exam.examName}</Text>
          <Text>{exam.date ? new Date(exam.date).toLocaleDateString() : "—"}</Text>
          <Text>{exam.subject?.subName || ""}</Text>
        </View>
      ))}
      {rows.length === 0 ? <Text>No exams scheduled.</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 14, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: "700" },
});
