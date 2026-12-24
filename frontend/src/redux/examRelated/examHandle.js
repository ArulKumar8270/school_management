import axios from 'axios';
import {
    getRequest,
    getSuccess,
    detailsSuccess,
    createSuccess,
    updateSuccess,
    deleteSuccess,
    getFailed,
    getFailedTwo,
    getError,
    resetStatus
} from './examSlice';

const BASE_URL = process.env.REACT_APP_BASE_URL;

export const createExam = (fields) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.post(`${BASE_URL}/ExamCreate`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(createSuccess());
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};

export const getAllExams = (schoolId) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.get(`${BASE_URL}/ExamsBySchool/${schoolId}`);
        if (result.data.message) {
            dispatch(getFailedTwo(result.data.message));
        } else {
            dispatch(getSuccess(result.data));
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};

export const getExamsByClass = (classId) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.get(`${BASE_URL}/ExamsByClass/${classId}`);
        if (result.data.message) {
            dispatch(getFailedTwo(result.data.message));
        } else {
            dispatch(getSuccess(result.data));
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};

export const getExamDetail = (examId) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.get(`${BASE_URL}/Exam/${examId}`);
        if (result.data) {
            dispatch(detailsSuccess(result.data));
        } else {
            dispatch(getFailed("Exam not found"));
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};

export const updateExam = (examId, fields) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.put(`${BASE_URL}/Exam/${examId}`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(updateSuccess());
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};

export const deleteExam = (examId) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.delete(`${BASE_URL}/Exam/${examId}`);
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(deleteSuccess());
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};

export const deleteExamsBySchool = (schoolId) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.delete(`${BASE_URL}/ExamsBySchool/${schoolId}`);
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(deleteSuccess());
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};

export const deleteExamsByClass = (classId) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.delete(`${BASE_URL}/ExamsByClass/${classId}`);
        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(deleteSuccess());
        }
    } catch (error) {
        dispatch(getError(error.response?.data?.message || error.message));
    }
};