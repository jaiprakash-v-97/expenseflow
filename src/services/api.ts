import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { tokenUtils } from '../utils/token';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = tokenUtils.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized errors (e.g., clear token, redirect to login)
      tokenUtils.clearAuth();
      // Only redirect if not already on the login or signup page to prevent loops
      if (!window.location.pathname.match(/^\/(login|signup)$/)) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
