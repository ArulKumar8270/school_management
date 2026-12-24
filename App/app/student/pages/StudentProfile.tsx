import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'; // Example icon library
import { useAuth } from '@/context/AuthContext';

const StudentProfile = () => {
  const { userDetails } = useAuth(); // Get userDetails from AuthContext
  const studentData = {
    name: userDetails?.name,
    rollNo: userDetails?.rollNum,
    class: userDetails?.sclassName?.sclassName,
    school: userDetails?.school?.schoolName,
    dateOfBirth: 'January 1, 2000',
    gender: 'Male',
    email: 'john.doe@example.com',
    phone: '(123) 456-7890',
    address: '123 Main Street, City,\nCountry', // Use \n for new line in address
    emergencyContact: '(987) 654-3210',
    avatarUrl: null, // Placeholder avatar URL
  };

  return (
    <ScrollView style={styles.container}>
      {/* Top Profile Card */}
      <View style={styles.profileCard}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          {studentData.avatarUrl ? (
            <Image source={{ uri: studentData.avatarUrl }} style={styles.avatar} />
          ) : (
            // Fallback to initials if no avatar URL
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarPlaceholderText}>
                {studentData.name ? studentData.name.charAt(0).toUpperCase() : 'A'}
              </Text>
            </View>
          )}
        </View>

        {/* Basic Info */}
        <Text style={styles.name}>{studentData.name}</Text>
        <Text style={styles.basicInfo}>Roll No: {studentData.rollNo}</Text>
        <Text style={styles.basicInfo}>Class: <Text style={styles.boldInfo}>{studentData.class}</Text></Text>
        <Text style={styles.basicInfo}>School: <Text style={styles.boldInfo}>{studentData.school}</Text></Text>
      </View>

      {/* Personal Information Card */}
      {/* <View style={styles.personalInfoCard}>
        <View style={styles.sectionTitleContainer}>
           <MaterialIcons name="description" size={20} color="#555" /> 
           <Text style={styles.sectionTitle}>Personal Information</Text>
        </View>

        <View style={styles.infoItem}>
          <MaterialIcons name="date-range" size={18} color="#555" /> 
          <Text style={styles.infoLabel}>Date of Birth:</Text>
          <Text style={styles.infoValue}>{studentData.dateOfBirth}</Text>
        </View>

        <View style={styles.infoItem}>
          <Ionicons name="person-outline" size={18} color="#555" /> 
          <Text style={styles.infoLabel}>Gender:</Text>
          <Text style={styles.infoValue}>{studentData.gender}</Text>
        </View>

        <View style={styles.infoItem}>
          <MaterialIcons name="email" size={18} color="#555" /> 
          <Text style={styles.infoLabel}>Email:</Text>
          <Text style={styles.infoValue}>{studentData.email}</Text>
        </View>

        <View style={styles.infoItem}>
          <MaterialIcons name="phone" size={18} color="#555" /> 
          <Text style={styles.infoLabel}>Phone:</Text>
          <Text style={styles.infoValue}>{studentData.phone}</Text>
        </View>

        <View style={styles.infoItem}>
          <MaterialIcons name="home" size={18} color="#555" /> 
          <Text style={styles.infoLabel}>Address:</Text>
          <Text style={styles.infoValue}>{studentData.address}</Text>
        </View>

        <View style={styles.infoItem}>
          <MaterialCommunityIcons name="alert-octagon-outline" size={18} color="#d9534f" /> 
          <Text style={[styles.infoLabel, { color: '#d9534f' }]}>Emergency Contact:</Text> 
          <Text style={styles.infoValue}>{studentData.emergencyContact}</Text>
        </View>
      </View> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center', // Center content horizontally
    marginBottom: 15, // Space below the card
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40, // Make it round
    backgroundColor: '#4F86F7', // Blue background for placeholder
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden', // Hide overflow for rounded image
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholderText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  basicInfo: {
    fontSize: 16,
    color: '#555',
    marginBottom: 3,
  },
  boldInfo: {
    fontWeight: 'bold',
  },
  personalInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start', // Align items to the top for multiline address
    marginBottom: 12, // Space between info items
  },
  infoLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#555',
    marginLeft: 8, // Space between icon and label
    marginRight: 5, // Space between label and value
    flexShrink: 0, // Prevent label from shrinking
  },
  infoValue: {
    fontSize: 15,
    color: '#333',
    flexShrink: 1, // Allow value to wrap
  },
});

export default StudentProfile;