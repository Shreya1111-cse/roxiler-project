import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    // If there is no user, redirect to the login page
    return <Navigate to="/login" />;
  }

  // If the user is logged in, show the child route's content
  return <Outlet />;
};

export default ProtectedRoute;