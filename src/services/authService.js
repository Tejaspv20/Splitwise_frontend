import api from './api';

export async function login(email, password) {
  const res = await api.post('/auth/login', { email, password });
  // adjust if your backend returns token in a different field
  const token = res.data?.token || res.data?.accessToken || res.data?.jwt;
  if (!token) throw new Error('No token returned from backend');
  localStorage.setItem('token', token);
  return res.data;
}

export async function register(name, email, password) {
  const res = await api.post('/auth/register', { name, email, password });
  return res.data;
}

export function logout() {
  localStorage.removeItem('token');
}
