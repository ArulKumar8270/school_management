import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { router } from 'expo-router';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

const CreateSchool = () => {
  const [name, setName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    let valid = true;
    let errs: any = {};

    if (!name.trim()) {
      errs.name = 'Name is required';
      valid = false;
    }
    if (!schoolName.trim()) {
      errs.schoolName = 'School name is required';
      valid = false;
    }
    if (!email.trim()) {
      errs.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Email is invalid';
      valid = false;
    }
    if (!password) {
      errs.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(errs);
    return valid;
  };

  const handleRegister = async () => {
    if (!validate()) {
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const payload = {
        name: name,
        email: email,
        password: password,
        role: "Admin",
        schoolName: schoolName
      };

      const response = await axios.post(`${BASE_URL}/AdminReg`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'School registered successfully!');
        setName('');
        setSchoolName('');
        setEmail('');
        setPassword('');
        setErrors({});
        router.replace('/admin/pages/AdminMenu');
      } else {
        Alert.alert('Registration Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      if (error.response) {
        Alert.alert('Registration Failed', error.response.data.message || 'Server error. Please try again.');
      } else if (error.request) {
        Alert.alert('Registration Failed', 'No response from server. Please check your internet connection.');
      } else {
        Alert.alert('Registration Failed', 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingContainer} // Apply new style for KAV
      behavior={Platform.OS === "ios" ? "padding" : "height"} // Use 'height' for Android
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20} // Adjust offset as needed
    >
      <View style={styles.contentWrapper}> {/* New wrapper for centering content */}
        <View style={styles.form}>
          <Text style={styles.title}>School Register</Text>
          <Text style={styles.subtitle}>
            Create your own school by registering as an admin.{"\n"}
            You will be able to add students and faculty and manage the system.
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your Name *"
            placeholderTextColor="#888"
            value={name}
            onChangeText={setName}
          />
          {errors.name && <Text style={styles.error}>{errors.name}</Text>}
          <TextInput
            style={styles.input}
            placeholder="Create your School Name *"
            placeholderTextColor="#888"
            value={schoolName}
            onChangeText={setSchoolName}
          />
          {errors.schoolName && <Text style={styles.error}>{errors.schoolName}</Text>}
          <TextInput
            style={styles.input}
            placeholder="Enter your Email *"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email && <Text style={styles.error}>{errors.email}</Text>}
          <TextInput
            style={styles.input}
            placeholder="Password *"
            placeholderTextColor="#888"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          {errors.password && <Text style={styles.error}>{errors.password}</Text>}
          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>REGISTER</Text>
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
    backgroundColor: '#F0F2F5', // Background color for the whole screen
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20, // Add horizontal padding for better spacing
    paddingBottom: 20, // Ensure there's space at the bottom
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 30,
    width: '100%', // Use 100% width within the contentWrapper
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 8,
    alignItems: 'stretch',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    color: '#7F8C8D',
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 16,
    lineHeight: 22,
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

export default CreateSchool;