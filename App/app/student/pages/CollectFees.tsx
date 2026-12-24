import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator, Platform } from 'react-native'; // Added Alert, ActivityIndicator, Platform
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker from '@react-native-community/datetimepicker'; // Import DateTimePicker
import axios from 'axios'; // Import axios
import { useAuth } from '@/context/AuthContext'; // Import useAuth
import { useRouter } from 'expo-router'; // Import useRouter for navigation

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

const CollectFees = () => {
  const { userDetails } = useAuth(); // Get userDetails from AuthContext
  const router = useRouter(); // Initialize useRouter

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined); // Change to Date object
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false); // State for showing date picker

  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || selectedDate;
    setShowDatePicker(Platform.OS === 'ios'); // Keep picker open on iOS, close on Android
    setSelectedDate(currentDate);
  };

  const handleSubmit = async () => {
    if (!selectedDate || !amount) {
      Alert.alert('Validation Error', 'Please select a date and enter the amount.');
      return;
    }

    if (!userDetails?._id || !userDetails?.school?._id || !userDetails?.sclassName?._id) {
      Alert.alert('Error', 'User details (student, school, or class ID) are missing. Please log in again.');
      return;
    }

    setLoading(true);
    try {
      const formattedDate = selectedDate.toISOString().split('T')[0]; // Format date to YYYY-MM-DD

      const payload = {
        student: userDetails._id,
        school: userDetails.school._id,
        amount: amount,
        date: formattedDate,
        remarks: remarks,
        class: userDetails?.sclassName._id,
        paymentMethod: "Online" // As per the example payload
      };

      const response = await axios.post(`${BASE_URL}/feesCreate`, payload);
      if (response.data) {
        Alert.alert('Success', 'Fees collected successfully!');
        // Clear form fields
        setSelectedDate(undefined);
        setAmount('');
        setRemarks('');
        // Navigate to FeesHistory page
        router.push('/student/pages/FeesHistory');
      } else {
        Alert.alert('Error', response.data.message || 'Failed to collect fees.');
      }
    } catch (error: any) {
      console.error('Error collecting fees:', error);
      Alert.alert('Error', error.response?.data?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Main Title */}
      <View style={styles.mainTitleContainer}>
        <FontAwesome5 name="money-bill-wave" size={24} color="#333" /> {/* Money icon */}
        <Text style={styles.mainTitle}>Collect Fees</Text>
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Enter student fee details below</Text>

      {/* Fee Collection Card */}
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
              placeholder="dd/mm/yyyy"
              value={selectedDate ? selectedDate.toLocaleDateString() : ''}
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

        {/* Amount Input */}
        <View style={styles.inputContainer}>
           <View style={styles.inputLabelContainer}>
             <FontAwesome5 name="money-bill-wave" size={18} color="#555" /> {/* Money icon */}
             <Text style={styles.inputLabel}>Amount (in ₹) <Text style={styles.requiredIndicator}>*</Text></Text>
          </View>
          <View style={styles.inputFieldWithIcon}>
             <TextInput
              style={styles.inputField}
              placeholder="Amount (in ₹)"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
             {/* No icon inside amount input in the image */}
          </View>
        </View>

        {/* Remarks Input */}
        <View style={styles.inputContainer}>
           <View style={styles.inputLabelContainer}>
             <MaterialIcons name="edit" size={18} color="#555" /> {/* Edit/Remarks icon */}
             <Text style={styles.inputLabel}>Remarks (Optional)</Text>
          </View>
          <View style={styles.inputFieldWithIcon}>
             <TextInput
              style={[styles.inputField, styles.remarksInput]}
              placeholder="Remarks (Optional)"
              value={remarks}
              onChangeText={setRemarks}
              multiline={true} // Allow multiple lines
              numberOfLines={4} // Initial number of lines
            />
             {/* No icon inside remarks input in the image */}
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
         {/* If not using LinearGradient, use this:
         <TouchableOpacity onPress={handleSubmit} style={[styles.submitButton, { backgroundColor: '#4F86F7' }]}>
            <Text style={styles.submitButtonText}>SUBMIT</Text>
         </TouchableOpacity>
         */}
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
    justifyContent: 'center', // Center the title
    marginBottom: 5, // Reduced margin
  },
  mainTitle: {
    fontSize: 22,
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
    borderRadius: 10, // Slightly larger border radius
    padding: 20, // Increased padding
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6, // Slightly larger shadow radius
    elevation: 4, // Increased elevation for Android shadow
  },
  inputContainer: {
    marginBottom: 20, // Space between input fields
  },
  inputLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8, // Space between label and input field
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#555',
    marginLeft: 8, // Space between icon and label
  },
  requiredIndicator: {
    color: 'red', // Red color for required indicator
  },
  inputFieldWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd', // Light grey border
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#fff', // White background for input
  },
  inputField: {
    flex: 1, // Take up available space
    fontSize: 16,
    paddingVertical: 12, // Vertical padding inside input
    color: '#333',
  },
  remarksInput: {
    minHeight: 100, // Minimum height for remarks
    textAlignVertical: 'top', // Align text to the top for multiline input
  },
  submitButton: {
    marginTop: 20, // Space above the button
    borderRadius: 5,
    overflow: 'hidden', // Hide gradient overflow
  },
  gradientButton: {
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#fff', // White text
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CollectFees;