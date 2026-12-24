import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Example icon library
import { useAuth } from '@/context/AuthContext';

const TeacherProfile = () => {
  const { userDetails } = useAuth();

  const primaryClass = userDetails?.teachSclass;
  const extraClasses = Array.isArray(userDetails?.teachSclasses) ? userDetails.teachSclasses : [];
  const allClasses = primaryClass
    ? [primaryClass, ...extraClasses.filter((c: any) => c && (c._id || c) !== (primaryClass._id || primaryClass))]
    : extraClasses;
  const classesDisplay = allClasses.length
    ? allClasses.map((c: any) => (c && (typeof c === 'object' && c.sclassName ? c.sclassName : c))).filter(Boolean).join(', ')
    : '—';

  const teacherData = {
    name: userDetails?.name,
    email: userDetails?.email,
    classes: classesDisplay,
    subject: userDetails?.teachSubject?.subName,
    sessions: userDetails?.teachSubject?.sessions,
    school: userDetails?.school?.schoolName,
    avatarUrl: '',
  };

  return (
    <ScrollView style={styles.container}>
      {/* Teacher Profile Card */}
      <View style={styles.profileCard}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          {teacherData.avatarUrl ? (
            <Image source={{ uri: teacherData.avatarUrl }} style={styles.avatar} />
          ) : (
            // Fallback to initial if no avatar URL
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarPlaceholderText}>
                {teacherData.name ? teacherData.name.charAt(0).toUpperCase() : 'T'}
              </Text>
            </View>
          )}
        </View>

        {/* Basic Info */}
        <Text style={styles.name}>{teacherData.name}</Text>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Email:</Text>
          <Text style={styles.infoValue}>{teacherData.email}</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Classes:</Text>
          <Text style={styles.infoValue}>{teacherData.classes}</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Subject:</Text>
          <Text style={styles.infoValue}>{teacherData.subject ?? '—'}</Text>
        </View>

        {teacherData.sessions != null && (
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Sessions:</Text>
            <Text style={styles.infoValue}>{teacherData.sessions}</Text>
          </View>
        )}

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>School:</Text>
          <Text style={styles.infoValue}>{teacherData.school ?? '—'}</Text>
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
    marginBottom: 15, // Space below the name
  },
  infoItem: {
    flexDirection: 'row',
    marginBottom: 8, // Space between info items
    alignSelf: 'stretch', // Make items take full width
    justifyContent: 'center', // Center the label/value pair
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginRight: 5, // Space between label and value
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
  },
});

export default TeacherProfile;