import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons'; // Example icon library
import { useLocalSearchParams } from 'expo-router'; // Import useLocalSearchParams

const { width } = Dimensions.get('window');

// Define a type for teacher details
type TeacherDetailsItem = {
  id: string;
  name: string;
  className: string;
  subject: string;
  sessions: number;
};

const TeacherDetails = () => {
  const { teacherId } = useLocalSearchParams(); // Get teacherId from route parameters

  // State to hold teacher details - replace with actual data fetching logic
  const [teacherDetails, setTeacherDetails] = useState<TeacherDetailsItem | null>(null);

  useEffect(() => {
    console.log(`Fetching details for Teacher ID: ${teacherId}`);
    // Fetch teacher details based on teacherId
    // Placeholder data:
    const fetchedDetails: TeacherDetailsItem = {
      id: teacherId as string,
      name: 'teacher', // Example data
      className: 'Class A', // Example data
      subject: 'sub', // Example data
      sessions: 2, // Example data
    };
    setTeacherDetails(fetchedDetails);
  }, [teacherId]);

  if (!teacherDetails) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading teacher details...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Card */}
      <View style={styles.card}>
        {/* Title Section */}
        <View style={styles.titleContainer}>
          {/* Using a teacher emoji or icon */}
          <FontAwesome5 name="chalkboard-teacher" size={24} color="#333" style={styles.titleIcon} />
          <Text style={styles.title}>Teacher Details</Text>
        </View>

        {/* Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <FontAwesome5 name="user-alt" size={20} color="#555" style={styles.detailIcon} /> {/* User icon */}
            <Text style={styles.detailText}>Name: <Text style={styles.detailValue}>{teacherDetails.name}</Text></Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="school" size={20} color="#4F86F7" style={styles.detailIcon} /> {/* School icon */}
            <Text style={styles.detailText}>Class: <Text style={styles.detailValue}>{teacherDetails.className}</Text></Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="book" size={20} color="#5cb85c" style={styles.detailIcon} /> {/* Book icon */}
            <Text style={styles.detailText}>Subject: <Text style={styles.detailValue}>{teacherDetails.subject}</Text></Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="access-time" size={20} color="#f0ad4e" style={styles.detailIcon} /> {/* Clock icon */}
            <Text style={styles.detailText}>Sessions: <Text style={styles.detailValue}>{teacherDetails.sessions}</Text></Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, // Allow content to grow
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
    alignItems: 'center', // Center content horizontally
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  card: {
    width: '100%', // Take full width
    maxWidth: 600, // Optional: Limit max width for larger screens
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    padding: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 15,
  },
  titleIcon: {
    marginRight: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  detailsContainer: {
    // Container for the detail rows
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15, // Space between detail rows
  },
  detailIcon: {
    marginRight: 15, // Space between icon and text
    width: 20, // Fixed width for icons
    textAlign: 'center',
  },
  detailText: {
    fontSize: 16,
    color: '#333',
  },
  detailValue: {
    fontWeight: 'bold',
  },
});

export default TeacherDetails;