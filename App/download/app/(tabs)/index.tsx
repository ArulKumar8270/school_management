import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Ionicons,MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {

  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionPress = (option: string) => {
    setSelectedOption(option);
    if (option === 'admin') {
      navigation.navigate('login/admin');
    } else if (option === 'student') {
      navigation.navigate('login/student');
    } else if (option === 'teacher') {
      navigation.navigate('login/teacher');
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.headerText}>
        Welcome!
      </ThemedText>
      <View style={styles.optionsContainer}>
        <TouchableOpacity onPress={() => handleOptionPress('admin')} style={styles.optionCard}>
          <View style={styles.iconContainer}>
             <Ionicons name="person" size={40} color="#0066CC" />
          </View>
          <ThemedText type='defaultSemiBold' style={styles.optionTitle}>Admin</ThemedText>
          <ThemedText style={styles.optionDescription}>
            Manage app data & control settings.
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleOptionPress('student')} style={styles.optionCard}>
          <View style={styles.iconContainer}>
            <FontAwesome5 name="graduation-cap" size={40} color="#0066CC" />
          </View>
          <ThemedText type='defaultSemiBold' style={styles.optionTitle}>Student</ThemedText>
          <ThemedText style={styles.optionDescription}>
            Explore courses & assignments.
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleOptionPress('teacher')} style={styles.optionCard}>
          <View style={styles.iconContainer}>
              <MaterialCommunityIcons name="account-group" size={40} color="#0066CC" />
          </View>
          <ThemedText type='defaultSemiBold' style={styles.optionTitle}>Teacher</ThemedText>
          <ThemedText style={styles.optionDescription}>
            Create courses & track progress.
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap:20,
  },
  headerText: {
    fontSize: 30,
    marginBottom: 20,
    textAlign: 'center'
  },
  optionsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionCard: {
    width: '30%',
    minWidth:100,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    gap: 5,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  optionTitle: {
    fontSize: 16,
    textAlign:'center'
  },optionDescription:{
    textAlign:'center'
  }
});
