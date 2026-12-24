import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext'; // Import useAuth
import axios from 'axios';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

type UserDetails = {
  _id: string;
  name: string;
  email: string;
  school: {
    _id: string;
    schoolName: string;
  };
  // Add other properties if available in your userDetails object
};

const ProfilePage = () => {
  const { userDetails } = useAuth(); // Get userDetails and userDetails?._id from AuthContext
  const [profileData, setProfileData] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (userDetails) {
        // If userDetails are already available in context, use them directly
        setProfileData(userDetails as UserDetails);
        setLoading(false);
      } else if (userDetails?._id) {
        // If userDetails are not in context but userDetails?._id is, fetch them
        setLoading(true);
        setError(null);
        try {
          // Assuming an API endpoint to get user details by ID
          // Adjust this endpoint if your API is different
          const response = await axios.get(`${BASE_URL}/admin/${userDetails?._id}`);
          setProfileData(response.data);
        } catch (err: any) {
          console.error('Error fetching profile data:', err);
          setError('Failed to load profile data.');
        } finally {
          setLoading(false);
        }
      } else {
        setError('User not logged in or ID not available.');
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [userDetails, userDetails?._id]); // Re-run when userDetails or userDetails?._id changes

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading profile...</Text>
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

  if (!profileData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No profile data available.</Text>
      </View>
    );
  }

  const getInitial = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : '';
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{getInitial(profileData.name)}</Text>
        </View>
        <Text style={styles.name}>{profileData.name}</Text>
        <Text style={styles.detail}>Email: {profileData.email}</Text>
        <Text style={styles.detail}>School: {profileData.school?.schoolName || 'N/A'}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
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
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    maxWidth: 350,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#B0B0B0', // Grey color from image
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  detail: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
});

export default ProfilePage;