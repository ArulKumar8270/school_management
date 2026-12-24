import React, { useState, useEffect } from 'react'; // Added useEffect
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  ActivityIndicator, // Added ActivityIndicator for loading state
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import axios from 'axios'; // Import axios for API calls
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const { width } = Dimensions.get('window');

// Define a type for a subject item based on common API responses
type SubjectItem = {
  _id: string; // Assuming the ID field from MongoDB
  subName: string; // Subject name
  sessions: number; // Number of sessions
  sclassName: string; // Class name associated with the subject
  // You might also have subCode: string; if your API returns it
};

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure BASE_URL is defined

const AdminSubjects = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get userDetails?._id from AuthContext
  const { classId } = useLocalSearchParams();
  const [subjectsData, setSubjectsData] = useState<SubjectItem[]>([]);
  const [loading, setLoading] = useState(true); // Initial loading state
  const [error, setError] = useState<string | null>(null);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5); // Default rows per page

  // Function to fetch subjects
  const fetchSubjects = async () => {
    if (!userDetails?._id) {
      setError('Admin ID not available. Please log in.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Assuming the API endpoint is /SchoolManagement/AllSubjects/{adminId}
      const response = await axios.get(`${BASE_URL}/AllSubjects/${userDetails?._id}`);
      setSubjectsData(response.data);
    } catch (err: any) {
      console.error('Error fetching subjects:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to fetch subjects from server.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
      } else {
        setError('An unexpected error occurred while fetching subjects.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, [userDetails?._id]); // Refetch subjects when adminId changes

  // Calculate data for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentSubjects = subjectsData.slice(indexOfFirstItem, indexOfLastItem);

  // Total pages
  const totalPages = Math.ceil(subjectsData.length / itemsPerPage);

  // Handlers for actions
  const handleDeleteSubject = (subjectId: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to delete this subject?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            if (!userDetails?._id) {
              Alert.alert('Error', 'Admin ID not available for deletion.');
              return;
            }
            console.log(`Deleting subject with ID: ${subjectId}`);
            try {
              // Assuming a delete endpoint like /SubjectDelete/{subjectId}/{adminId}
              await axios.delete(`${BASE_URL}/SubjectDelete/${subjectId}/${userDetails?._id}`);
              Alert.alert('Success', 'Subject deleted successfully!');
              // Refetch subjects to update the list
              fetchSubjects();
            } catch (err: any) {
              console.error('Error deleting subject:', err);
              if (err.response) {
                Alert.alert('Deletion Failed', err.response.data.message || 'Failed to delete subject.');
              } else {
                Alert.alert('Deletion Failed', 'An error occurred during deletion.');
              }
            }
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  const handleViewSubject = (subjectId: string) => {
    console.log(`Viewing details for subject with ID: ${subjectId}`);
    // Navigate to a subject details page
    if(classId) {
      router.push(`/admin/pages/add-teacher/${subjectId}/${classId}`); // Example navigation path
      return;
    }
    router.push(`/admin/pages/subject-details/${subjectId}`); // Example navigation path
  };

  const handleAddSubjectsPress = () => {
    // Navigating to AdminClasses to select a class first, then add subjects
    router.push('/admin/pages/AdminClasses');
  };

  const handleFilterPress = () => {
    console.log('Filter button pressed');
    // Add your filter logic here (e.g., open a filter modal)
  };

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Display range text
  const startItem = subjectsData.length > 0 ? indexOfFirstItem + 1 : 0;
  const endItem = Math.min(indexOfLastItem, subjectsData.length);
  const rangeText = `${startItem}-${endItem} of ${subjectsData.length}`;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading subjects...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchSubjects}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Add Subjects Button */}
      <TouchableOpacity style={styles.addSubjectsButton} onPress={handleAddSubjectsPress}>
        <MaterialIcons name="add" size={20} color="#fff" />
        <Text style={styles.addSubjectsButtonText}>ADD SUBJECTS</Text>
      </TouchableOpacity>

      {/* Subjects Table/List Card */}
      <View style={styles.card}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.headerCell, styles.subjectNameHeader]}>
             <MaterialIcons name="folder" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Subject Name</Text>
          </View>
          <View style={[styles.headerCell, styles.sessionsHeader]}>
             <MaterialIcons name="access-time" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Sessions</Text>
          </View>
          <View style={[styles.headerCell, styles.classHeader]}>
             <MaterialIcons name="school" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Class</Text>
          </View>
          <View style={[styles.headerCell, styles.actionsHeader]}>
            <Text style={styles.headerText}>Actions</Text>
          </View>
        </View>

        {/* Table Rows */}
        <ScrollView>
          {currentSubjects.length > 0 ? (
            currentSubjects.map((subject, index) => (
              <View key={subject._id} style={styles.tableRow}>
                <View style={[styles.dataCell, styles.subjectNameCell]}>
                  <Text style={styles.dataText}>{subject.subName}</Text>
                </View>
                <View style={[styles.dataCell, styles.sessionsCell]}>
                  <Text style={styles.dataText}>{subject.sessions}</Text>
                </View>
                <View style={[styles.dataCell, styles.classCell]}>
                  <Text style={styles.dataText}>{subject?.sclassName?.sclassName}</Text>
                </View>
                <View style={[styles.dataCell, styles.actionsCell]}>
                  {/* <TouchableOpacity onPress={() => handleDeleteSubject(subject._id)}>
                    <MaterialIcons name="delete" size={24} color="#d9534f" />
                  </TouchableOpacity> */}
                  <TouchableOpacity style={styles.viewButton} onPress={() => handleViewSubject(subject._id)}>
                    <Text style={styles.viewButtonText}>{classId ? "CHOOSE" : "VIEW"}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>No subjects found.</Text>
            </View>
          )}
        </ScrollView>

        {/* Pagination */}
        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page: {itemsPerPage}</Text>
          <Text style={styles.paginationText}>{rangeText}</Text>
          <TouchableOpacity onPress={handlePrevPage} disabled={currentPage === 1}>
            <MaterialIcons name="chevron-left" size={24} color={currentPage === 1 ? '#ccc' : '#333'} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNextPage} disabled={currentPage === totalPages}>
             <MaterialIcons name="chevron-right" size={24} color={currentPage === totalPages ? '#ccc' : '#333'} />
          </TouchableOpacity>
        </View>
      </View>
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
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addSubjectsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F86F7',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
  },
  addSubjectsButtonText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
    flex: 1,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  headerCell: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    marginRight: 5,
  },
  headerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  subjectNameHeader: {
    flex: 2,
  },
  sessionsHeader: {
    flex: 1,
  },
  classHeader: {
    flex: 1.5,
  },
  actionsHeader: {
    flex: 1.5,
    justifyContent: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  dataCell: {
     justifyContent: 'center',
  },
  dataText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  subjectNameCell: {
    flex: 2,
  },
  sessionsCell: {
    flex: 1,
  },
  classCell: {
    flex: 1.5,
  },
  actionsCell: {
    flex: 1.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  viewButton: {
    backgroundColor: '#4F86F7',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  viewButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  paginationText: {
    fontSize: 14,
    color: '#555',
    marginHorizontal: 10,
  },
  noDataContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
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
});

export default AdminSubjects;