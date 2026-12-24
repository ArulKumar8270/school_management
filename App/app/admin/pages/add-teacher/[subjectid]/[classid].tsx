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
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext'; // Assuming AuthContext is correctly set up

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

const AddTeacher = () => {
  const { subjectid, classid, subjectName, className } = useLocalSearchParams();
  const router = useRouter();
  const { userDetails } = useAuth(); // Get the admin/school ID from AuthContext

  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!subjectid || !classid) {
      Alert.alert('Error', 'Subject and Class information is missing. Please select a subject and class first.');
      router.back(); // Go back if essential parameters are missing
    }
    console.log(`Adding teacher for Subject ID: ${subjectid} (${subjectName || 'N/A'}), Class ID: ${classid} (${className || 'N/A'})`);
  }, [subjectid, classid, subjectName, className]);

  const handleRegister = async () => {
    // Basic validation
    if (!teacherName.trim() || !teacherEmail.trim() || !password.trim()) {
      Alert.alert('Validation Error', 'All fields are required.');
      return;
    }

    if (!userDetails?._id) {
      Alert.alert('Authentication Error', 'Admin ID not available. Please log in again.');
      return;
    }

    if (!subjectid || !classid) {
      Alert.alert('Error', 'Subject or Class ID is missing. Cannot register teacher.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        name: teacherName,
        email: teacherEmail,
        password: password,
        role: 'Teacher', // Static role as per your payload example
        school: userDetails?._id, // Admin ID from AuthContext
        teachSubject: subjectid, // Subject ID from route params
        teachSclass: classid, // Class ID from route params
      };

      const response = await axios.post(`${BASE_URL}/TeacherReg`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Teacher registered successfully!');
        router.back(); // Navigate back after successful registration
      } else {
        Alert.alert('Registration Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (err: any) {
      console.error('Error registering teacher:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to register teacher from server.');
        Alert.alert('Registration Failed', err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
        Alert.alert('Registration Failed', 'No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred while registering teacher.');
        Alert.alert('Registration Failed', 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Title Section */}
        <View style={styles.titleContainer}>
          <MaterialIcons name="person-add" size={28} color="#333" />
          <Text style={styles.title}>Add Teacher</Text>
        </View>
        <Text style={styles.subtitle}>Assign a teacher to the subject and class.</Text>

        {/* Subject and Class Display */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            <Text style={styles.infoLabel}>Subject:</Text> {subjectName || subjectid || 'N/A'}
          </Text>
          <Text style={styles.infoText}>
            <Text style={styles.infoLabel}>Class:</Text> {className || classid || 'N/A'}
          </Text>
        </View>

        {/* Input Fields */}
        <TextInput
          style={styles.input}
          placeholder="Teacher's Name *"
          value={teacherName}
          onChangeText={setTeacherName}
          autoCapitalize="words"
        />
        <TextInput
          style={styles.input}
          placeholder="Teacher's Email *"
          value={teacherEmail}
          onChangeText={setTeacherEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password *"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Error Message */}
        {error && <Text style={styles.errorMessage}>{error}</Text>}

        {/* Register Button */}
        <TouchableOpacity style={styles.registerButton} onPress={handleRegister} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.registerButtonText}>ADD TEACHER</Text>
          )}
        </TouchableOpacity>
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
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoContainer: {
    width: '100%',
    backgroundColor: '#EBF2FF', // Light blue background for info
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#4F86F7',
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  infoLabel: {
    fontWeight: 'bold',
    color: '#4F86F7',
  },
  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  registerButton: {
    width: '100%',
    backgroundColor: '#4F86F7', // Blue-green gradient look from image
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
    // You can use LinearGradient for a true gradient effect if needed
  },
  registerButtonText: {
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

export default AddTeacher;