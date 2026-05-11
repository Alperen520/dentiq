import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5062/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  verifyEmail: (email: string) => api.post('/auth/verify-email', { email }),
  resetPassword: (data: any) => api.post('/auth/reset-password', data),
};

export const userApi = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data: any) => api.put('/user/profile', data),
};

export const goalApi = {
  getAll: () => api.get('/goal'),
  create: (data: any) => api.post('/goal', data),
  delete: (id: string, confirmed: boolean = false) =>
    api.delete(`/goal/${id}?confirmed=${confirmed}`),
};

export const goalEntryApi = {
  getEntries: (days: number = 7) => api.get(`/goalentry?days=${days}`),
  create: (data: any) => api.post('/goalentry', data),
};

export const noteApi = {
  getAll: () => api.get('/note'),
  create: (data: FormData) =>
    api.post('/note', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id: string) => api.delete(`/note/${id}`),
};

export const dashboardApi = {
  getDashboard: () => api.get('/dashboard'),
  getHealthSummary: () => api.get('/dashboard/health-summary'),
};

export default api;
