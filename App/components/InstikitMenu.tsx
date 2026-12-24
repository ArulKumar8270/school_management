import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { INSTIKIT } from "@/constants/instikit";

export type MenuItem = { label: string; path?: string; onPress?: () => void };
export type MenuGroup = { title: string; icon: keyof typeof MaterialIcons.glyphMap; items: MenuItem[] };

export default function InstikitMenu({
  quickItems,
  groups,
  userItems,
  onNavigate,
}: {
  quickItems: MenuItem[];
  groups: MenuGroup[];
  userItems: MenuItem[];
  onNavigate: (path: string) => void;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((group) => [group.title, true]))
  );

  const press = (item: MenuItem) => {
    if (item.onPress) item.onPress();
    else if (item.path) onNavigate(item.path);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.logoWrap}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>S</Text>
        </View>
      </View>
      {quickItems.map((item) => (
        <TouchableOpacity key={item.label} style={styles.quick} onPress={() => press(item)}>
          <Ionicons name="chevron-forward" size={16} color="#777" />
          <Text style={styles.quickText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
      {groups.map((group) => {
        const expanded = open[group.title] !== false;
        return (
          <View key={group.title}>
            <TouchableOpacity
              style={styles.group}
              onPress={() =>
                setOpen((prev) => ({
                  ...prev,
                  [group.title]: !(prev[group.title] !== false),
                }))
              }
            >
              <MaterialIcons name={group.icon} size={22} color="#333" />
              <Text style={styles.groupText}>{group.title}</Text>
              <Ionicons name={expanded ? "chevron-down" : "chevron-forward"} size={18} color="#777" />
            </TouchableOpacity>
            {expanded
              ? group.items.map((item) => (
                  <TouchableOpacity key={item.label} style={styles.sub} onPress={() => press(item)}>
                    <Ionicons name="chevron-forward" size={16} color="#777" />
                    <Text style={styles.subText}>{item.label}</Text>
                  </TouchableOpacity>
                ))
              : null}
          </View>
        );
      })}
      {userItems.map((item) => (
        <TouchableOpacity key={item.label} style={styles.quick} onPress={() => press(item)}>
          <Ionicons name="chevron-forward" size={16} color="#777" />
          <Text style={styles.quickText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
      <Text style={styles.footer}>School Management</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  logoWrap: { padding: 20, borderBottomWidth: 1, borderBottomColor: "#F1F1F1" },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: INSTIKIT.maroon,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: { color: "#fff", fontWeight: "800", fontSize: 22 },
  quick: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },
  quickText: { marginLeft: 10, fontSize: 16, fontWeight: "600", color: "#222" },
  group: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },
  groupText: { flex: 1, marginLeft: 14, fontSize: 16, fontWeight: "600", color: "#222" },
  sub: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 28,
    backgroundColor: "#FAFAFA",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F1F1",
  },
  subText: { marginLeft: 10, fontSize: 15, color: "#333" },
  footer: { padding: 20, color: "#9A9A9A", fontSize: 12 },
});
