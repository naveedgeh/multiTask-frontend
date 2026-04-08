import React from "react";
import { 
  Users, Globe, MessageSquare, Activity, 
  ArrowUpRight, ArrowDownRight, Zap, 
  MousePointer2, Clock 
} from "lucide-react";

const AnalyticsDashboard = () => {
  // Dummy Data for Stats
  const stats = [
    { label: "Total Visitors", value: "12,840", icon: <Globe size={20}/>, change: "+12%", up: true, color: "text-blue-500" },
    { label: "Active Chats", value: "84", icon: <MessageSquare size={20}/>, change: "+5%", up: true, color: "text-green-500" },
    { label: "Staff Online", value: "12/15", icon: <Users size={20}/>, change: "-2%", up: false, color: "text-indigo-500" },
    { label: "Avg. Response", value: "1.2m", icon: <Clock size={20}/>, change: "+18%", up: true, color: "text-orange-500" },
  ];

  return (
    <div className="flex-1 bg-gray-950 p-8 overflow-y-auto custom-scrollbar">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter text-white">
            System <span className="text-indigo-500">Analytics</span>
          </h1>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">
            Real-time performance overview
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-all">
            Export Report
          </button>
          <button className="px-5 py-2.5 bg-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-600/20 hover:scale-105 transition-all">
            Refresh Data
          </button>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-900 border border-gray-800 p-6 rounded-[30px] hover:border-gray-700 transition-all group relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-gray-950 border border-gray-800 ${stat.color}`}>
                {stat.icon}
              </div>
              <div className={`flex items-center text-[10px] font-black px-2 py-1 rounded-lg ${stat.up ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                {stat.up ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>}
                {stat.change}
              </div>
            </div>
            <h3 className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</h3>
            <p className="text-2xl font-black text-white italic">{stat.value}</p>
            {/* Background Decor */}
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* TRAFFIC CHART PLACEHOLDER */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-[35px] p-8 relative overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black uppercase italic text-white flex items-center gap-2">
              <Activity size={18} className="text-indigo-500" /> Visitor Activity
            </h3>
            <div className="flex gap-2">
               <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
               <span className="w-3 h-3 rounded-full bg-gray-800"></span>
            </div>
          </div>
          
          {/* Simulating a Chart with CSS Bars */}
          <div className="h-64 flex items-end justify-between gap-2 border-b border-gray-800 pb-2">
            {[40, 70, 45, 90, 65, 80, 30, 95, 55, 75, 40, 85].map((h, i) => (
              <div 
                key={i} 
                style={{ height: `${h}%` }} 
                className="flex-1 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg opacity-80 hover:opacity-100 transition-all relative group"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all text-white font-bold">
                  {h}%
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[9px] font-black text-gray-600 uppercase tracking-widest">
            <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
          </div>
        </div>

        {/* TOP PERFORMING PAGES / AGENTS */}
        <div className="bg-gray-900 border border-gray-800 rounded-[35px] p-8">
          <h3 className="text-sm font-black uppercase italic text-white mb-6 flex items-center gap-2">
            <MousePointer2 size={18} className="text-orange-500" /> Hot Pages
          </h3>
          <div className="space-y-6">
            {[
              { path: "/pricing", hits: "4.2k", color: "bg-blue-500" },
              { path: "/checkout", hits: "2.8k", color: "bg-green-500" },
              { path: "/features", hits: "1.9k", color: "bg-purple-500" },
              { path: "/docs", hits: "1.1k", color: "bg-yellow-500" },
            ].map((page, i) => (
              <div key={i}>
                <div className="flex justify-between text-[10px] font-black mb-2">
                  <span className="text-gray-400 uppercase tracking-tighter">{page.path}</span>
                  <span className="text-white">{page.hits}</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${page.color} opacity-60`} 
                    style={{ width: `${(parseInt(page.hits)/5)*100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl">
             <div className="flex items-center gap-3 mb-2">
                <Zap size={16} className="text-indigo-400" />
                <span className="text-[10px] font-black text-indigo-400 uppercase">AI Insight</span>
             </div>
             <p className="text-[10px] text-gray-400 leading-relaxed font-medium">
                Traffic increased by **12%** on the pricing page this week. Consider enabling auto-engagement.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsDashboard;