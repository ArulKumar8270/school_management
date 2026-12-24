import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator, // Import ActivityIndicator for loading state
  Alert, // Import Alert for user feedback
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import axios from 'axios'; // Import axios for API calls

const { width } = Dimensions.get('window');
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

// Define types for API responses
type ClassInfo = {
  _id: string;
  sclassName: string;
};

type TeacherInfo = {
  _id: string;
  name: string;
};

type SubjectDetailsResponse = {
  _id: string;
  subName: string;
  subCode: string;
  sessions: string; // API returns string for sessions
  sclassName: ClassInfo;
  school: string;
  teacher?: TeacherInfo; // Optional teacher object
};

type StudentItem = {
  _id: string;
  name: string;
  rollNum: number;
  sclassName: string; // This is the class ID
  school: string;
  // Add other student properties if needed
};

const SubjectDetails = () => {
  const params = useLocalSearchParams();
  const { subjectId } = params;
  const router = useRouter();

  const [subjectDetails, setSubjectDetails] = useState<SubjectDetailsResponse | null>(null);
  const [students, setStudents] = useState<StudentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const fetchData = async () => {
      if (!subjectId) {
        setError('Subject ID not provided.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        // Fetch subject details
        const subjectRes = await axios.get(`${BASE_URL}/Subject/${subjectId}`);
        const fetchedSubjectDetails: SubjectDetailsResponse = subjectRes.data;
        setSubjectDetails(fetchedSubjectDetails);

        // Fetch students for the associated class
        if (fetchedSubjectDetails.sclassName?._id) {
          const studentsRes = await axios.get(`${BASE_URL}/Sclass/Students/${fetchedSubjectDetails.sclassName._id}`);
          Array.isArray(studentsRes.data) ? setStudents(studentsRes.data) : setStudents([])
        } else {
          setStudents([]); // No class associated or class ID missing
        }

      } catch (err: any) {
        console.error('Error fetching subject details:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch data from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching data.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [subjectId]);

  const handleRemoveSubjectTeacher = async () => {
    if (!subjectId) return;

    Alert.alert(
      'Confirm Removal',
      'Are you sure you want to remove the teacher from this subject?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          onPress: async () => {
            try {
              // Assuming PUT /Subject/{subjectId} with { teacher: null } removes the teacher
              await axios.put(`${BASE_URL}/Subject/${subjectId}`, { teacher: null });
              Alert.alert('Success', 'Teacher removed successfully!');
              // Update the local state to reflect the change
              setSubjectDetails(prev => prev ? { ...prev, teacher: undefined } : null);
            } catch (err: any) {
              console.error('Error removing teacher:', err);
              Alert.alert('Error', err.response?.data?.message || 'Failed to remove teacher.');
            }
          },
        },
      ]
    );
  };

  const renderDetailsTab = () => {
    if (!subjectDetails) {
      return <Text>No subject details available.</Text>;
    }

    return (
      <View style={styles.detailsContainer}>
        <Text style={styles.sectionTitle}>Subject Details</Text>
        <View style={styles.detailRow}>
          <MaterialIcons name="book" size={20} color="#555" style={styles.detailIcon} />
          <Text style={styles.detailText}>Subject Name: <Text style={styles.detailValue}>{subjectDetails.subName}</Text></Text>
        </View>
        <View style={styles.detailRow}>
          <FontAwesome5 name="thumbtack" size={18} color="#d9534f" style={styles.detailIcon} />
          <Text style={styles.detailText}>Subject Code: <Text style={styles.detailValue}>{subjectDetails.subCode}</Text></Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialIcons name="date-range" size={20} color="#f0ad4e" style={styles.detailIcon} />
          <Text style={styles.detailText}>Sessions: <Text style={styles.detailValue}>{subjectDetails.sessions}</Text></Text>
        </View>
         <View style={styles.detailRow}>
          <Ionicons name="ios-school" size={20} color="#5cb85c" style={styles.detailIcon} />
          <Text style={styles.detailText}>Students Enrolled: <Text style={styles.detailValue}>{students.length}</Text></Text>
        </View>  
         <View style={styles.detailRow}>
          <MaterialIcons name="apartment" size={20} color="#4F86F7" style={styles.detailIcon} />
          <Text style={styles.detailText}>Class Name: <Text style={styles.detailValue}>{subjectDetails.sclassName?.sclassName || 'N/A'}</Text></Text>
        </View>
        <View style={styles.detailRow}>
          <MaterialIcons name="person" size={20} color="#888" style={styles.detailIcon} />
          <Text style={styles.detailText}>Assigned Teacher: <Text style={styles.detailValue}>{subjectDetails.teacher?.name || 'None'}</Text></Text>
        </View>
      </View>
    );
  };

  const renderStudentsTab = () => {
    if (students.length === 0) {
      return (
        <View style={styles.studentsContainer}>
          <Text style={styles.sectionTitle}>Students Enrolled</Text>
          <Text style={styles.noDataText}>No students enrolled in this subject's class.</Text>
        </View>
      );
    }
    return (
      <ScrollView style={styles.studentsContainer}>
        <Text style={styles.sectionTitle}>Students Enrolled</Text>
        {students.map((student) => (
          <View key={student._id} style={styles.studentItem}>
            <MaterialIcons name="person" size={20} color="#555" style={styles.studentIcon} />
            <View>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.studentRollNum}>Roll No: {student.rollNum}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading subject details...</Text>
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
      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'details' && styles.activeTab]}
          onPress={() => setActiveTab('details')}
        >
           <MaterialIcons name="description" size={18} color={activeTab === 'details' ? '#4F86F7' : '#555'} style={styles.tabIcon} />
          <Text style={[styles.tabText, activeTab === 'details' && styles.activeTabText]}>DETAILS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'students' && styles.activeTab]}
          onPress={() => setActiveTab('students')}
        >
           <MaterialIcons name="people" size={18} color={activeTab === 'students' ? '#4F86F7' : '#555'} style={styles.tabIcon} />
          <Text style={[styles.tabText, activeTab === 'students' && styles.activeTabText]}>STUDENTS</Text>
        </TouchableOpacity>
      </View>

      {/* Content based on active tab */}
      <ScrollView style={styles.contentContainer}>
        {activeTab === 'details' ? renderDetailsTab() : renderStudentsTab()}
      </ScrollView>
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
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#4F86F7',
  },
  tabIcon: {
    marginRight: 5,
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555',
  },
  activeTabText: {
    color: '#4F86F7',
  },
  contentContainer: {
    flex: 1,
    padding: 15,
  },
  detailsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#4F86F7',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailIcon: {
    marginRight: 10,
    width: 20,
    textAlign: 'center',
  },
  detailText: {
    fontSize: 16,
    color: '#333',
  },
  detailValue: {
    fontWeight: 'bold',
  },
  addTeacherButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F86F7',
    borderRadius: 8,
    padding: 12,
    marginTop: 20,
  },
  addTeacherButtonText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  removeTeacherButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DC3545', // Red color for remove
    borderRadius: 8,
    padding: 12,
    marginTop: 20,
  },
  removeTeacherButtonText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  studentsContainer: {
     backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  studentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  studentIcon: {
    marginRight: 15,
  },
  studentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  studentRollNum: {
    fontSize: 14,
    color: '#666',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    paddingVertical: 20,
  },
});

export default SubjectDetails;