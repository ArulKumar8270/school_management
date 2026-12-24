import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image, // Import Image for displaying gallery items
  Dimensions,
  Alert,
  ActivityIndicator, // Import ActivityIndicator for loading state
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; // Example icon library
import { useRouter } from 'expo-router'; // Import useRouter
import axios from 'axios'; // Import axios for API calls
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const { width } = Dimensions.get('window');

// Define a type for a gallery item
type GalleryItem = {
  _id: string; // Assuming _id from MongoDB
  title: string;
  description: string;
  imageUrl: string; // Assuming gallery items are images for now
  noticeTo: 'All' | 'Teacher' | 'student'; // Who the gallery is for
};

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure BASE_URL is defined

const AdminGallery = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get userDetails?._id (adminId) from AuthContext

  // State for gallery items, loading, and error
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch gallery items
  const fetchGalleryItems = async () => {
    if (!userDetails?._id) {
      setError('Admin ID not available. Please log in.');
      setLoading(false);
      return;
    }
 
    setLoading(true);
    setError(null);
    try {
      // Assuming the API endpoint is /SchoolManagement/galleries/{adminId}
      const response = await axios.get(`${BASE_URL}/galleries/${userDetails?.school?._id ?? userDetails?._id}`);
      setGalleryItems(response.data);
    } catch (err: any) {
      console.error('Error fetching gallery items:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to fetch gallery items from server.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
      } else {
        setError('An unexpected error occurred while fetching gallery items.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGalleryItems();
  }, [userDetails?._id]); // Refetch gallery items when adminId changes

  const handleUpdateGallery = () => {
    console.log('Update Gallery button pressed');
    // Navigate to the upload gallery page, possibly with parameters
    // indicating which gallery is being updated or if it's a new upload flow.
    // For now, let's navigate to the general upload page.
    router.push('/admin/pages/AdminUploadGallery'); // Assuming this is the route for the upload page
  };

  const handleViewGalleryItem = (item: GalleryItem) => {
    console.log('Viewing gallery item:', item);
    // Check if there's at least one image and its URL is available
    if (item.images && item.images.length > 0 && item.images[0].url) {
      const fullImageUrl = `${BASE_URL}/${item.images[0].url}`;
      router.push({
        pathname: '/admin/pages/ImageViewer', // Navigate to the new ImageViewer page
        params: { imageUrl: fullImageUrl, title: item.title }, // Pass the full URL and title
      });
    } else {
      Alert.alert('No Image', 'This gallery item does not have an image to display.');
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading gallery...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchGalleryItems}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header with Title and Update Button */}
      {userDetails?.role !== "Student" ? <View style={styles.headerContainer}>
        <Text style={styles.title}>Gallery</Text>
        <TouchableOpacity style={styles.updateButton} onPress={handleUpdateGallery}>
          <MaterialIcons name="add" size={20} color="#fff" style={styles.buttonIcon} />
          <Text style={styles.updateButtonText}>UPDATE GALLERY</Text>
        </TouchableOpacity>
      </View> : null}

      {/* Gallery Items */}
      <ScrollView contentContainerStyle={styles.galleryContainer}>
         {galleryItems?.map((item) => (
          <TouchableOpacity key={item._id} style={styles.galleryItem} onPress={() => handleViewGalleryItem(item)}>
            <Image
              source={{ uri: `${BASE_URL}/${item?.images?.[0]?.url}` }}
              style={styles.galleryImage}
              resizeMode="cover"
            />
            {/* Optionally display title or description here */}
            {item.title && <Text style={styles.galleryItemTitle}>{item.title}</Text>}
          </TouchableOpacity>
        ))}
         {galleryItems?.length === 0 && (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>No gallery items found.</Text>
            </View>
          )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    padding: 20,
  },
  errorText: {
    marginTop: 10,
    fontSize: 16,
    color: '#E74C3C',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 20,
    backgroundColor: '#4F86F7',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  updateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4F86F7', // Blue button background
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  buttonIcon: {
    marginRight: 5,
  },
  updateButtonText: {
    color: '#fff', // White text
    fontSize: 14,
    fontWeight: 'bold',
  },
  galleryContainer: {
    flexDirection: 'row', // Arrange items horizontally
    flexWrap: 'wrap', // Allow items to wrap to the next line
    justifyContent: 'center', // Center items horizontally
    paddingVertical: 10,
  },
  galleryItem: {
    margin: 10, // Space around each gallery item
    borderRadius: 8,
    overflow: 'hidden', // Clip image to border radius
    backgroundColor: '#fff', // White background for card effect
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  galleryImage: {
    width: width * 0.4, // Example: Make image width 40% of screen width
    height: width * 0.4, // Keep aspect ratio square
    minWidth: 100, // Minimum size
    minHeight: 100,
    maxWidth: 200, // Maximum size
    maxHeight: 200,
  },
  galleryItemTitle: { // Added style for title if you choose to display it
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 5,
    color: '#333',
  },
   noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
   },
   noDataText: {
    fontSize: 16,
    color: '#555',
   }
});

export default AdminGallery;