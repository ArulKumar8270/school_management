import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext'; // Import useAuth
import { useRouter } from 'expo-router';
import FeatureCatalog from '@/components/FeatureCatalog';
import { ADMIN_FEATURE_GROUPS } from '@/config/featureCatalog';

const { width } = Dimensions.get('window');
const cardWidth = (width / 3) - 20;

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

const AdminHome = () => {
  const { userDetails } = useAuth(); // Get userDetails?._id from AuthContext
  const router = useRouter();

  const [dashboardSummary, setDashboardSummary] = useState({
    totalStudents: 0,
    totalClasses: 0,
    totalTeachers: 0,
  });
  const [recentNotices, setRecentNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!userDetails?._id) { // Ensure userDetails?._id is available before fetching
        setError('Admin ID not available. Please log in.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        if (userDetails?.role !== "Student") {
          // Fetch summary data concurrently
          const [studentsRes, classesRes, teachersRes] = await Promise.all([
            axios.get(`${BASE_URL}/Students/${userDetails?._id}`), // Use userDetails?._id
            axios.get(`${BASE_URL}/SclassList/${userDetails?._id}`), // Use userDetails?._id
            axios.get(`${BASE_URL}/Teachers/${userDetails?._id}`), // Use userDetails?._id
          ]);

          setDashboardSummary({
            totalStudents: studentsRes.data.length,
            totalClasses: classesRes.data.length,
            totalTeachers: teachersRes.data.length,
          });
        }


        // Fetch notices
        const noticesRes = await axios.get(`${BASE_URL}/NoticeList/${userDetails?.school?._id || userDetails?._id}`); // Use userDetails?._id
        setRecentNotices(noticesRes.data);

      } catch (err: any) {
        console.error('Error fetching admin home data:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch data from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching data.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userDetails?._id]); // Re-run effect if userDetails?._id changes

  const formatDate = (dateString: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    } catch (e) {
      console.error("Error formatting date:", e);
      return dateString;
    }
  };

  const handleDeleteNotice = (noticeId: string) => {
    Alert.alert(
      'Confirm Deletion',
      'Are you sure you want to delete this notice?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => { // Made onPress async
            if (!userDetails?._id) {
              Alert.alert('Error', 'Admin ID not available for deletion.');
              return;
            }
            console.log(`Deleting notice with ID: ${noticeId}`);
            try {
              // Assuming your delete API is something like:
              await axios.delete(`${BASE_URL}/DeleteNotice/${noticeId}/${userDetails?._id}`); // Use userDetails?._id
              Alert.alert('Success', 'Notice deleted successfully!');
              // Re-fetch notices after successful deletion
              // This will trigger the useEffect again if userDetails?._id is stable
              // or you can manually update the state:
              setRecentNotices(prevNotices => prevNotices.filter(notice => notice._id !== noticeId));
            } catch (err: any) {
              console.error('Error deleting notice:', err);
              if (err.response) {
                Alert.alert('Deletion Failed', err.response.data.message || 'Failed to delete notice.');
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

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#9B1B4B" />
        <Text style={styles.loadingText}>Loading dashboard data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => { /* Implement retry logic, e.g., call fetchData() again */ }}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Summary Cards Container */}
      {userDetails?.role !== "Student" ? <View style={styles.summaryCardsContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryCardValue}>{dashboardSummary.totalStudents || 0}</Text>
          <Text style={styles.summaryCardTitle}>Students</Text>
        </View>
        <View style={[styles.summaryCard, { flex: 1, minWidth: 140 }]}>
          <Text style={styles.summaryCardTitle}>Employee</Text>
          <Text style={styles.summaryCardValue}>{dashboardSummary.totalTeachers || 0}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryCardValue}>{dashboardSummary.totalClasses || 0}</Text>
          <Text style={styles.summaryCardTitle}>Classes</Text>
        </View>
      </View> : null}

      {userDetails?.role !== "Student" ? (
        <FeatureCatalog groups={ADMIN_FEATURE_GROUPS} onNavigate={(path) => router.push(path as any)} />
      ) : null}

      {/* Notices Section */}
      <Text style={styles.sectionTitle}>Notices</Text>
      {userDetails?.role !== "Student" ? <TouchableOpacity style={styles.addStudentsButton} onPress={() => router.push("/admin/pages/add-notice")}>
        <MaterialIcons name="add" size={20} color="#fff" />
        <Text style={styles.addStudentsButtonText}>ADD NOTICE</Text>
      </TouchableOpacity> : null}

      {/* Notices Card */}
      <View style={styles.noticesCard}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.tableHeaderCell, { flex: 1.5 }]}>
            <Text style={styles.tableHeaderText}>Title</Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 2 }]}>
            <Text style={styles.tableHeaderText}>Details</Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 1.5 }]}>
            <Text style={styles.tableHeaderText}>Date</Text>
          </View>
          {/* <View style={[styles.tableHeaderCell, { flex: 0.8 }]}>
            <Text style={styles.tableHeaderText}>Actions</Text>
          </View> */}
        </View>

        {/* Table Rows */}
        {recentNotices.length > 0 ? (
          recentNotices.map((item, index) => (
            <View
              key={item._id || index}
              style={[
                styles.tableRow,
                index % 2 === 0 ? styles.evenRow : styles.oddRow,
              ]}
            >
              <Text style={[styles.tableCell, { flex: 1.5 }]}>{item.title}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{item.details}</Text>
              <Text style={[styles.tableCell, { flex: 1.5 }]}>{formatDate(item.date)}</Text>
              {/* <View style={[styles.tableCell, { flex: 0.8, alignItems: 'center' }]}>
                <TouchableOpacity onPress={() => handleDeleteNotice(item._id)}>
                  <MaterialIcons name="delete" size={24} color="#d9534f" />
                </TouchableOpacity>
              </View> */}
            </View>
          ))
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No notices available.</Text>
          </View>
        )}

        {/* Pagination Placeholder */}
        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page: 5</Text>
          <Text style={styles.paginationText}>1-{recentNotices.length} of {recentNotices.length}</Text>
          <View style={styles.paginationArrows}>
            <MaterialIcons name="chevron-left" size={24} color="#555" />
            <MaterialIcons name="chevron-right" size={24} color="#555" />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  addStudentsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#9B1B4B',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
  },
  addStudentsButtonText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 5,
    fontWeight: 'bold',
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
    backgroundColor: '#FFFFFF',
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
    backgroundColor: '#9B1B4B',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  summaryCardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  summaryCard: {
    width: cardWidth,
    backgroundColor: '#9B1B4B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 88,
    flexGrow: 1,
    marginRight: 8,
  },
  summaryCardImage: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  summaryCardTitle: {
    fontSize: 12,
    color: '#fff',
    marginBottom: 5,
    textAlign: 'center',
    fontWeight: '600',
  },
  summaryCardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  noticesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#9B1B4B',
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  tableHeaderCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableHeaderText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  evenRow: {
    backgroundColor: '#FFFFFF',
  },
  oddRow: {
    backgroundColor: '#F9F9F9',
  },
  tableCell: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  noDataContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  paginationText: {
    fontSize: 14,
    color: '#555',
    marginRight: 15,
  },
  paginationArrows: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default AdminHome;