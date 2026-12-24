import * as XLSX from 'xlsx';

/**
 * Export data to Excel file.
 * @param {Array<{ id: string, label: string }>} columns - Column definitions (id = row key, label = sheet header)
 * @param {Array<Object>} rows - Array of row objects (e.g. { name: 'x', rollNum: 1 })
 * @param {string} filename - Download filename without extension (e.g. 'students-list')
 */
export function exportToExcel(columns, rows, filename = 'export') {
  const headers = columns.map((col) => col.label);
  const data = rows.map((row) =>
    columns.map((col) => {
      const val = row[col.id];
      return val != null ? String(val) : '';
    })
  );
  const wsData = [headers, ...data];
  const ws = XLSX.utils.aoa_to_sheet(wsData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  const safeName = `${filename.replace(/[^a-z0-9_-]/gi, '_')}.xlsx`;
  XLSX.writeFile(wb, safeName);
}
