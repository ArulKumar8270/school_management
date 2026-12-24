
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const StudentLoginPage: React.FC = () => {
  const [rollNumber, setRollNumber] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();

  const handleLogin = () => {
        // Simulate a successful login by navigating to the home screen
        navigation.navigate('home');
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginBox}>
        <Text style={styles.title}>Student Login</Text>
        <Text style={styles.welcomeText}>Welcome back! Please enter your details.</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your Roll Number *"
          value={rollNumber}
          onChangeText={setRollNumber}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your Name *"
          value={name}
          onChangeText={setName}
        />
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Password *"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
          />         
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}
        >
          
          <Text style={styles.loginButtonText}>LOGIN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.guestLoginButton}>
          <Text style={styles.guestLoginButtonText}>LOGIN AS GUEST</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0', // Example background color
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginBox: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    maxWidth: 400,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    width: '100%',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
  },
  passwordInput: {
    height: 40,
     width: '90%',
      paddingHorizontal: 10,   
  },
  loginButton: {
    backgroundColor: 'purple', // Example button color
    padding: 10,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',
  },
  loginButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  guestLoginButton: {
    marginTop: 10,
  },
  guestLoginButtonText: {
    color: 'blue', // Example link color
  },
});

export default StudentLoginPage;