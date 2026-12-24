import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import DataListFilter from '@/components/DataListFilter';

const { width } = Dimensions.get('window');

// Define a type for a student item based on common API responses
type StudentItem = {
  _id: string;
  name: string;
  rollNum: string;
  sclassName: { _id: string; sclassName: string } | string; // Can be object or string
};

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure BASE_URL is defined

const AdminStudents = () => { 
  const router = useRouter();
  const { userDetails } = useAuth(); // Get userDetails?._id (adminId) from AuthContext
  const [studentsData, setStudentsData] = useState<StudentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null); // State to manage open dropdown

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('');

  // Function to fetch students
  const fetchStudents = async () => {
    if (!userDetails?._id) {
      setError('Admin ID not available. Please log in.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Assuming the API endpoint is /Management/Students/{adminId}
      const response = await axios.get(`${BASE_URL}/Students/${userDetails?._id}`);
      setStudentsData(response.data);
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

  useEffect(() => {
    fetchStudents();
  }, [userDetails?._id]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filterClass]);

  const getClassDisplay = (s: StudentItem) =>
    typeof s.sclassName === 'object' && s.sclassName?.sclassName
      ? s.sclassName.sclassName
      : String(s.sclassName ?? '');
  const uniqueClasses = Array.from(
    new Set(studentsData.map(getClassDisplay).filter(Boolean))
  );
  const filteredStudents = studentsData.filter((s) => {
    const classDisplay = getClassDisplay(s);
    const matchSearch =
      !search ||
      [s.name, s.rollNum, classDisplay].some((v) =>
        String(v ?? '').toLowerCase().includes(search.toLowerCase())
      );
    const matchClass = !filterClass || classDisplay === filterClass;
    return matchSearch && matchClass;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage) || 1;

  // Handlers for actions
  const handleDeleteStudent = (studentId: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to remove this student?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          onPress: async () => {
            if (!userDetails?._id) {
              Alert.alert('Error', 'Admin ID not available for deletion.');
              return;
            }
            console.log(`Deleting student with ID: ${studentId}`);
            try {
              // Assuming a delete endpoint like /StudentDelete/{studentId}/{adminId}
              await axios.delete(`${BASE_URL}/StudentDelete/${studentId}/${userDetails?._id}`);
              Alert.alert('Success', 'Student removed successfully!');
              // Refetch students to update the list
              fetchStudents();
            } catch (err: any) {
              console.error('Error deleting student:', err);
              if (err.response) {
                Alert.alert('Removal Failed', err.response.data.message || 'Failed to remove student.');
              } else {
                Alert.alert('Removal Failed', 'An error occurred during removal.');
              }
            }
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  const handleViewStudent = (studentId: string) => {
    console.log(`Viewing student with ID: ${studentId}`);
    // Navigate to the new student-details page, passing the studentId
    router.push(`/admin/pages/student-details?studentId=${studentId}`);
    setOpenDropdownId(null); // Close dropdown
  };

  const handleTakeAttendance = (studentId: string) => {
    router.push(`/admin/pages/update-student-attendance?studentId=${studentId}`);
    setOpenDropdownId(null); // Close dropdown
  };

  const handleProvideMarks = (studentId: string) => {
    console.log(`Providing marks for student with ID: ${studentId}`);
    // Navigate to the new update-student-marks page, passing the studentId
    router.push(`/admin/pages/update-student-marks?studentId=${studentId}`);
    setOpenDropdownId(null); // Close dropdown
  };

  const handleAddStudentsPress = () => {
    // Navigate to AdminClasses first, so the admin can select a class to add students to
    router.push('/admin/pages/AdminClasses');
  };

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Display range text
  const startItem = studentsData.length > 0 ? indexOfFirstItem + 1 : 0;
  const endItem = Math.min(indexOfLastItem, studentsData.length);
  const rangeText = `${startItem}-${endItem} of ${filteredStudents.length}`;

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
        <TouchableOpacity style={styles.retryButton} onPress={fetchStudents}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addStudentsButton} onPress={handleAddStudentsPress}>
        <MaterialIcons name="add" size={20} color="#fff" />
        <Text style={styles.addStudentsButtonText}>ADD STUDENTS</Text>
      </TouchableOpacity>

      <DataListFilter
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name, roll no, class..."
        selectFilters={[
          {
            label: 'Class',
            value: filterClass,
            onChange: (v) => {
              setFilterClass(v);
              setCurrentPage(1);
            },
            options: uniqueClasses.map((c) => ({ value: c, label: c })),
          },
        ]}
      />

      <View style={styles.card}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.headerCell, styles.nameHeader]}>
            <MaterialIcons name="person" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Name</Text>
          </View>
          <View style={[styles.headerCell, styles.rollNumberHeader]}>
            <MaterialIcons name="format-list-numbered" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Roll Number</Text>
          </View>
          <View style={[styles.headerCell, styles.classHeader]}>
            <MaterialIcons name="school" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Class</Text>
          </View>
          <View style={[styles.headerCell, styles.actionsHeader]}>
            <Text style={styles.headerText}>Actions</Text>
          </View>
        </View>

        {/* Table Rows */}
        <ScrollView>
          {currentStudents.length > 0 ? (
            currentStudents.map((student) => (
              <View key={student._id} style={styles.tableRow}>
                <View style={[styles.dataCell, styles.nameCell]}>
                  <TouchableOpacity onPress={() => handleDeleteStudent(student._id)} style={styles.deleteIcon}>
                    <MaterialIcons name="person-remove" size={20} color="#d9534f" />
                  </TouchableOpacity>
                  <Text style={styles.dataText}>{student.name}</Text>
                </View>
                <View style={[styles.dataCell, styles.rollNumberCell]}>
                  <Text style={styles.dataText}>{student.rollNum}</Text>
                </View>
                <View style={[styles.dataCell, styles.classCell]}>
                  <Text style={styles.dataText}>
                    {typeof student.sclassName === 'object'
                      ? student.sclassName.sclassName
                      : student.sclassName}
                  </Text>
                </View>
                <View style={[styles.dataCell, styles.actionsCell]}>
                  <TouchableOpacity style={styles.viewButton} onPress={() => handleViewStudent(student._id)}>
                    <Text style={styles.viewButtonText}>VIEW</Text>
                  </TouchableOpacity>
                  <View style={styles.dropdownContainer}>
                    <TouchableOpacity
                      style={styles.takeAttendanceButton}
                      onPress={() => setOpenDropdownId(openDropdownId === student._id ? null : student._id)}
                    >
                      <Text style={styles.takeAttendanceButtonText}>UPDATE</Text>
                      <MaterialIcons
                        name={openDropdownId === student._id ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                        size={20}
                        color="#fff"
                        style={styles.dropdownArrow}
                      />
                    </TouchableOpacity>
                    {openDropdownId === student._id && (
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
              <Text style={styles.noDataText}>No students found.</Text>
            </View>
          )}
        </ScrollView>

        {/* Pagination */}
        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page: {itemsPerPage}</Text>
          <Text style={styles.paginationText}>{rangeText}</Text>
          <TouchableOpacity onPress={handlePrevPage} disabled={currentPage === 1}>
            <MaterialIcons name="chevron-left" size={24} color={currentPage === 1 ? '#ccc' : '#333'} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNextPage} disabled={currentPage === totalPages}>
            <MaterialIcons name="chevron-right" size={24} color={currentPage === totalPages ? '#ccc' : '#333'} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 15,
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
  addStudentsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4F86F7',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
  },
  addStudentsButtonText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 5,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    // Removed: overflow: 'hidden',
    flex: 1,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  headerCell: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    marginRight: 5,
  },
  headerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  nameHeader: {
    flex: 2,
    justifyContent: 'flex-start',
    paddingLeft: 10,
  },
  rollNumberHeader: {
    flex: 1.5,
  },
  classHeader: {
    flex: 1.5,
  },
  actionsHeader: {
    flex: 3.5, // Increased flex for actions column
    justifyContent: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  dataCell: {
    justifyContent: 'center',
  },
  dataText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  nameCell: {
    flex: 2,
    flexDirection: 'row', // To align icon and text
    alignItems: 'center',
    paddingLeft: 10,
  },
  deleteIcon: {
    marginRight: 5,
  },
  rollNumberCell: {
    flex: 1.5,
  },
  classCell: {
    flex: 1.5,
  },
  actionsCell: {
    flex: 3.5, // Increased flex for actions column
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  viewButton: {
    backgroundColor: '#4F86F7',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  viewButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dropdownContainer: {
    position: 'relative',
  },
  takeAttendanceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6a5acd', // Purple color for attendance button
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  takeAttendanceButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dropdownArrow: {
    marginLeft: 5,
  },
  dropdownMenu: {
    position: 'absolute',
    top: '100%', // Position below the button
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    minWidth: 150, // Adjust as needed
    zIndex: 999, // Ensure it's on top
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
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  paginationText: {
    fontSize: 14,
    color: '#555',
    marginHorizontal: 10,
  },
  noDataContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
  },
});

export default AdminStudents;