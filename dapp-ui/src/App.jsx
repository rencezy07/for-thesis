import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import LoginPage from "./LoginPage";
import Dashboard from "./Dashboard";
import VerifierLogin from "./VerifierLogin";
import VerifierDashboard from "./VerifierDashboard";


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/verifier" element={<VerifierLogin />} />
          <Route path="/verifier/dashboard" element={<VerifierDashboard />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
