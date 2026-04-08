import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { 
  ShieldCheck, Globe, Settings, Layout, 
  Users, Zap, Smartphone, Laptop, LogOut, 
  ChevronDown, Building2, Radio,
  Mic,
  Database,
  LayoutDashboard,
  Cpu
} from "lucide-react";

const Sidebar = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [isMonitorOpen, setIsMonitorOpen] = useState(true); // Monitor sub-menu toggle
  const settingsRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClick = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) setShowSettings(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <aside className="fixed left-0 top-0 h-screen w-80 bg-gray-950 text-gray-100 flex flex-col z-50 border-r border-gray-800/50 shadow-[20px_0_50px_rgba(0,0,0,0.2)]">
      
      {/* --- HEADER --- */}
      <div className="flex items-center justify-between px-6 h-24 shrink-0 relative" ref={settingsRef}>
        <div className="flex items-center cursor-pointer" onClick={() => navigate("/dashboard")}>
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl mr-3 flex items-center justify-center shadow-lg shadow-indigo-600/40">
             <span className="font-black text-white italic text-xl">H</span>
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tighter uppercase leading-none">HavenSync</h1>
            <p className="text-[9px] text-indigo-400 font-bold tracking-widest uppercase mt-1">Control Hub</p>
          </div>
        </div>

        <button 
          onClick={() => setShowSettings(!showSettings)}
          className={`p-2 rounded-xl transition-all ${showSettings ? 'bg-gray-800 text-white' : 'text-gray-500 hover:bg-gray-800'}`}
        >
          <Settings size={18} />
        </button>

        {/* SETTINGS DROPDOWN */}
        {showSettings && (
          <div className="absolute top-20 right-6 w-56 bg-gray-900 border border-gray-800 rounded-[24px] shadow-2xl py-3 z-[60] animate-in fade-in zoom-in-95 duration-150 origin-top-right">
             <SidebarMenuOption icon={<Settings size={14}/>} label="Settings" onClick={() => navigate("/settings")} />
             <SidebarMenuOption icon={<LogOut size={14}/>} label="Sign Out" onClick={() => {}} danger />
          </div>
        )}
      </div>

      {/* --- SCROLLABLE CONTENT --- */}
      <nav className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar space-y-8">
        
        {/* PORTION 1: ADMIN CORE */}
        <section>
          <div className="flex items-center gap-2 px-3 mb-4">
             <ShieldCheck size={12} className="text-gray-600" />
             <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Admin Core</h2>
          </div>
          <div className="space-y-1">
            <SidebarLink to="/user" icon={<Users size={18} />} title="Team Management" subtitle="Staff & Roles" />
            <SidebarLink to="/widget-builder" icon={<Layout size={18} />} title="Widget Builder" subtitle="UI & AI Config" />
          </div>
        </section>

        {/* PORTION 2: LIVE ACTIVITY (The Smart Part) */}
        <section>
          <div className="flex items-center justify-between px-3 mb-4">
             <div className="flex items-center gap-2">
                <Radio size={12} className="text-green-500 animate-pulse" />
                <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Live Activity</h2>
             </div>
          </div>

          <div className="space-y-1">
            {/* Main Monitor Parent Link */}
            <div 
              onClick={() => setIsMonitorOpen(!isMonitorOpen)}
              className={`flex items-center justify-between p-3 rounded-[20px] cursor-pointer transition-all border ${
                location.pathname.includes('monitor') ? "bg-gray-800/50 border-gray-700" : "border-transparent hover:bg-gray-900"
              }`}
            >
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 mr-3">
                  <Zap size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold tracking-tight leading-none text-white">Live Monitor</p>
                  <p className="text-[10px] text-gray-500 mt-1 font-medium">Real-time Tracking</p>
                </div>
              </div>
              <ChevronDown size={14} className={`text-gray-600 transition-transform duration-300 ${isMonitorOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* SUB-MENU (Only shows when Live Monitor is toggled) */}
            {isMonitorOpen && (
              <div className="ml-6 mt-2 space-y-1 border-l border-gray-800 pl-4 animate-in slide-in-from-top-2 duration-300">
                <NavLink 
                  to="/monitor/website" 
                  className={({ isActive }) => `flex items-center gap-3 p-3 rounded-xl text-[11px] font-bold transition-all ${isActive ? "bg-green-600/10 text-green-400" : "text-gray-500 hover:text-gray-300"}`}
                >
                  <Globe size={14} /> Website Visitors
                  <span className="ml-auto w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                </NavLink>
                
                <NavLink 
                  to="/monitor/office" 
                  className={({ isActive }) => `flex items-center gap-3 p-3 rounded-xl text-[11px] font-bold transition-all ${isActive ? "bg-indigo-600/10 text-indigo-400" : "text-gray-500 hover:text-gray-300"}`}
                >
                  <Building2 size={14} /> Office Employees
                </NavLink>
              </div>
            )}
          </div>
        </section>
<section className="mt-8">
  <div className="flex items-center gap-2 px-3 mb-4">
     <Mic size={12} className="text-orange-500" />
     <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Proprietary AI</h2>
  </div>
  <div className="space-y-1">
    {/* Voice Lab Link */}
    <SidebarLink 
      to="/monitor/ai-lab" 
      icon={<Mic size={18} className="text-orange-500" />} 
      title="Voice Lab" 
      subtitle="Custom Engine Config" 
    />
    {/* Knowledge Base Link */}
    <SidebarLink 
      to="/monitor/ai-knowledge" 
      icon={<Database size={18} className="text-blue-500" />} 
      title="Brain Data" 
      subtitle="Training Resources" 
    />
    <SidebarLink 
    to="/monitor/voice-cloning" 
    icon={<Zap size={18} className="text-yellow-400" />} 
    title="Voice Cloning" 
    subtitle="Create AI Twin" 
  />
  <SidebarLink 
    to="/monitor/ai-dashboard" 
    icon={<LayoutDashboard size={18} className="text-indigo-500" />} 
    title="AI Overview" 
    subtitle="Analytics & Stats" 
  />
  <SidebarLink 
  to="/monitor/telephony" 
  icon={<Smartphone size={18} className="text-green-400" />} 
  title="Telephony" 
  subtitle="Twilio & Numbers" 
/>
<SidebarLink 
  to="/monitor/vapi-agents" 
  icon={<Zap size={18} className="text-purple-500" />} 
  title="Vapi Agents" 
  subtitle="AI Voice Setup" 
/>
<SidebarLink 
  to="/monitor/custom-agent" 
  icon={<Cpu size={18} className="text-red-500" />} 
  title="Agent Architect" 
  subtitle="Custom LLM & TTS" 
/>
  </div>
</section>
      </nav>

      {/* --- FOOTER: PROFILE --- */}
      <div className="p-4 bg-gray-900/30 border-t border-gray-800/50">
        <div className="flex items-center p-3 rounded-[20px] hover:bg-gray-800/50 transition-colors cursor-pointer group">
          <div className="relative">
            <img src="https://i.pravatar.cc/150?u=admin" className="w-10 h-10 rounded-full border-2 border-gray-800" alt="Profile" />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-950 rounded-full"></span>
          </div>
          <div className="ml-3">
            <p className="text-xs font-black text-white">Naveed Ahmad</p>
            <p className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest">Super Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

// Reusable Nav Link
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

const SidebarMenuOption = ({ icon, label, onClick, danger }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center px-5 py-3 text-[11px] font-bold transition-all ${
      danger ? "text-rose-500 hover:bg-rose-500 hover:text-white rounded-b-[24px]" : "text-gray-400 hover:bg-indigo-600 hover:text-white"
    }`}
  >
    <span className="mr-3">{icon}</span>
    {label}
  </button>
);

export default Sidebar;