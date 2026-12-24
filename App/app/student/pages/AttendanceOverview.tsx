import React, { useState, useEffect } from 'react'; // Import useEffect
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native'; // Import ActivityIndicator
import { MaterialIcons, MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import axios from 'axios'; // Import axios
import { useAuth } from '@/context/AuthContext'; // Import useAuth

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL; // Ensure this is defined in your environment

// Define types for the API response data
type AttendanceDetail = {
  date: string;
  status: 'Present' | 'Absent';
  subName: {
    _id: string;
    subName: string;
    sessions: string; // Assuming sessions is a string, convert to number if needed
  };
  _id: string;
};

type StudentDetailsResponse = {
  _id: string;
  name: string;
  rollNum: number;
  sclassName: any; // Define more specifically if needed
  school: any; // Define more specifically if needed
  role: string;
  attendance: AttendanceDetail[];
  examResult: any[]; // Define more specifically if needed
  __v: number;
};

// Type for processed attendance data
type SubjectAttendanceSummary = {
  subject: string;
  present: number;
  totalSessions: number;
  attendancePercentage: string;
  details: { date: string; status: 'Present' | 'Absent' }[];
};

const AttendanceOverview = () => {
  const { userDetails } = useAuth();
  const [attendanceOverviewData, setAttendanceOverviewData] = useState<SubjectAttendanceSummary[]>([]);
  const [overallAttendancePercentage, setOverallAttendancePercentage] = useState('0.00%');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State to manage which subject's details are visible
  const [expandedSubjectIndex, setExpandedSubjectIndex] = useState<number | null>(null);

  const toggleDetails = (index: number) => {
    setExpandedSubjectIndex(expandedSubjectIndex === index ? null : index);
  };

  useEffect(() => {
    const fetchAttendanceData = async () => {
      if (!userDetails?._id) {
        setError('Student ID not available.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const studentId = userDetails._id;
        const response = await axios.get<StudentDetailsResponse>(`${BASE_URL}/Student/${studentId}`);
        const rawAttendance = response.data.attendance;

        // Process raw attendance data into summary by subject
        const subjectMap = new Map<string, SubjectAttendanceSummary>();
        let totalPresent = 0;
        let totalSessionsAcrossAllSubjects = 0;

        rawAttendance.forEach(record => {
          const subjectName = record.subName.subName;
          const sessions = parseInt(record.subName.sessions || '0', 10); // Parse sessions to number

          if (!subjectMap.has(subjectName)) {
            subjectMap.set(subjectName, {
              subject: subjectName,
              present: 0,
              totalSessions: sessions, // Initialize with total sessions from subject
              attendancePercentage: '0%',
              details: [],
            });
          }

          const subjectSummary = subjectMap.get(subjectName)!;
          if (record.status === 'Present') {
            subjectSummary.present += 1;
            totalPresent += 1;
          }
          subjectSummary.details.push({
            date: new Date(record.date).toLocaleDateString(), // Format date
            status: record.status,
          });
        });

        const processedData: SubjectAttendanceSummary[] = Array.from(subjectMap.values()).map(summary => {
          // Ensure totalSessions is not zero to avoid division by zero
          const percentage = summary.totalSessions > 0
            ? ((summary.present / summary.totalSessions) * 100).toFixed(2)
            : '0.00';
          return {
            ...summary,
            attendancePercentage: `${percentage}%`,
          };
        });

        setAttendanceOverviewData(processedData);

        // Calculate overall attendance
        // Sum up total sessions from all subjects in the processed data
        totalSessionsAcrossAllSubjects = processedData.reduce((sum, current) => sum + current.totalSessions, 0);

        const overallPercentage = totalSessionsAcrossAllSubjects > 0
          ? ((totalPresent / totalSessionsAcrossAllSubjects) * 100).toFixed(2)
          : '0.00';
        setOverallAttendancePercentage(`${overallPercentage}%`);

      } catch (err: any) {
        console.error('Error fetching attendance data:', err);
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch attendance data from server.');
        } else if (err.request) {
          setError('No response from server. Check your internet connection.');
        } else {
          setError('An unexpected error occurred while fetching attendance data.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAttendanceData();
  }, [userDetails?._id]); // Re-fetch when student ID changes

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F86F7" />
        <Text style={styles.loadingText}>Loading attendance data...</Text>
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
      {/* Main Title */}
      <View style={styles.mainTitleContainer}>
        <FontAwesome5 name="chart-bar" size={24} color="#333" /> {/* Chart icon */}
        <Text style={styles.mainTitle}>Attendance Overview</Text>
      </View>

      {/* Attendance Overview Card */}
      <View style={styles.card}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.tableHeaderCell, { flex: 2 }]}> {/* Subject takes more space */}
             <Text style={styles.tableHeaderText}>Subject</Text>
          </View>
          <View style={styles.tableHeaderCell}>
             <Text style={styles.tableHeaderText}>Present</Text>
          </View>
           <View style={styles.tableHeaderCell}>
             <Text style={styles.tableHeaderText}>Total Sessions</Text>
          </View>
           <View style={styles.tableHeaderCell}>
             <Text style={styles.tableHeaderText}>Attendance %</Text>
          </View>
           <View style={[styles.tableHeaderCell, { flex: 1.5, justifyContent: 'flex-end' }]}> {/* Details column */}
             <Text style={styles.tableHeaderText}>Details</Text>
          </View>
        </View>

        {/* Table Rows */}
        {attendanceOverviewData.length > 0 ? (
          attendanceOverviewData.map((item, index) => (
            <View key={index}>
              <View
                style={[
                  styles.tableRow,
                  index % 2 === 0 ? styles.evenRow : styles.oddRow, // Alternate row colors
                ]}
              >
                <Text style={[styles.tableCell, { flex: 2 }]}>{item.subject}</Text>
                <Text style={styles.tableCell}>{item.present}</Text>
                <Text style={styles.tableCell}>{item.totalSessions}</Text>
                <Text style={styles.tableCell}>{item.attendancePercentage}</Text>
                <TouchableOpacity
                  style={[styles.tableCell, styles.detailsButton]}
                  onPress={() => toggleDetails(index)}
                >
                  <Text style={styles.detailsButtonText}>
                    {expandedSubjectIndex === index ? '^ DETAILS' : 'DETAILS'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Attendance Details Section (conditionally rendered) */}
              {expandedSubjectIndex === index && (
                <View style={styles.detailsSection}>
                  <Text style={styles.detailsSectionTitle}>Attendance Details</Text>
                   {/* Details Table Header */}
                  <View style={styles.detailsTableHeader}>
                    <Text style={[styles.detailsTableHeaderText, { flex: 2 }]}>Date</Text>
                    <Text style={[styles.detailsTableHeaderText, { flex: 1 }]}>Status</Text>
                  </View>
                  {/* Details Table Rows */}
                  {item.details.length > 0 ? (
                    item.details.map((detail, detailIndex) => (
                      <View
                        key={detailIndex}
                        style={[
                          styles.detailsTableRow,
                          detailIndex % 2 === 0 ? styles.evenRow : styles.oddRow, // Alternate row colors
                        ]}
                      >
                        <Text style={[styles.detailsTableCell, { flex: 2 }]}>{detail.date}</Text>
                        <Text style={[styles.detailsTableCell, { flex: 1 }]}>{detail.status}</Text>
                      </View>
                    ))
                  ) : (
                    <View style={styles.noDataContainer}>
                      <Text style={styles.noDataText}>No detailed attendance records for this subject.</Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          ))
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No attendance data available.</Text>
          </View>
        )}

        {/* Overall Attendance Summary */}
        <View style={styles.overallSummary}>
           <FontAwesome5 name="chart-bar" size={18} color="#555" /> {/* Chart icon */}
           <Text style={styles.overallSummaryText}>Overall Attendance Percentage:</Text>
           <Text style={styles.overallSummaryValue}>{overallAttendancePercentage}</Text> {/* Display calculated value */}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // Light grey background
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
    justifyContent: 'center', // Center the title
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10, // Slightly larger border radius
    paddingBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6, // Slightly larger shadow radius
    elevation: 4, // Increased elevation for Android shadow
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7',
    paddingVertical: 12, // Increased vertical padding
    paddingHorizontal: 15,
  },
   tableHeaderCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableHeaderText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13, // Slightly larger font size
    marginLeft: 5,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 15, // Increased vertical padding
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  evenRow: {
    backgroundColor: '#FFFFFF',
  },
  oddRow: {
    backgroundColor: '#F9F9F9',
  },
  tableCell: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  detailsButton: {
    flex: 1.5,
    backgroundColor: '#E0E0E0', // Lighter grey button
    paddingVertical: 6, // Adjusted padding
    paddingHorizontal: 12, // Adjusted padding
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsButtonText: {
    color: '#333', // Darker text for contrast
    fontSize: 11, // Slightly smaller font
    fontWeight: 'bold',
  },
  detailsSection: {
    padding: 15,
    backgroundColor: '#F0F0F0', // Lighter background for details
    borderTopWidth: 1,
    borderTopColor: '#ddd', // Slightly darker border
  },
  detailsSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  detailsTableHeader: {
    flexDirection: 'row',
    backgroundColor: '#66A3FF', // Slightly lighter blue for details header
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginBottom: 0,
  },
  detailsTableHeaderText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13, // Match main header text size
  },
  detailsTableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  detailsTableCell: {
    fontSize: 14,
    color: '#333',
  },
  overallSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 15,
    paddingHorizontal: 15, // Add horizontal padding
    borderTopWidth: 1, // Add a top border
    borderTopColor: '#eee', // Light grey border
    marginTop: 15, // Add space above the summary
  },
  overallSummaryText: {
    fontSize: 16,
    color: '#333',
    marginRight: 5,
  },
  overallSummaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  noDataContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#777',
  },
});

export default AttendanceOverview;