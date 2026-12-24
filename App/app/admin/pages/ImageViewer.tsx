import React from 'react';
import { View, Image, StyleSheet, Dimensions, TouchableOpacity, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const ImageViewer = () => {
  const router = useRouter();
  const { imageUrl, title } = useLocalSearchParams(); // Expecting a single imageUrl and optional title

  if (!imageUrl) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Image URL not provided.</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButtonAbsolute} onPress={() => router.back()}>
        <MaterialIcons name="arrow-back" size={30} color="#fff" />
      </TouchableOpacity>
      {title && <Text style={styles.imageTitle}>{title}</Text>}
      <Image
        source={{ uri: imageUrl as string }}
        style={styles.fullImage}
        resizeMode="contain" // Use 'contain' to ensure the whole image is visible
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Black background for image viewer
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonAbsolute: {
    position: 'absolute',
    top: 40, // Adjust as needed for safe area
    left: 20,
    zIndex: 1,
    padding: 10,
  },
  imageTitle: {
    position: 'absolute',
    top: 40, // Adjust as needed for safe area
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    width: '80%',
    zIndex: 1,
  },
  fullImage: {
    width: width,
    height: height,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  errorText: {
    fontSize: 18,
    color: '#E74C3C',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#4F86F7',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ImageViewer;