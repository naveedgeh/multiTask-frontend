import React, { useState } from "react";
import { 
  Phone, ShieldCheck, Key, Globe, Plus, Hash, 
  Copy, CheckCircle2, Activity, Zap, ArrowRight,
  Settings2, AlertCircle, Radio
} from "lucide-react";

const TelephonyConfig = () => {
  const [activeTab, setActiveTab] = useState("numbers");

  return (
    <div className="flex-1 bg-black p-8 min-h-screen overflow-y-auto custom-scrollbar">
      
      {/* --- TOP HUD STATUS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <StatusTile label="Twilio API" status="Connected" color="text-green-500" icon={<Zap size={14}/>} />
        <StatusTile label="Active Numbers" status="12" color="text-indigo-400" icon={<Hash size={14}/>} />
        <StatusTile label="Carrier Latency" status="24ms" color="text-blue-400" icon={<Activity size={14}/>} />
      </div>

      <div className="flex justify-between items-start mb-12">
        <div>
          <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white leading-none">
            Telephony <span className="text-green-500">Node</span>
          </h1>
          <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em] mt-4 flex items-center gap-2">
            <Radio size={12} className="text-red-500 animate-pulse" /> 
            Global VoIP Infrastructure Control
          </p>
        </div>
        <div className="flex gap-3">
           <button className="px-6 py-3 bg-gray-900 border border-gray-800 rounded-2xl text-[10px] font-black uppercase text-gray-400 hover:text-white transition-all">
             View Logs
           </button>
           <button className="px-6 py-3 bg-green-600 rounded-2xl text-[10px] font-black uppercase text-white shadow-lg shadow-green-600/30 hover:scale-105 transition-all flex items-center gap-2">
             <Plus size={14} /> Buy Number
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT: NAVIGATION & TABS (Col 1-3) */}
        <div className="xl:col-span-3 space-y-4">
          <TabButton active={activeTab === "numbers"} label="Phone Numbers" icon={<Phone size={16}/>} onClick={() => setActiveTab("numbers")} />
          <TabButton active={activeTab === "api"} label="Twilio API Keys" icon={<Key size={16}/>} onClick={() => setActiveTab("api")} />
          <TabButton active={activeTab === "routing"} label="Call Routing" icon={<Settings2 size={16}/>} onClick={() => setActiveTab("routing")} />
          
          <div className="mt-10 p-6 bg-indigo-600/5 border border-indigo-500/10 rounded-[30px]">
            <AlertCircle className="text-indigo-500 mb-3" size={20} />
            <h4 className="text-[10px] font-black text-white uppercase mb-2">Pro Tip</h4>
            <p className="text-[9px] text-gray-500 leading-relaxed font-bold uppercase">
              Always use E.164 format for international numbers to ensure 100% call delivery.
            </p>
          </div>
        </div>

        {/* RIGHT: DYNAMIC CONTENT (Col 4-12) */}
        <div className="xl:col-span-9">
          {activeTab === "numbers" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <NumberCard number="+1 (555) 000-1234" label="Sales Agent (US)" status="Live" />
                <NumberCard number="+44 20 7946 0958" label="Support (UK)" status="Testing" />
                <div className="border-2 border-dashed border-gray-800 rounded-[35px] flex flex-col items-center justify-center p-8 hover:border-gray-600 cursor-pointer transition-all group">
                   <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-gray-700 group-hover:text-green-500 transition-colors">
                     <Plus size={24} />
                   </div>
                   <p className="text-[10px] font-black text-gray-600 uppercase mt-4">Provision Another Line</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div className="bg-gray-900/20 border border-gray-800 p-10 rounded-[40px] animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-xs font-black uppercase text-white mb-10 flex items-center gap-3">
                <ShieldCheck size={18} className="text-green-500" /> API Security Layer
              </h3>
              <div className="space-y-8">
                <InputGroup label="Account SID" placeholder="ACxxxxxxxxxxxxxxxxxxxx" />
                <InputGroup label="Auth Token" placeholder="••••••••••••••••••••" type="password" />
                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-4 bg-white text-black text-[11px] font-black uppercase rounded-2xl hover:bg-gray-200 transition-all">Save Credentials</button>
                  <button className="px-8 py-4 bg-gray-950 border border-gray-800 text-gray-500 text-[11px] font-black uppercase rounded-2xl">Test Connection</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// UI COMPONENTS
const StatusTile = ({ label, status, color, icon }) => (
  <div className="bg-gray-900/30 border border-gray-800 p-4 rounded-2xl flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className={`p-2 bg-black rounded-lg ${color} border border-gray-800`}>{icon}</div>
      <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{label}</span>
    </div>
    <span className={`text-[11px] font-black italic ${color}`}>{status}</span>
  </div>
);

const TabButton = ({ active, label, icon, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all border ${
      active ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/20' : 'bg-transparent border-transparent text-gray-500 hover:bg-gray-900 hover:text-gray-300'
    }`}
  >
    <div className="flex items-center gap-4">
      {icon}
      <span className="text-[11px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <ArrowRight size={14} className={active ? 'opacity-100' : 'opacity-0'} />
  </button>
);

const NumberCard = ({ number, label, status }) => (
  <div className="bg-gray-900/40 border border-gray-800 p-8 rounded-[35px] group hover:border-green-500/30 transition-all">
    <div className="flex justify-between items-start mb-6">
       <div className="w-12 h-12 bg-black border border-gray-800 rounded-2xl flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
          <Phone size={20} />
       </div>
       <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase ${status === 'Live' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'}`}>
          {status}
       </span>
    </div>
    <p className="text-xl font-black text-white italic tracking-tighter mb-1">{number}</p>
    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{label}</p>
  </div>
);

const InputGroup = ({ label, placeholder, type = "text" }) => (
  <div className="space-y-3">
    <label className="text-[10px] font-black text-gray-500 uppercase ml-2 tracking-widest">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder}
      className="w-full bg-black border border-gray-800 p-5 rounded-2xl text-xs text-white outline-none focus:border-green-500 font-mono transition-all"
    />
  </div>
);

export default TelephonyConfig;