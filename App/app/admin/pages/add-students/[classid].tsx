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
  ActivityIndicator, // Import ActivityIndicator for loading state
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons'; // Example icon library
import { useLocalSearchParams, useRouter } from 'expo-router'; // Import useLocalSearchParams and useRouter
import { LinearGradient } from 'expo-linear-gradient'; // Import LinearGradient for the button
import axios from 'axios'; // Import axios for API calls
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

const AddStudents = () => {
  const params = useLocalSearchParams();
  const { classid } = params;
  const router = useRouter();
  const { userDetails } = useAuth(); // Get the admin ID from AuthContext

  // State to hold student input data
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // Loading state for API call
  const [error, setError] = useState<string | null>(null); // Error state for API call

  useEffect(() => {
    if (!classid) {
      Alert.alert('Error', 'Class ID not provided. Please select a class from the previous screen.');
      router.back();
    }
    console.log(`Adding student for Class ID: ${classid}`);
  }, [classid]);

  // Handler to add the student
  const handleAddStudent = async () => {
    // Basic validation
    if (studentName.trim() === '' || rollNumber.trim() === '' || password.trim() === '') {
      Alert.alert('Validation Error', 'All fields are required.');
      return;
    }

    if (!userDetails?._id) {
      Alert.alert('Authentication Error', 'Admin ID not available. Please log in again.');
      return;
    }

    if (!classid) {
      Alert.alert('Error', 'Class ID is missing. Cannot register student.');
      return;
    }

    setLoading(true); // Start loading
    setError(null); // Clear previous errors

    try {
      const payload = {
        name: studentName,
        rollNum: rollNumber,
        password: password,
        sclassName: classid, // Use classid from route params
        adminID: userDetails?._id, // Use userDetails?._id from AuthContext
        role: 'Student', // Static role as per your payload example
        attendance: [], // Empty array as per your payload example
      };

      const response = await axios.post(`${BASE_URL}/StudentReg`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Student added successfully!');
        // Clear form fields
        setStudentName('');
        setRollNumber('');
        setPassword('');
        router.back(); // Navigate back after successful registration
      } else {
        Alert.alert('Registration Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (err: any) {
      console.error('Error adding student:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to add student from server.');
        Alert.alert('Registration Failed', err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
        Alert.alert('Registration Failed', 'No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred while adding student.');
        Alert.alert('Registration Failed', 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false); // End loading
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
          <MaterialIcons name="person-add" size={24} color="#333" /> {/* Add person icon */}
          <Text style={styles.title}>Add Student</Text>
        </View>

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <FontAwesome5 name="user" size={18} color="#555" style={styles.inputIcon} /> {/* User icon */}
            <TextInput
              style={styles.input}
              placeholder="Student's Name *"
              value={studentName}
              onChangeText={setStudentName}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputRow}>
            <Ionicons name="md-bookmark" size={18} color="#d9534f" style={styles.inputIcon} /> {/* Bookmark/Roll icon */}
            <TextInput
              style={styles.input}
              placeholder="Roll Number *"
              value={rollNumber}
              onChangeText={setRollNumber}
              keyboardType="number-pad" // Assuming roll number is numeric
            />
          </View>

          <View style={styles.inputRow}>
            <MaterialIcons name="vpn-key" size={18} color="#f0ad4e" style={styles.inputIcon} /> {/* Key icon */}
            <TextInput
              style={styles.input}
              placeholder="Password *"
              value={password}
              onChangeText={setPassword}
              secureTextEntry // Hide password input
            />
          </View>
        </View>

        {/* Error Message */}
        {error && <Text style={styles.errorMessage}>{error}</Text>}

        {/* Add Student Button */}
        <TouchableOpacity style={styles.addButton} onPress={handleAddStudent} disabled={loading}>
          <LinearGradient // Use LinearGradient for the button background
            colors={['#4F86F7', '#5cb85c']} // Blue to Green gradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.addButtonGradient}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.addButtonText}>ADD STUDENT</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, // Allow content to grow
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 20,
    alignItems: 'center', // Center content horizontally
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center the title
    marginBottom: 30, // More space below title
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  inputContainer: {
    width: '100%', // Take full width
    marginBottom: 30, // Space below inputs
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15, // Space between input rows
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  inputIcon: {
    marginRight: 10, // Space between icon and input
  },
  input: {
    flex: 1, // Input takes remaining space
    fontSize: 16,
    color: '#333',
  },
  addButton: {
    width: '100%', // Take full width
    borderRadius: 8,
    overflow: 'hidden', // Clip gradient to border radius
  },
  addButtonGradient: {
    padding: 15,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff', // White text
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

export default AddStudents;