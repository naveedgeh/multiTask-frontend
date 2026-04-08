import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../utils/ThemeContext";

const SettingsPage = () => {
  const [aiEnabled, setAiEnabled] = useState(true);
  const navigate = useNavigate();
const { theme, toggleTheme } = useTheme();
  return (
    /* h-screen is vital here to ensure the scrollbar appears only for this container */
    <div className="flex-1 h-screen overflow-y-auto bg-gray-950 custom-scrollbar">
      <div className="max-w-4xl mx-auto py-12 px-8 pb-32">
        
        {/* Header Section */}
        <header className="mb-12 flex justify-between items-start sticky top-0 bg-gray-950/80 backdrop-blur-md z-10 py-4">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">Settings</h1>
            <p className="text-gray-500 mt-1 text-sm font-medium">Manage your workspace preferences.</p>
          </div>
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 flex items-center justify-center bg-gray-900 border border-gray-800 rounded-2xl text-gray-400 hover:text-white transition-all hover:bg-gray-800 shadow-xl"
          >
            <span className="text-2xl">&times;</span>
          </button>
        </header>

        <div className="space-y-10">
          
          {/* APPEARANCE SECTION */}
          <section>
            <h2 className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-6 ml-1">Appearance</h2>
            <div className="bg-gray-900/40 border border-gray-800/60 backdrop-blur-md rounded-[2.5rem] p-8 shadow-2xl">
              <div className="flex items-center justify-between gap-8 flex-wrap sm:flex-nowrap">
                <div>
                  <p className="font-bold text-white text-lg">Application Theme</p>
                  <p className="text-xs text-gray-500 mt-1">Personalize your visual experience.</p>
                </div>
                <div className="flex bg-gray-950 p-1.5 rounded-2xl border border-gray-800 shadow-inner">
                  <ThemeBtn active={theme === "light"} label="LIGHT" icon="☀️" onClick={() => toggleTheme("light")} />
                  <ThemeBtn active={theme === "dark"} label="DARK" icon="🌙" onClick={() => toggleTheme("dark")} />
                </div>
              </div>
            </div>
          </section>

          {/* AI INTELLIGENCE SECTION */}
          <section>
            <h2 className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-6 ml-1">AI Intelligence</h2>
            <div className="bg-gray-900/40 border border-gray-800/60 backdrop-blur-md rounded-[2.5rem] p-8 space-y-10 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-lg">Smart Replies</p>
                  <p className="text-xs text-gray-500 mt-1">Get AI-generated suggestions for your messages.</p>
                </div>
                <Toggle enabled={aiEnabled} setEnabled={setAiEnabled} />
              </div>

              <div className={`transition-all duration-500 ${aiEnabled ? "opacity-100" : "opacity-20 pointer-events-none grayscale"}`}>
                <div className="flex justify-between items-center mb-5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Model Sensitivity</p>
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full font-bold border border-indigo-500/20">Balanced</span>
                </div>
                <input 
                    type="range" 
                    className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400 transition-all" 
                />
                <div className="flex justify-between text-[10px] text-gray-600 mt-4 font-black uppercase tracking-tighter">
                  <span>Fast / Concise</span>
                  <span>Creative / Detailed</span>
                </div>
              </div>
            </div>
          </section>

          {/* ACCOUNT SECURITY SECTION */}
          <section>
            <h2 className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-6 ml-1">Account Security</h2>
            <div className="bg-gray-900/40 border border-gray-800/60 backdrop-blur-md rounded-[2.5rem] overflow-hidden shadow-2xl">
              <SecurityRow label="Change Account Password" />
              <div className="h-[1px] bg-gray-800/40 mx-8" />
              <SecurityRow label="Two-Factor Authentication" badge="Recommended" />
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex justify-end items-center gap-6 pt-12">
            <button className="text-sm font-bold text-gray-500 hover:text-white transition-all">Discard</button>
            <button className="px-12 py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black rounded-2xl shadow-[0_10px_30px_rgba(79,70,229,0.3)] active:scale-95 transition-all uppercase tracking-widest">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Reusable UI Elements ---

const ThemeBtn = ({ active, label, icon, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-2.5 rounded-xl text-[10px] font-black transition-all flex items-center gap-2 ${
      active ? "bg-white text-black shadow-xl scale-105" : "text-gray-500 hover:text-gray-300"
    }`}
  >
    <span>{icon}</span> {label}
  </button>
);

const Toggle = ({ enabled, setEnabled }) => (
  <button 
    onClick={() => setEnabled(!enabled)}
    className={`w-14 h-7 flex items-center rounded-full p-1 transition-all duration-500 ${enabled ? "bg-indigo-600 shadow-lg shadow-indigo-600/30" : "bg-gray-800"}`}
  >
    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-500 ${enabled ? "translate-x-7" : "translate-x-0"}`} />
  </button>
);

const SecurityRow = ({ label, badge }) => (
  <button className="w-full flex items-center justify-between p-8 hover:bg-white/[0.03] transition-all group">
    <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">{label}</span>
    <div className="flex items-center gap-6">
      {badge && <span className="text-[10px] font-black bg-rose-500/10 text-rose-500 px-4 py-1.5 rounded-full border border-rose-500/20">{badge}</span>}
      <span className="text-gray-600 group-hover:translate-x-2 transition-transform duration-300">→</span>
    </div>
  </button>
);

export default SettingsPage;