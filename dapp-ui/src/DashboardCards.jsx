import React from "react";

export default function DashboardCards({ totalCredentials }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border-t-4 border-green-700">
        <div className="text-gray-500 text-sm">Total Credentials</div>
        <div className="text-2xl font-bold text-green-900">{totalCredentials}</div>
        <div className="text-green-600 text-xs">Issued credentials on chain</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border-t-4 border-yellow-400">
        <div className="text-gray-500 text-sm">Pending Issuances</div>
        <div className="text-2xl font-bold text-yellow-600">28</div>
        <div className="text-yellow-700 text-xs flex items-center gap-1"><span className="text-lg">&#9888;&#65039;</span> Awaiting approval</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border-t-4 border-blue-400">
        <div className="text-gray-500 text-sm">Verifications Today</div>
        <div className="text-2xl font-bold text-blue-600">37</div>
        <div className="text-blue-700 text-xs flex items-center gap-1"><span className="text-lg">&#128269;</span> By 14 different entities</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 border-t-4 border-green-400">
        <div className="text-gray-500 text-sm">System Health</div>
        <div className="text-2xl font-bold text-green-700">100%</div>
        <div className="text-green-700 text-xs flex items-center gap-1"><span className="text-lg">&#128187;</span> All systems operational</div>
      </div>
    </div>
  );
}
