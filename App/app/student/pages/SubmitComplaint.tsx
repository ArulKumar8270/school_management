import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext'; // Import useAuth
import { useRouter } from 'expo-router'; // Import useRouter for navigation

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

const SubmitComplaint = () => {
  const { userDetails } = useAuth(); // Get userDetails from AuthContext
  const router = useRouter(); // Initialize useRouter

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [complaintText, setComplaintText] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || selectedDate;
    setShowDatePicker(Platform.OS === 'ios'); // Keep picker open on iOS, close on Android
    setSelectedDate(currentDate);
  };

  const handleSubmit = async () => {
    if (!selectedDate || !complaintText.trim()) {
      Alert.alert('Validation Error', 'Please select a date and write your complaint.');
      return;
    }

    if (!userDetails?._id || !userDetails?.school?._id) {
      Alert.alert('Error', 'User or school details are missing. Please log in again.');
      return;
    }

    setLoading(true);
    try {
      const formattedDate = selectedDate.toISOString().split('T')[0]; // Format date to YYYY-MM-DD

      const payload = {
        user: userDetails._id,
        date: formattedDate,
        complaint: complaintText.trim(),
        school: userDetails.school._id,
      };

      const response = await axios.post(`${BASE_URL}/ComplainCreate`, payload);

      if (response.data) {
        Alert.alert('Success', 'Complaint submitted successfully!');
        // Clear form fields
        setSelectedDate(undefined);
        setComplaintText('');
        // Optionally navigate back or to a complaints history page
        router.back(); // Example: navigate back
        // router.push('/student/pages/ComplaintHistory'); // Example: navigate to a history page
      } else {
        Alert.alert('Error', response.data.message || 'Failed to submit complaint.');
      }
    } catch (error: any) {
      console.error('Error submitting complaint:', error);
      Alert.alert('Error', error.response?.data?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Main Title */}
      <View style={styles.mainTitleContainer}>
        <MaterialIcons name="edit" size={28} color="#333" /> {/* Pencil icon */}
        <Text style={styles.mainTitle}>Submit a Complaint</Text>
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Please provide details about your complaint</Text>

      {/* Complaint Card */}
      <View style={styles.card}>
        {/* Select Date Input */}
        <View style={styles.inputContainer}>
          <View style={styles.inputLabelContainer}>
            <MaterialIcons name="date-range" size={18} color="#555" /> {/* Calendar icon */}
            <Text style={styles.inputLabel}>Select Date <Text style={styles.requiredIndicator}>*</Text></Text>
          </View>
          <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.inputFieldWithIcon}>
            <TextInput
              style={styles.inputField}
              placeholder="DD/MM/YYYY"
              value={selectedDate ? selectedDate.toLocaleDateString('en-GB') : ''} // Format for display
              editable={false} // Make it read-only
            />
            <MaterialIcons name="calendar-today" size={20} color="#555" /> {/* Calendar icon inside input */}
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              testID="dateTimePicker"
              value={selectedDate || new Date()} // Use current date if none selected
              mode="date"
              display="default"
              onChange={onDateChange}
            />
          )}
        </View>

        {/* Complaint Text Input */}
        <View style={styles.inputContainer}>
          <View style={styles.inputLabelContainer}>
            <MaterialIcons name="edit" size={18} color="#555" /> {/* Write icon */}
            <Text style={styles.inputLabel}>Write your complaint <Text style={styles.requiredIndicator}>*</Text></Text>
          </View>
          <View style={styles.inputFieldWithIcon}>
            <TextInput
              style={[styles.inputField, styles.complaintInput]}
              placeholder="Type your complaint here..."
              value={complaintText}
              onChangeText={setComplaintText}
              multiline={true} // Allow multiple lines
              numberOfLines={6} // Initial number of lines
            />
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity onPress={handleSubmit} style={styles.submitButton} disabled={loading}>
          <LinearGradient
            colors={['#4F86F7', '#5cb85c']} // Blue to Green gradient
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.gradientButton}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>SUBMIT</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
  },
  mainTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#555',
    marginLeft: 8,
  },
  requiredIndicator: {
    color: 'red',
  },
  inputFieldWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  inputField: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: '#333',
  },
  complaintInput: {
    minHeight: 120, // Increased height for complaint text
    textAlignVertical: 'top', // Align text to the top for multiline input
  },
  submitButton: {
    marginTop: 20,
    borderRadius: 5,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SubmitComplaint;