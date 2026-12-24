import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; // Example icon library
import { useRouter } from 'expo-router'; // Import useRouter

const { width } = Dimensions.get('window');

// Define a type for a class item (similar to AdminClasses)
type ClassItem = {
  id: string;
  name: string;
};

const ChooseClassForSubject = () => {
  const router = useRouter();

  // Placeholder data for classes - replace with actual data fetching logic
  const [classesData, setClassesData] = useState<ClassItem[]>([
    { id: 'class-a', name: 'Class A' },
    { id: 'class-b', name: 'Class B' },
    { id: 'class-c', name: 'Class C' },
    { id: 'class-d', name: 'Class D' },
    { id: 'class-e', name: 'Class E' },
    { id: 'class-f', name: 'Class F' },
    // Add more classes as needed
  ]);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5); // Default rows per page

  // Calculate data for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentClasses = classesData.slice(indexOfFirstItem, indexOfLastItem);

  // Total pages
  const totalPages = Math.ceil(classesData.length / itemsPerPage);

  // Handler for choosing a class
  const handleChooseClass = (classId: string) => {
    console.log(`Choosing class with ID: ${classId} to add subjects`);
    // Navigate to the Add Subjects page, passing the classId
    router.push(`/admin/pages/add-subjects/${classId}`); // Navigate to the Add Subjects page with classId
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
  const startItem = classesData.length > 0 ? indexOfFirstItem + 1 : 0;
  const endItem = Math.min(indexOfLastItem, classesData.length);
  const rangeText = `${startItem}-${endItem} of ${classesData.length}`;

  return (
    <View style={styles.container}>
      {/* Main Title */}
      <View style={styles.mainTitleContainer}>
        <Text style={styles.mainTitle}>Choose a Class</Text>
      </View>

      {/* Classes Table/List Card */}
      <View style={styles.card}>
        {/* Table Header */}
        <View style={styles.tableHeader}>
          <View style={[styles.headerCell, styles.classNameHeader]}>
             <MaterialIcons name="school" size={18} color="#fff" style={styles.headerIcon} /> {/* School icon */}
            <Text style={styles.headerText}>Class Name</Text>
          </View>
          <View style={[styles.headerCell, styles.actionsHeader]}>
            <Text style={styles.headerText}>Actions</Text>
          </View>
        </View>

        {/* Table Rows */}
        <ScrollView>
          {currentClasses.map((classItem) => (
            <View key={classItem.id} style={styles.tableRow}>
              <View style={[styles.dataCell, styles.classNameCell]}>
                <Text style={styles.dataText}>{classItem.name}</Text>
              </View>
              <View style={[styles.dataCell, styles.actionsCell]}>
                <TouchableOpacity style={styles.chooseButton} onPress={() => handleChooseClass(classItem.id)}>
                  <Text style={styles.chooseButtonText}>CHOOSE</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Pagination */}
        <View style={styles.paginationContainer}>
          <Text style={styles.paginationText}>Rows per page: {itemsPerPage}</Text>
          {/* You might want a dropdown/picker here for itemsPerPage */}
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
    backgroundColor: '#F3F4F6', // Light grey background
    padding: 15,
    alignItems: 'center', // Center content horizontally
  },
  mainTitleContainer: {
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  card: {
    width: '100%', // Take full width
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center header text
  },
   headerIcon: {
    marginRight: 5,
  },
  headerText: {
    color: '#fff', // White text
    fontWeight: 'bold',
    fontSize: 14,
  },
  classNameHeader: {
    flex: 3, // Class Name column width
    justifyContent: 'flex-start', // Align class name header to the left
    paddingLeft: 10,
  },
  actionsHeader: {
    flex: 1.5, // Actions column width
    justifyContent: 'center', // Center actions header
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee', // Light grey separator
    alignItems: 'center',
  },
  dataCell: {
     justifyContent: 'center', // Center data text vertically
  },
  dataText: {
    fontSize: 14,
    color: '#333',
  },
  classNameCell: {
    flex: 3,
     paddingLeft: 10,
  },
  actionsCell: {
    flex: 1.5,
    flexDirection: 'row',
    justifyContent: 'center', // Center the choose button
    alignItems: 'center',
  },
  chooseButton: {
    backgroundColor: '#4F86F7', // Blue button color
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  chooseButtonText: {
    color: '#fff', // White text
    fontSize: 14,
    fontWeight: 'bold',
  },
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
    marginHorizontal: 10,
  },
});

export default ChooseClassForSubject;