import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Weather API
export const weatherAPI = {
    getCurrentWeather: (city) => api.get(`/weather/current/${city}`),
    getForecast: (city) => api.get(`/weather/forecast/${city}`),
    getWeatherByCoords: (lat, lon) => api.get(`/weather/coordinates?lat=${lat}&lon=${lon}`),
    getForecastByCoords: (lat, lon) => api.get(`/weather/coordinates/forecast?lat=${lat}&lon=${lon}`)
};

// User API
export const userAPI = {
    register: (email, password) => api.post('/user/register', { email, password }),
    login: (email, password) => api.post('/user/login', { email, password }),
    getFavorites: () => api.get('/user/favorites'),
    addFavorite: (city, country) => api.post('/user/favorites', { city, country }),
    removeFavorite: (id) => api.delete(`/user/favorites/${id}`),
    getHistory: () => api.get('/user/history'),
    addHistory: (city, country) => api.post('/user/history', { city, country })
};

export default api;
