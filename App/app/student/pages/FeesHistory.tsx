import React, { useState, useEffect } from 'react'; // Import useState and useEffect
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native'; // Import ActivityIndicator and Alert
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import axios from 'axios'; // Import axios
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

// Define types for the API response data
type FeeEntry = {
  _id: string;
  student: {
    _id: string;
    name: string;
  };
  school: {
    _id: string;
    schoolName: string;
  };
  class: {
    _id: string;
    sclassName: string;
  };
  amount: number;
  paymentMethod: string;
  date: string; // ISO date string
  remarks: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

const FeesHistory = () => {
  const { userDetails } = useAuth(); // Get userDetails from AuthContext
  const [feesHistoryData, setFeesHistoryData] = useState<FeeEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeesHistory = async () => {
      if (!userDetails?._id) {
        setError('Student ID not available.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const studentId = userDetails._id;
        const response = await axios.get<FeeEntry[]>(`${BASE_URL}/feesList/${studentId}`);
        setFeesHistoryData(response.data);
      } catch (err: any) {
        console.error('Error fetching fees history:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch fees history from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching fees history.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFeesHistory();
  }, [userDetails?._id]); // Re-fetch when student ID changes

  // Function to format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { // 'en-GB' for DD/MM/YYYY format
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading fees history...</Text>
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
      {/* Main Title */}
      <View style={styles.mainTitleContainer}>
        <FontAwesome5 name="money-bill-wave" size={24} color="#333" /> {/* Money icon */}
        <Text style={styles.mainTitle}>Fees Payment History</Text>
      </View>

      {/* Fees History Entries */}
      {feesHistoryData.length > 0 ? (
        feesHistoryData.map((entry) => (
          <View key={entry._id} style={styles.historyCard}>
            <View style={styles.historyItem}>
              <MaterialIcons name="date-range" size={18} color="#555" /> {/* Calendar icon */}
              <Text style={styles.historyLabel}>Date:</Text>
              <Text style={styles.historyValue}>{formatDate(entry.date)}</Text>
            </View>
            <View style={styles.historyItem}>
              <FontAwesome5 name="money-bill-wave" size={18} color="#555" /> {/* Money icon */}
              <Text style={styles.historyLabel}>Amount Paid:</Text>
              <Text style={styles.historyValue}>₹{entry.amount}</Text>
            </View>
            <View style={styles.historyItem}>
              <MaterialIcons name="payment" size={18} color="#555" /> {/* Payment method icon */}
              <Text style={styles.historyLabel}>Method:</Text>
              <Text style={styles.historyValue}>{entry.paymentMethod}</Text>
            </View>
            {entry.remarks && ( // Only show remarks if available
              <View style={styles.historyItem}>
                <MaterialIcons name="edit" size={18} color="#555" /> {/* Edit/Remarks icon */}
                <Text style={styles.historyLabel}>Remarks:</Text>
                <Text style={styles.historyValue}>{entry.remarks}</Text>
              </View>
            )}
            <View style={styles.historyItem}>
              <MaterialIcons name="check-circle" size={18} color="#555" /> {/* Status icon */}
              <Text style={styles.historyLabel}>Status:</Text>
              <Text style={styles.historyValue}>Paid</Text> {/* Assuming all entries in this list are 'Paid' */}
            </View>
          </View>
        ))
      ) : (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No fees payment history found.</Text>
        </View>
      )}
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
  mainTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center the title
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10, // Slightly larger border radius
    padding: 15, // Padding inside the card
    marginBottom: 15, // Space between cards
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6, // Slightly larger shadow radius
    elevation: 4, // Increased elevation for Android shadow
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8, // Space between items within a card
  },
  historyLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#555',
    marginLeft: 8, // Space between icon and label
    marginRight: 5, // Space between label and value
  },
  historyValue: {
    fontSize: 15,
    color: '#333',
    flexShrink: 1, // Allow text to wrap
  },
  noDataContainer: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
  },
});

export default FeesHistory;