import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Image, // Import Image component
} from 'react-native';
import axios from 'axios';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

const CreateClass = () => {
  const { userDetails } = useAuth(); // Get userDetails?.id from AuthContext
  const [className, setClassName] = useState('');
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    let valid = true;
    let errs: any = {};

    if (!className.trim()) {
      errs.className = 'Class Name is required';
      valid = false;
    }

    setErrors(errs);
    return valid;
  };

  const handleCreateClass = async () => {
    if (!validate()) {
      return;
    }

    if (!userDetails?._id) {
      Alert.alert('Error', 'Admin ID not available. Please log in.');
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const payload = {
        sclassName: className, // Assuming your API expects 'sclassName'
        adminID: userDetails?._id, // Pass the adminId
      };

      // Assuming your API endpoint for creating a class is /SclassCreate
      const response = await axios.post(`${BASE_URL}/SclassCreate`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Class created successfully!');
        setClassName(''); // Clear input field
        setErrors({});
        router.replace('/admin/pages/AdminClasses'); // Navigate back to the classes list
      } else {
        Alert.alert('Creation Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (error: any) {
      console.error('Class creation error:', error);
      if (error.response) {
        Alert.alert('Creation Failed', error.response.data.message || 'Server error. Please try again.');
      } else if (error.request) {
        Alert.alert('Creation Failed', 'No response from server. Please check your internet connection.');
      } else {
        Alert.alert('Creation Failed', 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <View style={styles.contentWrapper}>
        <View style={styles.form}>
          <Text style={styles.title}>Add New Class</Text>

          <TextInput
            style={styles.input}
            placeholder="Class Name *"
            placeholderTextColor="#888"
            value={className}
            onChangeText={setClassName}
          />
          {errors.className && <Text style={styles.error}>{errors.className}</Text>}

          <TouchableOpacity
            style={styles.button}
            onPress={handleCreateClass}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>CREATE</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardAvoidingContainer: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 8,
    alignItems: 'stretch',
  },
  illustrationImage: {
    width: '100%',
    height: 180, // Adjust height as needed
    marginBottom: 20,
    alignSelf: 'center',
  },
  title: {
    fontSize: 28, // Slightly smaller than school register title for hierarchy
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 24, // More space below title
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
    color: '#333',
  },
  error: {
    color: '#E74C3C',
    marginBottom: 10,
    fontSize: 14,
    marginLeft: 5,
  },
  button: {
    backgroundColor: '#6C63FF',
    borderRadius: 10,
    paddingVertical: 16,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 18,
    letterSpacing: 0.5,
  },
});

export default CreateClass;