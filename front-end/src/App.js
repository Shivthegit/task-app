import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import LoginPage from './pages/LoginPage';
import UsersList from './components/UsersList';
import AdminRoute from './components/AdminRoute'; // 👈 Import the gatekeeper

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Routes for any logged-in user */}
      <Route path="/tasks" element={<TaskList />} />
      <Route path="/add" element={<AddTaskForm />} />
      
      {/* 👇 Admin-Only Routes 👇 */}
      {/* All routes nested inside here will be checked by AdminRoute */}
      <Route element={<AdminRoute />}>
        <Route path="/users" element={<UsersList />} />
      </Route>
      
      {/* Fallback for any other URL */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;