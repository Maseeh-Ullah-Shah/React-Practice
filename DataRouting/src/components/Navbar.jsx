import React, { useContext } from "react";
import { Navigate, NavLink } from "react-router";
import {
  ShoppingBag,
  House,
  Info,
  User,
  Mail,
  Package,
  LogIn,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";
import { Theme } from "../context/ThemeContext";
import { Auth } from "../context/AuthContext";

const Navbar = () => {
  const {loggedInUser} = useContext(Auth);
  const { theme, setTheme } = useContext(Theme);
  const navLinks = [
    { name: "Home", path: "/main", icon: House },
    { name: "About", path: "/main/about", icon: Info },
    { name: "User", path: "/main/users", icon: User },
    { name: "Contact", path: "/main/contact", icon: Mail },
    { name: "Products", path: "/main/products", icon: Package },
  ];

  // Reusable styling for navigation links
  const getNavLinkClasses = ({ isActive }) => {
    return `flex items-center gap-4 rounded-xl px-4 py-3.5
      text-base font-medium transition-all duration-300
      ${
        isActive
          ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
          : isDark
            ? "text-slate-300 hover:bg-white/10 hover:text-white"
            : "text-slate-900 hover:bg-violet-50 hover:text-violet-700"
      }`;
  };

  return (
    <aside
      className={`sticky top-0 flex h-screen w-72 shrink-0 flex-col  px-5 py-6 shadow-xl ${theme === "dark" ? "bg-[#080F29] text-white" : "bg-white text-slate-900"}`}
    >
      {/* Logo and Theme Icon */}
      <div className="flex items-center justify-between border-b border-slate-600 pb-6">
        <div className="flex items-center gap-3">
          <ShoppingBag
            size={34}
            strokeWidth={2.5}
            className="text-violet-500"
          />

          <h1 className="text-2xl font-bold tracking-tight">ShopHub</h1>
        </div>

        <button
          onClick={() =>
            setTheme((prev) => {
              if (prev === "light") {
                return "dark";
              } else {
                return "light";
              }
            })
          }
          type="button"
          aria-label="Toggle theme"
          className="cursor-pointer rounded-xl bg-white/10 p-2.5 transition-all duration-300 hover:bg-white/20"
        >
          {theme === "light" ? <Moon size={22} /> : <Sun size={22} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="mt-6 flex flex-1 flex-col gap-2 overflow-y-auto ">

        {navLinks.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/main"}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-xl px-4 py-3.5
               text-base font-medium transition-all duration-300
               ${
                 isActive
                   ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                   : "text-slate-300 hover:bg-white/10 hover:text-white"
               }`
            }
          >
            <Icon size={22} strokeWidth={2} />

            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="mt-5 flex flex-col gap-2 border-t border-slate-600 pt-5">
        {/* Login */}
        <NavLink
          to="/login"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-xl px-4 py-3.5
     text-base font-medium transition-all duration-300
     ${
       isActive
         ? "bg-violet-600  shadow-lg shadow-violet-600/20"
         : theme === "dark"
           ? "text-slate-300 hover:bg-white/10 hover:text-white"
           : "text-slate-700 hover:text-slate-900"
     }`
          }
        >
          <LogIn size={22} />
          <span>Login</span>
        </NavLink>

        {/* Logout */}
        <button
          onClick={()=>{
            localStorage.removeItem("loggedInUser");
            return <Navigate to={"/"}/>
          }}
          type="button"
          className="flex w-full cursor-pointer items-center gap-4 rounded-xl px-4 py-3.5 text-base font-medium text-red-400 transition-all duration-300 hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut size={22} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
