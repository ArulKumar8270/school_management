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
  Dimensions,
  ActivityIndicator, // Import ActivityIndicator
  Image, // Import Image for previews
  Modal, // For custom dropdown
  Pressable, // For custom dropdown
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker'; // Import ImagePicker
import axios from 'axios'; // Import axios
import { useAuth } from '@/context/AuthContext'; // Import useAuth
import { useRouter } from 'expo-router'; // Import useRouter

const { width } = Dimensions.get('window');

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

const AdminUploadGallery = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get the admin/school ID from AuthContext

  // State for input fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showTo, setShowTo] = useState('all'); // State for selected dropdown value (renamed from noticeTo)
  const [selectedImages, setSelectedImages] = useState<ImagePicker.ImagePickerAsset[]>([]); // State for selected images
  const [loading, setLoading] = useState(false); // Loading state for API call
  const [error, setError] = useState<string | null>(null); // Error state for API call
  const [isDropdownOpen, setDropdownOpen] = useState(false); // State for custom dropdown

  // Options for the "Show To" dropdown
  const showToOptions = [
    { label: 'All', value: 'all' },
    { label: 'Teacher', value: 'teacher' },
    { label: 'Student', value: 'student' },
  ];

  // Function to pick images from gallery
  const pickImage = async () => {
    // Request media library permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please grant media library permissions to upload images.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true, // Allow multiple image selection
      quality: 0.7, // Compress image quality
    });

    if (!result.canceled) {
      setSelectedImages(result.assets);
    }
  };

  const handleUploadGallery = async () => {
    // Basic validation
    if (!title.trim() || !description.trim() || selectedImages.length === 0) {
      Alert.alert('Validation Error', 'Title, Description, and at least one image are required.');
      return;
    }

    if (!userDetails?._id) {
      Alert.alert('Authentication Error', 'Admin ID not available. Please log in again.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('uploadedBy', userDetails?._id); // Use userDetails?._id for uploadedBy
      formData.append('school', userDetails?.school?._id ?? userDetails?._id); // Use userDetails?._id for school
      formData.append('showTo', showTo); // Use showTo for recipient

      // Append each selected image to FormData
      selectedImages.forEach((image, index) => {
        // Ensure the URI is correctly formatted for FormData
        const uri = Platform.OS === 'android' ? image.uri : image.uri.replace('file://', '');
        const filename = image.fileName || `image_${index}.jpg`; // Fallback filename
        const type = image.mimeType || 'image/jpeg'; // Fallback MIME type

        formData.append('images', {
          uri: uri,
          name: filename,
          type: type,
        } as any); // Type assertion needed for FormData.append with file objects
      });

      const response = await axios.post(`${BASE_URL}/galleryCreate`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Gallery uploaded successfully!');
        // Clear form fields
        setTitle('');
        setDescription('');
        setShowTo('all');
        setSelectedImages([]);
        router.back(); // Navigate back after successful upload
      } else {
        Alert.alert('Failed', response.data.message || 'An unexpected error occurred.');
      }
    } catch (err: any) {
      console.error('Error uploading gallery:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to upload gallery from server.');
        Alert.alert('Failed', err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
        Alert.alert('Failed', 'No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred while uploading gallery.');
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
        {/* Card */}
        <View style={styles.card}>
          {/* Title Section */}
          <View style={styles.titleContainer}>
             <MaterialIcons name="photo-library" size={24} color="#333" style={styles.titleIcon} />
            <Text style={styles.title}>Upload Gallery</Text>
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
            style={[styles.input, styles.descriptionInput]}
            placeholder="Description *"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          {/* Show To Dropdown */}
          <View style={styles.dropdownContainer}>
            <Text style={styles.dropdownLabel}>Show To</Text>
            <TouchableOpacity style={styles.dropdownButton} onPress={() => setDropdownOpen(!isDropdownOpen)}>
              <Text style={styles.dropdownValue}>
                {showToOptions.find(option => option.value === showTo)?.label || 'Select Recipient'}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={24} color="#555" />
            </TouchableOpacity>

            <Modal
              transparent={true}
              visible={isDropdownOpen}
              onRequestClose={() => setDropdownOpen(false)}
            >
              <Pressable style={styles.modalOverlay} onPress={() => setDropdownOpen(false)}>
                <View style={styles.dropdownMenu}>
                  {showToOptions.map((option) => (
                    <TouchableOpacity
                      key={option.value}
                      style={styles.dropdownMenuItem}
                      onPress={() => {
                        setShowTo(option.value);
                        setDropdownOpen(false);
                      }}
                    >
                      <Text style={styles.dropdownMenuItemText}>{option.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </Pressable>
            </Modal>
          </View>

          {/* Image Selection */}
          <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
              <MaterialIcons name="cloud-upload" size={20} color="#4F86F7" />
              <Text style={styles.uploadButtonText}>SELECT IMAGES</Text>
          </TouchableOpacity>

          {/* Image Previews */}
          {selectedImages.length > 0 && (
            <ScrollView horizontal style={styles.imagePreviewContainer}>
              {selectedImages.map((image, index) => (
                <Image key={index} source={{ uri: image.uri }} style={styles.imagePreview} />
              ))}
            </ScrollView>
          )}

          {/* Error Message */}
          {error && <Text style={styles.errorMessage}>{error}</Text>}

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleUploadGallery} disabled={loading}>
             {loading ? (
               <ActivityIndicator color="#fff" />
             ) : (
               <Text style={styles.submitButtonText}>UPLOAD</Text>
             )}
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F3F4F6',
    padding: 15,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 600,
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
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
   titleIcon: {
    marginRight: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  descriptionInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  dropdownContainer: {
    width: '100%',
    marginBottom: 15,
    zIndex: 1, // Ensure dropdown is above other elements
  },
  dropdownLabel: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
    alignSelf: 'flex-start',
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#4F86F7',
  },
  dropdownValue: {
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
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBF2FF',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#4F86F7',
    width: '100%',
  },
  uploadButtonText: {
    fontSize: 16,
    color: '#4F86F7',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  imagePreviewContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    width: '100%',
  },
  imagePreview: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  submitButton: {
    width: '100%',
    backgroundColor: '#6a5acd',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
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
    width: '100%',
  },
});

export default AdminUploadGallery;