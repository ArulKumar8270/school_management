import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform, // Import Platform for dropdown
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons'; // Example icon library
import { useRouter } from 'expo-router'; // Import useRouter
// You might need a library for the dropdown/picker, e.g., '@react-native-picker/picker'
// import { Picker } from '@react-native-picker/picker';

const { width } = Dimensions.get('window');

// Define a type for a fee item
type FeeItem = {
  id: string;
  studentName: string;
  schoolName: string;
  className: string;
  amount: number;
  paymentMethod: string;
  date: string; // Assuming date is a string for display
};

const AdminFees = () => {
  const router = useRouter();

  // Placeholder data for fees - replace with actual data fetching logic
  const [feesData, setFeesData] = useState<FeeItem[]>([
    { id: 'fee-1', studentName: 'Arul', schoolName: 'XYZ School', className: 'Class A', amount: 2000, paymentMethod: 'Online', date: '2025-03-18' },
    { id: 'fee-2', studentName: 'Arul', schoolName: 'XYZ School', className: 'Class A', amount: 5000, paymentMethod: 'Online', date: '2025-03-20' },
    { id: 'fee-3', studentName: 'Arul', schoolName: 'XYZ School', className: 'Class A', amount: 41243512, paymentMethod: 'Online', date: '2025-03-21' },
    // Add more fee records as needed
  ]);

  // State for filtering
  const [selectedStudent, setSelectedStudent] = useState('All Students'); // State for selected student filter
  // Placeholder for student list for the filter dropdown
  const [studentList, setStudentList] = useState(['All Students', 'Arul', 'Student B', 'Student C']); // Replace with fetched student list

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5); // Default rows per page

  // Filter data based on selected student
  const filteredFees = selectedStudent === 'All Students'
    ? feesData
    : feesData.filter(fee => fee.studentName === selectedStudent);

  // Calculate data for the current page from filtered data
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentFees = filteredFees.slice(indexOfFirstItem, indexOfLastItem);

  // Total pages for filtered data
  const totalPages = Math.ceil(filteredFees.length / itemsPerPage);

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

  // Display range text for filtered data
  const startItem = filteredFees.length > 0 ? indexOfFirstItem + 1 : 0;
  const endItem = Math.min(indexOfLastItem, filteredFees.length);
  const rangeText = `${startItem}-${endItem} of ${filteredFees.length}`;

  // Handler for changing items per page (placeholder)
  const handleItemsPerPageChange = (itemValue: string) => {
    setItemsPerPage(parseInt(itemValue, 10));
    setCurrentPage(1); // Reset to first page when items per page changes
  };

  return (
    <View style={styles.container}>
      {/* Filter Section */}
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Filter by Student</Text>
        {/* Placeholder for the Student Filter Dropdown */}
        {/* You would typically use a Picker or a custom dropdown component here */}
        <View style={styles.dropdownPlaceholder}>
           <Text>{selectedStudent}</Text>
           <MaterialIcons name="arrow-drop-down" size={24} color="#555" />
           {/* Example using Picker (requires installation): */}
           {/* <Picker
             selectedValue={selectedStudent}
             style={styles.picker}
             onValueChange={(itemValue, itemIndex) => setSelectedStudent(itemValue)}
           >
             {studentList.map((student, index) => (
               <Picker.Item key={index} label={student} value={student} />
             ))}
           </Picker> */}
        </View>
      </View>


      {/* Fees Table/List Card */}
      <View style={styles.card}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.headerCell, styles.studentHeader]}>
             <FontAwesome5 name="user-alt" size={16} color="#fff" style={styles.headerIcon} /> {/* User icon */}
            <Text style={styles.headerText}>Student</Text>
          </View>
          <View style={[styles.headerCell, styles.schoolHeader]}>
             <MaterialIcons name="school" size={16} color="#fff" style={styles.headerIcon} /> {/* School icon */}
            <Text style={styles.headerText}>School</Text>
          </View>
          <View style={[styles.headerCell, styles.classHeader]}>
             <MaterialIcons name="class" size={16} color="#fff" style={styles.headerIcon} /> {/* Class icon */}
            <Text style={styles.headerText}>Class</Text>
          </View>
          <View style={[styles.headerCell, styles.amountHeader]}>
             <FontAwesome5 name="dollar-sign" size={16} color="#fff" style={styles.headerIcon} /> {/* Dollar icon */}
            <Text style={styles.headerText}>Amount</Text>
          </View>
          <View style={[styles.headerCell, styles.paymentMethodHeader]}>
             <MaterialIcons name="payment" size={16} color="#fff" style={styles.headerIcon} /> {/* Payment icon */}
            <Text style={styles.headerText}>Payment{"\n"}Method</Text> {/* Use \n for line break */}
          </View>
          <View style={[styles.headerCell, styles.dateHeader]}>
             <MaterialIcons name="date-range" size={16} color="#fff" style={styles.headerIcon} /> {/* Date icon */}
            <Text style={styles.headerText}>Date</Text>
          </View>
        </View>

        {/* Table Rows */}
        <ScrollView>
          {currentFees.map((fee) => (
            <View key={fee.id} style={styles.tableRow}>
              <View style={[styles.dataCell, styles.studentCell]}>
                <Text style={styles.dataText}>{fee.studentName}</Text>
              </View>
              <View style={[styles.dataCell, styles.schoolCell]}>
                <Text style={styles.dataText}>{fee.schoolName}</Text>
              </View>
              <View style={[styles.dataCell, styles.classCell]}>
                <Text style={styles.dataText}>{fee.className}</Text>
              </View>
              <View style={[styles.dataCell, styles.amountCell]}>
                <Text style={styles.dataText}>${fee.amount}</Text>
              </View>
              <View style={[styles.dataCell, styles.paymentMethodCell]}>
                <Text style={styles.dataText}>{fee.paymentMethod}</Text>
              </View>
              <View style={[styles.dataCell, styles.dateCell]}>
                <Text style={styles.dataText}>{fee.date}</Text>
              </View>
            </View>
          ))}
           {currentFees.length === 0 && (
            <View style={styles.noDataRow}>
              <Text style={styles.noDataText}>No fee records found.</Text>
            </View>
          )}
        </ScrollView>

        {/* Pagination */}
        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page:</Text>
           {/* Placeholder for Items per page Picker */}
           <View style={styles.itemsPerPageDropdown}>
              <Text>{itemsPerPage}</Text>
              <MaterialIcons name="arrow-drop-down" size={24} color="#555" />
              {/* Example using Picker (requires installation): */}
              {/* <Picker
                selectedValue={itemsPerPage.toString()}
                style={styles.pickerSmall}
                onValueChange={(itemValue, itemIndex) => handleItemsPerPageChange(itemValue)}
              >
                <Picker.Item label="5" value="5" />
                <Picker.Item label="10" value="10" />
                <Picker.Item label="20" value="20" />
              </Picker> */}
           </View>

          <Text style={styles.paginationText}>{rangeText}</Text>
          <TouchableOpacity onPress={handlePrevPage} disabled={currentPage === 1}>
            <MaterialIcons name="chevron-left" size={24} color={currentPage === 1 ? '#ccc' : '#333'} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNextPage} disabled={currentPage === totalPages || totalPages === 0}>
             <MaterialIcons name="chevron-right" size={24} color={currentPage === totalPages || totalPages === 0 ? '#ccc' : '#333'} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
  },
  filterContainer: {
    marginBottom: 15,
    width: '100%',
    maxWidth: 800, // Match card max width
    alignSelf: 'center', // Center the filter container
  },
  filterLabel: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  dropdownPlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  // picker: { // Style for @react-native-picker/picker
  //   height: 50,
  //   width: '100%',
  //   color: '#333',
  // },
  card: {
    width: '100%', // Take full width
    maxWidth: 800, // Optional: Limit max width for larger screens
    alignSelf: 'center', // Center the card
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden', // Clip content to border radius
    flex: 1, // Allow card to take available space
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#4F86F7', // Blue header background
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  headerCell: {
    flex: 1, // Equal flex for all headers initially, adjust below
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    marginBottom: 3, // Space between icon and text
  },
  headerText: {
    color: '#fff', // White text
    fontWeight: 'bold',
    fontSize: 12, // Smaller font size for headers
    textAlign: 'center', // Center header text
  },
  // Adjust flex for specific headers based on content width
  studentHeader: { flex: 1.5 },
  schoolHeader: { flex: 1.5 },
  classHeader: { flex: 1 },
  amountHeader: { flex: 1 },
  paymentMethodHeader: { flex: 1.5 },
  dateHeader: { flex: 1.5 },

  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee', // Light grey separator
    alignItems: 'center',
  },
   noDataRow: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#555',
  },
  dataCell: {
    flex: 1, // Equal flex for all data cells initially, adjust below
    justifyContent: 'center',
    paddingHorizontal: 5, // Add horizontal padding to data cells
  },
  dataText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center', // Center data text
  },
  // Adjust flex for specific data cells to match headers
  studentCell: { flex: 1.5, textAlign: 'left' }, // Align student name left
  schoolCell: { flex: 1.5 },
  classCell: { flex: 1 },
  amountCell: { flex: 1 },
  paymentMethodCell: { flex: 1.5 },
  dateCell: { flex: 1.5 },

  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end', // Align pagination to the right
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee', // Light grey separator
  },
  paginationText: {
    fontSize: 14,
    color: '#555',
    marginHorizontal: 5, // Reduced margin
  },
   itemsPerPageDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    paddingVertical: 5,
    paddingHorizontal: 8,
    marginRight: 10,
   },
  // pickerSmall: { // Style for @react-native-picker/picker for items per page
  //   height: 30,
  //   width: 60, // Adjust width as needed
  //   color: '#333',
  // },
});

export default AdminFees;