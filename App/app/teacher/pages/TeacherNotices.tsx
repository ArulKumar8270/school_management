import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons'; // Example icon library

const TeacherNotices = () => {
  // Placeholder data for notices - replace with actual data fetching logic
  const noticesData = [
    { id: '1', title: 'test', details: 'stes', date: '2025-06-12T00:00:00.000Z' },
    // Add more notices as needed
  ];

  // Function to format the date (optional, depending on desired display)
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleDeleteNotice = (noticeId: string) => {
    Alert.alert(
      'Confirm Deletion',
      'Are you sure you want to delete this notice?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        }
      ],
      { cancelable: true }
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Main Title */}
      <View style={styles.mainTitleContainer}>
        <Ionicons name="notifications-outline" size={24} color="#333" /> {/* Notification icon */}
        <Text style={styles.mainTitle}>Notices</Text>
      </View>

      {/* Notices Card */}
      <View style={styles.card}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.tableHeaderCell, { flex: 1.5 }]}> {/* Title takes more space */}
             <Text style={styles.tableHeaderText}>Title</Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 2 }]}> {/* Details takes more space */}
             <Text style={styles.tableHeaderText}>Details</Text>
          </View>
           <View style={[styles.tableHeaderCell, { flex: 1.5 }]}> {/* Date takes more space */}
             <Text style={styles.tableHeaderText}>Date</Text>
          </View>
        </View>

        {/* Table Rows */}
        {noticesData.map((item, index) => (
          <View
            key={item.id} // Use item.id as key if available
            style={[
              styles.tableRow,
              index % 2 === 0 ? styles.evenRow : styles.oddRow, // Alternate row colors
            ]}
          >
            <Text style={[styles.tableCell, { flex: 1.5 }]}>{item.title}</Text>
            <Text style={[styles.tableCell, { flex: 2 }]}>{item.details}</Text>
            <Text style={[styles.tableCell, { flex: 1.5 }]}>{formatDate(item.date)}</Text> {/* Format date */}
            
          </View>
        ))}

        {/* Pagination Placeholder */}
        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page: 5</Text>
          <Text style={styles.paginationText}>1-1 of {noticesData.length}</Text>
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
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10, // Slightly larger border radius
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6, // Slightly larger shadow radius
    elevation: 4, // Increased elevation for Android shadow
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7', // Blue header background
    paddingVertical: 12, // Increased vertical padding
    paddingHorizontal: 15,
  },
   tableHeaderCell: {
    flex: 1, // Distribute space
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center header text
  },
  tableHeaderText: {
    color: '#fff', // White text for header
    fontWeight: 'bold',
    fontSize: 13, // Slightly larger font size
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 15, // Increased vertical padding
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee', // Light grey border between rows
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
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end', // Align to the right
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

export default TeacherNotices;