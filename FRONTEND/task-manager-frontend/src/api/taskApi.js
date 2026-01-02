import axios from 'axios';

// Base URL for our Spring Boot API
const API_BASE_URL = 'http://localhost:8080/api/';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// API functions
export const getAllTasks = async () => {
    const response = await api.get('/tasks');
    return response.data;
};

export const getTaskById = async (id) => {
    const response = await api.get(`/${id}`);
    return response.data;
};

export const createTask = async (task) => {
    const response = await api.post('/tasks', task);
    return response.data;
};

export const updateTask = async (id, task) => {
    const response = await api.put(`/tasks/${id}`, task);
    return response.data;
};

export const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
};

export const toggleTaskComplete = async (id) => {
    const response = await api.patch(`/${id}/toggle`);
    return response.data;
};

export default api;