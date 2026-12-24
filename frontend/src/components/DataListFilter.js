import React from 'react';
import { Box, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

/**
 * Reusable filter bar for data listing pages.
 * @param {string} searchValue - Current search text
 * @param {function} onSearchChange - (e) => setSearch(e.target.value)
 * @param {string} searchPlaceholder - Placeholder for search input
 * @param {array} selectFilters - Optional. [{ label, value, onChange, options: [{ value, label }] }]
 */
const DataListFilter = ({
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  selectFilters = [],
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 2,
        alignItems: 'center',
        mb: 2,
      }}
    >
      <TextField
        size="small"
        placeholder={searchPlaceholder}
        value={searchValue}
        onChange={onSearchChange}
        InputProps={{
          startAdornment: <SearchIcon sx={{ color: 'action.active', mr: 1 }} />,
        }}
        sx={{ minWidth: 220 }}
      />
      {selectFilters.map((filter) => (
        <FormControl key={filter.label} size="small" sx={{ minWidth: 180 }}>
          <InputLabel>{filter.label}</InputLabel>
          <Select
            value={filter.value ?? ''}
            onChange={filter.onChange}
            label={filter.label}
          >
            <MenuItem value="">All</MenuItem>
            {(filter.options || []).map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label ?? opt.value}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ))}
    </Box>
  );
};

export default DataListFilter;
