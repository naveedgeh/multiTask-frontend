import React from "react";
import { NavLink } from "react-router-dom";

const SidebarLink = ({ to, icon, title, subtitle }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center p-3 rounded-[20px] transition-all duration-200 border ${
        isActive 
          ? "bg-indigo-600 border-indigo-400 shadow-lg text-white" 
          : "text-gray-400 hover:bg-gray-800/50 border-transparent hover:text-gray-200"
      }`
    }
  >
    <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center shrink-0 mr-3">
      {icon}
    </div>
    <div>
      <p className="text-sm font-bold tracking-tight leading-none">{title}</p>
      <p className="text-[10px] text-gray-500 mt-1 font-medium">{subtitle}</p>
    </div>
  </NavLink>
);

export default SidebarLink;