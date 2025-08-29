


import React, { useState, useEffect } from "react";
import { useAuth } from "./auth/AuthContext";
import { uploadFileToPinata } from "./pinata";
import Sidebar from "./Sidebar";
import { FiBarChart2, FiUserCheck, FiBookOpen, FiUsers, FiClipboard, FiRefreshCw, FiMonitor, FiPackage, FiUser, FiSettings } from "react-icons/fi";
import DashboardCards from "./DashboardCards";
import TrendsCharts from "./TrendsCharts";
import IssueCredential from "./IssueCredential";
import IssuedCredentials from "./IssuedCredentials";

export default function Dashboard() {

  const { logout, contract } = useAuth();
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [totalCredentials, setTotalCredentials] = useState(0);
  const [account, setAccount] = useState("");
  // Fetch MetaMask account
  useEffect(() => {
    async function fetchAccount() {
      if (window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
          setAccount(accounts[0]);
        } catch (err) {
          setAccount("");
        }
      }
    }
    fetchAccount();
  }, []);
  // Sidebar navigation items
  const navItems = [
    { label: "Dashboard", icon: <FiBarChart2 /> },
    { label: "Issue Credentials", icon: <FiUserCheck /> },
    { label: "Issued Credentials", icon: <FiBookOpen /> },
    { label: "Manage Students", icon: <FiUsers /> },
    { label: "Verification Requests", icon: <FiClipboard /> },
    { label: "Audit Logs", icon: <FiRefreshCw /> },
  ];
  const blockchainItems = [
    { label: "Network Status", icon: <FiMonitor /> },
    { label: "Transactions", icon: <FiPackage /> },
  ];
  const systemItems = [
    { label: "User Management", icon: <FiUser /> },
    { label: "Settings", icon: <FiSettings /> },
  ];

  useEffect(() => {
    async function fetchTotalCredentials() {
      if (!contract || !contract.getPastEvents) return;
      try {
        const events = await contract.getPastEvents("CredentialIssued", {
          fromBlock: 0,
          toBlock: "latest"
        });
        setTotalCredentials(events.length);
      } catch (err) {
        setTotalCredentials(0);
      }
    }
    fetchTotalCredentials();
  }, [contract]);

  function handleNavClick(label) {
    setActiveNav(label);
  }

  return (
    <div className="min-h-screen flex bg-green-50">
      <Sidebar
        logout={logout}
        navItems={navItems}
        blockchainItems={blockchainItems}
        systemItems={systemItems}
        activeNav={activeNav}
        onNavClick={handleNavClick}
      />
      <main className="flex-1 p-8 h-screen overflow-y-auto">
        {activeNav === "Dashboard" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-extrabold text-green-900">Registrar Dashboard</h1>
              <div className="flex items-center gap-4">
                <span className="relative">
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">3</span>
                  <span className="text-2xl">&#128100;</span>
                </span>
                <span className="font-semibold">
                  {account
                    ? `${account.slice(0, 6)}...${account.slice(-4)}`
                    : "Admin Registrar"}
                </span>
                <span className="ml-1 text-gray-500">&#9660;</span>
              </div>
            </div>
            <div className="mb-8 text-gray-700">Welcome back, University Registrar. Here's a summary of credential activities.</div>
            <DashboardCards totalCredentials={totalCredentials} />
            <TrendsCharts />
          </>
        )}
        {activeNav === "Issue Credentials" && <IssueCredential />}
        {activeNav === "Issued Credentials" && <IssuedCredentials />}
      </main>
    </div>
  );
}
