import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { getSchoolId } from "@/config/schoolModules";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export default function ParentNotifications() {
  const { userDetails } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${BASE_URL}/NoticeList/${getSchoolId(userDetails)}`)
      .then((res) => setRows(Array.isArray(res.data) ? res.data : []))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, [userDetails]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Notifications</Text>
      {rows.map((notice) => (
        <View style={styles.card} key={notice._id}>
          <Text style={styles.cardTitle}>{notice.title}</Text>
          <Text>{notice.details}</Text>
        </View>
      ))}
      {rows.length === 0 ? <Text>No notifications.</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 12 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 14, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: "700" },
});
