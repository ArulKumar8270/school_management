import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions, ActivityIndicator, TouchableOpacity, Alert, FlatList, Platform } from 'react-native'; // Added FlatList, Platform
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import DateTimePicker from '@react-native-community/datetimepicker'; // Import DateTimePicker
import { useRouter } from 'expo-router';
import FeatureCatalog from '@/components/FeatureCatalog';
import { TEACHER_FEATURE_GROUPS } from '@/config/featureCatalog';

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 25;
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

type NoticeItem = {
  _id: string;
  title: string;
  details: string;
  date: string;
  school: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

// New type for student attendance records
type StudentAttendanceRecord = {
  studentId: string;
  name: string;
  rollNum: string;
  isPresent: boolean;
};

type Student = {
  _id: string;
  name: string;
  rollNum: string;
  // Add other student properties if needed
};

const TeacherHome = () => {
  const { userDetails } = useAuth();
  const router = useRouter();

  const primaryClass = userDetails?.teachSclass;
  const extraClasses = Array.isArray(userDetails?.teachSclasses) ? userDetails.teachSclasses : [];
  const teacherClasses = primaryClass
    ? [primaryClass, ...extraClasses.filter((c: any) => c && (c._id || c) !== (primaryClass._id || primaryClass))]
    : extraClasses;
  const getClassId = (c: any) => (c && (c._id || c));
  const [selectedClassId, setSelectedClassId] = useState<string>(getClassId(teacherClasses[0]) ?? '');
  const classID = selectedClassId || userDetails?.teachSclass?._id;

  const [totalStudents, setTotalStudents] = useState(0);
  const [classStudentsList, setClassStudentsList] = useState<Student[]>([]);
  const [recentNotices, setRecentNotices] = useState<NoticeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [attendanceRecords, setAttendanceRecords] = useState<StudentAttendanceRecord[]>([]); // State for attendance
  const [isSubmitting, setIsSubmitting] = useState(false); // State for submission loading
  const [selectedDate, setSelectedDate] = useState(new Date()); // State for attendance date
  const [showDatePicker, setShowDatePicker] = useState(false); // State to control date picker visibility

  // New state for fetched attendance for the currently selected date
  const [fetchedAttendanceForSelectedDate, setFetchedAttendanceForSelectedDate] = useState<any[]>([]);
  const [fetchingAttendance, setFetchingAttendance] = useState(false); // New loading state for attendance fetch

  useEffect(() => {
    if (teacherClasses.length > 0 && !selectedClassId) {
      const firstId = getClassId(teacherClasses[0]);
      if (firstId) setSelectedClassId(firstId);
    }
  }, [teacherClasses.length]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!userDetails?.school?._id) {
        setError('User details (school ID) not available.');
        setLoading(false);
        return;
      }
      if (!classID) {
        setClassStudentsList([]);
        setTotalStudents(0);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const schoolId = userDetails.school._id;

      try {
        const [studentsRes, noticesRes] = await Promise.all([
          axios.get(`${BASE_URL}/Sclass/Students/${classID}`),
          axios.get(`${BASE_URL}/NoticeList/${schoolId}`),
        ]);

        setClassStudentsList(studentsRes.data);
        setTotalStudents(studentsRes.data.length);

        if (Array.isArray(noticesRes.data)) {
            setRecentNotices(noticesRes.data);
        } else {
            console.warn("Notices API returned non-array data, treating as empty:", noticesRes.data);
            setRecentNotices([]);
        }
      } catch (err: any) {
        console.error('Error fetching dashboard data:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch data from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching data.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [userDetails, classID]);

  // Effect to fetch attendance for the selected date
  useEffect(() => {
    const fetchAttendanceForDate = async () => {
      if (!userDetails?.teachSubject?._id || !selectedDate) {
        setFetchedAttendanceForSelectedDate([]); // Clear if no subject or date
        return;
      }

      setFetchingAttendance(true);
      const formattedDate = selectedDate.toISOString().split('T')[0];

      try {
        const attendanceRes = await axios.get(
          `${BASE_URL}/getAllStudentsAttendanceBySubject/${formattedDate}/${userDetails.teachSubject._id}`
        );

        if (Array.isArray(attendanceRes.data)) {
          setFetchedAttendanceForSelectedDate(attendanceRes.data);
        } else {
          console.warn("Attendance API returned non-array data, treating as empty:", attendanceRes.data);
          setFetchedAttendanceForSelectedDate([]);
        }
      } catch (err: any) {
        console.error('Error fetching attendance for date:', err);
        setFetchedAttendanceForSelectedDate([]); // Clear on error
      } finally {
        setFetchingAttendance(false);
      }
    };

    fetchAttendanceForDate();
  }, [selectedDate, userDetails?.teachSubject?._id]); // Re-fetch when date or subject changes

  // Initialize/Update attendance records based on classStudentsList and fetchedAttendanceForSelectedDate
  useEffect(() => {
    if (classStudentsList && classStudentsList.length > 0) {
      const formattedSelectedDate = selectedDate.toISOString().split('T')[0];
      const subjectId = userDetails?.teachSubject?._id;

      const updatedAttendance = classStudentsList.map(student => {
        // Find the student object in the fetched attendance list
        const fetchedStudentData = fetchedAttendanceForSelectedDate.find(
          (fetchedStudent: any) => fetchedStudent._id === student._id
        );

        let isPresent = true; // Default to present if no record is found

        if (fetchedStudentData && fetchedStudentData.attendance && subjectId) {
          // Look for the specific attendance record for the selected date and this subject
          const specificAttendanceRecord = fetchedStudentData.attendance.find(
            (att: any) =>
              att.subName === subjectId &&
              att.date.split('T')[0] === formattedSelectedDate
          );

          if (specificAttendanceRecord) {
            isPresent = specificAttendanceRecord.status === 'Present';
          }
        }

        return {
          studentId: student._id,
          name: student.name,
          rollNum: student.rollNum,
          isPresent: isPresent,
        };
      });
      setAttendanceRecords(updatedAttendance);
    } else {
      setAttendanceRecords([]);
    }
  }, [classStudentsList, fetchedAttendanceForSelectedDate, selectedDate, userDetails?.teachSubject?._id]); // Added selectedDate and userDetails.teachSubject._id to dependencies

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleDeleteNotice = async (noticeId: string) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this notice?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              await axios.delete(`${BASE_URL}/Notice/${noticeId}`);
              Alert.alert('Success', 'Notice deleted successfully!');
              setRecentNotices(prevNotices => prevNotices.filter(notice => notice._id !== noticeId));
            } catch (err: any) {
              console.error('Error deleting notice:', err);
              Alert.alert('Error', err.response?.data?.message || 'Failed to delete notice.');
            }
          },
        },
      ]
    );
  };

  const handleAttendanceToggle = (studentId: string) => {
    setAttendanceRecords(prevRecords =>
      prevRecords.map(record =>
        record.studentId === studentId ? { ...record, isPresent: !record.isPresent } : record
      )
    );
  };

  const handleSubmitAttendance = async () => {
    if (!userDetails?.teachSubject?._id) {
      Alert.alert('Error', 'Subject details not available for attendance.');
      return;
    }
    if (attendanceRecords.length === 0) {
      Alert.alert('Info', 'No students to submit attendance for.');
      return;
    }

    setIsSubmitting(true);
    const attendanceDate = selectedDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD

    const attendancePromises = attendanceRecords.map(async (student) => {
      const payload = {
        subName: userDetails.teachSubject._id,
        status: student.isPresent ? 'Present' : 'Absent',
        date: attendanceDate,
      };

      try {
        const response = await axios.put(`${BASE_URL}/StudentAttendance/${student.studentId}`, payload, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        return { studentId: student.studentId, success: true, response: response.data };
      } catch (err: any) {
        console.error(`Error updating attendance for ${student.name}:`, err);
        return { studentId: student.studentId, success: false, error: err.response?.data?.message || err.message };
      }
    });

    const results = await Promise.all(attendancePromises);
    setIsSubmitting(false);

    const failedUpdates = results.filter(res => !res.success);
    if (failedUpdates.length === 0) {
      Alert.alert('Success', 'All attendance records submitted successfully!');
    } else {
      Alert.alert(
        'Partial Success/Failure',
        `Failed to update attendance for ${failedUpdates.length} student(s).` +
        (failedUpdates.length > 0 ? `\nFirst error: ${failedUpdates[0].error}` : '')
      );
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || new Date();
    setShowDatePicker(Platform.OS === 'ios'); // Hide picker on Android after selection
    setSelectedDate(currentDate);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#9B1B4B" />
        <Text style={styles.loadingText}>Loading dashboard data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={50} color="#E74C3C" />
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.mainTitleContainer}>
        <Ionicons name="home-outline" size={24} color="#333" />
        <Text style={styles.mainTitle}>Teacher Dashboard</Text>
      </View>
      <FeatureCatalog groups={TEACHER_FEATURE_GROUPS} onNavigate={(path) => router.push(path as any)} />

      <View style={styles.cardsContainer}>
        <View style={styles.card}>
          <Ionicons name="people-outline" size={40} color="#9B1B4B" style={styles.cardIcon} />
          <Text style={styles.cardTitle}>Class Students</Text>
          <Text style={styles.cardValue}>{totalStudents}</Text>
        </View>

        <View style={styles.card}>
           <MaterialIcons name="announcement" size={40} color="#28A745" style={styles.cardIcon} />
          <Text style={styles.cardTitle}>Total Notices</Text>
          <Text style={styles.cardValue}>{recentNotices.length}</Text>
        </View>
      </View>

      {/* Daily Attendance Section */}
      <View style={styles.attendanceCard}>
        <Text style={styles.attendanceTitle}>Daily Attendance</Text>

        {teacherClasses.length > 1 && (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>Class</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}>
              {teacherClasses.map((c: any) => {
                const id = getClassId(c);
                const name = c?.sclassName ?? c ?? '';
                const isSelected = id === selectedClassId;
                return (
                  <TouchableOpacity
                    key={id}
                    onPress={() => setSelectedClassId(id)}
                    style={{
                      paddingVertical: 8,
                      paddingHorizontal: 14,
                      marginRight: 8,
                      borderRadius: 8,
                      backgroundColor: isSelected ? '#9B1B4B' : '#eee',
                    }}
                  >
                    <Text style={{ color: isSelected ? '#fff' : '#333', fontWeight: isSelected ? '600' : '400' }}>
                      {name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerButton}>
          <MaterialIcons name="calendar-today" size={20} color="#9B1B4B" />
          <Text style={styles.datePickerButtonText}>
            {selectedDate.toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            testID="dateTimePicker"
            value={selectedDate}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}

        <View style={styles.tableHeader}>
          <View style={[styles.tableHeaderCell, { flex: 1.5 }]}>
            <Text style={styles.tableHeaderText}>Name</Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 1 }]}>
            <Text style={styles.tableHeaderText}>Roll No</Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 0.8 }]}>
            <Text style={styles.tableHeaderText}>Action</Text>
          </View>
        </View>

        {fetchingAttendance ? (
          <View style={styles.loadingAttendanceContainer}>
            <ActivityIndicator size="small" color="#9B1B4B" />
            <Text style={styles.loadingAttendanceText}>Loading attendance...</Text>
          </View>
        ) : classStudentsList.length > 0 ? (
          <FlatList
            data={attendanceRecords}
            keyExtractor={(item) => item.studentId}
            renderItem={({ item, index }) => (
              <View
                style={[
                  styles.tableRow,
                  index % 2 === 0 ? styles.evenRow : styles.oddRow,
                ]}
              >
                <Text style={[styles.tableCell, { flex: 1.5 }]}>{item.name}</Text>
                <Text style={[styles.tableCell, { flex: 1 }]}>{item.rollNum}</Text>
                <TouchableOpacity
                  style={[styles.tableCell, { flex: 0.8, alignItems: 'center' }]}
                  onPress={() => handleAttendanceToggle(item.studentId)}
                >
                  <Ionicons
                    name={item.isPresent ? 'checkbox-outline' : 'square-outline'}
                    size={24}
                    color={item.isPresent ? '#28A745' : '#E74C3C'}
                  />
                </TouchableOpacity>
              </View>
            )}
            scrollEnabled={false} // Disable FlatList scrolling as it's inside a ScrollView
          />
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No students found in this class.</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmitAttendance}
          disabled={isSubmitting || attendanceRecords.length === 0}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>SUBMIT ATTENDANCE</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Notice List Section */}
      {/* <View style={styles.noticesCard}>
        <View style={styles.tableHeader}>
          <View style={[styles.tableHeaderCell, { flex: 1.5 }]}>
            <Text style={styles.tableHeaderText}>Title</Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 2 }]}>
            <Text style={styles.tableHeaderText}>Details</Text>
          </View>
          <View style={[styles.tableHeaderCell, { flex: 1.5 }]}>
            <Text style={styles.tableHeaderText}>Date</Text>
          </View>
        </View>

        {recentNotices.length > 0 ? (
          recentNotices.map((item, index) => (
            <View
              key={item._id || index}
              style={[
                styles.tableRow,
                index % 2 === 0 ? styles.evenRow : styles.oddRow,
              ]}
            >
              <Text style={[styles.tableCell, { flex: 1.5 }]}>{item.title}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{item.details}</Text>
              <Text style={[styles.tableCell, { flex: 1.5 }]}>{formatDate(item.date)}</Text>
            </View>
          ))
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No notices available.</Text>
          </View>
        )}

        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page: 5</Text>
          <Text style={styles.paginationText}>1-{recentNotices.length} of {recentNotices.length}</Text>
          <View style={styles.paginationArrows}>
            <MaterialIcons name="chevron-left" size={24} color="#555" />
            <MaterialIcons name="chevron-right" size={24} color="#555" />
          </View>
        </View>
      </View> */}
    </ScrollView>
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
  mainTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  cardIcon: {
    marginBottom: 10,
  },
  cardImage: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
    textAlign: 'center',
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#9B1B4B',
  },
  noticesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  attendanceCard: { // New style for attendance card
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  attendanceTitle: { // New style for attendance title
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E3F2FD',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  datePickerButtonText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#9B1B4B',
    fontWeight: 'bold',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    paddingVertical: 10,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tableHeaderCell: {
    paddingHorizontal: 5,
    justifyContent: 'center',
  },
  tableHeaderText: {
    fontWeight: 'bold',
    color: '#555',
    fontSize: 13,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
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
    fontSize: 13,
    color: '#333',
    textAlign: 'center',
  },
  noDataContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
  },
  loadingAttendanceContainer: { // New style for attendance loading
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingAttendanceText: { // New style for attendance loading text
    marginTop: 10,
    fontSize: 14,
    color: '#555',
  },
  submitButton: { // New style for submit button
    backgroundColor: '#9B1B4B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: { // New style for submit button text
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginTop: 10,
  },
  paginationText: {
    fontSize: 13,
    color: '#555',
  },
  paginationArrows: {
    flexDirection: 'row',
  },
});

export default TeacherHome;