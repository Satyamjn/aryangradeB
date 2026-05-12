import React from "react";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // agar already login hai → login page mat dikhao
  if (token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRoute;
