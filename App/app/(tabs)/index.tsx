import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { INSTIKIT } from '@/constants/instikit';

export default function HomeScreen() {
  const { userDetails } = useAuth();
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionPress = (option: string) => {
    setSelectedOption(option);
    if(!userDetails) router.replace('/(tabs)');
    if (option === 'admin') {
      navigation.navigate('login/admin' as never);
    } else if (option === 'student') {
      navigation.navigate('login/student' as never);
    } else if (option === 'teacher') {
      navigation.navigate('login/teacher' as never);
    } else if (option === 'parent') {
      navigation.navigate('login/parent' as never);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.logo}>
        <ThemedText style={styles.logoText}>S</ThemedText>
      </View>
      <ThemedText type="title" style={styles.headerText}>
        Welcome Back 👋
      </ThemedText>
      <ThemedText style={styles.subHeader}>Choose your role to continue</ThemedText>
      <View style={styles.optionsContainer}>
        {userDetails?.role === "Admin" || userDetails?.role === "SuperAdmin" || !userDetails ? <TouchableOpacity onPress={() => handleOptionPress('admin')} style={styles.optionCard}>
          <View style={styles.iconContainer}>
            <Ionicons name="person" size={40} color={INSTIKIT.maroon} />
          </View>
          <ThemedText type='defaultSemiBold' style={styles.optionTitle}>Admin</ThemedText>
          <ThemedText style={styles.optionDescription}>
            Manage app data & control settings.
          </ThemedText>
        </TouchableOpacity> : null
        }
        {userDetails?.role === "Student" || !userDetails ? <TouchableOpacity onPress={() => handleOptionPress('student')} style={styles.optionCard}>
          <View style={styles.iconContainer}>
            <FontAwesome5 name="graduation-cap" size={36} color={INSTIKIT.maroon} />
          </View>
          <ThemedText type='defaultSemiBold' style={styles.optionTitle}>Student</ThemedText>
          <ThemedText style={styles.optionDescription}>
            Explore courses & assignments.
          </ThemedText>
        </TouchableOpacity> : null}

        {userDetails?.role === "Teacher" || !userDetails ? <TouchableOpacity onPress={() => handleOptionPress('teacher')} style={styles.optionCard}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name="account-group" size={40} color={INSTIKIT.maroon} />
          </View>
          <ThemedText type='defaultSemiBold' style={styles.optionTitle}>Teacher</ThemedText>
          <ThemedText style={styles.optionDescription}>
            Create courses & track progress.
          </ThemedText>
        </TouchableOpacity> : null}

        {userDetails?.role === "Parent" || !userDetails ? <TouchableOpacity onPress={() => handleOptionPress('parent')} style={styles.optionCard}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name="account-child" size={40} color={INSTIKIT.maroon} />
          </View>
          <ThemedText type='defaultSemiBold' style={styles.optionTitle}>Parent</ThemedText>
          <ThemedText style={styles.optionDescription}>
            Follow attendance, fees, homework, and school updates.
          </ThemedText>
        </TouchableOpacity> : null}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#9B1B4B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoText: { color: '#fff', fontWeight: '800', fontSize: 26 },
  headerText: {
    fontSize: 28,
    marginBottom: 6,
    textAlign: 'center',
    color: '#111',
    fontWeight: '800',
  },
  subHeader: { color: '#8A8A8A', marginBottom: 28 },
  optionsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 16,
  },
  optionCard: {
    width: 160,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    gap: 8,
    borderWidth: 1,
    borderColor: '#F1F1F1',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    backgroundColor: 'rgba(155, 27, 75, 0.08)',
    borderRadius: 50,
    padding: 14,
  },
  optionTitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#1A1A1A',
    fontWeight: '700',
  },
  optionDescription: {
    textAlign: 'center',
    color: '#8A8A8A',
    fontSize: 13,
    lineHeight: 18,
  },
});
