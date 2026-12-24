import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    examsList: [],
    examDetails: null,
    loading: false,
    error: null,
    response: null, // For success/failure messages from actions like create/delete
    getresponse: null, // For messages when fetching lists (e.g., no data found)
};

const examSlice = createSlice({
    name: 'exam',
    initialState,
    reducers: {
        getRequest: (state) => {
            state.loading = true;
            state.error = null;
            state.response = null;
            state.getresponse = null;
        },
        getSuccess: (state, action) => {
            state.examsList = action.payload;
            state.loading = false;
            state.error = null;
            state.getresponse = null;
        },
        detailsSuccess: (state, action) => {
            state.examDetails = action.payload;
            state.loading = false;
            state.error = null;
        },
        createSuccess: (state, action) => {
            state.response = 'added'; // Indicate successful creation
            state.loading = false;
            state.error = null;
        },
        updateSuccess: (state, action) => {
            state.response = 'updated'; // Indicate successful update
            state.loading = false;
            state.error = null;
        },
        deleteSuccess: (state, action) => {
            state.response = 'deleted'; // Indicate successful deletion
            state.loading = false;
            state.error = null;
        },
        getFailed: (state, action) => {
            state.response = action.payload; // For specific failure messages
            state.loading = false;
            state.error = null;
        },
        getFailedTwo: (state, action) => {
            state.examsList = []; // Clear list on failure to fetch
            state.getresponse = action.payload; // For messages like "no data found"
            state.loading = false;
            state.error = null;
        },
        getError: (state, action) => {
            state.loading = false;
            state.error = action.payload; // For network or server errors
        },
        resetStatus: (state) => {
            state.response = null;
            state.error = null;
            state.getresponse = null;
        },
        // You might want to add a reducer to clear examDetails when navigating away
        clearExamDetails: (state) => {
            state.examDetails = null;
        }
    },
});

export const {
    getRequest,
    getSuccess,
    detailsSuccess,
    createSuccess,
    updateSuccess,
    deleteSuccess,
    getFailed,
    getFailedTwo,
    getError,
    resetStatus,
    clearExamDetails
} = examSlice.actions;

export const examReducer = examSlice.reducer;