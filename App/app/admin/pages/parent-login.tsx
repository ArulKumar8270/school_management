import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export default function ParentLoginSetup() {
  const { userDetails } = useAuth();
  const [students, setStudents] = useState<any[]>([]);
  const [studentId, setStudentId] = useState("");
  const [parentName, setParentName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [parentPassword, setParentPassword] = useState("");

  useEffect(() => {
    axios.get(`${BASE_URL}/Students/${userDetails?._id}`)
      .then((res) => setStudents(Array.isArray(res.data) ? res.data : []))
      .catch(() => setStudents([]));
  }, [userDetails?._id]);

  const save = async () => {
    try {
      const res = await axios.post(`${BASE_URL}/ParentLoginSet`, {
        studentId, parentName, parentEmail, parentPhone, parentPassword,
      });
      Alert.alert("Saved", res.data?.message || "Parent login saved.");
    } catch (err: any) {
      Alert.alert("Failed", err?.response?.data?.message || "Could not save parent login.");
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Parent Login</Text>
      <Text style={styles.subtitle}>Link a parent account to a student.</Text>
      {students.map((student) => (
        <TouchableOpacity key={student._id} style={[styles.item, studentId === student._id && styles.selected]} onPress={() => setStudentId(student._id)}>
          <Text>{student.name} ({student.rollNum})</Text>
        </TouchableOpacity>
      ))}
      <TextInput style={styles.input} placeholder="Parent name" value={parentName} onChangeText={setParentName} />
      <TextInput style={styles.input} placeholder="Parent email" autoCapitalize="none" value={parentEmail} onChangeText={setParentEmail} />
      <TextInput style={styles.input} placeholder="Parent phone" value={parentPhone} onChangeText={setParentPhone} />
      <TextInput style={styles.input} placeholder="Parent password" secureTextEntry value={parentPassword} onChangeText={setParentPassword} />
      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save parent login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  title: { fontSize: 24, fontWeight: "700" },
  subtitle: { color: "#6B7280", marginBottom: 12 },
  item: { backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 6 },
  selected: { borderWidth: 2, borderColor: "#4F46E5" },
  input: { backgroundColor: "#fff", borderRadius: 8, padding: 12, marginTop: 8 },
  button: { backgroundColor: "#4F46E5", padding: 14, borderRadius: 8, alignItems: "center", marginTop: 16 },
  buttonText: { color: "#fff", fontWeight: "700" },
});
