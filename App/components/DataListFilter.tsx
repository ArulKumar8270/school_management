import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export type SelectFilterOption = { value: string; label: string };

export type SelectFilter = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectFilterOption[];
};

type DataListFilterProps = {
  searchValue: string;
  onSearchChange: (text: string) => void;
  searchPlaceholder?: string;
  selectFilters?: SelectFilter[];
};

export default function DataListFilter({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  selectFilters = [],
}: DataListFilterProps) {
  const [openFilterKey, setOpenFilterKey] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <MaterialIcons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={searchPlaceholder}
          placeholderTextColor="#999"
          value={searchValue}
          onChangeText={onSearchChange}
        />
      </View>
      {selectFilters.map((filter) => {
        const isOpen = openFilterKey === filter.label;
        const selectedLabel = filter.options.find((o) => o.value === filter.value)?.label ?? 'All';
        return (
          <View key={filter.label} style={styles.filterWrap}>
            <Text style={styles.filterLabel}>{filter.label}</Text>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setOpenFilterKey(isOpen ? null : filter.label)}
            >
              <Text style={styles.filterButtonText}>{selectedLabel}</Text>
              <MaterialIcons name={isOpen ? 'arrow-drop-up' : 'arrow-drop-down'} size={24} color="#333" />
            </TouchableOpacity>
            <Modal
              visible={isOpen}
              transparent
              animationType="fade"
              onRequestClose={() => setOpenFilterKey(null)}
            >
              <Pressable style={styles.modalOverlay} onPress={() => setOpenFilterKey(null)}>
                <View style={styles.modalContent}>
                  <ScrollView keyboardShouldPersistTaps="handled">
                    <TouchableOpacity
                      style={styles.modalItem}
                      onPress={() => {
                        filter.onChange('');
                        setOpenFilterKey(null);
                      }}
                    >
                      <Text style={styles.modalItemText}>All</Text>
                    </TouchableOpacity>
                    {filter.options.map((opt) => (
                      <TouchableOpacity
                        key={opt.value}
                        style={styles.modalItem}
                        onPress={() => {
                          filter.onChange(opt.value);
                          setOpenFilterKey(null);
                        }}
                      >
                        <Text style={styles.modalItemText}>{opt.label ?? opt.value}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </Pressable>
            </Modal>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    minWidth: 180,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 15,
    color: '#333',
  },
  filterWrap: {
    minWidth: 140,
  },
  filterLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  filterButtonText: {
    fontSize: 14,
    color: '#333',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    maxHeight: 320,
    minWidth: 220,
  },
  modalItem: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
  },
});
