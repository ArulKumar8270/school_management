import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Modal,
  Pressable,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

// Define types for better type safety
type StudentDetails = {
  _id: string;
  name: string;
  // Add other student properties if needed, e.g., classId
};

type SubjectItem = {
  _id: string;
  subName: string;
};

const UpdateStudentAttendance = () => { 
  const router = useRouter();
  const { studentId } = useLocalSearchParams(); // Get studentId from route parameters
  const { userDetails } = useAuth(); // Get the admin/school ID from AuthContext
 console.log(userDetails, "asdf70a9s8d7")
  const [studentName, setStudentName] = useState('Loading...');
  const [selectedSubject, setSelectedSubject] = useState<SubjectItem | null>(null);
  const [attendanceStatus, setAttendanceStatus] = useState('Present'); // Default to Present
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isSubjectDropdownOpen, setSubjectDropdownOpen] = useState(false);
  const [isStatusDropdownOpen, setStatusDropdownOpen] = useState(false);

  const [loadingStudent, setLoadingStudent] = useState(true); // Loading for student data
  const [loadingSubjects, setLoadingSubjects] = useState(true); // Loading for subjects data
  const [submitting, setSubmitting] = useState(false); // Loading for form submission
  const [error, setError] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<SubjectItem[]>([]); // State to store fetched subjects

  const attendanceStatusOptions = [
    { label: 'Present', value: 'Present' },
    { label: 'Absent', value: 'Absent' },
  ];

  // Fetch student details on component mount
  useEffect(() => {
    const fetchStudentDetails = async () => {
      if (!studentId) {
        setError('Student ID not provided.');
        setLoadingStudent(false);
        return;
      }
      setLoadingStudent(true);
      setError(null);
      try {
        // Assuming an API endpoint to get single student details
        const response = await axios.get(`${BASE_URL}/Student/${studentId}`);
        setStudentName(response.data.name || 'Unknown Student');
      } catch (err: any) {
        console.error('Error fetching student details:', err);
        setError('Failed to load student details.');
        setStudentName('Error loading student');
      } finally {
        setLoadingStudent(false);
      }
    };

    fetchStudentDetails();
  }, [studentId]);

  // Fetch subjects on component mount or when userDetails?._id changes
  useEffect(() => {
    const fetchSubjects = async () => {
      if (!userDetails?._id) {
        setError('Admin ID not available for fetching subjects.');
        setLoadingSubjects(false);
        return;
      }
      setLoadingSubjects(true);
      try {
        const response = await axios.get(`${BASE_URL}/AllSubjects/${userDetails?._id}`);
        setSubjects(response.data);
      } catch (err: any) {
        console.error('Error fetching subjects:', err);
        setError('Failed to load subjects.');
      } finally {
        setLoadingSubjects(false);
      }
    };

    fetchSubjects();
  }, [userDetails?._id]); // Dependency on userDetails?._id

  // Date Picker Handlers
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirmDate = (date: Date) => {
    setSelectedDate(date);
    hideDatePicker();
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'dd/mm/yyyy';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleSubmit = async () => {
    if (!selectedSubject && userDetails?.role !== "Teacher" || !attendanceStatus || !selectedDate) {
      Alert.alert('Validation Error', 'Please fill all required fields.');
      return;
    }

    if (!studentId) {
      Alert.alert('Error', 'Student ID is missing.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        subName: userDetails?.teachSubject?._id ?? selectedSubject._id, // Use subject ID as per API
        status: attendanceStatus,
        date: selectedDate.toISOString().split('T')[0], // Format to YYYY-MM-DD
      };

      // The API endpoint is StudentAttendance/{studentId}
      const response = await axios.put(`${BASE_URL}/StudentAttendance/${studentId}`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        Alert.alert('Success', 'Attendance updated successfully!');
        router.back(); // Navigate back after successful submission
      } else {
        Alert.alert('Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (err: any) {
      console.error('Error updating attendance:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to update attendance from server.');
        Alert.alert('Failed', err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
        Alert.alert('Failed', 'No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred while updating attendance.');
        Alert.alert('Failed', 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingStudent || loadingSubjects) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>
          {loadingStudent ? 'Loading student details...' : 'Loading subjects...'}
        </Text>
      </View>
    );
  }

  if (error && (!studentName || subjects.length === 0)) { // Show error if student name or subjects couldn't be loaded
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => {
          if (!studentName) {
            // If student details failed, try fetching student details again
            // Or navigate back if studentId is truly missing
            router.back();
          } else {
            // If subjects failed, try fetching subjects again
            // This assumes userDetails?._id is available
            const fetchSubjects = async () => {
              if (!userDetails?._id) return;
              setLoadingSubjects(true);
              try {
                const response = await axios.get(`${BASE_URL}/AllSubjects/${userDetails?._id}`);
                setSubjects(response.data);
                setError(null); // Clear error on successful retry
              } catch (err) {
                console.error('Error retrying fetch subjects:', err);
                setError('Failed to reload subjects.');
              } finally {
                setLoadingSubjects(false);
              }
            };
            fetchSubjects();
          }
        }}>
          <Text style={styles.retryButtonText}>{!studentName ? 'Go Back' : 'Retry'}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          {/* Header */}
          <View style={styles.header}>
            <MaterialIcons name="edit" size={30} color="#4F86F7" />
            <Text style={styles.headerTitle}>Mark Student Attendance</Text>
          </View>
          <Text style={styles.headerSubtitle}>Assign attendance status for {studentName}</Text>

          {/* Student Name Input (Read-only) */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="person" size={20} color="#888" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Student Name"
              value={studentName}
              editable={false} // Read-only
            />
          </View>

          {/* Subject Dropdown */}
          {userDetails?.role !== "Teacher" ? <View style={styles.inputContainer}>
            <MaterialIcons name="book" size={20} color="#888" style={styles.inputIcon} />
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setSubjectDropdownOpen(!isSubjectDropdownOpen)}
            >
              <Text style={styles.dropdownButtonText}>
                {selectedSubject ? selectedSubject.subName : 'Select Subject'}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={24} color="#555" />
            </TouchableOpacity>
            <Modal
              transparent={true}
              visible={isSubjectDropdownOpen}
              onRequestClose={() => setSubjectDropdownOpen(false)}
            >
              <Pressable style={styles.modalOverlay} onPress={() => setSubjectDropdownOpen(false)}>
                <View style={styles.dropdownMenu}>
                  {subjects.length > 0 ? (
                    subjects.map((subject) => (
                      <TouchableOpacity
                        key={subject._id}
                        style={styles.dropdownMenuItem}
                        onPress={() => {
                          setSelectedSubject(subject);
                          setSubjectDropdownOpen(false);
                        }}
                      >
                        <Text style={styles.dropdownMenuItemText}>{subject.subName}</Text>
                      </TouchableOpacity>
                    ))
                  ) : (
                    <View style={styles.dropdownMenuItem}>
                      <Text style={styles.dropdownMenuItemText}>No subjects available</Text>
                    </View>
                  )}
                </View>
              </Pressable>
            </Modal>
          </View> : null}

          {/* Attendance Status Dropdown */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="check-circle-outline" size={20} color="#888" style={styles.inputIcon} />
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setStatusDropdownOpen(!isStatusDropdownOpen)}
            >
              <Text style={styles.dropdownButtonText}>
                {attendanceStatusOptions.find(opt => opt.value === attendanceStatus)?.label || 'Select Status'}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={24} color="#555" />
            </TouchableOpacity>
            <Modal
              transparent={true}
              visible={isStatusDropdownOpen}
              onRequestClose={() => setStatusDropdownOpen(false)}
            >
              <Pressable style={styles.modalOverlay} onPress={() => setStatusDropdownOpen(false)}>
                <View style={styles.dropdownMenu}>
                  {attendanceStatusOptions.map((option) => (
                    <TouchableOpacity
                      key={option.value}
                      style={styles.dropdownMenuItem}
                      onPress={() => {
                        setAttendanceStatus(option.value);
                        setStatusDropdownOpen(false);
                      }}
                    >
                      <Text style={styles.dropdownMenuItemText}>{option.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </Pressable>
            </Modal>
          </View>

          {/* Date Input */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="calendar-today" size={20} color="#888" style={styles.inputIcon} />
            <TouchableOpacity style={styles.dateInput} onPress={showDatePicker}>
              <Text style={styles.dateInputText}>{formatDate(selectedDate)}</Text>
              <MaterialIcons name="calendar-today" size={24} color="#555" />
            </TouchableOpacity>
          </View>

          {/* Error Message */}
          {error && <Text style={styles.errorMessage}>{error}</Text>}

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={submitting}>
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>SUBMIT</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Date Picker Modal */}
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirmDate}
          onCancel={hideDatePicker}
          date={selectedDate || new Date()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F3F4F6',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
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
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    padding: 20,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  dropdownButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  dropdownButtonText: {
    fontSize: 16,
    color: '#333',
  },
  dateInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  dateInputText: {
    fontSize: 16,
    color: '#333',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    width: '80%', // Adjust width as needed
    maxHeight: 200, // Limit height for scrollability
    overflow: 'hidden',
  },
  dropdownMenuItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dropdownMenuItemText: {
    fontSize: 16,
    color: '#333',
  },
  submitButton: {
    width: '100%',
    backgroundColor: '#4F86F7', // Blue color
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
    // Add gradient effect if desired, e.g., using LinearGradient
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorMessage: {
    color: '#E74C3C',
    marginBottom: 10,
    fontSize: 14,
    textAlign: 'center',
  },
});

export default UpdateStudentAttendance;