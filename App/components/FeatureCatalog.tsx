import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { INSTIKIT } from "@/constants/instikit";
import { FeatureGroup } from "@/config/featureCatalog";

export default function FeatureCatalog({
  groups,
  onNavigate,
}: {
  groups: FeatureGroup[];
  onNavigate: (path: string) => void;
}) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.heading}>All Features</Text>
      <Text style={styles.subheading}>Open any function from this list.</Text>
      {groups.map((group) => (
        <View key={group.title} style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.headerText}>{group.title}</Text>
          </View>
          {group.items.map((item) => (
            <TouchableOpacity key={item.name} style={styles.row} onPress={() => onNavigate(item.path)}>
              <Ionicons name="chevron-forward" size={16} color={INSTIKIT.maroon} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.detail}>{item.detail}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 20, fontWeight: "800", color: "#1A1A1A" },
  subheading: { color: "#8A8A8A", marginBottom: 12, marginTop: 4 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  header: { backgroundColor: INSTIKIT.maroon, paddingHorizontal: 16, paddingVertical: 12 },
  headerText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },
  name: { color: INSTIKIT.maroon, fontWeight: "700", fontSize: 15 },
  detail: { color: "#666", fontSize: 13, marginTop: 2 },
});
