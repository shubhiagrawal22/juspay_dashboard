import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  LayoutDashboard,
  ShoppingBag,
  Folder,
  BookOpen,
  User,
  CreditCard,
  Building,
  FileText,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  BookHeart,
  Layers,
} from "lucide-react";
import user from "../assets/ByeWind.png";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const { leftMenuToggle, darkMode } = useSelector((state) => state.dashboard);
  const [openDashboard, setOpenDashboard] = useState(true);
  const [openUserProfile, setOpenUserProfile] = useState(false);
  const navigate = useNavigate();

  return (
    <aside
      className={`h-screen transition-all duration-300 ${
        leftMenuToggle ? "w-64" : "w-14"
      } ${
        darkMode ? "bg-gray-900 text-white border-white" : "bg-white text-gray-900 border-[#1C1C1C1A]"
      } border-r `}
    >
      {/* top section */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-2">
          <img src={user} alt="" className="mr-3" />
          {leftMenuToggle && (
            <span className={`font-inter text-sm  font-semibold ${darkMode ? "text-white" : "text-black"}`}>
              ByeWind
            </span>
          )}
        </div>
      </div>

      {/* sections */}
      <nav className="px-2">
        <div className="text-xs uppercase text-[#1C1C1C66] px-2 py-1">
          {leftMenuToggle ? "Favorites" : <BookHeart size={14} />}
        </div>
        <ul className="space-y-1">
          <li className="flex items-center gap-3 px-3 py-2 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
            <span className="text-xl text-[#1C1C1C66]">•</span>
            {leftMenuToggle && (
              <span className="text-sm font-normal">Overview</span>
            )}
          </li>
          <li className="flex items-center gap-3 px-3 py-2 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
            <span className="text-xl text-[#1C1C1C66]">•</span>
            {leftMenuToggle && (
              <span className="text-sm font-normal">Projects</span>
            )}
          </li>
        </ul>

        <div className="text-xs uppercase tracking-wider text-gray-400 px-2 py-1 mt-4">
          {leftMenuToggle ? "Dashboards" : <LayoutDashboard size={14} />}
        </div>
        <ul className="space-y-1">
          <li
            className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${
              openDashboard
                ? "bg-gray-100"
                : "border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2"
            }`}
          >
            <div
              className="flex items-center gap-3 flex-1"
              onClick={() => navigate("/default")} // ← navigate
            >
              <LayoutDashboard size={16} />
              {leftMenuToggle && <span className="text-sm">Default</span>}
            </div>

            {leftMenuToggle && (
              <button
                onClick={() => setOpenDashboard(!openDashboard)}
                className="ml-2 text-gray-400"
              >
                {openDashboard ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
              </button>
            )}
          </li>

          {/* sub-menu */}
          {openDashboard && leftMenuToggle && (
            <ul className="ml-8 space-y-1">
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer flex items-center gap-2">
                <ShoppingBag size={14} /> eCommerce
              </li>
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer flex items-center gap-2">
                <Folder size={14} /> Projects
              </li>
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer flex items-center gap-2">
                <BookOpen size={14} /> Online Courses
              </li>
            </ul>
          )}
        </ul>

        {/* Pages */}
        <div className="text-xs uppercase tracking-wider text-gray-400 px-2 py-1 mt-4">
          {leftMenuToggle ? "Pages" : <Layers size={14} />}
        </div>
        <ul className="space-y-1">
          <li
            className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${
              openUserProfile
                ? "bg-gray-100"
                : "border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2"
            }`}
            onClick={() => setOpenUserProfile(!openUserProfile)}
          >
            <div className="flex items-center gap-3">
              <User size={16} />
              {leftMenuToggle && <span className="text-sm">User Profile</span>}
            </div>
            {leftMenuToggle &&
              (openUserProfile ? (
                <ChevronDown size={14} className="text-gray-400" />
              ) : (
                <ChevronRight size={14} className="text-gray-400" />
              ))}
          </li>
          {openUserProfile && leftMenuToggle && (
            <ul className="ml-8 space-y-1">
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
                Overview
              </li>
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
                Projects
              </li>
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
                Campaigns
              </li>
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
                Documents
              </li>
              <li className="px-3 py-1 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
                Followers
              </li>
            </ul>
          )}

          <li className="flex items-center gap-3 px-3 py-2 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
            <CreditCard size={16} />
            {leftMenuToggle && <span className="text-sm">Account</span>}
          </li>
          <li className="flex items-center gap-3 px-3 py-2 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
            <Building size={16} />
            {leftMenuToggle && <span className="text-sm">Corporate</span>}
          </li>
          <li className="flex items-center gap-3 px-3 py-2 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
            <FileText size={16} />
            {leftMenuToggle && <span className="text-sm">Blog</span>}
          </li>
          <li className="flex items-center gap-3 px-3 py-2 rounded-md border-l-2 border-white hover:bg-gray-100 hover:border-black hover:border-l-2 cursor-pointer">
            <MessageSquare size={16} />
            {leftMenuToggle && <span className="text-sm">Social</span>}
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
