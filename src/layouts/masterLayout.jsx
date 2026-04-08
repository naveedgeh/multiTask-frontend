import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/sidebar";

const MasterLayout = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-950 transition-colors duration-300">
      {/* Sidebar is fixed at 80 (320px) */}
      <Sidebar /> 
      
      {/* This container must take the rest of the space */}
      <main className="flex-1 ml-80 h-full relative">
        <Outlet /> 
      </main>
    </div>
  );
};

export default MasterLayout;