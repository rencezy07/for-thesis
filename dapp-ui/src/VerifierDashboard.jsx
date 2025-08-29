
import React, { useState } from "react";
import csuLogo from "./assets/csu-logo.png";
import Web3 from "web3";
import Registrar from "./contracts/Registrar.json";
import "./Verifier.css";


export default function VerifierDashboard() {
  const [credentialId, setCredentialId] = useState("");
  const [blockchainHash, setBlockchainHash] = useState("");
  const [studentId, setStudentId] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);

  // Bootstrap web3 and contract for verification
  React.useEffect(() => {
    async function initWeb3() {
      if (window.ethereum && !web3) {
        try {
          const _web3 = new Web3(window.ethereum);
          await window.ethereum.request({ method: "eth_requestAccounts" });
          setWeb3(_web3);
          const networkId = await _web3.eth.net.getId();
          const deployed = Registrar.networks[networkId];
          if (deployed) {
            const instance = new _web3.eth.Contract(Registrar.abi, deployed.address);
            setContract(instance);
          }
        } catch (e) {
          setWeb3(null);
          setContract(null);
        }
      }
    }
    initWeb3();
  }, [web3]);

  // Manual verification using smart contract
  const handleManualVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    if (!contract) {
      setResult({ valid: false, error: "Smart contract not loaded. Connect MetaMask." });
      setLoading(false);
      return;
    }
    try {
      // getCredential(studentId, ipfsHash)
      const res = await contract.methods.getCredential(studentId, blockchainHash).call();
      // res: [studentId, ipfsHash, valid]
      if (res && res[2]) {
        setResult({ valid: true, credentialId: res[0], blockchainHash: res[1], studentId });
      } else {
        setResult({ valid: false });
      }
    } catch (err) {
      setResult({ valid: false, error: err.message });
    }
    setLoading(false);
  };

  // File verification (demo only, not connected to contract)
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };
  const handleFileVerify = (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      if (file) {
        setResult({ valid: true, fileName: file.name });
      } else {
        setResult({ valid: false });
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc" }}>
      {/* Header Bar */}
      <header style={{ background: "#166534", padding: "1rem 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={csuLogo} alt="CSU Logo" style={{ width: 40, height: 40 }} />
            <span style={{ fontWeight: 700, fontSize: 28, color: "#fff" }}>TransCrypt</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ color: "#fff", fontWeight: 500, fontSize: 18 }}>Caraga State University</span>
            <button style={{ background: "#fff", color: "#166534", fontWeight: 700, borderRadius: 8, padding: "6px 24px", border: "none", fontSize: 18, cursor: "pointer" }}>Login</button>
          </div>
        </div>
      </header>

      {/* Main Card */}
      <div style={{ maxWidth: 900, margin: "2.5rem auto", background: "#fff", borderRadius: 18, boxShadow: "0 4px 32px rgba(0,0,0,0.08)", padding: "2.5rem 2rem" }}>
        <h2 style={{ color: "#166534", fontWeight: 700, fontSize: 32, marginBottom: 8 }}>Credential Verification Portal</h2>
        <div style={{ color: "#334155", fontSize: 17, marginBottom: 28 }}>
          Welcome to the official TransCrypt Credential Verification Portal for Caraga State University. This secure platform allows employers, institutions, and authorized parties to verify the authenticity of academic credentials issued by CSU.
        </div>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          {/* Upload Credential */}
          <div style={{ flex: 1, minWidth: 320, background: "#f1f5f9", borderRadius: 14, padding: "2rem 1.5rem", marginBottom: 16 }}>
            <div style={{ fontWeight: 600, fontSize: 22, color: "#166534", marginBottom: 8 }}>Upload Credential</div>
            <div style={{ color: "#64748b", fontSize: 15, marginBottom: 18 }}>Upload a digital credential file (.pdf, .json) received from a CSU graduate.</div>
            <form onSubmit={handleFileVerify} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <label htmlFor="file-upload" style={{ border: "2px dashed #166534", borderRadius: 10, padding: "2rem 1rem", width: "100%", textAlign: "center", cursor: "pointer", background: "#fff", marginBottom: 18 }}>
                <div style={{ fontSize: 32, color: "#166534", marginBottom: 8 }}>⬆️</div>
                <div style={{ color: file ? "#166534" : "#64748b", fontSize: 15 }}>{file ? file.name : "Drag & drop files here or click to browse"}</div>
                <input id="file-upload" type="file" accept=".pdf,.json" style={{ display: "none" }} onChange={handleFileChange} />
              </label>
              <button type="submit" style={{ background: "#166534", color: "#fff", fontWeight: 700, borderRadius: 8, padding: "10px 0", width: "100%", fontSize: 17, border: "none", marginTop: 8, cursor: "pointer" }} disabled={loading}>{loading ? "Verifying..." : "Verify Credential"}</button>
            </form>
          </div>
          {/* Manual Verification */}
          <div style={{ flex: 1, minWidth: 320, background: "#f1f5f9", borderRadius: 14, padding: "2rem 1.5rem", marginBottom: 16 }}>
            <div style={{ fontWeight: 600, fontSize: 22, color: "#166534", marginBottom: 8 }}>Manual Verification</div>
            <div style={{ color: "#64748b", fontSize: 15, marginBottom: 18 }}>Enter the credential details manually if you have the verification code.</div>
            <form onSubmit={handleManualVerify} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <input type="text" placeholder="Enter the credential ID" value={credentialId} onChange={e => setCredentialId(e.target.value)} style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: "10px 12px", fontSize: 16 }} />
              <input type="text" placeholder="Enter the blockchain hash" value={blockchainHash} onChange={e => setBlockchainHash(e.target.value)} style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: "10px 12px", fontSize: 16 }} />
              <input type="text" placeholder="Enter the student ID" value={studentId} onChange={e => setStudentId(e.target.value)} style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: "10px 12px", fontSize: 16 }} />
              <button type="submit" style={{ background: "#166534", color: "#fff", fontWeight: 700, borderRadius: 8, padding: "10px 0", fontSize: 17, border: "none", marginTop: 8, cursor: "pointer" }} disabled={loading}>{loading ? "Verifying..." : "Verify Details"}</button>
            </form>
          </div>
        </div>
        {/* Result Message */}
        {result && (
          <div style={{ marginTop: 32, textAlign: "center" }}>
            {result.valid ? (
              <div style={{ color: "#166534", fontWeight: 700, fontSize: 20 }}>
                ✅ Credential is valid
                {result.fileName && <div style={{ fontWeight: 400, fontSize: 16, marginTop: 6 }}>File: {result.fileName}</div>}
                {result.credentialId && (
                  <div style={{ fontWeight: 400, fontSize: 16, marginTop: 6 }}>
                    Credential ID: {result.credentialId}<br />Blockchain Hash: {result.blockchainHash}<br />{result.studentId && <>Student ID: {result.studentId}</>}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ color: "#dc2626", fontWeight: 700, fontSize: 20 }}>❌ Credential not found or invalid</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
