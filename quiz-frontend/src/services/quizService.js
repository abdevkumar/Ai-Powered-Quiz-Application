// src/services/quizService.js
import api from './api';

export const generateQuiz = (data) => api.post('/api/quiz/generate', data);
export const submitQuiz   = (data) => api.post('/api/quiz/submit', data);
export const getHistory   = ()     => api.get('/api/quiz/history');