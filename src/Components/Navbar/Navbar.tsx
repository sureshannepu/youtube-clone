import React from "react";

import logo from "../../assets/youtube.png";
import search_icon from "../../assets/search.png";
import notification from "../../assets/notification.png";
import jack from "../../assets/jack.png";
import menu from "../../assets/menu.png";

import { useAppStore } from "../../store/useAppStore";

const Navbar: React.FC = () => {
  const toggleSidebar = useAppStore((state) => state.toggleSidebar);
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <div className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 max-w-[100vw] transition-colors duration-300">

      <div className="flex items-center gap-4">
        {/* Hamburger Menu */}
        <img
          src={menu}
          alt="Menu"
          className="w-7 h-7 cursor-pointer hover:opacity-70 transition dark:invert"
          onClick={toggleSidebar}
        />

        {/* Logo + Title */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-8 h-8" />
          <h1 className="text-xl font-semibold dark:text-white">VideoTube</h1>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="hidden sm:flex items-center w-1/2 max-w-xl mx-auto">
        <div className="flex w-full">
          <input
            type="text"
            placeholder="Search"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-l-full focus:outline-none focus:border-blue-500 bg-transparent dark:text-white"
          />
          <button className="px-5 py-2 bg-gray-100 dark:bg-gray-800 border border-l-0 border-gray-300 dark:border-gray-700 rounded-r-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <img src={search_icon} alt="Search" className="w-5 h-5 opacity-80 dark:invert" />
          </button>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-5">

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-xl cursor-pointer"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <img
          src={notification}
          alt="Notifications"
          className="w-6 h-6 cursor-pointer hover:opacity-70 transition dark:invert"
        />

        <img
          src={jack}
          alt="Profile"
          className="w-8 h-8 rounded-full cursor-pointer hover:opacity-80 transition"
        />
      </div>
    </div>
  );
};

export default Navbar;
