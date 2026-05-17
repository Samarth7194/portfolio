import axios from 'axios';

const API = axios.create({
    baseURL: 'https://your-backend-xyz789.vercel.app/api'  // Replace with your backend URL
});

// Rest stays the same...
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const login = (credentials) => API.post('/auth/login', credentials);
export const register = (userData) => API.post('/auth/register', userData);
export const getProjects = () => API.get('/projects');
export const createProject = (project) => API.post('/projects', project);
export const updateProject = (id, project) => API.put(`/projects/${id}`, project);
export const deleteProject = (id) => API.delete(`/projects/${id}`);
export const getSkills = () => API.get('/skills');
export const createSkill = (skill) => API.post('/skills', skill);
export const deleteSkill = (id) => API.delete(`/skills/${id}`);
export const sendMessage = (message) => API.post('/messages', message);
export const getMessages = () => API.get('/messages');
export const markAsRead = (id) => API.patch(`/messages/${id}/read`);
export const deleteMessage = (id) => API.delete(`/messages/${id}`);
