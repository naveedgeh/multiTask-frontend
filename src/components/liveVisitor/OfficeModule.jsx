import React, { useState } from "react";
import { Search, Hash, Users, Plus } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const OfficeModule = () => {
  // Staff Data
  const staff = [
    { id: "1", name: "Ahmed Raza", role: "Manager", type: "direct" },
    { id: "2", name: "Sales Team", role: "Group", type: "group" },
  ];

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* COLUMN 2: SECONDARY SIDEBAR */}
      <aside className="w-80 border-r border-gray-900 bg-gray-900/20 flex flex-col shrink-0">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
             <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-500 italic">Office Workspace</h2>
             <button className="p-1 hover:bg-gray-800 rounded text-indigo-400"><Plus size={14}/></button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" size={14} />
            <input 
              type="text" 
              placeholder="Search team..." 
              className="w-full bg-gray-950 border border-gray-800 p-2.5 pl-10 rounded-xl text-xs outline-none focus:border-indigo-500 transition-all text-white" 
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-6 custom-scrollbar">
          {staff.map((s) => (
            /* FIX 1: Relative Path use kiya 'messages/${s.id}' */
            /* FIX 2: className mein 'isActive' use kiya highlight ke liye */
            <NavLink 
              key={s.id} 
              to={`messages/${s.id}`} 
              className={({ isActive }) => `
                w-full flex items-center p-4 mb-1 rounded-[25px] transition-all text-left border 
                ${isActive 
                  ? "bg-indigo-600/10 border-indigo-500/20 shadow-lg text-indigo-400" 
                  : "border-transparent hover:bg-gray-900/50 text-gray-500"}
              `}
            >
              {({ isActive }) => (
                <>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${isActive ? "bg-indigo-600/20 border-indigo-500/30 text-indigo-400" : "bg-gray-950 border-gray-800 text-gray-500"}`}>
                    {s.type === 'group' ? <Hash size={16}/> : <Users size={16}/>}
                  </div>
                  <div className="ml-3 overflow-hidden">
                    <p className={`text-[11px] font-black truncate ${isActive ? "text-white" : "text-gray-200"}`}>{s.name}</p>
                    <p className="text-[9px] font-bold uppercase mt-1 opacity-60">{s.role}</p>
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </aside>

      {/* COLUMN 3: CHAT INTERFACE (MessagePage yahan load hoga) */}
      <section className="flex-1 flex flex-col bg-gray-950">
        <Outlet />
      </section>
    </div>
  );
};

export default OfficeModule;