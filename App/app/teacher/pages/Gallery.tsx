import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Example icon library
import AdminGallery from '@/app/admin/pages/AdminGallery';

const { width } = Dimensions.get('window');
const itemSize = width / 3 - 20; // Calculate item size for a 3-column grid with padding

const Gallery = () => {
  return (
    <AdminGallery />
  );
};

export default Gallery;