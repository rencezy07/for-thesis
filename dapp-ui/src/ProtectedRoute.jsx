import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

export default function ProtectedRoute({ children }) {
  const { loading, isRegistrar } = useAuth();

  if (loading) return <div style={{ padding: 24 }}>Loading…</div>;
  if (!isRegistrar) return <Navigate to="/" replace />;

  return children;
}
