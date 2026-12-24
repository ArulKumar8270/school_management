import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';

// Define a type for an exam item (adjust as per your API response)
type ExamItem = {
  _id: string;
  examName: string;
  subject: {
    _id: string;
    subName: string;
  };
  sclassName: {
    _id: string;
    sclassName: string;
  };
  date: string;
  // Add other relevant exam fields here
};

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure BASE_URL is defined

const AdminExams = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get userDetails?._id (adminId) from AuthContext

  const [examsData, setExamsData] = useState<ExamItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch exams
  const fetchExams = async () => {
    if (!userDetails?._id) {
      setError('Admin ID not available. Please log in.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Assuming the API endpoint for fetching exams is something like /AllExams/{adminId}
      // You might need to adjust this endpoint based on your backend
      const response = await axios.get(`${BASE_URL}/ExamsBySchool/${userDetails?._id}`);
      console.log('Exams fetched successfully:', response.data);
      setExamsData(response.data);
    } catch (err: any) {
      console.log('Error fetching exams:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to fetch exams from server.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
      } else {
        setError('An unexpected error occurred while fetching exams.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, [userDetails?._id]); // Refetch exams when adminId changes

  const handleAddExamPress = () => {
    // Navigate to a page for adding a new exam
    // You might want to create a 'create-exam' page
    router.push('/admin/pages/create-exam');
  };

  const handleDeleteExam = (examId: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to delete this exam?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            if (!userDetails?._id) {
              Alert.alert('Error', 'Admin ID not available for deletion.');
              return;
            }
            console.log(`Deleting exam with ID: ${examId}`);
            try {
              // Assuming a delete endpoint like /ExamDelete/{examId}/{adminId}
              await axios.delete(`${BASE_URL}/Exam/${examId}`);
              Alert.alert('Success', 'Exam deleted successfully!');
              fetchExams(); // Refetch exams to update the list
            } catch (err: any) {
              console.error('Error deleting exam:', err);
              if (err.response) {
                Alert.alert('Deletion Failed', err.response.data.message || 'Failed to delete exam.');
              } else {
                Alert.alert('Deletion Failed', 'An error occurred during deletion.');
              }
            }
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading exams...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchExams}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.mainTitleContainer}>
        <MaterialIcons name="assignment" size={24} color="#333" />
        <Text style={styles.mainTitle}>Exams</Text>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={handleAddExamPress}>
        <MaterialIcons name="add" size={24} color="#fff" />
        <Text style={styles.addButtonText}>Add New Exam</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {examsData.length > 0 ? (
          examsData.map((exam) => (
            <View key={exam._id} style={styles.examCard}>
              <View style={styles.cardContent}>
                <Text style={styles.examName}>{exam.examName}</Text>
                <Text style={styles.examDetail}>Subject: {exam.subject.subName}</Text>
                <Text style={styles.examDetail}>Class: {exam.sclassName.sclassName}</Text>
                <Text style={styles.examDetail}>Date: {new Date(exam.date).toLocaleDateString()}</Text>
                {/* Add more exam details here */}
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteExam(exam._id)}
              >
                <MaterialIcons name="delete" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <Text style={styles.noDataText}>No exams found.</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 15,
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
    fontSize: 18,
    color: '#E74C3C',
    textAlign: 'center',
    marginTop: 10,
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
  mainTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  scrollViewContent: {
    paddingBottom: 20,
  },
  examCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardContent: {
    flex: 1,
  },
  examName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  examDetail: {
    fontSize: 14,
    color: '#666',
  },
  deleteButton: {
    backgroundColor: '#E74C3C',
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
  },
  noDataText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 50,
  },
});

export default AdminExams;