import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Paper,
  Box,
  Typography,
  CircularProgress,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  Stack,
} from "@mui/material";
import DataListFilter from "../../../components/DataListFilter";
import ListViewToolbar from "../../../components/ListViewToolbar";
import styled from "styled-components";
import TableTemplate from "../../../components/TableViewTemplate";
import { getAPI } from '../../../redux/getApiRelated/getApiHandle';
import { useNavigate } from "react-router-dom";

const SchoolList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { listData, loading } = useSelector((state) => state.getAPI);
  const [selectedSchool, setSelectedSchool] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getAPI("?role=Admin", "Admin"));
  }, [dispatch]);

  // Extract unique school names
  const uniqueSchools = [...new Set(listData?.map((admin) => admin.schoolName))];

  const handleSchoolChange = (event) => {
    setSelectedSchool(event.target.value);
  };

  const filteredSchools = listData?.filter((admin) => {
    const matchSchool = !selectedSchool || admin.schoolName === selectedSchool;
    const matchSearch = !search || [admin.name, admin.email, admin.schoolName].some(
      (v) => String(v ?? '').toLowerCase().includes(search.toLowerCase())
    );
    return matchSchool && matchSearch;
  });

  const schoolExportColumns = [
  { id: "name", label: "Name" },
  { id: "email", label: "Email" },
  { id: "school", label: "School" },
];
const schoolExportRows = filteredSchools?.map((admin) => ({
  name: admin.name,
  email: admin.email,
  school: admin.schoolName,
})) ?? [];

const schoolRows = filteredSchools?.map((admin) => ({
    name: admin.name,
    email: admin.email,  
    school: admin.schoolName,
    actions: (
      <Stack direction="row" spacing={1}>
        <Button variant="contained" color="primary" size="small" onClick={() => navigate(`/Admin/teachers?schoolId=${admin._id}`)}>
          Teacher
        </Button>
        <Button variant="contained" color="secondary" size="small" onClick={() => navigate(`/Admin/students?schoolId=${admin._id}`)}>   
          Student
        </Button>
        <Button variant="contained" color="success" size="small" onClick={() => navigate(`/Admin/subjects?schoolId=${admin._id}`)}>
          Subject
        </Button>
        <Button variant="contained" color="warning" size="small" onClick={() => navigate(`/Admin/Adminregister/${admin._id}`)}>
          Edit
        </Button>
      </Stack>
    ),
  }));

  return (
    <StyledContainer>
      {loading ? (
        <LoadingContainer>
          <CircularProgress size={50} />
          <Typography variant="h6" sx={{ mt: 2, color: "#555" }}>
            Loading Schools...
          </Typography>
        </LoadingContainer>
      ) : listData?.length === 0 ? (
        <NoDataContainer>
          <Typography variant="h5" color="error">
            🚫 No Schools Found
          </Typography>
        </NoDataContainer>
      ) : (
        <StyledPaper>
          <DataListFilter
            searchValue={search}
            onSearchChange={(e) => setSearch(e.target.value)}
            searchPlaceholder="Search by name, email, school..."
            selectFilters={[{
              label: 'School',
              value: selectedSchool,
              onChange: handleSchoolChange,
              options: uniqueSchools.map((s) => ({ value: s, label: s })),
            }]}
          />
          <ListViewToolbar
            exportColumns={schoolExportColumns}
            exportRows={schoolExportRows}
            exportFilename="schools-list"
          />

          <Box sx={{ mt: 3 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
              School List
            </Typography>
            <TableTemplate columns={schoolColumns} rows={schoolRows} />
          </Box>
        </StyledPaper>
      )}
    </StyledContainer>
  );
};

export default SchoolList;

const StyledContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
`;

const StyledPaper = styled(Paper)`
  width: 100%;
  padding: 20px;
  border-radius: 12px;
  box-shadow: none !important;
`;

const LoadingContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 50vh;
`;

const NoDataContainer = styled(Box)`
  text-align: center;
  padding: 20px;
`;

const schoolColumns = [
  { id: "name", label: "👤 Name", minWidth: 200 },
  { id: "email", label: "📧 Email", minWidth: 250 },
  { id: "school", label: "🏫 School", minWidth: 200 },
  { id: "actions", label: "⚡ Actions", minWidth: 250 },
];
