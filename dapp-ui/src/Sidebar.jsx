import React from "react";

export default function Sidebar({ logout, navItems, blockchainItems, systemItems, activeNav, onNavClick }) {
  return (
    <aside className="w-64 bg-green-900 text-white flex flex-col py-6 px-4 h-screen overflow-y-auto overflow-x-hidden sticky top-0">
      <div className="flex items-center gap-2 mb-8">
        <span className="text-3xl font-bold text-yellow-400">
          {/* Home/lock icon for branding, using react-icons */}
          <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M3 9.5L12 4l9 5.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5z"/><path d="M9 22V12h6v10"/></svg>
        </span>
        <span className="text-xl font-bold tracking-wide">TransCrypt</span>
      </div>
      <nav className="flex-1">
        <div className="mb-4">
          <div className="text-xs text-green-200 font-bold mb-2">MAIN NAVIGATION</div>
          {navItems.map((item, idx) => (
            <div
              key={item.label}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-1 cursor-pointer transition-all ${activeNav === item.label ? 'bg-green-800 text-yellow-400 font-bold' : 'hover:bg-green-800/80'}`}
              onClick={() => onNavClick(item.label)}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <div className="mb-4">
          <div className="text-xs text-green-200 font-bold mb-2">BLOCKCHAIN</div>
          {blockchainItems.map((item) => (
            <div key={item.label} className="flex items-center gap-2 px-3 py-2 rounded-lg mb-1 cursor-pointer hover:bg-green-800/80">
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <div>
          <div className="text-xs text-green-200 font-bold mb-2">SYSTEM</div>
          {systemItems.map((item) => (
            <div key={item.label} className="flex items-center gap-2 px-3 py-2 rounded-lg mb-1 cursor-pointer hover:bg-green-800/80">
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </nav>
      <div className="mt-8">
        <button onClick={logout} className="w-full px-4 py-2 rounded-lg bg-yellow-400 text-green-900 font-bold hover:bg-yellow-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-200">
          Logout
        </button>
      </div>
    </aside>
  );
}
