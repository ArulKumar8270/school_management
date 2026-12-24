import React from 'react';
import { Box, ToggleButtonGroup, ToggleButton, Button, Tooltip } from '@mui/material';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import DownloadIcon from '@mui/icons-material/Download';
import { exportToExcel } from '../utils/exportToExcel';

/**
 * Toolbar for list pages: view mode toggle (list/cards) and Excel export.
 * @param {string} viewMode - 'list' | 'cards'
 * @param {function} onViewModeChange - (event, value) => setViewMode(value)
 * @param {Array<{ id, label }>} exportColumns - Columns for Excel (same as table columns, without Actions)
 * @param {Array<Object>} exportRows - Data rows to export (filtered list)
 * @param {string} exportFilename - Excel filename without extension
 * @param {boolean} showViewToggle - If true, show List/Cards toggle (e.g. for ShowClasses)
 */
const ListViewToolbar = ({
  viewMode = 'list',
  onViewModeChange,
  exportColumns = [],
  exportRows = [],
  exportFilename = 'export',
  showViewToggle = false,
}) => {
  const handleExport = () => {
    exportToExcel(exportColumns, exportRows, exportFilename);
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 1 }}>
      {showViewToggle && onViewModeChange && (
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={onViewModeChange}
          size="small"
          aria-label="view mode"
        >
          <ToggleButton value="list" aria-label="list view">
            <Tooltip title="List view">
              <ViewListIcon />
            </Tooltip>
          </ToggleButton>
          <ToggleButton value="cards" aria-label="cards view">
            <Tooltip title="Cards view">
              <ViewModuleIcon />
            </Tooltip>
          </ToggleButton>
        </ToggleButtonGroup>
      )}
      <Button
        variant="outlined"
        size="small"
        startIcon={<DownloadIcon />}
        onClick={handleExport}
        disabled={!exportRows || exportRows.length === 0}
      >
        Export to Excel
      </Button>
    </Box>
  );
};

export default ListViewToolbar;
