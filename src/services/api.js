import axios from 'axios';

// baseURL '/api' will be proxied to backend by Vite
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// Add token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      // optional: redirect to login
      // window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;
