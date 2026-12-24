import React, { useState, useEffect } from 'react'; // Added useEffect
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
  ActivityIndicator, // Added ActivityIndicator
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios'; // Import axios
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 25;

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Assuming BASE_URL is defined

type ClassItem = {
  _id: string; // Assuming API returns _id
  sclassName: string; // Assuming API returns sclassName
};

const AdminClasses = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get userDetails?._id from AuthContext

  const [classes, setClasses] = useState<ClassItem[]>([]); // State to store fetched classes
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState<string | null>(null); // Error state

  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);

  useEffect(() => {
    const fetchClasses = async () => {
      if (!userDetails?._id) {
        setError('Admin ID not available. Please log in.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${BASE_URL}/SclassList/${userDetails?._id}`);
        setClasses(response.data);
      } catch (err: any) {
        console.error('Error fetching classes:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch classes from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching classes.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, [userDetails?._id]); // Re-run effect if userDetails?._id changes

  const handleDeleteClass = (classId: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to delete this class?`, // Changed message to be more generic
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => { // Made onPress async
            if (!userDetails?._id) {
              Alert.alert('Error', 'Admin ID not available for deletion.');
              return;
            }
            console.log(`Deleting class with ID: ${classId}`);
            try {
              // Assuming a delete endpoint like /SclassDelete/{classId}/{adminId}
              await axios.delete(`${BASE_URL}/SclassDelete/${classId}/${userDetails?._id}`);
              Alert.alert('Success', 'Class deleted successfully!');
              // Remove the deleted class from the state
              setClasses(prevClasses => prevClasses.filter(cls => cls._id !== classId));
            } catch (err: any) {
              console.error('Error deleting class:', err);
              if (err.response) {
                Alert.alert('Deletion Failed', err.response.data.message || 'Failed to delete class.');
              } else {
                Alert.alert('Deletion Failed', 'An error occurred during deletion.');
              }
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleViewDetails = (classId: string) => {
    router.push(`/admin/pages/class-details?classId=${classId}`);
  };

  const handleAddSubjects = () => {
    if (selectedClassId) {
      router.push(`/admin/pages/add-subjects/${selectedClassId}`);
    }
    setIsMenuVisible(false);
  };

  const handleAddTearchers = () => {
    if (selectedClassId) {
      router.push(`/admin/pages/AdminSubjects?classId=${selectedClassId}`);
    }
    setIsMenuVisible(false);
  };

  const handleAddStudents = () => {
    if (selectedClassId) {
      router.push(`/admin/pages/add-students/${selectedClassId}`);
    }
    setIsMenuVisible(false);
  };

  const handleAddClasses = () => {
    if (userDetails?._id) {
      router.push(`/admin/pages/create-class`);
    }
    setIsMenuVisible(false);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading classes...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => { /* Implement retry logic, e.g., call fetchClasses() again */ }}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.mainTitleContainer}>
        <MaterialIcons name="book" size={24} color="#333" />
        <Text style={styles.mainTitle}>Classes</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.cardsContainer}>
          {classes.length > 0 ? (
            classes.map((classItem) => (
              <View key={classItem._id} style={styles.classCard}>
                <Text style={styles.sclassName}>{classItem.sclassName}</Text>
                <View style={styles.cardActions}>
                  {/* <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleDeleteClass(classItem._id)}
                  >
                    <MaterialIcons name="delete" size={24} color="#d9534f" />
                  </TouchableOpacity> */}
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => {
                      setIsMenuVisible(true);
                      setSelectedClassId(classItem._id);
                    }}
                  >
                    <MaterialIcons name="add" size={24} color="#555" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.viewDetailsButton}
                    onPress={() => handleViewDetails(classItem._id)}
                  >
                    <Text style={styles.viewDetailsButtonText}>View Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>No classes found.</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={handleAddClasses}>
        <MaterialIcons name="add" size={24} color="white" />
      </TouchableOpacity>

      {isMenuVisible && (
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setIsMenuVisible(false)}
          activeOpacity={1}
        >
          <View style={styles.addMenu}>
            <TouchableOpacity style={styles.addMenuItem} onPress={handleAddSubjects}>
              <MaterialIcons name="assignment" size={20} color="#555" />
              <Text style={styles.addMenuItemText}>Add Subjects</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addMenuItem} onPress={handleAddTearchers}>
              <MaterialIcons name="assignment" size={20} color="#555" />
              <Text style={styles.addMenuItemText}>Add Teachers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addMenuItem} onPress={handleAddStudents}>
              <Ionicons name="person-add-outline" size={20} color="#555" />
              <Text style={styles.addMenuItemText}>Add Students</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addMenuItem} onPress={handleAddClasses}>
              <Ionicons name="person-add-outline" size={20} color="#555" />
              <Text style={styles.addMenuItemText}>Add Classes</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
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
    borderRadius: 5,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  mainTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  scrollViewContent: {
    paddingBottom: 80,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  classCard: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  sclassName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4F86F7',
    marginBottom: 15,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  actionButton: {
    padding: 5,
  },
  viewDetailsButton: {
    backgroundColor: '#4F86F7',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  viewDetailsButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#6a5acd',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMenu: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  addMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  addMenuItemText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    width: '100%', // Ensure it takes full width to center text
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
  },
});

export default AdminClasses;
