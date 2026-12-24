import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "@/context/AuthContext";
import { getSelectedChild, setSelectedChildId } from "@/config/schoolModules";
import { useRouter } from "expo-router";
import { INSTIKIT, academicYear } from "@/constants/instikit";
import FeatureCatalog from "@/components/FeatureCatalog";
import { PARENT_FEATURE_GROUPS } from "@/config/featureCatalog";

export default function ParentHome() {
  const { userDetails } = useAuth();
  const router = useRouter();
  const children = userDetails?.students || [];
  const [childId, setChildId] = useState(getSelectedChild(userDetails)?._id || "");
  const selected = children.find((c: any) => c._id === childId) || children[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Welcome {userDetails?.name}</Text>
      <Text style={styles.subtitle}>{academicYear()}</Text>
      <View style={styles.wrap}>
        {children.map((child: any) => (
          <TouchableOpacity
            key={child._id}
            style={[styles.chip, selected?._id === child._id && styles.chipOn]}
            onPress={() => {
              setSelectedChildId(child._id);
              setChildId(child._id);
            }}
          >
            <Text style={{ color: selected?._id === child._id ? "#fff" : "#374151" }}>{child.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {selected ? (
        <View style={styles.maroonCard}>
          <Text style={styles.maroonTitle}>{selected.name}</Text>
          <Text style={styles.maroonText}>Roll: {selected.rollNum}</Text>
          <Text style={styles.maroonText}>Class: {selected.sclassName?.sclassName || "—"}</Text>
        </View>
      ) : null}
      <FeatureCatalog groups={PARENT_FEATURE_GROUPS} onNavigate={(path) => router.push(path as any)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#8A8A8A", marginBottom: 16, marginTop: 4 },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 14, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: "700", marginBottom: 4, color: INSTIKIT.maroon },
  wrap: { flexDirection: "row", flexWrap: "wrap", marginBottom: 12 },
  chip: { backgroundColor: "#E5E7EB", borderRadius: 16, paddingVertical: 6, paddingHorizontal: 10, marginRight: 6, marginBottom: 6 },
  chipOn: { backgroundColor: "#9B1B4B" },
  maroonCard: { backgroundColor: "#9B1B4B", borderRadius: 16, padding: 16, marginBottom: 12 },
  maroonTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },
  maroonText: { color: "rgba(255,255,255,0.9)", marginTop: 4 },
});
