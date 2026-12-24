import { Sun, Moon, ChevronDown } from "lucide-react";
import { useContext } from "react";
import { Theme } from "../context/ThemeContext";

const Navbar = () => {
  const { lightMode, setLightMode } = useContext(Theme);
  console.log(lightMode);
  return (
    <nav className="w-full bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 rounded-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-600/20">
              <span className="text-white text-xl font-bold">M</span>
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                MyApp
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your workspace
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Theme Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setLightMode(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm transition-all cursor-pointer"
              >
                <Sun size={16} />
                <span className="text-sm font-medium hidden sm:block">
                  Light
                </span>
              </button>

              <button
                onClick={() => setLightMode(false)}
                className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
              >
                <Moon size={16} />
                <span className="text-sm font-medium hidden sm:block ">
                  Dark
                </span>
              </button>
            </div>

            {/* Profile */}
            <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center">
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  JD
                </span>
              </div>

              <div className="hidden md:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  John Doe
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Administrator
                </p>
              </div>

              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
