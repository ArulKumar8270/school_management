import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView, // Import KeyboardAvoidingView
  Platform, // Import Platform
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; // Example icon library
import { useLocalSearchParams, useRouter } from 'expo-router'; // Import useLocalSearchParams and useRouter
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';

// Define a type for a single subject input
type SubjectInput = {
  name: string;
  code: string;
  sessions: string;
};

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;


const AddSubjects = () => {
  const params = useLocalSearchParams();
  const { classid } = params;
  const router = useRouter();
  const { userDetails } = useAuth();

  const [subjects, setSubjects] = useState<SubjectInput[]>([{ name: '', code: '', sessions: '' }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (classid) {
      console.log(`Adding subjects for Class ID: ${classid}`);
    } else {
      console.log('Error', 'Class ID not provided.');
      router.back();
    }
  }, [classid]);

  const handleSubjectInputChange = (index: number, field: keyof SubjectInput, value: string) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  const handleAddSubjectRow = () => {
    setSubjects([...subjects, { name: '', code: '', sessions: '' }]);
  };

  const handleSaveSubjects = async () => {
    const isValid = subjects.every(subject => subject.name.trim() !== '' && subject.sessions.trim() !== '');

    if (!isValid) {
      Alert.alert('Validation Error', 'Subject Name and Sessions are required for all subjects.');
      return;
    }

    if (!userDetails?._id) {
      Alert.alert('Error', 'Admin ID not available. Please log in.');
      return;
    }

    if (!classid) {
      Alert.alert('Error', 'Class ID is missing.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        sclassName: classid, // Use classid for sclassName as per your payload example
        subjects: subjects.map(s => ({
          subName: s.name,
          subCode: s.code,
          sessions: s.sessions, // Keep sessions as string as per your payload example
        })),
        adminID: userDetails?._id, // Use userDetails?._id for adminID as per your payload example
      };

      const response = await axios.post(`${BASE_URL}/SubjectCreate`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Subjects saved successfully!');
        router.back();
      } else {
        Alert.alert('Save Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (err: any) {
      console.error('Error saving subjects:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to save subjects from server.');
        Alert.alert('Save Failed', err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
        Alert.alert('Save Failed', 'No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred while saving subjects.');
        Alert.alert('Save Failed', 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView // Use KeyboardAvoidingView to prevent keyboard from covering inputs
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Title Section */}
        <View style={styles.titleContainer}>
          <MaterialIcons name="library-books" size={24} color="#333" /> {/* Books icon */}
          <Text style={styles.title}>Add Subjects</Text>
        </View>

        {/* Subject Input Rows */}
        {subjects.map((subject, index) => (
          <View key={index} style={styles.subjectInputRow}>
            <TextInput
              style={[styles.input, styles.subjectNameInput]}
              placeholder="Subject Name *"
              value={subject.name}
              onChangeText={(text) => handleSubjectInputChange(index, 'name', text)}
            />
            <TextInput
              style={[styles.input, styles.subjectCodeInput]}
              placeholder="Subject Cod..."
              value={subject.code}
              onChangeText={(text) => handleSubjectInputChange(index, 'code', text)}
            />
            <TextInput
              style={[styles.input, styles.sessionsInput]}
              placeholder="Sessions *"
              value={subject.sessions}
              onChangeText={(text) => handleSubjectInputChange(index, 'sessions', text)}
              keyboardType="numeric" // Assuming sessions is a number
            />
          </View>
        ))}

        {/* Add Subject Button */}
        <TouchableOpacity style={styles.addButton} onPress={handleAddSubjectRow}>
          <MaterialIcons name="add" size={20} color="#4F86F7" /> {/* Blue add icon */}
          <Text style={styles.addButtonText}>ADD SUBJECT</Text>
        </TouchableOpacity>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveSubjects}>
          <Text style={styles.saveButtonText}>SAVE</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, // Allow content to grow
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
    alignItems: 'center', // Center content horizontally
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center the title
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  subjectInputRow: {
    flexDirection: 'row',
    marginBottom: 10, // Space between rows
    width: '100%', // Take full width
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginRight: 10, // Space between inputs in a row
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  subjectNameInput: {
    flex: 2, // Subject Name takes more space
  },
  subjectCodeInput: {
    flex: 1.5, // Subject Code takes less space
  },
  sessionsInput: {
    flex: 1, // Sessions takes the least space
    marginRight: 0, // No margin on the last input
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBF2FF', // Light blue background
    borderRadius: 8,
    padding: 12,
    marginTop: 10, // Space above the button
    marginBottom: 20, // Space below the button
    borderWidth: 1,
    borderColor: '#4F86F7', // Blue border
    width: '100%', // Take full width
  },
  addButtonText: {
    fontSize: 16,
    color: '#4F86F7', // Blue text color
    marginLeft: 5,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#6a5acd', // Purple background
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    width: '100%', // Take full width
  },
  saveButtonText: {
    color: '#fff', // White text
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddSubjects;