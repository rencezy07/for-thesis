import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import csuLogo from "./assets/csu-logo.png";
import "./Verifier.css";

export default function VerifierLogin() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [verifierId, setVerifierId] = useState("");

  // For demo: simple local login, can be replaced with wallet or backend auth
  const handleLogin = (e) => {
    e.preventDefault();
    if (!verifierId) {
      setMessage("Please enter your Verifier/Employer ID");
      return;
    }
    setMessage("✅ Logged in as Verifier");
    setTimeout(() => navigate("/verifier/dashboard"), 800);
  };

  return (
    <div className="verifier-login-page">
      <img src={csuLogo} alt="CSU Logo" className="verifier-login-logo" />
      <div className="verifier-login-card">
        <h1 className="verifier-login-title">
          <span className="inline-block align-middle mr-2">🔎</span>
          Credential Verification Portal
        </h1>
        <p className="verifier-login-subtitle">
          For <span className="font-semibold text-blue-800">Employers / Verifiers</span>
        </p>
        <form onSubmit={handleLogin} className="flex flex-col gap-4 mt-4">
          <input
            type="text"
            placeholder="Verifier/Employer ID"
            value={verifierId}
            onChange={e => setVerifierId(e.target.value)}
            className="verifier-login-input"
          />
          <button type="submit" className="verifier-login-btn-primary">
            Login
          </button>
        </form>
        {message && <div className="verifier-login-message">{message}</div>}
        <div className="verifier-login-powered">Powered by CSU • Secure • Private</div>
      </div>
    </div>
  );
}
