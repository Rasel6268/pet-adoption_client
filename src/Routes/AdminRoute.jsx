import React from "react";
import { Navigate, useLocation } from "react-router";
import useUserRole from "../hooks/useUserRole";
import { useAuth } from "../hooks/UseAuth";

const AdminRoute = ({ children }) => {
  const { userRole, isLoading } = useUserRole();
    const {  loader  } = useAuth()
  const role = userRole?.role;
  const locaton = useLocation();

  if (isLoading || loader) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return role === "admin" ? children : <Navigate state={locaton.pathname} to="/forbidden" />;
};

export default AdminRoute;
