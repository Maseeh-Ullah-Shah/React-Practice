import React from "react";
import { Home, Info, Mail, Plus } from "lucide-react";

const Navbar = ({ setToggle }) => {
  return (
    <nav className="w-full rounded-2xl border border-slate-700/60 bg-slate-950 px-5 py-3 text-white shadow-xl sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 overflow-hidden rounded-3xl border border-slate-700 bg-slate-800">
            <img
              className="h-full w-full object-cover"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHTYz6-tPwMLdn6gL174Q19pcvYIdKnvexvXnbj0CT2A&s=10"
              alt="Logo"
            />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-wide">
              User<span className="text-blue-400">Hub</span>
            </h1>
            <p className="text-xs text-slate-400">Management Dashboard</p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#home"
            className="flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-500/20"
          >
            <Home size={17} />
            Home
          </a>

          <a
            href="#about"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            <Info size={17} />
            About
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            <Mail size={17} />
            Contact
          </a>
        </div>

        {/* Create User Button */}
        <button
          onClick={() => setToggle((prev) => !prev)}
          type="button"
          className="cursor-pointer flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">Create User</span>
          <span className="sm:hidden">Create</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
