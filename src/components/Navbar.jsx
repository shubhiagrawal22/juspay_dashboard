import React from "react";
import { Menu, Star, Search, Sun, Bell, Moon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode, toggleLeftMenu, toggleNotification } from "../utils/dashboardSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const { darkMode, LeftMenuToggle, notificationToggle } = useSelector((state) => state.dashboard);

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-white shadow-sm">
      <div className="flex items-center space-x-3">
        <button className="p-2 hover:bg-gray-100 rounded-lg" onClick={() => dispatch(toggleLeftMenu())}>
          <Menu size={20} />
        </button>

        <Star size={18} className="text-gray-400" />

        <span className="text-sm font-normal font-inter text-[#1C1C1C66]">
          Dashboards <span className="mx-4">/</span>
          <span className="text-sm font-normal font-inter text-black">Default</span>
        </span>
      </div>
      <div className="flex items-center space-x-3">
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="pl-9 pr-8 py-1 text-sm rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
            ⌘/
          </span>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg" onClick={() => dispatch(toggleDarkMode())}>
          {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg relative" onClick={() => dispatch(toggleNotification())}>
          <Bell size={18} />
          {!notificationToggle && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          )}
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg" onClick={() => dispatch(toggleNotification())}>
          <Menu size={20} />
        </button>
        <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center text-xs font-semibold text-gray-700">
          U
        </div>
      </div>
    </header>
  );
};

export default Navbar;
