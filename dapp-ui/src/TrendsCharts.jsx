import React from "react";

export default function TrendsCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="font-bold text-green-900">Credential Issuance Trends</div>
          <div className="flex gap-2">
            <button className="px-2 py-1 text-xs rounded bg-green-100 text-green-800 font-bold">Monthly</button>
            <button className="px-2 py-1 text-xs rounded text-green-700 hover:bg-green-100">Yearly</button>
          </div>
        </div>
        {/* Placeholder line chart */}
        <div className="h-40 flex items-end gap-2">
          {[60, 80, 100, 70, 110, 90, 100, 80, 70, 90, 60, 100].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className="w-3 rounded bg-green-500" style={{ height: `${v}px` }}></div>
              <div className="text-xs text-gray-400 mt-1">{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="font-bold text-green-900">Verification Activity</div>
          <div className="flex gap-2">
            <button className="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-800 font-bold">Weekly</button>
            <button className="px-2 py-1 text-xs rounded text-yellow-700 hover:bg-yellow-100">Monthly</button>
          </div>
        </div>
        {/* Placeholder bar chart */}
        <div className="h-40 flex items-end gap-2">
          {[30, 35, 40, 25, 10, 5, 8].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className="w-6 rounded bg-yellow-400" style={{ height: `${v * 2}px` }}></div>
              <div className="text-xs text-gray-400 mt-1">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
