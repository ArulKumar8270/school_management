import React, { useState, useEffect } from 'react'; // Import useState and useEffect
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native'; // Import ActivityIndicator and Alert
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import axios from 'axios'; // Import axios
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

// Define types for the API response data
type ExamResultItem = {
  subName: {
    _id: string;
    subName: string;
  };
  marksObtained: number;
  _id: string;
};

type StudentDetailsResponse = {
  _id: string;
  name: string;
  rollNum: number;
  sclassName: {
    _id: string;
    sclassName: string;
  };
  school: {
    _id: string;
    schoolName: string;
  };
  role: string;
  attendance: any[]; // You might want to define a more specific type for attendance
  examResult: ExamResultItem[];
  __v: number;
};

const SubjectMarks = () => {
  const { userDetails } = useAuth(); // Get userDetails from AuthContext
  const [subjectMarksData, setSubjectMarksData] = useState<ExamResultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubjectMarks = async () => {
      if (!userDetails?._id) {
        setError('Student ID not available.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const studentId = userDetails._id;
        const response = await axios.get<StudentDetailsResponse>(`${BASE_URL}/Student/${studentId}`);
        setSubjectMarksData(response.data.examResult);
      } catch (err: any) {
        console.error('Error fetching subject marks:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch subject marks from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching subject marks.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSubjectMarks();
  }, [userDetails?._id]); // Re-fetch when student ID changes

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading marks...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        {/* Card Title */}
        <View style={styles.cardTitleContainer}>
          <FontAwesome5 name="chart-bar" size={20} color="#555" /> {/* Chart icon */}
          <Text style={styles.cardTitle}>Subject Marks</Text>
        </View>

        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={styles.tableHeaderCell}>
             <MaterialIcons name="book" size={18} color="#fff" /> {/* Book icon */}
             <Text style={styles.tableHeaderText}>Subject</Text>
          </View>
          <View style={styles.tableHeaderCell}>
             <FontAwesome5 name="chart-bar" size={16} color="#fff" /> {/* Chart icon */}
             <Text style={styles.tableHeaderText}>Marks</Text>
          </View>
        </View>

        {/* Table Rows */}
        {subjectMarksData.length > 0 ? (
          subjectMarksData.map((item, index) => (
            <View
              key={item._id || index} // Use item._id as key if available, fallback to index
              style={[
                styles.tableRow,
                index % 2 === 0 ? styles.evenRow : styles.oddRow, // Alternate row colors
              ]}
            >
              <Text style={styles.tableCell}>{item.subName.subName}</Text>
              <Text style={styles.tableCell}>{item.marksObtained}</Text>
            </View>
          ))
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No subject marks found.</Text>
          </View>
        )}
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7', // Blue header background
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderTopLeftRadius: 8, // Match card border radius
    borderTopRightRadius: 8,
    marginBottom: 0, // No space between header and first row
  },
   tableHeaderCell: {
    flex: 1, // Distribute space evenly
    flexDirection: 'row',
    alignItems: 'center',
  },
  tableHeaderText: {
    color: '#fff', // White text for header
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 5, // Space between icon and text
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee', // Light grey border between rows
  },
  evenRow: {
    backgroundColor: '#FFFFFF', // White background for even rows
  },
  oddRow: {
    backgroundColor: '#F9F9F9', // Slightly grey background for odd rows
  },
  tableCell: {
    flex: 1, // Distribute space evenly
    fontSize: 15,
    color: '#333',
  },
  noDataContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
  },
});

export default SubjectMarks;