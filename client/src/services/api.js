import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    // timeout: 10000,
});

// Request interceptor to append JWT token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; // Send token securely in header
    }
    return config;
}, (error) => Promise.reject(error));

export default api;
