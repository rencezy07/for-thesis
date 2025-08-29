
import React from "react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import { useState } from "react";
import csuLogo from "./assets/csu-logo.png";


export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [message, setMessage] = useState("");
  
  const handleLogin = async (useSiwe = true) => {
    setMessage("Connecting wallet…");
    try {
      await login({ useSiwe });
      setMessage("✅ Logged in as Registrar");
      navigate("/dashboard");
    } catch (e) {
      setMessage(`❌ ${e.message || "Login failed"}`);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-2">
      <img src={csuLogo} alt="CSU Logo" className="w-40 md:w-48 mb-2 mt-8 drop-shadow-xl" />
      <div className="bg-white shadow-lg rounded-2xl p-8 md:p-10 w-full max-w-md flex flex-col items-center mt-2 border-t-4 border-green-700">
        <h1 className="text-2xl md:text-3xl font-extrabold text-green-900 text-center mb-2 tracking-tight">
          <span className="inline-block align-middle mr-2">🎓</span>
          CSU Student Credential Verification System
        </h1>
        <p className="text-base md:text-lg text-gray-700 mt-2 mb-8">Sign in as <span className="font-semibold text-green-800">Registrar</span></p>

        <button
          className="w-full py-3 mb-4 rounded-xl bg-green-700 text-white font-semibold text-lg shadow-md hover:bg-green-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
          onClick={() => handleLogin(true)}
        >
          Connect with MetaMask (Recommended)
        </button>
        <button
          className="w-full py-3 rounded-xl bg-green-100 text-green-900 font-semibold text-lg shadow hover:bg-green-200 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-300"
          title="Quick login for demo purposes"
          onClick={() => handleLogin(false)}
        >
          Quick Login (Demo Mode)
        </button>

        {message && <div className="mt-6 text-green-800 font-medium text-center">{message}</div>}

        <div className="mt-8 text-xs text-gray-400 text-center">
          <span>Powered by CSU • Secure • Private</span>
        </div>
      </div>
    </div>
  );
}
