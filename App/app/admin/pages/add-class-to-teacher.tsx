import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { MaterialIcons } from '@expo/vector-icons';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

type ClassItem = { _id: string; sclassName: string };

export default function AddClassToTeacher() {
  const router = useRouter();
  const params = useLocalSearchParams<{ teacherId?: string }>();
  const { userDetails } = useAuth();
  const teacherId = params.teacherId;

  const [teacher, setTeacher] = useState<any>(null);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState<string | null>(null);

  const assignedIds = new Set<string>();
  if (teacher?.teachSclass?._id) assignedIds.add(teacher.teachSclass._id);
  (teacher?.teachSclasses || []).forEach((c: any) => {
    const id = c && (c._id || c);
    if (id) assignedIds.add(id);
  });
  const availableClasses = classes.filter((c) => !assignedIds.has(c._id));

  useEffect(() => {
    if (!teacherId || !userDetails?._id) {
      setLoading(false);
      return;
    }
    const load = async () => {
      setLoading(true);
      try {
        const [teacherRes, classesRes] = await Promise.all([
          axios.get(`${BASE_URL}/Teacher/${teacherId}`),
          axios.get(`${BASE_URL}/SclassList/${userDetails._id}`),
        ]);
        setTeacher(teacherRes.data);
        setClasses(Array.isArray(classesRes.data) ? classesRes.data : []);
      } catch (e) {
        console.error(e);
        Alert.alert('Error', 'Failed to load data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [teacherId, userDetails?._id]);

  const handleAddClass = async (sclassId: string) => {
    if (!teacherId) return;
    setAddingId(sclassId);
    try {
      await axios.put(`${BASE_URL}/TeacherClass`, { teacherId, sclassId }, { headers: { 'Content-Type': 'application/json' } });
      Alert.alert('Success', 'Class added. Refreshing...');
      const [teacherRes, classesRes] = await Promise.all([
        axios.get(`${BASE_URL}/Teacher/${teacherId}`),
        axios.get(`${BASE_URL}/SclassList/${userDetails!._id}`),
      ]);
      setTeacher(teacherRes.data);
      setClasses(Array.isArray(classesRes.data) ? classesRes.data : []);
    } catch (e: any) {
      const msg = e.response?.data?.message || e.message || 'Failed to add class.';
      Alert.alert('Error', msg);
    } finally {
      setAddingId(null);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!teacherId) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Missing teacher ID.</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const classesDisplay = [
    teacher?.teachSclass?.sclassName,
    ...(teacher?.teachSclasses || []).map((c: any) => c?.sclassName),
  ].filter(Boolean).join(', ');

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add class to teacher</Text>
      {teacher?.name && (
        <Text style={styles.subtitle}>
          {teacher.name} • Current: {classesDisplay || 'None'}
        </Text>
      )}

      {availableClasses.length === 0 ? (
        <Text style={styles.noData}>No more classes to add.</Text>
      ) : (
        availableClasses.map((cls) => (
          <View key={cls._id} style={styles.row}>
            <Text style={styles.rowText}>{cls.sclassName}</Text>
            <TouchableOpacity
              style={styles.addBtn}
              disabled={addingId !== null}
              onPress={() => handleAddClass(cls._id)}
            >
              {addingId === cls._id ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.addBtnText}>Add class</Text>
              )}
            </TouchableOpacity>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.backBtn} onPress={() => router.replace('/admin/pages/AdminTeachers')}>
        <Text style={styles.backBtnText}>Back to teachers</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 16 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 8, color: '#555' },
  errorText: { color: '#E74C3C', marginBottom: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 16 },
  noData: { color: '#666', marginVertical: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd', backgroundColor: '#fff', paddingHorizontal: 12, marginBottom: 8, borderRadius: 8 },
  rowText: { fontSize: 16 },
  addBtn: { backgroundColor: '#28A745', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, minWidth: 100, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: '600' },
  backBtn: { marginTop: 24, paddingVertical: 12, alignItems: 'center' },
  backBtnText: { color: '#4F86F7', fontSize: 16 },
});
