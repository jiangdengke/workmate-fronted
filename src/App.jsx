import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import MainLayout from './components/MainLayout';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import TodoPage from './pages/TodoPage';
import NotePage from './pages/NotePage';
import ReminderPage from './pages/ReminderPage';

export default function App() {
  return (
    <UserProvider>
      <Routes>
        <Route element={<MainLayout />}> 
          <Route path="/" element={<Navigate to="/todos" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/todos"
            element={
              <PrivateRoute>
                <TodoPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/notes"
            element={
              <PrivateRoute>
                <NotePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/reminders"
            element={
              <PrivateRoute>
                <ReminderPage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/todos" replace />} />
        </Route>
      </Routes>
    </UserProvider>
  );
}
