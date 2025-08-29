
import React, { useEffect, useState } from "react";
import { useAuth } from "./auth/AuthContext";

export default function IssuedCredentials() {
  const { account, contract } = useAuth();
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalHash, setModalHash] = useState("");

  useEffect(() => {
    async function fetchCredentials() {
      setLoading(true);
      setError("");
      try {
        // Fetch CredentialIssued events
        const events = await contract.getPastEvents("CredentialIssued", {
          fromBlock: 0,
          toBlock: "latest"
        });
        // For each event, fetch Pinata metadata for file name
        const creds = await Promise.all(events.map(async e => {
          const ipfsHash = e.returnValues.ipfsHash;
          let fileName = 'Credential.pdf';
          let studentName = '';
          let credentialType = '';
          try {
            const res = await fetch(`http://localhost:5000/api/pinata/pinList?hash=${ipfsHash}`);
            if (res.ok) {
              const data = await res.json();
              if (data && data.rows && data.rows.length > 0) {
                // Pinata metadata: file name is usually in metadata.name
                fileName = data.rows[0].metadata.name || fileName;
                if (data.rows[0].metadata.keyvalues) {
                  studentName = data.rows[0].metadata.keyvalues.studentName || '';
                  credentialType = data.rows[0].metadata.keyvalues.credentialType || '';
                }
              }
            }
          } catch (err) {
            // ignore, fallback to default
          }
          return [e.returnValues.studentId, ipfsHash, fileName, studentName, credentialType];
        }));
        setCredentials(creds);
      } catch (err) {
        setError("Failed to fetch credentials");
      }
      setLoading(false);
    }
    if (contract && contract.getPastEvents) fetchCredentials();
  }, [contract, refresh]);

  async function handleDelete(studentId, ipfsHash) {
    if (!window.confirm("Are you sure you want to delete this credential?")) return;
    try {
      await contract.methods.revokeCredential(studentId, ipfsHash).send({ from: account });
      setRefresh(r => !r);
    } catch (err) {
      alert("Failed to delete credential");
    }
  }

  // Placeholder for edit functionality
  function handleEdit(studentId, ipfsHash) {
    alert("Edit functionality not implemented yet.");
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-xl font-bold mb-4 text-green-900 flex items-center gap-2">
        <span role="img" aria-label="Issued Credentials">📝</span>Issued Credentials
      </h2>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : credentials.length === 0 ? (
        <div>No credentials issued yet.</div>
      ) : (
        <div className="w-full">
          <table className="w-full text-left border border-gray-200 rounded-lg shadow-sm text-sm">
            <thead>
              <tr className="bg-green-100 text-green-900">
                <th className="p-2 font-semibold whitespace-nowrap">#</th>
                <th className="p-2 font-semibold whitespace-nowrap">Student Name</th>
                <th className="p-2 font-semibold whitespace-nowrap">Student ID</th>
                <th className="p-2 font-semibold whitespace-nowrap">Credential Type</th>
                <th className="p-2 font-semibold whitespace-nowrap">File</th>
                <th className="p-2 font-semibold whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {credentials.map(([studentId, ipfsHash, fileName, studentName, credentialType], idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="p-2 align-top text-gray-500 text-xs">{idx + 1}</td>
                  <td className="p-2 align-top max-w-[100px] break-words">{studentName || <span className="italic text-gray-400">N/A</span>}</td>
                  <td className="p-2 align-top max-w-[80px] break-words">{studentId}</td>
                  <td className="p-2 align-top max-w-[90px] break-words">{credentialType || <span className="italic text-gray-400">N/A</span>}</td>
                  <td className="p-2 align-top max-w-[120px] break-words">
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-green-800 break-words">{fileName}</span>
                      <a
                        href={`https://gateway.pinata.cloud/ipfs/${ipfsHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded hover:bg-blue-200 text-xs mt-1"
                      >Download</a>
                      <button
                        onClick={() => { setModalHash(ipfsHash); setShowModal(true); }}
                        className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-xs mt-1"
                      >Show IPFS Hash</button>
                    </div>
                  </td>
                  <td className="p-2 align-top">
                    <div className="flex flex-col gap-1 w-full min-w-[80px]">
                      <button onClick={() => handleEdit(studentId, ipfsHash)} className="w-full px-2 py-1 bg-yellow-200 text-yellow-800 rounded hover:bg-yellow-300 text-xs">Edit</button>
                      <button onClick={() => handleDelete(studentId, ipfsHash)} className="w-full px-2 py-1 bg-red-200 text-red-800 rounded hover:bg-red-300 text-xs">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {/* Modal for IPFS hash */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 min-w-[300px] max-w-[90vw]">
            <h3 className="text-lg font-bold mb-2">IPFS Hash</h3>
            <div className="break-all text-blue-700 mb-4">{modalHash}</div>
            <div className="flex justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800"
              >Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
