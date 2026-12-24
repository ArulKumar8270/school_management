import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

type StudentItem = {
  _id: string;
  name: string;
  rollNum: number;
  sclassName: string;
  school: string;
};

const TeacherClassDetails = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ classId?: string }>();
  const { userDetails } = useAuth();

  const primaryClass = userDetails?.teachSclass;
  const extraClasses = Array.isArray(userDetails?.teachSclasses) ? userDetails.teachSclasses : [];
  const allClassRefs = primaryClass ? [primaryClass, ...extraClasses] : extraClasses;
  const getClassId = (c: any) => (c && (c._id || c));
  const classID = params.classId || getClassId(primaryClass) || getClassId(extraClasses[0]);

  const currentClass = allClassRefs.find((c: any) => getClassId(c) === classID);
  const displayClassName = currentClass && (typeof currentClass === 'object' && (currentClass as any).sclassName ? (currentClass as any).sclassName : String(currentClass)) || 'Class';

  const [students, setStudents] = useState<StudentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      if (!classID) {
        setError('Class ID not found.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${BASE_URL}/Sclass/Students/${classID}`);
        setStudents(response.data);
      } catch (err: any) {
        console.error('Error fetching students:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch students from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching students.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [userDetails, classID]);

  const handleViewStudent = (studentId: string) => {
    router.push(`/admin/pages/student-details?studentId=${studentId}`);
  };

  const handleTakeAttendance = (studentId: string) => {
    router.push(`/admin/pages/update-student-attendance?studentId=${studentId}`);
    setActiveDropdownId(null); // Close dropdown
  };

  const handleProvideMarks = (studentId: string) => {
    router.push(`/admin/pages/update-student-marks?studentId=${studentId}`);
    setActiveDropdownId(null); // Close dropdown
  };

  const toggleDropdown = (studentId: string) => {
    setActiveDropdownId(activeDropdownId === studentId ? null : studentId);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading students...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => router.back()}>
          <Text style={styles.retryButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <MaterialIcons name="class" size={28} color="#333" />
        <Text style={styles.headerTitle}>Class Details{displayClassName ? ` — ${displayClassName}` : ''}</Text>
      </View>

      <Text style={styles.sectionTitle}>
        <FontAwesome5 name="user-graduate" size={18} color="#333" /> Students List:
      </Text>

      <View style={styles.tableContainer}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.tableHeaderCell, { flex: 1 }]}>
            <Text style={styles.tableHeaderText}>
              <FontAwesome5 name="user-graduate" size={14} color="#fff" /> Name
            </Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 1 }]}>
            <Text style={styles.tableHeaderText}>
              <MaterialIcons name="format-list-numbered" size={14} color="#fff" /> Roll Number
            </Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 3 }]}>
            <Text style={styles.tableHeaderText}>Actions</Text>
          </View>
        </View>

        {/* Table Rows */}
        <ScrollView style={styles.tableBody}>
          {students.length > 0 ? (
            students.map((student, index) => (
              <View
                key={student._id}
                style={[
                  styles.tableRow,
                  index % 2 === 0 ? styles.evenRow : styles.oddRow,
                ]}
              >
                <Text style={[styles.tableCell, { flex: 1 }]}>{student.name}</Text>
                <Text style={[styles.tableCell, { flex: 1 }]}>{student.rollNum}</Text>
                <View style={[styles.tableCell, styles.actionsCell, { flex: 3 }]}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleViewStudent(student._id)}
                  >
                    <Text style={styles.actionButtonText}>VIEW</Text>
                  </TouchableOpacity>
                  <View style={styles.dropdownContainer}>
                    <TouchableOpacity
                      style={styles.actionButtonDropdown}
                      onPress={() => toggleDropdown(student._id)}
                    >
                      <Text style={styles.actionButtonText}>UPDATE</Text>
                      <MaterialIcons
                        name={activeDropdownId === student._id ? 'arrow-drop-up' : 'arrow-drop-down'}
                        size={20}
                        color="#fff"
                      />
                    </TouchableOpacity>
                    {activeDropdownId === student._id && (
                      <View style={styles.dropdownMenu}>
                        <TouchableOpacity
                          style={styles.dropdownMenuItem}
                          onPress={() => handleTakeAttendance(student._id)}
                        >
                          <Text style={styles.dropdownMenuItemText}>Take Attendance</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.dropdownMenuItem}
                          onPress={() => handleProvideMarks(student._id)}
                        >
                          <Text style={styles.dropdownMenuItemText}>Provide Marks</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>No students found in your class.</Text>
            </View>
          )}
        </ScrollView>

        {/* Pagination Placeholder */}
        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page: 5</Text>
          <Text style={styles.paginationText}>
            1-{students.length} of {students.length}
          </Text>
          <View style={styles.paginationArrows}>
            <MaterialIcons name="chevron-left" size={24} color="#555" />
            <MaterialIcons name="chevron-right" size={24} color="#555" />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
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
  retryButton: {
    marginTop: 20,
    backgroundColor: '#4F86F7',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tableContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden', // Ensures rounded corners apply to children
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7', // Blue header
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3A70D8',
  },
  tableHeaderCell: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  tableHeaderText: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  tableBody: {
    flex: 1,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    alignItems: 'center',
  },
  evenRow: {
    backgroundColor: '#FFFFFF',
  },
  oddRow: {
    backgroundColor: '#F9F9F9',
  },
  tableCell: {
    paddingHorizontal: 5,
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  actionsCell: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    position: 'relative', // For dropdown positioning
  },
  actionButton: {
    backgroundColor: '#6C757D', // Grey for VIEW
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    minWidth: 60,
    alignItems: 'center',
  },
  actionButtonDropdown: {
    backgroundColor: '#4F86F7', // Blue for TAKE ATTENDANCE
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    minWidth: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dropdownContainer: {
    position: 'relative',
  },
  dropdownMenu: {
    position: 'absolute',
    top: '100%', // Position below the button
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    minWidth: 150,
    marginTop: 5,
    zIndex: 999, // Small gap between button and dropdown
  },
  dropdownMenuItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dropdownMenuItemText: {
    fontSize: 14,
    color: '#333',
  },
  noDataContainer: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end', // Align to right
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    backgroundColor: '#F9F9F9',
    paddingHorizontal: 15,
  },
  paginationText: {
    fontSize: 13,
    color: '#555',
    marginHorizontal: 10,
  },
  paginationArrows: {
    flexDirection: 'row',
    marginLeft: 10,
  },
});

export default TeacherClassDetails;