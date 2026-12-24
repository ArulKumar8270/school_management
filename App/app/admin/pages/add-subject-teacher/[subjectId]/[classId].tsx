import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons'; // Example icon library
import { useLocalSearchParams, useRouter } from 'expo-router'; // Import useLocalSearchParams and useRouter
import { LinearGradient } from 'expo-linear-gradient'; // Import LinearGradient

const { width } = Dimensions.get('window');

const AddSubjectTeacher = () => {
  // Get subjectId and classId from route parameters
  const { subjectId, classId } = useLocalSearchParams();
  const router = useRouter();

  // State for input fields
  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [password, setPassword] = useState('');

  // Placeholder state for displaying Subject and Class names
  // In a real app, you would fetch these names based on subjectId and classId
  const [subjectName, setSubjectName] = useState('Loading...');
  const [className, setClassName] = useState('Loading...');

  useEffect(() => {
    console.log(`Adding teacher for Subject ID: ${subjectId}, Class ID: ${classId}`);
    // In a real application, fetch subject and class names based on IDs
    // For now, using placeholder names based on the image
    setSubjectName('sub 2'); // Replace with fetched data
    setClassName('Class A'); // Replace with fetched data
  }, [subjectId, classId]);

  const handleRegisterTeacher = () => {
    // Basic validation
    if (teacherName.trim() === '' || teacherEmail.trim() === '' || password.trim() === '') {
      Alert.alert('Validation Error', 'All fields are required.');
      return;
    }

    // Add your teacher registration and assignment logic here
    console.log('Registering Teacher:', {
      name: teacherName,
      email: teacherEmail,
      password: password,
      subjectId: subjectId,
      classId: classId,
    });

    // Example: Call an API to register the teacher and assign them
    // api.registerTeacherAndAssign({ name: teacherName, email: teacherEmail, password: password, subjectId: subjectId, classId: classId })
    //   .then(response => {
    //     Alert.alert('Success', 'Teacher registered and assigned successfully!');
    //     router.back(); // Navigate back after successful registration
    //   })
    //   .catch(error => {
    //     Alert.alert('Error', 'Failed to register teacher.');
    //     console.error(error);
    //   });

    // For now, just show a success alert and clear fields
    Alert.alert('Success', 'Teacher registration logic would go here.');
    setTeacherName('');
    setTeacherEmail('');
    setPassword('');
  };

  return (
    <KeyboardAvoidingView // Use KeyboardAvoidingView to prevent keyboard from covering inputs
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Card */}
        <View style={styles.card}>
          {/* Title Section */}
          <View style={styles.titleContainer}>
            <MaterialIcons name="person-add" size={24} color="#333" style={styles.titleIcon} /> {/* Add person icon */}
            <Text style={styles.title}>Add Teacher</Text>
          </View>

          {/* Description */}
          <Text style={styles.description}>Assign a teacher to the subject and class.</Text>

          {/* Subject and Class Display */}
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>Subject: <Text style={styles.infoValue}>{subjectName}</Text></Text>
            <Text style={styles.infoText}>Class: <Text style={styles.infoValue}>{className}</Text></Text>
          </View>

          {/* Input Fields */}
          <TextInput
            style={styles.input}
            placeholder="Teacher's Name *"
            value={teacherName}
            onChangeText={setTeacherName}
          />
          <TextInput
            style={styles.input}
            placeholder="Teacher's Email *"
            value={teacherEmail}
            onChangeText={setTeacherEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password *"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Register Button */}
          <TouchableOpacity style={styles.registerButton} onPress={handleRegisterTeacher}>
            <LinearGradient
              colors={['#4F86F7', '#5cb85c']} // Blue to Green gradient
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.gradientButton}
            >
              <Text style={styles.registerButtonText}>REGISTER</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, // Allow content to grow
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
    alignItems: 'center', // Center content horizontally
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
    alignItems: 'center', // Center content inside card
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleIcon: {
    marginRight: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoContainer: {
    width: '100%',
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  infoValue: {
    fontWeight: 'bold',
  },
  input: {
    width: '100%', // Take full width of the card
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15, // Space between inputs
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#ddd', // Light border
  },
  registerButton: {
    width: '100%', // Take full width of the card
    borderRadius: 8,
    overflow: 'hidden', // Clip gradient to border radius
    marginTop: 10, // Space above the button
  },
  gradientButton: {
    padding: 15,
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#fff', // White text
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddSubjectTeacher;