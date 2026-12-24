import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const AdminDashboard = () => {
  const users = [
    { name: 'kapildev', email: 'kapildev9025@gamil.com', school: 'tvhss', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] },
    { name: 'XYZ', email: 'xyz@gmail.com', school: 'XYZ School', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] },
    { name: 'test school', email: 'testschool@123.com', school: 'test school', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] },
    { name: 'asdfasdf', email: 'testschool34@123.com', school: 'asdfasdfsdfkhassdf', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] }
  ];

  return (
    <View style={styles.container}>
      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.header}>Dashboard</Text> {/* Text wrapped */}
        {/* Table */}
        <ScrollView horizontal style={styles.tableContainer}>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.tableHeaderText}>Name</Text> {/* Text wrapped */}
              <Text style={styles.tableHeaderText}>Email</Text> {/* Text wrapped */}
              <Text style={styles.tableHeaderText}>School</Text> {/* Text wrapped */}
              <Text style={styles.tableHeaderText}>Actions</Text> {/* Text wrapped */}
            </View>
            {users.map((user, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={styles.tableCell}>{user.name}</Text> {/* Text wrapped */}
                <Text style={styles.tableCell}>{user.email}</Text> {/* Text wrapped */}
                <Text style={styles.tableCell}>{user.school}</Text> {/* Text wrapped */}
                <View style={styles.actionsContainer}>
                  {user.actions.map((action, i) => (
                    <TouchableOpacity key={i} style={styles.actionButton}>
                      <Text>{action}</Text> {/* Text wrapped */}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
  },
  sidebar: {
    width: 200,
    backgroundColor: '#FFFFFF',
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  sidebarHeader: { // Style for the title and toggle container
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sidebarToggleButton: { // Style for the collapse button inside sidebar
    padding: 5,
  },
  sidebarToggleButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555', // Adjust color as needed
  },
  sidebarLink: {
    paddingVertical: 10,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  // Removed the original toggleButton style as it's replaced
  // toggleButton: {
  //   backgroundColor: '#4F46E5',
  //   padding: 10,
  //   borderRadius: 5,
  //   marginBottom: 20,
  // },
  expandButton: { // Style for the expand button when sidebar is closed
    backgroundColor: '#4F46E5', // Example background
    padding: 10,
    borderRadius: 5,
    position: 'absolute', // Position it fixed on the screen
    top: 20, // Adjust position
    left: 20, // Adjust position
    zIndex: 10, // Ensure it's above content
  },
  expandButtonText: {
    color: '#fff', // Example text color
    fontSize: 18,
    fontWeight: 'bold',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  tableContainer: {
    flex: 1,
  },
  table: {
    width: '100%',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#E5E7EB',
    padding: 10,
  },
  tableHeaderText: {
    flex: 1,
    fontWeight: 'bold',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tableCell: {
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: '#4F46E5',
    padding: 5,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});

export default AdminDashboard;