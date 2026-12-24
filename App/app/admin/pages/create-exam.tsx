import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import DateTimePicker from '@react-native-community/datetimepicker';
import DropDownPicker from 'react-native-dropdown-picker';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

// Define types for dropdown items
type ClassItem = {
  _id: string;
  sclassName: string;
};

type SubjectItem = {
  _id: string;
  subName: string;
};

const CreateExam = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get userDetails (admin/school ID) from AuthContext

  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [classesList, setClassesList] = useState<DropDownPicker.ItemType[]>([]);
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false);

  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [subjectsList, setSubjectsList] = useState<DropDownPicker.ItemType[]>([]);
  const [isSubjectDropdownOpen, setIsSubjectDropdownOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Fetch classes when component mounts
  useEffect(() => {
    const fetchClasses = async () => {
      if (!userDetails?._id) {
        setError('Admin ID not available. Cannot fetch classes.');
        return;
      }
      setLoading(true);
      setError(null);
      try {
        // Assuming this endpoint fetches all classes for a given school/admin ID
        const response = await axios.get(`${BASE_URL}/SclassList/${userDetails?._id}`);
        if (Array.isArray(response.data)) {
          const formattedClasses = response.data.map((cls: ClassItem) => ({
            label: cls.sclassName,
            value: cls._id,
          }));
          setClassesList(formattedClasses);
        } else {
          setClassesList([]);
        }
      } catch (err: any) {
        console.error('Error fetching classes:', err);
        setError(err.response?.data?.message || 'Failed to fetch classes.');
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, [userDetails?._id]);

  // Fetch subjects when a class is selected
  useEffect(() => {
    const fetchSubjects = async () => {
      if (!selectedClass) {
        setSubjectsList([]); // Clear subjects if no class is selected
        setSelectedSubject(null);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        // Assuming this endpoint fetches subjects for a given class ID
        const response = await axios.get(`${BASE_URL}/ClassSubjects/${selectedClass}`);
        if (Array.isArray(response.data)) {
          const formattedSubjects = response.data.map((sub: SubjectItem) => ({
            label: sub.subName,
            value: sub._id,
          }));
          setSubjectsList(formattedSubjects);
        } else {
          setSubjectsList([]);
        }
      } catch (err: any) {
        console.error('Error fetching subjects:', err);
        setError(err.response?.data?.message || 'Failed to fetch subjects for selected class.');
      } finally {
        setLoading(false);
      }
    };
    fetchSubjects();
  }, [selectedClass]);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!examName.trim()) {
      errors.examName = 'Exam Name is required.';
    }
    if (!selectedClass) {
      errors.selectedClass = 'Class is required.';
    }
    if (!selectedSubject) {
      errors.selectedSubject = 'Subject is required.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleDateChange = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === 'ios'); // Hide picker on Android after selection
    if (date) {
      setExamDate(date);
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill all required fields.');
      return;
    }

    if (!userDetails?._id) {
      Alert.alert('Error', 'Admin/School ID not available. Please log in again.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        examName: examName,
        date: examDate.toISOString().split('T')[0], // Format to YYYY-MM-DD
        sclassName: selectedClass,
        subject: selectedSubject,
        school: userDetails._id,
      };

      const response = await axios.post(`${BASE_URL}/ExamCreate`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Exam created successfully!');
        // Clear form fields
        setExamName('');
        setExamDate(new Date());
        setSelectedClass(null);
        setSelectedSubject(null);
        setFormErrors({});
        router.replace('/admin/pages/AdminExams') // Navigate back to AdminExams page
      } else {
        Alert.alert('Creation Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (err: any) {
      console.error('Error creating exam:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to create exam from server.');
        Alert.alert('Creation Failed', err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
        Alert.alert('Creation Failed', 'No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred while creating exam.');
        Alert.alert('Creation Failed', 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <MaterialIcons name="add" size={30} color="#333" />
        <Text style={styles.headerText}>Add New Exam</Text>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Exam Name *</Text>
        <TextInput
          style={[styles.input, formErrors.examName && styles.inputError]}
          placeholder="Enter Exam Name"
          value={examName}
          onChangeText={setExamName}
        />
        {formErrors.examName && <Text style={styles.errorText}>{formErrors.examName}</Text>}
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Exam Date *</Text>
        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerButton}>
          <TextInput
            style={styles.input}
            value={examDate.toLocaleDateString('en-GB')} // Format as dd/mm/yyyy
            editable={false}
            placeholder="dd/mm/yyyy"
          />
          <MaterialIcons name="calendar-today" size={24} color="#555" style={styles.calendarIcon} />
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={examDate}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )}
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Select Class *</Text>
        <DropDownPicker
          open={isClassDropdownOpen}
          value={selectedClass}
          items={classesList}
          setOpen={setIsClassDropdownOpen}
          setValue={setSelectedClass}
          setItems={setClassesList}
          placeholder="Select Class"
          style={[styles.dropdown, formErrors.selectedClass && styles.inputError]}
          containerStyle={styles.dropdownContainer}
          zIndex={3000} // Ensure dropdown is above other elements
          zIndexInverse={1000}
          listMode="SCROLLVIEW"
          scrollViewProps={{
            nestedScrollEnabled: true,
          }}
        />
        {formErrors.selectedClass && <Text style={styles.errorText}>{formErrors.selectedClass}</Text>}
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Select Subject *</Text>
        <DropDownPicker
          open={isSubjectDropdownOpen}
          value={selectedSubject}
          items={subjectsList}
          setOpen={setIsSubjectDropdownOpen}
          setValue={setSelectedSubject}
          setItems={setSubjectsList}
          placeholder="Select Subject"
          style={[styles.dropdown, formErrors.selectedSubject && styles.inputError]}
          containerStyle={styles.dropdownContainer}
          zIndex={2000} // Ensure dropdown is above other elements
          zIndexInverse={2000}
          listMode="SCROLLVIEW"
          scrollViewProps={{
            nestedScrollEnabled: true,
          }}
          disabled={!selectedClass || loading} // Disable if no class selected or loading
        />
        {formErrors.selectedSubject && <Text style={styles.errorText}>{formErrors.selectedSubject}</Text>}
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.addButtonText}>ADD EXAM</Text>
        )}
      </TouchableOpacity>

      {error && <Text style={styles.apiErrorText}>{error}</Text>}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F3F4F6',
    padding: 20,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
    width: '100%',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  formGroup: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  inputError: {
    borderColor: '#E74C3C',
    borderWidth: 1,
  },
  errorText: {
    color: '#E74C3C',
    fontSize: 12,
    marginTop: 5,
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  calendarIcon: {
    position: 'absolute',
    right: 15,
  },
  dropdownContainer: {
    height: 50,
    width: '100%',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  addButton: {
    backgroundColor: '#4F86F7',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  apiErrorText: {
    color: '#E74C3C',
    fontSize: 14,
    marginTop: 15,
    textAlign: 'center',
    width: '100%',
  },
});

export default CreateExam;