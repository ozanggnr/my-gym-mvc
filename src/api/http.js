import axios from 'axios';

// ExerciseDB API base URL
const BASE_URL = 'https://exercisedb.p.rapidapi.com';

// Get API key from environment variables
const API_KEY = import.meta.env.VITE_RAPIDAPI_KEY;

// Create axios instance
export const http = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        ...(API_KEY && {
            'X-RapidAPI-Key': API_KEY,
            'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
        }),
    },
});

// Request interceptor
http.interceptors.request.use(
    (config) => {
        if (!API_KEY) {
            console.warn('⚠️ RapidAPI Key not configured. Please add VITE_RAPIDAPI_KEY to your .env file.');
            console.warn('Get your free API key at: https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb');
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
http.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            console.error('❌ Authentication failed. Please check your RapidAPI key in the .env file.');
        } else if (error.response?.status === 429) {
            console.error('❌ Rate limit exceeded. Please wait or upgrade your RapidAPI plan.');
        } else {
            console.error('API Error:', error.response?.data || error.message);
        }
        return Promise.reject(error);
    }
);
