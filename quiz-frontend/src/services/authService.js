// src/services/authService.js
import api from './api';

export const register = (data) => api.post('/api/auth/register', data);
export const login    = (data) => api.post('/api/auth/login', data);

export const saveAuth = (data) => {
  localStorage.setItem('token',    data.token);
  localStorage.setItem('userId',   data.userId);
  localStorage.setItem('username', data.username);
  localStorage.setItem('email',    data.email);
};

export const logout = () => localStorage.clear();

export const getUser = () => ({
  token:    localStorage.getItem('token'),
  userId:   localStorage.getItem('userId'),
  username: localStorage.getItem('username'),
  email:    localStorage.getItem('email'),
});

export const isLoggedIn = () => !!localStorage.getItem('token');