import React, { useState } from 'react';
import { Alert } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import InstikitLogin from '@/components/InstikitLogin';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

const StudentLoginPage: React.FC = () => {
  const { login } = useAuth();
  const [rollNumber, setRollNumber] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setError(null);
    if (rollNumber.trim() === '' || name.trim() === '' || password.trim() === '') {
      setError('Please enter your Roll Number, Name, and Password.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${BASE_URL}/StudentLogin`, {
        rollNum: String(rollNumber),
        studentName: name,
        password: password,
      }, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.data._id && response.data.role) {
        Alert.alert('Login Success', 'Welcome Student!');
        await login(String(response.data._id), response.data.role, response?.data);
      } else {
        setError(response.data.message || 'Login failed. Please check your credentials.');
      }
    } catch (err: any) {
      if (err.response) {
        setError(err.response.data.message || 'Server error. Please try again.');
      } else if (err.request) {
        setError('No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <InstikitLogin
      error={error}
      loading={loading}
      onSubmit={handleLogin}
      fields={[
        { key: "roll", label: "Roll Number", placeholder: "Roll Number", value: rollNumber, onChange: setRollNumber, keyboardType: "numeric", icon: "id-card-outline" },
        { key: "name", label: "Name", placeholder: "Name", value: name, onChange: setName, icon: "person-outline" },
        { key: "password", label: "Password", placeholder: "Password", value: password, onChange: setPassword, secure: true, icon: "lock-closed-outline" },
      ]}
    />
  );
};

export default StudentLoginPage;
