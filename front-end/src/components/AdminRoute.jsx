import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
  // This check runs every time you try to visit a protected page
  const userRole = localStorage.getItem('userRole');

  // We check against the lowercase version we stored in LoginPage
  return userRole === 'admin' ? <Outlet /> : <Navigate to="/tasks" />;
};

export default AdminRoute;