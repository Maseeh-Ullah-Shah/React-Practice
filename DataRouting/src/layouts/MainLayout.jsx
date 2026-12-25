import React, { useContext } from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import { Theme } from "../context/ThemeContext";

const MainLayout = () => {
  const { theme } = useContext(Theme);
  const isDark = theme === "dark";
  return (
    <div
      className={`flex min-h-screen transition-colors duration-300 ${
        isDark ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Left Sidebar */}
      <Navbar />

      {/* Right Side Container */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Dynamic Page Content */}
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>

        {/* Common Footer */}
        <footer className="border-t border-slate-800 bg-[#080F29] px-4 py-6 text-center">
          <h2 className="text-xl font-bold text-white">
            Shop<span className="text-violet-500">Hub</span>
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Your trusted online shopping destination.
          </p>

          <p className="mt-4 text-xs text-slate-500">
            © 2026 ShopHub. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
