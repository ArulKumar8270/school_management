import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { getSelectedChild } from "@/config/schoolModules";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export default function ParentChildScreen() {
  const { view } = useLocalSearchParams<{ view: string }>();
  const { userDetails } = useAuth();
  const child = getSelectedChild(userDetails);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!child?._id) {
      setLoading(false);
      return;
    }
    axios.get(`${BASE_URL}/StudentOverview/${child._id}`)
      .then((res) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [child?._id, view]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;

  const title = view === "marks" ? "Marks" : view === "fees" ? "Fees" : "Attendance";
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{child?.name || "Child"}</Text>
      {view === "attendance" && (data?.attendance || []).map((row: any, i: number) => (
        <View style={styles.card} key={i}>
          <Text>{row.subName?.subName || "Subject"} · {row.status}</Text>
          <Text>{row.date ? new Date(row.date).toLocaleDateString() : ""}</Text>
        </View>
      ))}
      {view === "marks" && (data?.examResult || []).map((row: any, i: number) => (
        <View style={styles.card} key={i}>
          <Text>{row.exam?.examName || "Exam"} · {row.subName?.subName || "Subject"}</Text>
          <Text>Marks: {row.marksObtained}</Text>
        </View>
      ))}
      {view === "fees" && (data?.fees || []).map((row: any) => (
        <View style={styles.card} key={row._id}>
          <Text>₹{row.amount} · {row.paymentMethod}</Text>
          <Text>{row.date ? new Date(row.date).toLocaleDateString() : ""}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  title: { fontSize: 24, fontWeight: "700" },
  subtitle: { color: "#6B7280", marginBottom: 16, marginTop: 4 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 14, marginBottom: 12 },
});
