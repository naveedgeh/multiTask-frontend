import React from "react";
import { Activity, Phone, Clock, Brain, BarChart3, ArrowUpRight, Cpu } from "lucide-react";

const AIDashboard = () => {
  return (
    <div className="flex-1 bg-black p-10 min-h-screen overflow-y-auto custom-scrollbar">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black italic uppercase text-white tracking-tighter">
            AI <span className="text-indigo-500">Analytics</span>
          </h1>
          <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest mt-2">Global Voice System Performance</p>
        </div>
        <div className="flex gap-4">
           <div className="px-6 py-3 bg-gray-900 border border-gray-800 rounded-2xl flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Server: Online</span>
           </div>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard icon={<Phone className="text-blue-500" />} label="Total Calls" value="1,284" trend="+12%" />
        <StatCard icon={<Clock className="text-green-500" />} label="Talk Time" value="42.5h" trend="+5%" />
        <StatCard icon={<Brain className="text-purple-500" />} label="AI Tokens" value="8.2M" trend="+18%" />
        <StatCard icon={<Cpu className="text-orange-500" />} label="GPU Load" value="64%" trend="Stable" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* MAIN CHART AREA (Placeholder for UI) */}
        <div className="xl:col-span-2 bg-gray-900/30 border border-gray-800 p-8 rounded-[40px]">
          <div className="flex justify-between items-center mb-10">
             <h3 className="text-xs font-black uppercase text-white italic flex items-center gap-2">
                <BarChart3 size={16} className="text-indigo-500" /> Call Volume Trend
             </h3>
             <select className="bg-black border border-gray-800 text-[10px] font-black text-gray-500 uppercase p-2 rounded-lg outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
             </select>
          </div>
          {/* Chart Placeholder Visual */}
          <div className="h-64 flex items-end justify-between gap-2 px-4">
             {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-indigo-600 to-blue-400 rounded-t-xl transition-all hover:opacity-80 cursor-pointer" style={{ height: `${h}%` }}></div>
             ))}
          </div>
          <div className="flex justify-between mt-6 px-2 text-[9px] font-black text-gray-700 uppercase tracking-widest">
             <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        {/* RECENT CALL LOGS */}
        <div className="bg-gray-900/30 border border-gray-800 p-8 rounded-[40px]">
          <h3 className="text-xs font-black uppercase text-white italic mb-8 flex items-center gap-2">
             <Activity size={16} className="text-orange-500" /> Live Logs
          </h3>
          <div className="space-y-6">
             <LogItem name="User #4021" status="Success" duration="2m 14s" />
             <LogItem name="User #3988" status="Success" duration="0m 45s" />
             <LogItem name="User #3985" status="Failed" duration="--" danger />
             <LogItem name="User #3980" status="Success" duration="5m 20s" />
          </div>
          <button className="w-full mt-10 py-4 bg-gray-950 border border-gray-800 rounded-2xl text-[10px] font-black text-gray-500 uppercase hover:text-white transition-all">
             View All Logs
          </button>
        </div>

      </div>
    </div>
  );
};

// Sub-components
const StatCard = ({ icon, label, value, trend }) => (
  <div className="bg-gray-900/30 border border-gray-800 p-6 rounded-[30px] hover:border-indigo-500/30 transition-all">
    <div className="flex justify-between items-start mb-4">
       <div className="p-3 bg-black rounded-2xl border border-gray-800">{icon}</div>
       <span className="text-[9px] font-black text-green-500 bg-green-500/10 px-2 py-1 rounded-lg flex items-center gap-1">
          <ArrowUpRight size={10} /> {trend}
       </span>
    </div>
    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{label}</p>
    <p className="text-2xl font-black text-white italic mt-1">{value}</p>
  </div>
);

const LogItem = ({ name, status, duration, danger }) => (
  <div className="flex items-center justify-between border-b border-gray-800/50 pb-4">
     <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${danger ? 'bg-red-500' : 'bg-green-500'}`}></div>
        <div>
           <p className="text-[11px] font-black text-white">{name}</p>
           <p className="text-[9px] text-gray-600 uppercase font-bold">{status}</p>
        </div>
     </div>
     <p className="text-[10px] font-mono text-gray-500">{duration}</p>
  </div>
);

export default AIDashboard;