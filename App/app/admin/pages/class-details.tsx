import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

// Define types for the API response data
type ClassDetailsResponse = {
  _id: string;
  sclassName: string;
  school: {
    _id: string;
    schoolName: string;
  };
};

type SubjectItem = {
  _id: string;
  subName: string;
  subCode: string;
  sessions: string;
  teacher?: string; // Optional, as it might not always be present
};

type StudentItem = {
  _id: string;
  name: string;
  rollNum: number;
  sclassName: string; // This will be the class ID
  school: string; // This will be the school ID
};

const ClassDetailsPage = () => {
  const router = useRouter();
  const { classId } = useLocalSearchParams(); // Get classId from route parameters

  const [classDetails, setClassDetails] = useState<ClassDetailsResponse | null>(null);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]);
  const [students, setStudents] = useState<StudentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'SUBJECTS' | 'STUDENTS'>('DETAILS');

  useEffect(() => {
    const fetchData = async () => {
      if (!classId) {
        setError('Class ID not provided.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const [classRes, subjectsRes, studentsRes] = await Promise.all([
          axios.get(`${BASE_URL}/Sclass/${classId}`),
          axios.get(`${BASE_URL}/ClassSubjects/${classId}`),
          axios.get(`${BASE_URL}/Sclass/Students/${classId}`),
        ]);
        setClassDetails(classRes.data)
        if (Array.isArray(subjectsRes.data)) {
          setSubjects(subjectsRes.data);
        } else {
          setSubjects([]);
        }
        Array.isArray(studentsRes.data) ? setStudents(studentsRes.data) : setStudents([]);
      } catch (err: any) {
        console.error('Error fetching class details:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch class details from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching class details.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [classId]);

  const renderDetailsTab = () => {
    if (!classDetails) return null;
    return (
      <View style={styles.tabContent}>
        <Text style={styles.sectionTitle}>Class Details</Text>
        <View style={styles.detailRow}>
          <MaterialIcons name="class" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Class:</Text>
          <Text style={styles.detailValue}>{classDetails.sclassName}</Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialIcons name="book" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Subjects:</Text>
          <Text style={styles.detailValue}>{subjects.length}</Text>
        </View>
        <View style={styles.detailRow}>
          <FontAwesome5 name="user-graduate" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Students:</Text>
          <Text style={styles.detailValue}>{students.length}</Text>
        </View>
      </View>
    );
  };

  const renderSubjectsTab = () => {
    if (subjects?.length === 0) {
      return (
        <View style={styles.tabContent}>
          <Text style={styles.noDataText}>No subjects found for this class.</Text>
        </View>
      );
    } else {
      return (
        <ScrollView style={styles.tabContent}>
          <Text style={styles.sectionTitle}>Subjects</Text>
          {subjects?.map((subject, index) => (
            <View key={subject._id || index} style={styles.recordItem}>
              <Text style={styles.recordText}>
                <Text style={styles.recordLabel}>Name:</Text> {subject.subName}
              </Text>
              <Text style={styles.recordText}>
                <Text style={styles.recordLabel}>Code:</Text> {subject.subCode}
              </Text>
              <Text style={styles.recordText}>
                <Text style={styles.recordLabel}>Sessions:</Text> {subject.sessions}
              </Text>
            </View>
          ))}
        </ScrollView>
      );
    }

  };

  const renderStudentsTab = () => {
    if (students.length === 0) {
      return (
        <View style={styles.tabContent}>
          <Text style={styles.noDataText}>No students found in this class.</Text>
        </View>
      );
    } else {
      return (
        <ScrollView style={styles.tabContent}>
          <Text style={styles.sectionTitle}>Students</Text>
          {students.map((student, index) => (
            <View key={student._id || index} style={styles.recordItem}>
              <Text style={styles.recordText}>
                <Text style={styles.recordLabel}>Name:</Text> {student.name}
              </Text>
              <Text style={styles.recordText}>
                <Text style={styles.recordLabel}>Roll No.:</Text> {student.rollNum}
              </Text>
            </View>
          ))}
        </ScrollView>
      );
    }

  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading class data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => router.back()}>
          <Text style={styles.retryButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Tab Navigation */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'DETAILS' && styles.activeTabButton]}
          onPress={() => setActiveTab('DETAILS')}
        >
          <MaterialIcons name="info-outline" size={20} color={activeTab === 'DETAILS' ? '#4F86F7' : '#888'} />
          <Text style={[styles.tabButtonText, activeTab === 'DETAILS' && styles.activeTabButtonText]}>DETAILS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'SUBJECTS' && styles.activeTabButton]}
          onPress={() => setActiveTab('SUBJECTS')}
        >
          <MaterialIcons name="book" size={20} color={activeTab === 'SUBJECTS' ? '#4F86F7' : '#888'} />
          <Text style={[styles.tabButtonText, activeTab === 'SUBJECTS' && styles.activeTabButtonText]}>SUBJECTS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'STUDENTS' && styles.activeTabButton]}
          onPress={() => setActiveTab('STUDENTS')}
        >
          <FontAwesome5 name="user-graduate" size={20} color={activeTab === 'STUDENTS' ? '#4F86F7' : '#888'} />
          <Text style={[styles.tabButtonText, activeTab === 'STUDENTS' && styles.activeTabButtonText]}>STUDENTS</Text>
        </TouchableOpacity>
      </View>

      {/* Content based on active tab */}
      <View style={styles.contentContainer}>
        {activeTab === 'DETAILS' && renderDetailsTab()}
        {activeTab === 'SUBJECTS' && renderSubjectsTab()}
        {activeTab === 'STUDENTS' && renderStudentsTab()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    padding: 20,
  },
  errorText: {
    marginTop: 10,
    fontSize: 16,
    color: '#E74C3C',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 20,
    backgroundColor: '#4F86F7',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    elevation: 2, // For Android shadow
    shadowColor: '#000', // For iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    flexDirection: 'row', // Align icon and text horizontally
    justifyContent: 'center',
  },
  activeTabButton: {
    borderBottomColor: '#4F86F7', // Blue indicator for active tab
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#888',
    marginLeft: 5, // Space between icon and text
  },
  activeTabButtonText: {
    color: '#4F86F7',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    padding: 20,
  },
  tabContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailIcon: {
    marginRight: 10,
    width: 24, // Fixed width for icons
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    width: 100, // Fixed width for labels
  },
  detailValue: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  recordItem: {
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  recordText: {
    fontSize: 15,
    color: '#444',
    marginBottom: 5,
  },
  recordLabel: {
    fontWeight: 'bold',
    color: '#666',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    paddingVertical: 20,
  },
});

export default ClassDetailsPage;