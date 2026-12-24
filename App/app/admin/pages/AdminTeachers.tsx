import React, { useState, useEffect } from 'react'; // Added useEffect
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  ActivityIndicator, // Added ActivityIndicator
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios'; // Import axios
import { useAuth } from '@/context/AuthContext';
import DataListFilter from '@/components/DataListFilter';

const { width } = Dimensions.get('window');

type TeacherItem = {
  _id: string;
  name: string;
  teachSubject?: { _id: string; subName: string } | string | null;
  teachSclass?: { _id: string; sclassName: string } | string | null;
  teachSclasses?: Array<{ _id: string; sclassName: string } | string> | null;
};

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure BASE_URL is defined

const AdminTeachers = () => {
  const router = useRouter();
  const { userDetails } = useAuth(); // Get userDetails?._id (adminId) from AuthContext

  const [teachersData, setTeachersData] = useState<TeacherItem[]>([]);
  const [loading, setLoading] = useState(true); // Initial loading state
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [filterSubject, setFilterSubject] = useState('');

  // Function to fetch teachers
  const fetchTeachers = async () => {
    if (!userDetails?._id) {
      setError('Admin ID not available. Please log in.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Assuming the API endpoint is /SchoolManagement/Teachers/{adminId}
      const response = await axios.get(`${BASE_URL}/Teachers/${userDetails?._id}`);
      setTeachersData(response.data);
    } catch (err: any) {
      console.error('Error fetching teachers:', err);
      if (err.response) {
        setError(err.response.data.message || 'Failed to fetch teachers from server.');
      } else if (err.request) {
        setError('No response from server. Check your internet connection.');
      } else {
        setError('An unexpected error occurred while fetching teachers.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [userDetails?._id]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filterClass, filterSubject]);

  const getClassesDisplay = (t: TeacherItem) => {
    const primary = t.teachSclass as any;
    const extra = Array.isArray(t.teachSclasses) ? t.teachSclasses : [];
    const refs = primary
      ? [primary, ...extra.filter((c: any) => c && (c._id || c) !== (primary._id || primary))]
      : extra;
    const names = refs.map((c: any) => (c && (typeof c === 'object' && c.sclassName ? c.sclassName : c))).filter(Boolean);
    return [...new Set(names)].join(', ') || '—';
  };
  const getRowClasses = (t: TeacherItem) => getClassesDisplay(t).split(',').map((s) => s.trim()).filter((s) => s && s !== '—');
  const uniqueClasses = Array.from(new Set(teachersData.flatMap(getRowClasses)));
  const uniqueSubjects = Array.from(
    new Set(
      teachersData
        .map((t) => (t.teachSubject && typeof t.teachSubject === 'object' ? (t.teachSubject as any).subName : t.teachSubject))
        .filter(Boolean)
    )
  );
  const filteredTeachers = teachersData.filter((t) => {
    const classesDisplay = getClassesDisplay(t);
    const rowClasses = getRowClasses(t);
    const subjectDisplay = t.teachSubject && typeof t.teachSubject === 'object' ? (t.teachSubject as any).subName : t.teachSubject;
    const matchSearch =
      !search ||
      [t.name, subjectDisplay, classesDisplay].some((v) =>
        String(v ?? '').toLowerCase().includes(search.toLowerCase())
      );
    const matchClass = !filterClass || rowClasses.includes(filterClass);
    const matchSubject = !filterSubject || subjectDisplay === filterSubject;
    return matchSearch && matchClass && matchSubject;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTeachers = filteredTeachers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage) || 1;

  // Handlers for actions
  const handleDeleteTeacher = (teacherId: string) => {
    Alert.alert(
      'Confirm Deletion',
      `Are you sure you want to remove this teacher?`,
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
            console.log(`Deleting teacher with ID: ${teacherId}`);
            try {
              // Assuming a delete endpoint like /TeacherDelete/{teacherId}/{adminId}
              await axios.delete(`${BASE_URL}/TeacherDelete/${teacherId}/${userDetails?._id}`);
              Alert.alert('Success', 'Teacher removed successfully!');
              // Refetch teachers to update the list
              fetchTeachers();
            } catch (err: any) {
              console.error('Error deleting teacher:', err);
              if (err.response) {
                Alert.alert('Removal Failed', err.response.data.message || 'Failed to remove teacher.');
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

  const handleViewTeacher = (teacherId: string) => {
    console.log(`Viewing details for teacher with ID: ${teacherId}`);
    router.push(`/admin/pages/teacher-details/${teacherId}`); // Example navigation path
  };

  const handleFilterPress = () => {
    console.log('Filter button pressed');
    // Add your filter logic here (e.g., open a filter modal)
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
  const startItem = filteredTeachers.length > 0 ? indexOfFirstItem + 1 : 0;
  const endItem = Math.min(indexOfLastItem, filteredTeachers.length);
  const rangeText = `${startItem}-${endItem} of ${filteredTeachers.length}`;

  const handleAddTeacherPress = () => {
    // Navigate to a dedicated page for adding a new teacher
    router.push('/admin/pages/AdminClasses'); // Assuming you'll create this page
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading teachers...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchTeachers}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Title Section */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>List of Teachers</Text>
      </View>

      <TouchableOpacity style={styles.addSubjectsButton} onPress={handleAddTeacherPress}>
        <MaterialIcons name="add" size={20} color="#fff" />
        <Text style={styles.addSubjectsButtonText}>ADD TEACHERS</Text>
      </TouchableOpacity>

      <DataListFilter
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name, subject, class..."
        selectFilters={[
          {
            label: 'Class',
            value: filterClass,
            onChange: (v) => setFilterClass(v),
            options: uniqueClasses.map((c) => ({ value: c, label: c })),
          },
          {
            label: 'Subject',
            value: filterSubject,
            onChange: (v) => setFilterSubject(v),
            options: uniqueSubjects.map((s) => ({ value: s, label: s })),
          },
        ]}
      />

      <View style={styles.card}>
        <View style={styles.tableHeader}>
          <View style={[styles.headerCell, styles.nameHeader]}>
            <FontAwesome5 name="user-tie" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Name</Text>
          </View>
          <View style={[styles.headerCell, styles.subjectHeader]}>
            <MaterialIcons name="book" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Subject</Text>
          </View>
          <View style={[styles.headerCell, styles.classHeader]}>
            <MaterialIcons name="school" size={18} color="#fff" style={styles.headerIcon} />
            <Text style={styles.headerText}>Classes</Text>
          </View>
          <View style={[styles.headerCell, styles.actionsHeader]}>
            <Text style={styles.headerText}>Actions</Text>
          </View>
        </View>

        {/* Table Rows */}
        <ScrollView>
          {currentTeachers.length > 0 ? (
            currentTeachers.map((teacher) => (
              <View key={teacher._id} style={styles.tableRow}>
                <View style={[styles.dataCell, styles.nameCell]}>
                  <Text style={styles.dataText}>{teacher.name}</Text>
                </View>
                <View style={[styles.dataCell, styles.subjectCell]}>
                  <Text style={styles.dataText}>
                    {typeof teacher.teachSubject === 'object'
                      ? teacher.teachSubject.subName
                      : teacher.teachSubject}
                  </Text>
                </View>
                <View style={[styles.dataCell, styles.classCell]}>
                  <Text style={styles.dataText}>{getClassesDisplay(teacher)}</Text>
                </View>
                <View style={[styles.dataCell, styles.actionsCell]}>
                  <TouchableOpacity onPress={() => router.push(`/admin/pages/add-class-to-teacher?teacherId=${teacher._id}`)} style={{ marginRight: 8 }}>
                    <MaterialIcons name="add" size={20} color="#4F86F7" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDeleteTeacher(teacher._id)}>
                    <FontAwesome5 name="user-minus" size={20} color="#d9534f" style={styles.actionIcon} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.viewButton} onPress={() => handleViewTeacher(teacher._id)}>
                    <Text style={styles.viewButtonText}>VIEW</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.noDataContainer}>
              <Text style={styles.noDataText}>No teachers found.</Text>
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

      {/* Floating Action Button (FAB) */}
      {/* <TouchableOpacity style={styles.fab} onPress={handleFilterPress}>
        <MaterialIcons name="filter-list" size={24} color="#fff" />
      </TouchableOpacity> */}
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
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  addSubjectsButton: {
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
  addSubjectsButtonText: {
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
    overflow: 'hidden',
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
  subjectHeader: {
    flex: 1.5,
  },
  classHeader: {
    flex: 1.5,
  },
  actionsHeader: {
    flex: 1.5,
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
    textAlign: 'left',
    paddingLeft: 10,
  },
  subjectCell: {
    flex: 1.5,
  },
  classCell: {
    flex: 1.5,
  },
  actionsCell: {
    flex: 1.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  actionIcon: {
    // Style for the red icon (user-minus)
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
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#6a5acd',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
});

export default AdminTeachers;