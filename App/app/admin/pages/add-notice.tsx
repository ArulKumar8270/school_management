import React, { useState } from 'react';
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
  Modal, // For custom dropdown
  Pressable, // For custom dropdown
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext'; // Assuming AuthContext is correctly set up
import DateTimePickerModal from 'react-native-modal-datetime-picker'; // You'll need to install this: npm install react-native-modal-datetime-picker @react-native-community/datetimepicker

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

const AddNotice = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get the admin/school ID from AuthContext

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [noticeTo, setNoticeTo] = useState('all'); // Default to 'All'
  const [isNoticeToDropdownOpen, setNoticeToDropdownOpen] = useState(false); // State for custom dropdown

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const noticeToOptions = [
    { label: 'All', value: 'all' },
    { label: 'Teachers', value: 'teachers' },
    { label: 'Students', value: 'students' },
    // Add more options like specific class IDs if needed
  ];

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

  const handleAddNotice = async () => {
    // Basic validation
    if (!title.trim() || !details.trim() || !selectedDate || !noticeTo) {
      Alert.alert('Validation Error', 'All fields are required.');
      return;
    }

    if (!userDetails?._id) {
      Alert.alert('Authentication Error', 'Admin ID not available. Please log in again.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formattedDate = selectedDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD

      const payload = {
        title: title,
        details: details,
        date: formattedDate,
        noticeTo: noticeTo,
        adminID: userDetails?._id, // Admin ID from AuthContext
      };

      const response = await axios.post(`${BASE_URL}/NoticeCreate`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Notice added successfully!');
        // Clear form fields
        setTitle('');
        setDetails('');
        setSelectedDate(null);
        setNoticeTo('all');
        router.back(); // Navigate back after successful addition
      } else {
        Alert.alert('Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (err: any) {
      console.error('Error adding notice:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to add notice from server.');
        Alert.alert('Failed', err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
        Alert.alert('Failed', 'No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred while adding notice.');
        Alert.alert('Failed', 'An unexpected error occurred. Please try again.');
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
          <Text style={styles.title}>Add Notice</Text>
        </View>

        {/* Input Fields */}
        <TextInput
          style={styles.input}
          placeholder="Title *"
          value={title}
          onChangeText={setTitle}
          autoCapitalize="sentences"
        />
        <TextInput
          style={[styles.input, styles.detailsInput]}
          placeholder="Details *"
          value={details}
          onChangeText={setDetails}
          multiline
          numberOfLines={4}
          textAlignVertical="top" // For Android
        />

        {/* Date Input */}
        <View style={styles.dateInputContainer}>
          <Text style={styles.inputLabel}>Date *</Text>
          <TouchableOpacity style={styles.dateInput} onPress={showDatePicker}>
            <Text style={styles.dateInputText}>{formatDate(selectedDate)}</Text>
            <MaterialIcons name="calendar-today" size={24} color="#555" />
          </TouchableOpacity>
        </View>

        {/* Notice To Dropdown */}
        <View style={styles.noticeToContainer}>
          <Text style={styles.inputLabel}>Notice To</Text>
          <TouchableOpacity style={styles.dropdownButton} onPress={() => setNoticeToDropdownOpen(!isNoticeToDropdownOpen)}>
            <Text style={styles.dropdownButtonText}>
              {noticeToOptions.find(option => option.value === noticeTo)?.label || 'Select Recipient'}
            </Text>
            <MaterialIcons name="arrow-drop-down" size={24} color="#555" />
          </TouchableOpacity>

          <Modal
            transparent={true}
            visible={isNoticeToDropdownOpen}
            onRequestClose={() => setNoticeToDropdownOpen(false)}
          >
            <Pressable style={styles.modalOverlay} onPress={() => setNoticeToDropdownOpen(false)}>
              <View style={styles.dropdownMenu}>
                {noticeToOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={styles.dropdownMenuItem}
                    onPress={() => {
                      setNoticeTo(option.value);
                      setNoticeToDropdownOpen(false);
                    }}
                  >
                    <Text style={styles.dropdownMenuItemText}>{option.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Pressable>
          </Modal>
        </View>

        {/* Error Message */}
        {error && <Text style={styles.errorMessage}>{error}</Text>}

        {/* Add Button */}
        <TouchableOpacity style={styles.addButton} onPress={handleAddNotice} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.addButtonText}>ADD</Text>
          )}
        </TouchableOpacity>

        {/* Date Picker Modal */}
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirmDate}
          onCancel={hideDatePicker}
          date={selectedDate || new Date()} // Set initial date for picker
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
  },
  titleContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  detailsInput: {
    height: 120, // Increased height for multiline input
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    alignSelf: 'flex-start',
    marginLeft: 5,
  },
  dateInputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dateInputText: {
    fontSize: 16,
    color: '#333',
  },
  noticeToContainer: {
    width: '100%',
    marginBottom: 20,
    zIndex: 1, // Ensure dropdown is above other elements
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dropdownButtonText: {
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
  addButton: {
    width: '100%',
    backgroundColor: '#4F86F7',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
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

export default AddNotice;