import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { I18nProvider } from './context/I18nContext';
import { Toaster } from 'react-hot-toast';
import MainLayout from './components/MainLayout';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import TodoPage from './pages/TodoPage';
import NotePage from './pages/NotePage';
import ReminderPage from './pages/ReminderPage';

export default function App() {
  return (
    <I18nProvider>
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
          <Toaster
            position="top-center"
            gutter={8}
            toastOptions={{
              duration: 3000,
              style: {
                background: '#111827',
                color: '#fff',
                border: '1px solid rgba(255,255,255,.08)',
                boxShadow: '0 12px 30px rgba(0,0,0,.35)',
                borderRadius: '10px',
              },
              success: {
                icon: '✅',
                iconTheme: { primary: '#16a34a', secondary: '#111827' },
              },
              error: {
                icon: '⚠️',
                iconTheme: { primary: '#ef4444', secondary: '#111827' },
              },
            }}
          />
      </UserProvider>
    </I18nProvider>
  );
}
