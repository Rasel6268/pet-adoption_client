import React from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../hooks/UseAuth';

const PrivateRoute = ({ children }) => {
  const { user, loader : isLoading } = useAuth()
   const locaton = useLocation()

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return user ? children : <Navigate state={locaton.pathname} to="/login" />;
};

export default PrivateRoute;