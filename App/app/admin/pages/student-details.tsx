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
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

// Define types for the API response data
type SubjectInfo = {
  _id: string;
  subName: string;
  sessions?: string; // Optional, as it's not always present in examResult
};

type ClassInfo = {
  _id: string;
  sclassName: string;
};

type SchoolInfo = {
  _id: string;
  schoolName: string;
};

type AttendanceItem = {
  _id: string;
  date: string;
  status: string;
  subName: SubjectInfo;
};

type ExamResultItem = {
  _id: string;
  subName: SubjectInfo;
  exam: {
    _id: string;
    examName: string;
  };
  marksObtained: number;
};

type StudentDetailsResponse = {
  _id: string;
  name: string;
  rollNum: number;
  sclassName: ClassInfo;
  school: SchoolInfo;
  role: string;
  attendance: AttendanceItem[];
  examResult: ExamResultItem[];
};

const StudentDetailsPage = () => {
  const router = useRouter();
  const { studentId } = useLocalSearchParams(); // Get studentId from route parameters

  const [studentData, setStudentData] = useState<StudentDetailsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'ATTENDANCE' | 'MARKS'>('DETAILS');

  useEffect(() => {
    const fetchStudentDetails = async () => {
      if (!studentId) {
        setError('Student ID not provided.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${BASE_URL}/Student/${studentId}`);
        setStudentData(response.data);
      } catch (err: any) {
        console.error('Error fetching student details:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch student details from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching student details.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStudentDetails();
  }, [studentId]);

  const renderDetailsTab = () => {
    if (!studentData) return null;
    return (
      <View style={styles.tabContent}>
        <Text style={styles.sectionTitle}>Student Details</Text>
        <View style={styles.detailRow}>
          <Ionicons name="person" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Name:</Text>
          <Text style={styles.detailValue}>{studentData.name}</Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialIcons name="format-list-numbered" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Roll Number:</Text>
          <Text style={styles.detailValue}>{studentData.rollNum}</Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialIcons name="school" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>Class:</Text>
          <Text style={styles.detailValue}>{studentData.sclassName?.sclassName || 'N/A'}</Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialIcons name="location-city" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailLabel}>School:</Text>
          <Text style={styles.detailValue}>{studentData.school?.schoolName || 'N/A'}</Text>
        </View>
      </View>
    );
  };

  const renderAttendanceTab = () => {
    if (!studentData || studentData.attendance.length === 0) {
      return (
        <View style={styles.tabContent}>
          <Text style={styles.noDataText}>No attendance records found.</Text>
        </View>
      );
    }
    return (
      <ScrollView style={styles.tabContent}>
        <Text style={styles.sectionTitle}>Attendance Records</Text>
        {studentData.attendance.map((record, index) => (
          <View key={record._id || index} style={styles.recordItem}>
            <Text style={styles.recordText}>
              <Text style={styles.recordLabel}>Date:</Text>{' '}
              {new Date(record.date).toLocaleDateString()}
            </Text>
            <Text style={styles.recordText}>
              <Text style={styles.recordLabel}>Subject:</Text>{' '}
              {record.subName?.subName || 'N/A'}
            </Text>
            <Text style={styles.recordText}>
              <Text style={styles.recordLabel}>Status:</Text>{' '}
              <Text style={[
                styles.statusText,
                record.status === 'Present' ? styles.statusPresent : styles.statusAbsent
              ]}>
                {record.status}
              </Text>
            </Text>
          </View>
        ))}
      </ScrollView>
    );
  };

  const renderMarksTab = () => {
    if (!studentData || studentData.examResult.length === 0) {
      return (
        <View style={styles.tabContent}>
          <Text style={styles.noDataText}>No exam results found.</Text>
        </View>
      );
    }
    return (
      <ScrollView style={styles.tabContent}>
        <Text style={styles.sectionTitle}>Exam Results</Text>
        {studentData.examResult.map((result, index) => (
          <View key={result._id || index} style={styles.recordItem}>
            <Text style={styles.recordText}>
              <Text style={styles.recordLabel}>Exam:</Text>{' '}
              {result.exam?.examName || 'N/A'}
            </Text>
            <Text style={styles.recordText}>
              <Text style={styles.recordLabel}>Subject:</Text>{' '}
              {result.subName?.subName || 'N/A'}
            </Text>
            <Text style={styles.recordText}>
              <Text style={styles.recordLabel}>Marks Obtained:</Text>{' '}
              {result.marksObtained}
            </Text>
          </View>
        ))}
      </ScrollView>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading student data...</Text>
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
          <Text style={[styles.tabButtonText, activeTab === 'DETAILS' && styles.activeTabButtonText]}>DETAILS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'ATTENDANCE' && styles.activeTabButton]}
          onPress={() => setActiveTab('ATTENDANCE')}
        >
          <Text style={[styles.tabButtonText, activeTab === 'ATTENDANCE' && styles.activeTabButtonText]}>ATTENDANCE</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'MARKS' && styles.activeTabButton]}
          onPress={() => setActiveTab('MARKS')}
        >
          <Text style={[styles.tabButtonText, activeTab === 'MARKS' && styles.activeTabButtonText]}>MARKS</Text>
        </TouchableOpacity>
      </View>

      {/* Content based on active tab */}
      <View style={styles.contentContainer}>
        {activeTab === 'DETAILS' && renderDetailsTab()}
        {activeTab === 'ATTENDANCE' && renderAttendanceTab()}
        {activeTab === 'MARKS' && renderMarksTab()}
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
  },
  activeTabButton: {
    borderBottomColor: '#4F86F7', // Blue indicator for active tab
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#888',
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
    width: 120, // Fixed width for labels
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
  statusText: {
    fontWeight: 'bold',
  },
  statusPresent: {
    color: '#28A745', // Green
  },
  statusAbsent: {
    color: '#DC3545', // Red
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    paddingVertical: 20,
  },
});

export default StudentDetailsPage;