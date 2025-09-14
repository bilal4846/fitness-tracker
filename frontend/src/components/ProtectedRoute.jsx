import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  // Agar token nahi hai → Login page par bhej do
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Agar token hai → Page render karo
  return children;
}

export default ProtectedRoute;