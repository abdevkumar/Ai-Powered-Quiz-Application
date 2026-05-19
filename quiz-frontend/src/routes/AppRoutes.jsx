// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';

import LandingPage      from '../pages/LandingPage';
import LoginPage        from '../pages/LoginPage';
import RegisterPage     from '../pages/RegisterPage';
import DashboardPage    from '../pages/DashboardPage';
import GenerateQuizPage from '../pages/GenerateQuizPage';
import QuizAttemptPage  from '../pages/QuizAttemptPage';
import QuizResultPage   from '../pages/QuizResultPage';
import QuizHistoryPage  from '../pages/QuizHistoryPage';

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route path="/"         element={<LandingPage />} />
    <Route path="/login"    element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    {/* Protected */}
    <Route path="/dashboard" element={
      <ProtectedRoute><DashboardPage /></ProtectedRoute>
    } />
    <Route path="/generate" element={
      <ProtectedRoute><GenerateQuizPage /></ProtectedRoute>
    } />
    <Route path="/quiz/:quizId" element={
      <ProtectedRoute><QuizAttemptPage /></ProtectedRoute>
    } />
    <Route path="/result" element={
      <ProtectedRoute><QuizResultPage /></ProtectedRoute>
    } />
    <Route path="/history" element={
      <ProtectedRoute><QuizHistoryPage /></ProtectedRoute>
    } />

    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
);

export default AppRoutes;