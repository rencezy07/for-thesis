import React, { useState } from "react";
import { useAuth } from "./auth/AuthContext";
import { uploadFileToPinata } from "./pinata";


export default function IssueCredential() {
  const { account, contract } = useAuth();
  const [credentialType, setCredentialType] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [ipfsHash, setIpfsHash] = useState("");

  async function issueCredential(e) {
    e.preventDefault();a
    if (!contract) return setMessage("⚠️ Contract not loaded.");
    if (!credentialType || !studentName || !studentId || !selectedFile) {
      setMessage("⚠️ Please fill all fields and upload a file.");
      return;
    }
    try {
      setMessage("⏳ Uploading file to Pinata…");
      const hash = await uploadFileToPinata(selectedFile, {
        fileName: selectedFile.name,
        studentName,
        credentialType
      });
      setIpfsHash(hash);
      setMessage("⏳ Issuing credential to blockchain");
      // You may want to update the contract call to include credentialType and studentName if your contract supports it
      await contract.methods.issueCredential(studentId, hash).send({ from: account });
      setMessage(`✅ Issued ${credentialType} for ${studentName} (${studentId}), IPFS: ${hash}`);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to issue credential");
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 mt-12 border border-green-100">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl text-green-700">📄</span>
        <h2 className="text-2xl font-extrabold text-green-900 tracking-tight">Issue Credential</h2>
      </div>
      <form onSubmit={issueCredential} className="flex flex-col gap-5">
        <div>
          <label className="block text-green-900 font-semibold mb-1">Credential Type</label>
          <select
            value={credentialType}
            onChange={e => setCredentialType(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 bg-green-50"
            required
          >
            <option value="" disabled>Select Credential Type</option>
            <option value="Student ID">Student ID</option>
            <option value="Transcript">Transcript</option>
            <option value="Certificate">Certificate</option>
          </select>
        </div>
        <div>
          <label className="block text-green-900 font-semibold mb-1">Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={e => setStudentName(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 bg-green-50"
            required
          />
        </div>
        <div>
          <label className="block text-green-900 font-semibold mb-1">Student ID</label>
          <input
            type="text"
            placeholder="Enter student ID"
            value={studentId}
            onChange={e => setStudentId(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 bg-green-50"
            required
          />
        </div>
        <div>
          <label className="block text-green-900 font-semibold mb-1">Upload Credential File</label>
          <input
            type="file"
            onChange={e => setSelectedFile(e.target.files[0])}
            className="border rounded-lg px-3 py-2 w-full bg-green-50"
            required
          />
        </div>
        <button type="submit" className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2 rounded-lg shadow hover:from-green-700 hover:to-green-800 font-bold text-lg transition-all">Issue Credential</button>
      </form>
      {message && (
        <div className={`mt-6 text-base rounded-lg px-4 py-3 ${message.startsWith('✅') ? 'bg-green-50 text-green-800 border border-green-200' : message.startsWith('❌') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-yellow-50 text-yellow-800 border border-yellow-200'}`}>{message}</div>
      )}
    </div>
  );
}
