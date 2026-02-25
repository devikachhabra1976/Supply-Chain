import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles = [], role }) => {
  try {
    const logged = JSON.parse(localStorage.getItem('loggedInUser')) || null;
    if (!logged) return <Navigate to="/login" replace />;

    // Support passing a single `role` prop (string) or `allowedRoles` array.
    const roles = role ? (Array.isArray(role) ? role : [role]) : allowedRoles;
    const normalizedRoles = roles.map((r) => String(r).toLowerCase());
    const userRole = String(logged.role || '').toLowerCase();

    if (normalizedRoles.length && !normalizedRoles.includes(userRole)) {
      return <Navigate to="/" replace />;
    }

    // If nested routes are used, render an <Outlet/> so child routes appear.
    return children ? children : <Outlet />;
  } catch (e) {
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;
